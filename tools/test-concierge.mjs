// Concierge logic tests — concierge.mjs is pure, so everything runs in Node without network or storage.
// Run: node tools/test-concierge.mjs        (uses the real knowledge card after a build, a mini card otherwise)

import { existsSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  CONFIG, isPlanningText, pickTier, monthlyCap, budgetMode, alertsCrossed, recordSpend, toolsFor, normalizePlan,
  knownFromClientPlan, waypointOf, computeLegs, planNotes, nameStops, planText, enrichPlan, extractMarkers, webSources,
  turnContext, trimHistory, validCid, mergeConv, recordConv, buildWeeklyReport, localDate, isPlaceEntry,
} from '../netlify/functions/advisor/concierge.mjs'
import { memoryStore, buildSystem, PRICES, DEFAULT_MODEL } from '../netlify/functions/advisor/core.mjs'
import { RULES } from '../netlify/functions/advisor/prompt.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
let passed = 0; const failures = []
const ok = (cond, label) => {
  if (cond) { passed++; console.log(`  ✓ ${label}`) } else { failures.push(label); console.log(`  ✗ ${label}`) }
}

const MINI = { entries: [
  { id: 'jabal-al-qarah', kind: 'attraction', name: { ar: 'جبل القارة', en: 'Jabal Al-Qarah' }, href: { ar: '/معالم/جبل-القارة/', en: '/en/attractions/jabal-al-qarah/' }, ll: [25.4093, 49.6908], fav: 'جبل-القارة' },
  { id: 'qaisariyah', kind: 'attraction', name: { ar: 'سوق القيصرية', en: 'Al-Qaisariyah Souq' }, href: { ar: '/معالم/القيصرية/', en: '/en/attractions/qaisariyah/' }, ll: [25.3788, 49.587], fav: 'القيصرية' },
  { id: 'dining/ammo', kind: 'dining', name: { ar: 'عمّو', en: 'Ammo' }, href: { ar: '/مطاعم-ومقاهي/', en: '/en/restaurants-cafes/' }, pid: 'ChIJKQdG16mTNz4RV61EjkwiX2U' },
  { id: 'dining/nopid', kind: 'dining', name: { ar: 'مطعم', en: 'Diner' }, href: { ar: '/مطاعم-ومقاهي/', en: '/en/restaurants-cafes/' } },
  { id: 'page/plan', kind: 'page', name: { ar: 'خطّط لرحلتك', en: 'Plan your trip' }, href: { ar: '/خطط/', en: '/en/plan-your-trip/' } },
] }
const KB_PATH = join(ROOT, 'netlify', 'functions', 'advisor', 'kb.generated.json')
const kb = MINI
const real = existsSync(KB_PATH) ? JSON.parse(readFileSync(KB_PATH, 'utf8')) : null

console.log('\n[1] config and prompt')
ok(CONFIG.models.fast && CONFIG.models.planner && CONFIG.models.fast !== CONFIG.models.planner, 'two model tiers named in config.json')
ok(PRICES[CONFIG.models.fast] && PRICES[CONFIG.models.planner] && DEFAULT_MODEL === CONFIG.models.fast, 'both models are priced, and the default is the fast one')
ok(CONFIG.budget.monthlyUsd === 100 && CONFIG.budget.stopAt < 1 && CONFIG.budget.reducedAt < CONFIG.budget.stopAt, 'monthly cap is 100 with reduced and stop thresholds below it')
const fnSrc = ['advisor.mjs', 'concierge.mjs', 'core.mjs', 'google.mjs', 'prompt.mjs'].map((f) => readFileSync(join(ROOT, 'netlify', 'functions', 'advisor', f), 'utf8')).join('\n')
ok(!/claude-(haiku|sonnet|opus|fable)-\d/.test(fnSrc), 'no model name in function code (config.json only)')
ok(/SOURCES, IN THIS ORDER/.test(RULES) && /never from your memory/.test(RULES) && /\[\[ext\]\]/.test(RULES), 'prompt orders the sources and marks off-site facts')
ok(/emergency\/numbers/.test(RULES) && /never ask for payment details or personal data/.test(RULES) && /Friday and Saturday/.test(RULES), 'prompt carries emergency referral, booking limits and the weekend rule')
ok(buildSystem('fr', 'KB')[0].text.includes('Reply in French') && buildSystem('ar', 'KB')[1].text.includes('KB'), 'system blocks: rules in the reply language, then the card')

console.log('\n[2] model routing')
const u = (content) => ({ role: 'user', content })
ok(pickTier({ messages: [u('ما مواعيد جبل القارة؟')], plan: null, lang: 'ar', mode: 'ok' }) === 'fast', 'a simple question goes to the fast model')
ok(pickTier({ messages: [u('رتب لي برنامج يومين مع العائلة')], plan: null, lang: 'ar', mode: 'ok' }) === 'planner', 'a planning request goes to the planner')
ok(pickTier({ messages: [u('plan a weekend'), { role: 'assistant', content: 'who?' }, u('family, 2 kids')], plan: null, lang: 'en', mode: 'ok' }) === 'planner', 'follow-up answers stay on the planner')
ok(pickTier({ messages: [u('ok')], plan: { days: [{ stops: [{ ref: 'qaisariyah' }] }] }, lang: 'en', mode: 'ok' }) === 'planner', 'a board with stops keeps the planner')
ok(pickTier({ messages: [u('رتب لي برنامج يومين')], plan: null, lang: 'ar', mode: 'reduced' }) === 'fast', 'reduced mode always uses the fast model')
ok(isPlanningText('Erstelle einen Reiseplan für 3 Tage', 'de') && isPlanningText('两天行程', 'zh') && isPlanningText('un itinéraire de deux jours', 'fr') && isPlanningText('iki günlük gezi programı', 'tr') && isPlanningText('маршрут на два дня', 'ru') && isPlanningText('دو دن کا پروگرام', 'ur'), 'planning intent is recognised in the other six languages')
ok(!isPlanningText('Where can I eat kabsa?', 'en') && !isPlanningText('كم سعر التذكرة؟', 'ar'), 'non-planning questions are not planning')

console.log('\n[3] budget')
ok(budgetMode(0, 100) === 'ok' && budgetMode(93.9, 100) === 'ok' && budgetMode(94, 100) === 'reduced' && budgetMode(98.99, 100) === 'reduced' && budgetMode(99, 100) === 'stop', 'modes: ok, reduced at 94%, stop at 99%')
ok(monthlyCap({}) === 100 && monthlyCap({ ADVISOR_MONTHLY_CAP_USD: '150' }) === 100 && monthlyCap({ ADVISOR_MONTHLY_CAP_USD: '40' }) === 40, 'an environment value can lower the cap, never raise it')
ok(JSON.stringify(alertsCrossed(69.9, 70.1, 100)) === '[70]' && JSON.stringify(alertsCrossed(60, 95, 100)) === '[70,90]' && alertsCrossed(71, 72, 100).length === 0, 'alerts fire once when 70% and 90% are crossed')
{
  const st = memoryStore()
  const now = new Date('2026-12-07T10:00:00Z')
  const a = await recordSpend(st, { anthropic: 1.5, google: 0.25 }, now)
  const b = await recordSpend(st, { anthropic: 0.5 }, now)
  const rec = await st.get('spend/2026-12')
  ok(a.prev === 0 && a.total === 1.75 && b.prev === 1.75 && b.total === 2.25 && rec.usd === 2.25 && rec.anthropic === 2 && rec.google === 0.25 && rec.n === 2, 'spend counter accumulates both providers with a breakdown')
}
ok(toolsFor('reduced').length === 1 && toolsFor('reduced')[0].name === 'update_plan', 'reduced mode has no outside tools')
{
  const t = toolsFor('ok')
  const ws = t.find((x) => x.name === 'web_search')
  ok(t.length === 4 && ws.type === CONFIG.webSearch.type && ws.max_uses === CONFIG.webSearch.maxUses, 'normal mode: board, place search, route and web search (capped)')
}

console.log('\n[4] plan validation')
const stop = (ref, start = '09:00', minutes = 60, extra = {}) => ({ ref, start, minutes, ...extra });
{
  const n = normalizePlan({ title: 'T', prefs: 'P', days: [{ label: 'D1', stops: [stop('qaisariyah'), stop('break', '12:30', 60, { name: 'غداء' }), stop('jabal-al-qarah', '16:00', 90)] }] }, kb, new Map())
  ok(n.ok && n.plan.days[0].stops.length === 3 && n.plan.days[0].stops[1].kind === 'break', 'a plan of card places and a break is accepted')
}
ok(!normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('made-up-palace')] }] }, kb, new Map()).ok, 'an id outside the card is rejected')
ok(!normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('page/plan')] }] }, kb, new Map()).ok, 'a card entry that is not a place is rejected')
ok(!normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('g:ChIJinventedinvented123')] }] }, kb, new Map()).ok, 'a g: reference that find_place never returned is rejected')
ok(normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('g:ChIJfoundfound1234567')] }] }, kb, new Map([['g:ChIJfoundfound1234567', 'Rest house']])).ok, 'a g: reference returned by find_place is accepted')
ok(!normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('qaisariyah', '25:00')] }] }, kb, new Map()).ok && !normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('qaisariyah', '09:00', 0)] }] }, kb, new Map()).ok, 'bad times and durations are rejected')
ok(!normalizePlan({ title: '', prefs: '', days: Array.from({ length: CONFIG.limits.plan.days + 1 }, () => ({ stops: [] })) }, kb, new Map()).ok, 'too many days are rejected')
ok(!normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('break')] }] }, kb, new Map()).ok, 'a break without a name is rejected')
{
  const raw = { title: 'x'.repeat(500), days: [{ sig: 'qaisariyah>jabal-al-qarah', stops: [stop('qaisariyah'), stop('nope'), { ref: 'jabal-al-qarah', start: '11:00', mins: 60, leg: { m: 14000, s: 1200 } }, { ref: 'g:ChIJfoundfound1234567', name: 'Rest <b>house</b>', start: '13:00', mins: 60 }] }] }
  const n = normalizePlan(raw, kb, knownFromClientPlan(raw), { strict: false })
  ok(n.ok && n.plan.days[0].stops.length === 3 && n.plan.title.length === CONFIG.limits.plan.title && n.plan.days[0].stops[1].leg.m === 14000 && n.plan.days[0].stops[2].kind === 'ext', 'a browser plan is cleaned leniently: unknown stops dropped, strings clipped, legs kept')
}
ok(isPlaceEntry(kb.entries[0]) && !isPlaceEntry(kb.entries[4]), 'places are attractions, dining, stays, events and markets only')

const near = (a, b) => Math.abs(a - b) < 1e-9
console.log('\n[5] driving legs')
ok(near(waypointOf({ kind: 'site', ref: 'jabal-al-qarah' }, kb).location.latLng.latitude, 25.4093) && waypointOf({ kind: 'site', ref: 'dining/ammo' }, kb).placeId && waypointOf({ kind: 'site', ref: 'dining/nopid' }, kb) === null && waypointOf({ kind: 'ext', ref: 'g:abc1234567890' }, kb).placeId === 'abc1234567890', 'waypoints: site coordinates, then place id, none without either')
{
  const mk = () => nameStops(normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('qaisariyah'), stop('break', '10:30', 30, { name: 'راحة' }), stop('jabal-al-qarah', '11:10', 60), stop('dining/ammo', '13:00', 60)] }] }, kb, new Map()).plan, kb, 'ar')
  let seen = null
  const routeFn = async (wps) => { seen = wps; return wps.slice(1).map((_, i) => ({ m: 10000 * (i + 1), s: 900 * (i + 1) })) }
  const p1 = mk()
  const calls = await computeLegs(p1, null, kb, routeFn)
  const s = p1.days[0].stops
  ok(calls === 1 && seen.length === 3 && !s[0].leg && !s[1].leg && s[2].leg.m === 10000 && s[3].leg.m === 20000 && p1.days[0].sig === 'qaisariyah>jabal-al-qarah>dining/ammo', 'one route call per day; breaks are skipped; legs land on the arriving stop')
  const p2 = mk()
  let again = 0
  const calls2 = await computeLegs(p2, p1, kb, async () => { again++; return null })
  ok(calls2 === 0 && again === 0 && p2.days[0].stops[3].leg.m === 20000, 'an unchanged day reuses its legs without a new call')
  const p3 = nameStops(normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('jabal-al-qarah'), stop('qaisariyah', '11:00')] }] }, kb, new Map()).plan, kb, 'ar')
  ok((await computeLegs(p3, p1, kb, routeFn)) === 1, 'a reordered day is recomputed')
  const p4 = nameStops(normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('qaisariyah'), stop('dining/nopid', '11:00'), stop('jabal-al-qarah', '13:00')] }] }, kb, new Map()).plan, kb, 'ar')
  ok((await computeLegs(p4, null, kb, routeFn)) === 0 && !p4.days[0].stops[2].leg, 'a place without coordinates breaks the chain: no leg is invented')
  const p5 = mk()
  ok((await computeLegs(p5, null, kb, null)) === 0 && !p5.days[0].stops[2].leg, 'no routing in reduced mode')
  const notes = planNotes(p1)
  ok(notes.some((x) => /only 10 min/.test(x)), 'a connection shorter than the drive is reported to the model')
  const txt = planText(p1)
  ok(/\[jabal-al-qarah\] جبل القارة/.test(txt) && /10\.0 km, 15 min by car/.test(txt), 'the board is rendered for the model with real legs')
  const e = enrichPlan(p1, kb, 'ar')
  const j = JSON.stringify(e)
  ok(e.days[0].stops[0].href === '/معالم/القيصرية/' && e.days[0].stops[0].fav === 'القيصرية' && near(e.days[0].stops[2].ll[0], 25.4093) && e.google === true, 'the browser plan carries site pages, saved-list keys and site coordinates')
  const ext = enrichPlan(nameStops(normalizePlan({ title: '', prefs: '', days: [{ stops: [stop('g:ChIJfoundfound1234567')] }] }, kb, new Map([['g:ChIJfoundfound1234567', 'Rest house']])).plan, kb, 'en'), kb, 'en').days[0].stops[0]
  ok(ext.kind === 'ext' && ext.pid === 'ChIJfoundfound1234567' && ext.gmaps.startsWith('https://www.google.com/maps/search/?api=1') && !ext.ll && !/"ll":\[2[0-9]\.[0-9]+,4[0-9]/.test(JSON.stringify(ext)) && j.length > 0, 'an off-site stop carries its place id and Maps link, never Google coordinates')
}

console.log('\n[6] markers and sources')
{
  const m = extractMarkers('نص الجواب.\n\n[[ext]] بحسب موقع كذا السعر 20 ريالاً.\n[[gap: سعر تذكرة المتحف]]\n[[links: jabal-al-qarah, page/plan]]')
  ok(m.gap === 'سعر تذكرة المتحف' && m.ids.join() === 'jabal-al-qarah,page/plan' && m.clean.includes('[[ext]]') && !m.clean.includes('gap') && !m.clean.includes('links'), 'gap label and links leave the visible text; the off-site marker stays')
  ok(extractMarkers('plain [[links: a]]').gap === '', 'no gap line, no gap')
}
{
  const content = [
    { type: 'web_search_tool_result', content: [{ type: 'web_search_result', title: 'A', url: 'https://a.example/x' }, { type: 'web_search_result', title: 'B', url: 'https://b.example/y' }] },
    { type: 'text', text: 'x', citations: [{ type: 'web_search_result_location', title: 'B', url: 'https://b.example/y', cited_text: 'q' }, { type: 'web_search_result_location', title: 'B', url: 'https://b.example/y' }] },
    { type: 'web_search_tool_result', content: { type: 'web_search_tool_result_error', error_code: 'unavailable' } },
  ]
  const s = webSources(content)
  ok(s.length === 1 && s[0].url === 'https://b.example/y' && s[0].host === 'b.example', 'cited pages are the sources (deduplicated)')
  ok(webSources(content.slice(0, 1)).length === 2 && webSources([{ type: 'web_search_tool_result', content: [{ type: 'web_search_result', title: 'x', url: 'javascript:alert(1)' }] }]).length === 0, 'uncited results fall back to the result list; non-http links are dropped')
}

console.log('\n[7] context, history, summaries, report')
{
  const d = localDate(new Date('2026-12-10T22:30:00Z'))
  ok(d.date === '2026-12-11' && d.weekday === 'Friday', 'the date and weekday are in Al-Ahsa time')
  const c = turnContext({ now: new Date('2026-12-07T08:00:00Z'), mode: 'reduced', plan: null, edited: true, extra: '(page)' })
  ok(/Monday 2026-12-07/.test(c) && /Reduced mode is on/.test(c) && /changed it by hand/.test(c) && /\(empty\)/.test(c) && c.trimEnd().endsWith('VISITOR MESSAGE:'), 'the context carries the date, the mode, the board and its manual-edit flag')
  const msgs = Array.from({ length: 11 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: String(i) }))
  const t = trimHistory(msgs)
  ok(t.length <= CONFIG.limits.historyMessages && t[0].role === 'user' && t.at(-1).content === '10', 'history is trimmed to the last messages and starts with the visitor')
  ok(validCid('0123456789abcdef') === '0123456789abcdef' && validCid('../x') === '' && validCid('ABCDEF0123456789') === '', 'conversation ids are random hex only')
  let c1 = mergeConv(null, { lang: 'ar', topics: ['plan'], gap: 'سعر التذكرة' })
  c1 = mergeConv(c1, { lang: 'en', topics: ['plan', 'food'], gap: 'سعر التذكرة', planned: true })
  ok(c1.turns === 2 && c1.lang === 'ar' && c1.topics.join() === 'plan,food' && c1.gaps.length === 1 && c1.planned && !('text' in c1) && !('ip' in c1), 'a conversation summary holds labels and counters only')
  const st = memoryStore()
  ok((await recordConv(st, '0123456789abcdef', { lang: 'ar', topics: ['plan'] }, new Date('2026-12-07T10:00:00Z'))) && (await st.get('conv/2026-12-07/0123456789abcdef')).turns === 1 && !(await recordConv(st, 'bad id', { lang: 'ar' })), 'summaries are stored per conversation id; a bad id stores nothing')
  const r = buildWeeklyReport({
    from: '2026-12-01', to: '2026-12-07', cap: 100, spend: { usd: 12.5, anthropic: 11, google: 1.5 },
    stats: [{ n: 10, topics: { plan: 6, food: 3, none: 1 }, ids: { 'jabal-al-qarah': 4 } }, { n: 5, topics: { plan: 2 }, ids: {} }],
    convs: [{ lang: 'ar', planned: true, gaps: ['سعر التذكرة'] }, { lang: 'ar', planned: false, gaps: ['سعر التذكرة', 'مواعيد المتحف'], ext: true }, { lang: 'en', planned: true, gaps: [] }, { lang: 'de', planned: false, gaps: [] }],
  })
  ok(r.data.conversations === 4 && r.data.messages === 15 && r.data.plannedPct === 50 && r.data.topics[0][0] === 'plan' && r.data.topics[0][1] === 8 && r.data.gaps[0][0] === 'سعر التذكرة' && r.data.gaps[0][1] === 2 && r.data.spend.pct === 13, 'the weekly report counts conversations, plans, topics, gaps and spend')
  ok(/50%/.test(r.text) && /12\.50/.test(r.text) && /فجوات المحتوى/.test(r.text), 'the report text is readable Arabic with the figures')
}

if (real) {
  console.log('\n[8] the real knowledge card')
  const atts = real.entries.filter((e) => e.kind === 'attraction')
  ok(atts.length > 40 && atts.every((e) => Array.isArray(e.ll) && e.ll.length === 2 && e.fav), 'every attraction carries site coordinates and its saved-list key')
  ok(real.entries.filter((e) => e.kind === 'dining' && e.pid).length >= 10, 'restaurants with a known place id are routable')
  ok(real.entries.some((e) => e.id === 'emergency/numbers'), 'the emergency page the prompt refers to exists in the card')
}

console.log(`\n${failures.length ? '✗' : '✓'} ${passed} passed, ${failures.length} failed`)
process.exit(failures.length ? 1 : 0)
