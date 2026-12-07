// Concierge logic: model routing, tool definitions, the trip plan (validation, enrichment, driving legs,
// timing notes), reply markers, off-site sources, budget modes, conversation summaries and the weekly report.
// Pure: no network and no storage here (the caller passes fetchers and stores), so tools/test-concierge.mjs
// exercises it directly in Node.

import cfg from './config.json' with { type: 'json' }
import { L, normalizeAr, toMatchers, matches, extractLinks, monthKey, dayKey } from './core.mjs'

export const CONFIG = cfg
const PL = cfg.limits.plan

// ── Model routing ────────────────────────────────────────────────────────────
// The planner model is used only for trip planning: when a plan is already on the board, or when the visitor's
// messages ask for an itinerary. Both models carry the same tools, so a planning request this list misses is
// still planned (by the fast model) rather than refused.
const PLAN_INTENT = {
  plan: [
    'برنامج', 'جدول', 'خطة', 'خطط لي', 'خطط لنا', 'رتب لي', 'رتب لنا', 'رحلة', 'يومين', 'ثلاثة أيام', 'أيام', 'يوم واحد', 'يوم كامل', 'نهاية الأسبوع', 'ويكند',
    'itinerary', 'schedule', 'plan', 'planning', 'trip', 'days', 'weekend', 'one day', 'day trip', 'two days',
    'reiseplan*', 'planen', 'tage', 'tagen', 'wochenende', 'tagesausflug*', 'reiseroute*',
    'plan*', 'program*', 'rota*', 'günlük', 'iki gün', 'bir gün', 'hafta sonu',
    'маршрут', 'план', 'программ', 'за день', 'на день', 'два дня', '2 дня', 'три дня', 'выходные',
    '行程', '攻略', '路线', '计划', '安排', '一日游', '两天', '三天', '周末',
    'منصوبہ', 'پروگرام', 'دو دن', 'ایک دن', 'تین دن',
  ],
}
const PLAN_INTENT_FR = { plan: ['itinéraire*', 'programme*', 'planifier', 'jours', 'journée*', 'week-end', 'séjour'] }
const INTENT = toMatchers(PLAN_INTENT)[0][1]
const INTENT_FR = toMatchers(PLAN_INTENT_FR)[0][1]

export function isPlanningText(text, lang) {
  const norm = normalizeAr(text)
  const tokens = new Set(norm.split(/[^\p{L}\p{M}-]+/u).filter(Boolean))
  return (lang === 'fr' ? INTENT_FR : INTENT).some((m) => matches(m, norm, tokens))
}

const hasStops = (plan) => Boolean(plan?.days?.some((d) => d.stops.length > 0))

/** 'planner' | 'fast' — reduced mode always answers on the fast model */
export function pickTier({ messages, plan, lang, mode }) {
  if (mode === 'reduced') return 'fast'
  if (hasStops(plan)) return 'planner'
  return messages.some((m) => m.role === 'user' && isPlanningText(m.content, lang)) ? 'planner' : 'fast'
}

// ── Budget ───────────────────────────────────────────────────────────────────
/** The cap covers both providers. An environment value may lower it, never raise it. */
export function monthlyCap(env = process.env) {
  const v = Number(env.ADVISOR_MONTHLY_CAP_USD)
  return Number.isFinite(v) && v > 0 ? Math.min(v, cfg.budget.monthlyUsd) : cfg.budget.monthlyUsd
}

/** 'ok' | 'reduced' (site answers on the fast model, no outside search, no routes) | 'stop' */
export function budgetMode(spent, cap) {
  if (spent >= cap * cfg.budget.stopAt) return 'stop'
  if (spent >= cap * cfg.budget.reducedAt) return 'reduced'
  return 'ok'
}

/** Alert thresholds (percent) crossed by moving from prev to total */
export function alertsCrossed(prev, total, cap) {
  return cfg.budget.alertAt.filter((t) => prev < cap * t && total >= cap * t).map((t) => Math.round(t * 100))
}

/** Adds this request's cost to the month, by provider. Returns { prev, total } or null when the store fails. */
export async function recordSpend(store, { anthropic = 0, google = 0 }, now = new Date()) {
  try {
    const key = `spend/${monthKey(now)}`
    const p = (await store.get(key, { type: 'json' })) || {}
    const prev = Number(p.usd) || 0
    const r6 = (x) => Math.round(x * 1e6) / 1e6
    const total = prev + anthropic + google
    await store.setJSON(key, {
      usd: r6(total), anthropic: r6((Number(p.anthropic) || 0) + anthropic), google: r6((Number(p.google) || 0) + google),
      n: (Number(p.n) || 0) + 1, last: now.toISOString(),
    })
    return { prev, total }
  } catch { return null }
}

// ── Tools ────────────────────────────────────────────────────────────────────
const TOOL_UPDATE_PLAN = {
  name: 'update_plan',
  description: 'Replace the visitor\'s trip board with the complete plan (all days, all stops). The result returns the board as stored, with the real driving distance and time between consecutive stops and notes about timing problems. Call it whenever a plan is proposed or changed.',
  eager_input_streaming: true,
  input_schema: {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Short title of the trip in the visitor\'s language' },
      prefs: { type: 'string', description: 'One compact line: duration, party, interests, budget, constraints, dates' },
      start_date: { type: 'string', description: 'YYYY-MM-DD, only if the visitor gave the date of the first day' },
      days: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', description: 'Short day label in the visitor\'s language' },
            stops: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  ref: { type: 'string', description: 'A card entry id, a g: reference returned by find_place, or the word break' },
                  name: { type: 'string', description: 'Required for break stops (what the break is); ignored for card entries' },
                  start: { type: 'string', description: 'Start time, 24-hour HH:MM' },
                  minutes: { type: 'integer', description: 'Time spent at the stop, in minutes' },
                  note: { type: 'string', description: 'One short practical tip for this stop, from the card' },
                },
                required: ['ref', 'start', 'minutes'],
              },
            },
          },
          required: ['stops'],
        },
      },
    },
    required: ['title', 'prefs', 'days'],
  },
}

const TOOL_FIND_PLACE = {
  name: 'find_place',
  description: 'Search Google Maps for a place inside Al-Ahsa that is NOT in the knowledge card. Returns up to 3 places, each with a g: reference usable in update_plan and route. Results are off-site facts.',
  eager_input_streaming: true,
  input_schema: {
    type: 'object',
    properties: { query: { type: 'string', description: 'Name or kind of place, as the visitor described it' } },
    required: ['query'],
  },
}

const TOOL_ROUTE = {
  name: 'route',
  description: 'Driving distance and time between two places, from Google Maps. Each place is a card entry id or a g: reference returned by find_place.',
  eager_input_streaming: true,
  input_schema: {
    type: 'object',
    properties: { from: { type: 'string' }, to: { type: 'string' } },
    required: ['from', 'to'],
  },
}

/** Tools for a mode: reduced mode keeps the board (site entries only) and drops everything that costs outside the model */
export function toolsFor(mode) {
  if (mode === 'reduced') return [TOOL_UPDATE_PLAN]
  const ws = { type: cfg.webSearch.type, name: 'web_search', max_uses: cfg.webSearch.maxUses, user_location: { type: 'approximate', country: cfg.webSearch.country, timezone: cfg.webSearch.timezone } }
  return [TOOL_UPDATE_PLAN, TOOL_FIND_PLACE, TOOL_ROUTE, ws]
}

// ── The trip plan ────────────────────────────────────────────────────────────
const TIME_RE = /^([01]?\d|2[0-3]):([0-5]\d)$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const GREF_RE = /^g:[A-Za-z0-9_-]{10,200}$/
const clip = (v, n) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '')
const hhmm = (t) => { const m = TIME_RE.exec(String(t ?? '').trim()); return m ? `${m[1].padStart(2, '0')}:${m[2]}` : null }
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }

/** Card entries that are physical places a visitor can go to */
export function isPlaceEntry(e) {
  return Boolean(e) && (e.kind === 'attraction' || e.kind === 'dining' || e.kind === 'stay' || e.kind === 'event' || (e.kind === 'guide' && e.category === 'farmers-market'))
}

const entryOf = (kb, id) => kb.entries.find((e) => e.id === id)

/** One stop → { stop } or { error }. `known` maps g: references to their name (find_place results of this turn
 *  and off-site stops already on the visitor's board): a g: reference outside it is refused, so the model cannot
 *  place an invented venue on the board. */
function normalizeStop(raw, kb, known) {
  const ref = clip(raw?.ref, 220)
  const start = hhmm(raw?.start)
  const mins = Math.round(Number(raw?.minutes ?? raw?.mins))
  if (!start) return { error: `stop ${ref || '?'}: start must be HH:MM` }
  if (!Number.isFinite(mins) || mins < 5 || mins > 720) return { error: `stop ${ref || '?'}: minutes must be between 5 and 720` }
  const note = clip(raw?.note, PL.note)
  if (ref === 'break') {
    const name = clip(raw?.name, PL.name)
    if (!name) return { error: 'a break stop needs a name' }
    return { stop: { ref, kind: 'break', name, start, mins, note } }
  }
  if (GREF_RE.test(ref)) {
    const name = known?.get(ref)
    if (!name) return { error: `unknown place ${ref}: only g: references returned by find_place may be used` }
    return { stop: { ref, kind: 'ext', name, start, mins, note } }
  }
  const e = entryOf(kb, ref)
  if (!e) return { error: `unknown id ${ref}: use an entry id from the card, a g: reference from find_place, or break` }
  if (!isPlaceEntry(e)) return { error: `${ref} is not a place to visit (it is a ${e.kind}); use attractions, restaurants, stays, events or markets` }
  return { stop: { ref, kind: 'site', start, mins, note } }
}

/** Plan from a tool call (strict: any bad stop rejects the call with the reasons) or from the browser
 *  (lenient: bad stops are dropped). Returns { ok, plan } or { ok: false, errors }. */
export function normalizePlan(raw, kb, known, { strict = true } = {}) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.days)) return { ok: false, errors: ['days must be a list'] }
  if (raw.days.length > PL.days) return { ok: false, errors: [`at most ${PL.days} days`] }
  const errors = []
  const days = []
  for (const d of raw.days) {
    const src = Array.isArray(d?.stops) ? d.stops : []
    if (src.length > PL.stopsPerDay) { errors.push(`at most ${PL.stopsPerDay} stops in a day`); if (strict) continue }
    const stops = []
    for (const r of src.slice(0, PL.stopsPerDay)) {
      const n = normalizeStop(r, kb, known)
      if (n.error) { errors.push(n.error); continue }
      // legs and their signature are display data computed here; from the browser they are kept only to avoid
      // paying for the same route twice (see computeLegs)
      if (!strict && r?.leg && Number.isFinite(+r.leg.m) && Number.isFinite(+r.leg.s)) n.stop.leg = { m: Math.round(+r.leg.m), s: Math.round(+r.leg.s) }
      stops.push(n.stop)
    }
    const day = { label: clip(d?.label, PL.label), stops }
    if (!strict && typeof d?.sig === 'string') day.sig = d.sig.slice(0, 2600)
    days.push(day)
  }
  if (strict && errors.length) return { ok: false, errors }
  const date = DATE_RE.test(String(raw.start_date ?? raw.date ?? '')) ? String(raw.start_date ?? raw.date) : ''
  return { ok: true, plan: { title: clip(raw.title, PL.title), prefs: clip(raw.prefs, PL.prefs), date, days }, errors }
}

/** g: references and names of the off-site stops in a browser-sent plan (they came from find_place earlier) */
export function knownFromClientPlan(raw) {
  const known = new Map()
  for (const d of Array.isArray(raw?.days) ? raw.days.slice(0, PL.days) : []) {
    for (const s of Array.isArray(d?.stops) ? d.stops.slice(0, PL.stopsPerDay) : []) {
      const ref = typeof s?.ref === 'string' ? s.ref : ''
      const name = clip(s?.name, PL.name)
      if (GREF_RE.test(ref) && name) known.set(ref, name)
    }
  }
  return known
}

/** Routing waypoint of a stop (Routes API shape), or null when the site has neither coordinates nor a place id for it */
export function waypointOf(stop, kb) {
  if (stop.kind === 'ext') return { placeId: stop.ref.slice(2) }
  if (stop.kind !== 'site') return null
  const e = entryOf(kb, stop.ref)
  if (e?.ll) return { location: { latLng: { latitude: e.ll[0], longitude: e.ll[1] } } }
  if (e?.pid) return { placeId: e.pid }
  return null
}

const located = (day) => day.stops.filter((s) => s.kind !== 'break')
const sigOf = (day) => located(day).map((s) => s.ref).join('>')

/** Fills stop.leg ({ m, s } from the previous place) for every day. A day whose sequence of places is unchanged
 *  (same signature as a day of `prev` that already carries its legs) is copied, not recomputed. `routeFn(waypoints)`
 *  resolves to [{ m, s }, …] (one per consecutive pair) or null. Returns the number of route calls made. */
export async function computeLegs(plan, prev, kb, routeFn) {
  let calls = 0
  for (const day of plan.days) {
    const places = located(day)
    for (const s of day.stops) delete s.leg
    day.sig = sigOf(day)
    if (places.length < 2) continue
    const same = prev?.days?.find((d) => d.sig && d.sig === day.sig && sigOf(d) === day.sig && located(d).some((s) => s.leg))
    if (same) {
      const old = located(same)
      places.forEach((s, i) => { if (old[i]?.leg) s.leg = old[i].leg })
      continue
    }
    if (!routeFn) continue
    // runs of consecutive routable places: a place without coordinates breaks the chain on both sides
    let run = []
    const flush = async () => {
      if (run.length >= 2) {
        calls++
        const legs = await routeFn(run.map((x) => x.wp))
        if (Array.isArray(legs)) legs.forEach((leg, i) => { if (leg && run[i + 1]) run[i + 1].stop.leg = leg })
      }
      run = []
    }
    for (const s of places) {
      const wp = waypointOf(s, kb)
      if (wp) run.push({ stop: s, wp })
      else await flush()
    }
    await flush()
  }
  return calls
}

const fmtLeg = (leg) => `${(leg.m / 1000).toFixed(1)} km, ${Math.max(1, Math.round(leg.s / 60))} min by car`

/** Timing notes for the model (not shown to the visitor): tight connections, long drives, crowded days */
export function planNotes(plan) {
  const notes = []
  plan.days.forEach((day, di) => {
    const places = located(day)
    if (places.length > 6) notes.push(`Day ${di + 1}: ${places.length} places is a crowded day.`)
    let prevEnd = null; let prevName = ''
    for (const s of day.stops) {
      const st = toMin(s.start)
      if (prevEnd !== null) {
        const drive = s.leg ? Math.round(s.leg.s / 60) : 0
        if (st < prevEnd) notes.push(`Day ${di + 1}: "${s.name}" starts at ${s.start}, before "${prevName}" ends.`)
        else if (s.leg && st - prevEnd < drive) notes.push(`Day ${di + 1}: only ${st - prevEnd} min between "${prevName}" and "${s.name}" but the drive is ${drive} min.`)
      }
      if (s.leg && s.leg.s > 45 * 60) notes.push(`Day ${di + 1}: the drive to "${s.name}" is ${Math.round(s.leg.s / 60)} min; consider regrouping.`)
      prevEnd = st + s.mins; prevName = s.name
    }
  })
  return notes
}

/** Names for site stops in the reply language (the plan itself stores only the reference) */
export function nameStops(plan, kb, lang) {
  for (const day of plan.days) for (const s of day.stops) if (s.kind === 'site') s.name = L(entryOf(kb, s.ref)?.name, lang)
  return plan
}

/** The board as text for the model */
export function planText(plan) {
  if (!hasStops(plan)) return '(empty)'
  const out = []
  if (plan.title) out.push(`title: ${plan.title}`)
  if (plan.prefs) out.push(`prefs: ${plan.prefs}`)
  if (plan.date) out.push(`first day: ${plan.date}`)
  plan.days.forEach((day, di) => {
    out.push(`Day ${di + 1}${day.label ? ` (${day.label})` : ''}:`)
    for (const s of day.stops) {
      const leg = s.leg ? ` | from previous place: ${fmtLeg(s.leg)}` : ''
      out.push(`  ${s.start} [${s.ref}] ${s.name} (${s.mins} min)${s.note ? ` — ${s.note}` : ''}${leg}`)
    }
  })
  return out.join('\n')
}

const gmapsPlaceUrl = (name, pid) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}&query_place_id=${encodeURIComponent(pid)}`

/** The plan as the browser stores and draws it. Site stops carry their page, image and site coordinates;
 *  off-site stops carry only their Google place id, name and Maps link (no Google coordinates are sent or stored). */
export function enrichPlan(plan, kb, lang) {
  const days = plan.days.map((day) => ({
    label: day.label,
    sig: day.sig ?? sigOf(day),
    stops: day.stops.map((s) => {
      const out = { ref: s.ref, kind: s.kind, name: s.name, start: s.start, mins: s.mins }
      if (s.note) out.note = s.note
      if (s.leg) out.leg = s.leg
      if (s.kind === 'site') {
        const e = entryOf(kb, s.ref)
        out.name = L(e?.name, lang)
        out.href = L(e?.href, lang)
        out.type = e?.kind
        if (e?.img) out.img = e.img
        if (e?.ll) out.ll = e.ll
        if (e?.pid) out.pid = e.pid
        if (e?.fav) out.fav = e.fav
        if (e?.book) out.book = e.book
        const area = L(e?.area, lang)
        if (area) out.area = area
      } else if (s.kind === 'ext') {
        out.pid = s.ref.slice(2)
        out.gmaps = gmapsPlaceUrl(s.name, out.pid)
      }
      return out
    }),
  }))
  const usesGoogle = days.some((d) => d.stops.some((s) => s.leg || s.kind === 'ext'))
  return { v: 1, title: plan.title, prefs: plan.prefs, date: plan.date || '', days, google: usesGoogle }
}

// ── Reply markers ────────────────────────────────────────────────────────────
const GAP_RE = /\[\[\s*gap\s*:([^\]\n]{0,120})\]\]/gi

/** Splits the model's reply into the visible text, the card ids of the links line and the gap label */
export function extractMarkers(text) {
  let gap = ''
  const s = String(text ?? '').replace(GAP_RE, (_, label) => { gap = label.replace(/\s+/g, ' ').trim().slice(0, 60); return '' })
  const { clean, ids } = extractLinks(s)
  return { clean, ids, gap }
}

// ── Off-site sources ─────────────────────────────────────────────────────────
const httpUrl = (u) => { try { const x = new URL(String(u)); return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : '' } catch { return '' } }

/** Web sources of a finished model message: the pages it cited, or failing that the first results it was given */
export function webSources(content) {
  const cited = []; const results = []
  for (const b of Array.isArray(content) ? content : []) {
    if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) {
      for (const r of b.content) if (r?.type === 'web_search_result') results.push({ title: r.title, url: r.url })
    } else if (b.type === 'text' && Array.isArray(b.citations)) {
      for (const c of b.citations) if (c?.url) cited.push({ title: c.title, url: c.url })
    }
  }
  const seen = new Set(); const out = []
  // results the reply does not cite are kept only as a fallback, and fewer of them
  const fallback = !cited.length
  for (const x of fallback ? results : cited) {
    const url = httpUrl(x.url)
    if (!url || seen.has(url)) continue
    seen.add(url)
    let host = ''
    try { host = new URL(url).hostname.replace(/^www\./, '') } catch { /* validated above */ }
    out.push({ kind: 'web', title: clip(x.title, 120) || host, host, url, ...(fallback ? { uncited: true } : {}) })
    if (out.length >= (fallback ? 2 : 4)) break
  }
  return out
}

// ── Context that travels with the visitor's message ──────────────────────────
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
/** Date and weekday in Al-Ahsa (UTC+3, no daylight saving) */
export function localDate(now = new Date()) {
  const t = new Date(now.getTime() + 3 * 3600e3)
  return { date: t.toISOString().slice(0, 10), weekday: WEEKDAYS[t.getUTCDay()] }
}

export function turnContext({ now = new Date(), mode, plan, edited, extra = '' }) {
  const d = localDate(now)
  const lines = [`(Context added by the site, not written by the visitor. Today is ${d.weekday} ${d.date} in Al-Ahsa.`]
  if (extra) lines.push(extra.trim())
  if (mode === 'reduced') lines.push('Reduced mode is on: outside search, place search and routing are unavailable. Answer from the card only; if the visitor needs off-site information say you cannot check it right now.')
  lines.push(`CURRENT TRIP BOARD (data)${edited ? ' — the visitor changed it by hand since your last reply' : ''}:`, planText(plan ?? { days: [] }), ')', 'VISITOR MESSAGE:')
  return `${lines.join('\n')}\n`
}

/** The last messages only, starting with a visitor turn: older turns are dropped (the board and its prefs line
 *  carry what was agreed) */
export function trimHistory(messages, max = cfg.limits.historyMessages) {
  let out = messages.slice(-max)
  while (out.length && out[0].role !== 'user') out = out.slice(1)
  return out
}

// ── Conversation summaries (no text of the conversation, no personal data) ───
const CID_RE = /^[a-f0-9]{16,40}$/
export const validCid = (cid) => (typeof cid === 'string' && CID_RE.test(cid) ? cid : '')

const uniq = (a, max) => [...new Set(a.filter(Boolean))].slice(0, max)

/** One record per conversation: language, topic labels, gap labels, whether it ended with a plan */
export function mergeConv(prev, { lang, topics = [], gap = '', planned = false, ext = false, now = new Date() }) {
  const p = prev && typeof prev === 'object' ? prev : {}
  return {
    v: 1,
    lang: p.lang || lang,
    turns: (Number(p.turns) || 0) + 1,
    topics: uniq([...(p.topics || []), ...topics], 13),
    gaps: uniq([...(p.gaps || []), gap], 8),
    planned: Boolean(p.planned) || planned,
    ext: Boolean(p.ext) || ext,
    first: p.first || now.toISOString(),
    last: now.toISOString(),
  }
}

export async function recordConv(store, cid, fields, now = new Date()) {
  if (!validCid(cid)) return false
  try {
    const key = `conv/${dayKey(now)}/${cid}`
    await store.setJSON(key, mergeConv(await store.get(key, { type: 'json' }), { ...fields, now }))
    return true
  } catch { return false }
}

const top = (counts, n) => Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n)
const tally = (into, key, by = 1) => { into[key] = (into[key] || 0) + by }

/** Weekly owner report from the stored summaries and counters. `stats` are the daily aggregates (stats/<day>/web),
 *  `convs` the conversation records, `spend` the month's { usd, anthropic, google }. */
export function buildWeeklyReport({ from, to, stats = [], convs = [], spend = {}, cap }) {
  const topics = {}; const ids = {}; const langs = {}; const gaps = {}
  let messages = 0
  for (const s of stats) {
    messages += Number(s?.n) || 0
    for (const [k, v] of Object.entries(s?.topics || {})) if (k !== 'none') tally(topics, k, Number(v) || 0)
    for (const [k, v] of Object.entries(s?.ids || {})) tally(ids, k, Number(v) || 0)
  }
  let planned = 0; let ext = 0
  for (const c of convs) {
    tally(langs, c.lang || '?')
    if (c.planned) planned++
    if (c.ext) ext++
    for (const g of c.gaps || []) tally(gaps, g)
  }
  const n = convs.length
  const pct = (x) => (n ? Math.round((x / n) * 100) : 0)
  const usd = Number(spend.usd) || 0
  const data = {
    from, to, conversations: n, messages, plannedPct: pct(planned), externalPct: pct(ext),
    topics: top(topics, 10), pages: top(ids, 10), langs: top(langs, 8), gaps: top(gaps, 30),
    spend: { usd, anthropic: Number(spend.anthropic) || 0, google: Number(spend.google) || 0, cap, pct: cap ? Math.round((usd / cap) * 100) : 0 },
  }
  const li = (rows) => (rows.length ? rows.map(([k, v]) => `- ${k}: ${v}`).join('\n') : '- لا شيء')
  const text = [
    `# تقرير بلبل الأسبوعي — ${from} إلى ${to}`,
    '',
    `- المحادثات: ${n} (الرسائل: ${messages})`,
    `- انتهت بخطة رحلة: ${data.plannedPct}%`,
    `- استعانت بمصدر خارج الموقع: ${data.externalPct}%`,
    `- إنفاق الشهر الجاري: ${usd.toFixed(2)} دولار من ${cap} (${data.spend.pct}%) — Anthropic ${data.spend.anthropic.toFixed(2)}، Google ${data.spend.google.toFixed(2)}`,
    '',
    '## أكثر مواضيع الأسئلة تكراراً', li(data.topics),
    '',
    '## أكثر الصفحات إحالةً', li(data.pages),
    '',
    '## لغات الزوار', li(data.langs),
    '',
    '## معلومات طُلبت ولم توجد في الموقع (فجوات المحتوى)', li(data.gaps),
    '',
    'الملخصات بلا نص المحادثات وبلا بيانات شخصية: مواضيع ولغات وعدّادات فقط.',
  ].join('\n')
  return { data, text }
}
