// Trip board of the concierge — loaded on demand (dynamic import from Advisor.astro the first time the panel
// opens), so nothing here weighs on the first page load. It draws the plan the advisor function sends, lets the
// visitor delete and reorder stops, and produces the outputs: print / PDF view, share link, WhatsApp, calendar
// file, and saving the plan's attractions into the saved-places list.
//
// State lives in the visitor's browser only: localStorage `va-trip` = { lang, plan, edited }. Whoever writes it
// dispatches `va-trip-change`; the chat script reads it for the next request, so the advisor always sees the
// board as it is (manual edits included). All DOM is built with createElement/textContent: plan text coming
// from the model, from a share link or from Google is never parsed as HTML.
// The stylesheet travels inside this chunk and is injected on mount: a plain CSS import would be inlined into
// every page by the build (inlineStylesheets: 'always'), which is the opposite of loading on demand.
import boardCss from '../styles/trip-board.css?inline';

type Leg = { m: number; s: number };
type Stop = {
  ref: string; kind: 'site' | 'ext' | 'break'; name: string; start: string; mins: number; note?: string; leg?: Leg;
  href?: string; type?: string; img?: string; ll?: [number, number]; pid?: string; fav?: string; book?: string; area?: string; gmaps?: string;
};
type Day = { label: string; sig: string; stops: Stop[] };
export type Plan = { v: 1; title: string; prefs: string; date: string; days: Day[]; google: boolean };
type Saved = { lang: string; plan: Plan; edited: boolean };
type Opts = { lang: string; endpoint: string; home: string; myTrip: string; dir: string };
export type Board = { show(v: boolean): void; openShared(code: string): Promise<void>; hasPlan(): boolean };

export const TRIP_KEY = 'va-trip';
const EMPTY: Plan = { v: 1, title: '', prefs: '', date: '', days: [], google: false };
const w = window as unknown as { VAPlan?: { get(): string[]; save(a: string[]): void }; VATrack?: (n: string, p?: Record<string, unknown>) => void };

export function readTrip(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(TRIP_KEY) || 'null');
    return v && typeof v === 'object' && v.plan && Array.isArray(v.plan.days) ? (v as Saved) : null;
  } catch { return null; }
}
export function writeTrip(s: Saved | null) {
  try { if (s) localStorage.setItem(TRIP_KEY, JSON.stringify(s)); else localStorage.removeItem(TRIP_KEY); } catch { /* storage disabled */ }
  document.dispatchEvent(new CustomEvent('va-trip-change'));
}

const SVG = 'http://www.w3.org/2000/svg';
function icon(d: string, size = 18): SVGSVGElement {
  const s = document.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', String(size)); s.setAttribute('height', String(size));
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
  for (const part of d.split('|')) { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', part); s.appendChild(p); }
  return s;
}
const IC = {
  up: 'M12 19V5|M5 12l7-7 7 7', down: 'M12 5v14|M19 12l-7 7-7-7', x: 'M6 6l12 12|M18 6L6 18',
  ext: 'M14 4h6v6|M20 4l-9 9|M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  car: 'M5 16h14|M6 16l1.5-5h9L18 16|M7 19v-3|M17 19v-3',
};

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
// decimal comma where the language writes one; digits stay Latin in every language
const km = (m: number) => { const v = (m / 1000).toFixed(1); return /^(de|ru|tr|fr)(-|$)/.test(document.documentElement.lang) ? v.replace('.', ',') : v; };
const minutes = (s: number) => Math.max(1, Math.round(s / 60));
const places = (d: Day) => d.stops.filter((s) => s.kind !== 'break');

function extLink(href: string, text: string, label: string): HTMLAnchorElement {
  const a = el('a', 'trip-ext', text);
  a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow';
  a.appendChild(icon(IC.ext, 14));
  const sr = el('span', 'trip-sr', ` (${label})`); a.appendChild(sr);
  return a;
}

// ── Google Maps links (no key, no API): an embedded directions frame and a deep link ──
const point = (s: Stop) => (s.ll ? `${s.ll[0]},${s.ll[1]}` : `${s.name}, Al-Ahsa, Saudi Arabia`);
function embedUrl(d: Day, lang: string): string {
  const p = places(d).map(point);
  const base = `https://www.google.com/maps?output=embed&hl=${encodeURIComponent(lang)}`;
  if (p.length === 1) return `${base}&q=${encodeURIComponent(p[0])}&z=14`;
  return `${base}&saddr=${encodeURIComponent(p[0])}&daddr=${p.slice(1).map(encodeURIComponent).join('+to:')}`;
}
function dirUrl(d: Day): string {
  const ps = places(d);
  const q = new URLSearchParams({ api: '1', travelmode: 'driving', origin: point(ps[0]), destination: point(ps[ps.length - 1]) });
  if (!ps[0].ll && ps[0].pid) q.set('origin_place_id', ps[0].pid);
  const last = ps[ps.length - 1];
  if (!last.ll && last.pid) q.set('destination_place_id', last.pid);
  const mid = ps.slice(1, -1);
  if (mid.length) q.set('waypoints', mid.map(point).join('|'));
  return `https://www.google.com/maps/dir/?${q}`;
}

// ── Share link: the plan itself travels in the URL fragment (never sent to a server by the link) ──
type Packed = { v: 1; t: string; d: string; days: { l: string; s: [string, string, number, string, string][] }[] };
function pack(plan: Plan): string {
  const p: Packed = { v: 1, t: plan.title, d: plan.date, days: plan.days.map((d) => ({ l: d.label, s: d.stops.map((s) => [s.ref, s.start, s.mins, s.note || '', s.kind === 'site' ? '' : s.name]) })) };
  const bytes = new TextEncoder().encode(JSON.stringify(p));
  let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unpack(code: string): unknown {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as Packed;
    if (!p || !Array.isArray(p.days)) return null;
    return {
      title: String(p.t || ''), date: String(p.d || ''),
      days: p.days.slice(0, 7).map((d) => ({ label: String(d?.l || ''), stops: (Array.isArray(d?.s) ? d.s : []).slice(0, 10).map((s) => ({ ref: String(s[0]), start: String(s[1]), minutes: Number(s[2]), note: String(s[3] || ''), name: String(s[4] || '') })) })),
    };
  } catch { return null; }
}

// ── Calendar file: one event per stop, in Al-Ahsa time (UTC+3, no daylight saving) written as UTC ──
function icsOf(plan: Plan, host: string): string {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//visit-alahsa.com//trip//EN', 'CALSCALE:GREGORIAN'];
  const [y, mo, da] = plan.date.split('-').map(Number);
  plan.days.forEach((day, di) => {
    day.stops.forEach((s, si) => {
      const [h, mi] = s.start.split(':').map(Number);
      const start = new Date(Date.UTC(y, mo - 1, da + di, h - 3, mi));
      const end = new Date(start.getTime() + s.mins * 60000);
      out.push('BEGIN:VEVENT', `UID:${plan.date}-${di}-${si}@${host}`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${esc(s.name)}`);
      const desc = [s.note || '', s.href ? `https://${host}${s.href}` : s.gmaps || ''].filter(Boolean).join('\n');
      if (desc) out.push(`DESCRIPTION:${esc(desc)}`);
      if (s.kind !== 'break') out.push(`LOCATION:${esc(`${s.name}, Al-Ahsa`)}`);
      out.push('END:VEVENT');
    });
  });
  out.push('END:VCALENDAR');
  return out.join('\r\n');
}

export async function mountBoard(root: HTMLElement, o: Opts): Promise<Board> {
  const host = root.querySelector<HTMLElement>('.adv-board')!;
  if (!document.getElementById('va-trip-css')) {
    const st = document.createElement('style');
    st.id = 'va-trip-css';
    st.textContent = boardCss;
    document.head.appendChild(st);
  }
  let T: Record<string, string> = {};
  try { T = await (await fetch(`/data/concierge-i18n/${o.lang}.json`)).json(); } catch { /* labels stay empty; icons carry the controls */ }
  const t = (k: string, vars: Record<string, string | number> = {}) => fill(T[k] || '', vars);

  let saved = readTrip();
  let dayIx = 0;
  let mapOn = false;
  let shared: Plan | null = null;
  let version = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const plan = () => shared ?? saved?.plan ?? EMPTY;
  const hasStops = (p: Plan) => p.days.some((d) => d.stops.length > 0);

  const live = el('p', 'trip-sr'); live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
  const say = (s: string) => { live.textContent = ''; if (s) setTimeout(() => { live.textContent = s; }, 30); };

  async function resolve(raw: unknown): Promise<Plan | null> {
    try {
      const res = await fetch(o.endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'plan', lang: o.lang, plan: raw }) });
      if (!res.ok) return null;
      const j = await res.json();
      return j?.plan && Array.isArray(j.plan.days) ? (j.plan as Plan) : null;
    } catch { return null; }
  }

  // A manual edit: stored at once (the advisor sees it with the next message), then the day's driving legs are
  // refreshed from the server a moment later. A newer edit cancels an older refresh.
  function edited() {
    if (!saved) return;
    saved.edited = true; writeTrip(saved); render();
    const mine = ++version;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const fresh = await resolve(saved!.plan);
      if (fresh && mine === version && saved) { saved = { lang: o.lang, plan: fresh, edited: true }; writeTrip(saved); render(); }
    }, 700);
  }

  const seq = (stops: Stop[]) => stops.filter((s) => s.kind !== 'break').map((s) => s.ref).join('>');
  function move(i: number, by: number) {
    const stops = saved!.plan.days[dayIx].stops; const j = i + by;
    if (j < 0 || j >= stops.length) return;
    // the two stops swap places and keep the time slots in order
    const a = stops[i], b = stops[j];
    const before = seq(stops);
    [a.start, b.start] = [b.start, a.start];
    stops[i] = b; stops[j] = a;
    // moving a break does not change the drive: the legs stay, and the server reuses them instead of routing again
    if (seq(stops) !== before) for (const s of stops) delete s.leg;
    edited(); say(t('trip.updating'));
    host.querySelectorAll<HTMLButtonElement>(`[data-move="${j}:${by}"]`)[0]?.focus();
  }
  function remove(i: number) {
    const day = saved!.plan.days[dayIx];
    const before = seq(day.stops);
    day.stops.splice(i, 1);
    if (seq(day.stops) !== before) for (const s of day.stops) delete s.leg;
    if (!day.stops.length && saved!.plan.days.length > 1) { saved!.plan.days.splice(dayIx, 1); dayIx = Math.max(0, dayIx - 1); }
    edited(); say(t('trip.updating'));
  }

  function stopItem(s: Stop, i: number, n: number, num: number, editable: boolean): HTMLLIElement {
    const li = el('li', `trip-stop trip-stop--${s.kind}`);
    if (s.leg) {
      const leg = el('p', 'trip-leg');
      leg.appendChild(icon(IC.car, 14));
      leg.appendChild(el('span', '', t('trip.leg', { km: km(s.leg.m), min: minutes(s.leg.s) })));
      li.appendChild(leg);
    }
    const row = el('div', 'trip-row');
    const badge = el('span', 'trip-num', s.kind === 'break' ? '' : String(num)); badge.setAttribute('aria-hidden', 'true');
    row.appendChild(badge);
    const main = el('div', 'trip-main');
    const head = el('p', 'trip-head');
    head.appendChild(el('time', 'trip-time', s.start));
    if (s.kind === 'site' && s.href) { const a = el('a', 'trip-name', s.name); a.href = s.href; head.appendChild(a); }
    else head.appendChild(el('span', 'trip-name', s.name));
    main.appendChild(head);
    const meta = el('p', 'trip-meta', t('trip.mins', { n: s.mins }) + (s.area ? ` · ${s.area}` : ''));
    main.appendChild(meta);
    if (s.note) main.appendChild(el('p', 'trip-note', s.note));
    if (s.kind === 'ext' && s.gmaps) {
      const p = el('p', 'trip-links');
      p.appendChild(el('span', 'trip-tag', t('advisor.ext')));
      p.appendChild(extLink(s.gmaps, 'Google Maps', t('advisor.extLink')));
      main.appendChild(p);
    } else if (s.book) {
      const p = el('p', 'trip-links'); p.appendChild(extLink(s.book, t('trip.book'), t('advisor.extLink'))); main.appendChild(p);
    }
    row.appendChild(main);
    if (editable) {
      const tools = el('div', 'trip-tools');
      const btn = (cls: string, d: string, label: string, fn: () => void, off = false, key = '') => {
        const b = el('button', `trip-btn ${cls}`); b.type = 'button'; b.setAttribute('aria-label', `${label}: ${s.name}`); b.title = label;
        if (key) b.dataset.move = key;
        b.disabled = off; b.appendChild(icon(d, 16)); b.addEventListener('click', fn); tools.appendChild(b);
      };
      btn('', IC.up, t('trip.up'), () => move(i, -1), i === 0, `${i}:-1`);
      btn('', IC.down, t('trip.down'), () => move(i, 1), i === n - 1, `${i}:1`);
      btn('trip-btn--del', IC.x, t('trip.remove'), () => remove(i));
      row.appendChild(tools);
    }
    li.appendChild(row);
    return li;
  }

  function dayList(d: Day, editable: boolean): HTMLOListElement {
    const ol = el('ol', 'trip-list');
    let num = 0;
    d.stops.forEach((s, i) => { if (s.kind !== 'break') num++; ol.appendChild(stopItem(s, i, d.stops.length, num, editable)); });
    return ol;
  }

  function totals(d: Day): string {
    const legs = d.stops.filter((s) => s.leg).map((s) => s.leg!);
    const parts = [t('trip.stops', { n: places(d).length })];
    if (legs.length) parts.push(t('trip.drive', { km: km(legs.reduce((a, l) => a + l.m, 0)), min: minutes(legs.reduce((a, l) => a + l.s, 0)) }));
    return parts.join(' · ');
  }

  function action(label: string, fn: () => void): HTMLButtonElement {
    const b = el('button', 'trip-act', label); b.type = 'button'; b.addEventListener('click', fn); return b;
  }

  function shareUrl(): string { return `${location.origin}${o.home}#trip=${pack(plan())}`; }
  function shareText(): string {
    const p = plan();
    const lines = [p.title];
    p.days.forEach((d, i) => { lines.push('', d.label || t('trip.day', { n: i + 1 })); for (const s of d.stops) lines.push(`${s.start} ${s.name}`); });
    lines.push('', shareUrl());
    return lines.join('\n');
  }

  function printView() {
    document.getElementById('va-trip-print')?.remove();
    const p = plan();
    const box = el('div'); box.id = 'va-trip-print'; box.dir = o.dir; box.lang = document.documentElement.lang;
    const hd = el('header', 'tp-hd');
    const logo = el('img'); logo.src = '/img/brand/bulbul-head-64.png'; logo.alt = ''; logo.width = 40; logo.height = 40; hd.appendChild(logo);
    const hw = el('div'); hw.appendChild(el('p', 'tp-brand', t('site.brand'))); hw.appendChild(el('h1', 'tp-title', p.title || t('trip.title'))); hd.appendChild(hw);
    box.appendChild(hd);
    if (p.date) box.appendChild(el('p', 'tp-date', `${t('trip.date')}: ${p.date}`));
    p.days.forEach((d, i) => {
      const sec = el('section', 'tp-day');
      sec.appendChild(el('h2', '', d.label ? `${t('trip.day', { n: i + 1 })} · ${d.label}` : t('trip.day', { n: i + 1 })));
      sec.appendChild(el('p', 'tp-tot', totals(d)));
      sec.appendChild(dayList(d, false));
      box.appendChild(sec);
    });
    const ft = el('footer', 'tp-ft');
    if (p.google) ft.appendChild(el('p', '', t('trip.google')));
    if (p.days.some((d) => d.stops.some((s) => s.kind === 'ext'))) ft.appendChild(el('p', '', t('trip.verify')));
    ft.appendChild(el('p', 'tp-url', location.host));
    box.appendChild(ft);
    // site links print with their address
    box.querySelectorAll<HTMLAnchorElement>('a.trip-name').forEach((a) => { let u = a.href;
      try { u = decodeURI(u); } catch { /* keep the encoded form */ }
      a.dataset.url = u.replace(/^https?:\/\//, ''); });
    document.body.appendChild(box);
    document.body.classList.add('va-trip-print');
    const done = () => { document.body.classList.remove('va-trip-print'); box.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    w.VATrack?.('trip_output', { kind: 'print', lang: o.lang });
    window.print();
  }

  function render() {
    const p = plan();
    const head = el('header', 'trip-hd');
    const grip = el('button', 'trip-grip'); grip.type = 'button';
    grip.setAttribute('aria-expanded', String(root.dataset.board === 'open'));
    grip.setAttribute('aria-controls', 'trip-body');
    grip.appendChild(el('span', 'trip-grip-bar'));
    const h = el('h2', 'trip-title', p.title || t('trip.title')); h.id = 'trip-title';
    grip.appendChild(h);
    if (hasStops(p)) grip.appendChild(el('span', 'trip-sum', totals(p.days[Math.min(dayIx, p.days.length - 1)])));
    grip.addEventListener('click', () => { if (!dragged) api.show(root.dataset.board !== 'open'); });
    head.appendChild(grip);
    const close = el('button', 'trip-close'); close.type = 'button'; close.setAttribute('aria-label', t('advisor.close')); close.appendChild(icon(IC.x)); close.addEventListener('click', () => api.show(false));
    head.appendChild(close);

    const body = el('div', 'trip-body'); body.id = 'trip-body';
    body.appendChild(live);

    if (shared) {
      const note = el('div', 'trip-banner');
      note.appendChild(el('p', '', t('trip.shared')));
      note.appendChild(action(t('trip.useShared'), () => { saved = { lang: o.lang, plan: shared!, edited: true }; shared = null; dayIx = 0; writeTrip(saved); render(); }));
      if (saved && hasStops(saved.plan)) note.appendChild(action(t('trip.keepMine'), () => { shared = null; dayIx = 0; render(); }));
      body.appendChild(note);
    }

    if (!hasStops(p)) {
      body.appendChild(el('p', 'trip-empty', t('trip.empty')));
    } else {
      dayIx = Math.min(dayIx, p.days.length - 1);
      if (p.days.length > 1) {
        const tabs = el('div', 'trip-tabs'); tabs.setAttribute('role', 'tablist');
        p.days.forEach((d, i) => {
          const b = el('button', 'trip-tab', t('trip.day', { n: i + 1 })); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === dayIx));
          if (d.label) b.title = d.label;
          b.addEventListener('click', () => { dayIx = i; mapOn = false; render(); host.querySelector<HTMLElement>('.trip-tab[aria-selected="true"]')?.focus(); });
          tabs.appendChild(b);
        });
        body.appendChild(tabs);
      }
      const d = p.days[dayIx];
      const dh = el('div', 'trip-dayhd');
      if (d.label) dh.appendChild(el('h3', 'trip-daylabel', d.label));
      dh.appendChild(el('p', 'trip-tot', totals(d)));
      body.appendChild(dh);
      body.appendChild(dayList(d, !shared));

      if (places(d).length) {
        const mapBox = el('div', 'trip-map');
        const row = el('div', 'trip-maprow');
        row.appendChild(action(t(mapOn ? 'trip.mapHide' : 'trip.map'), () => { mapOn = !mapOn; render(); if (mapOn) w.VATrack?.('trip_output', { kind: 'map', lang: o.lang }); }));
        if (places(d).length > 1) row.appendChild(extLink(dirUrl(d), t('trip.gmaps'), t('advisor.extLink')));
        mapBox.appendChild(row);
        if (mapOn) {
          const f = el('iframe', 'trip-frame'); f.src = embedUrl(d, o.lang); f.loading = 'lazy'; f.title = t('trip.map');
          f.referrerPolicy = 'no-referrer-when-downgrade'; f.setAttribute('allowfullscreen', '');
          mapBox.appendChild(f);
        }
        body.appendChild(mapBox);
      }
      if (p.google) body.appendChild(el('p', 'trip-fine', t('trip.google')));
      if (p.days.some((x) => x.stops.some((s) => s.kind === 'ext'))) body.appendChild(el('p', 'trip-fine', t('trip.verify')));

      if (!shared) {
        const out = el('div', 'trip-out');
        const dateRow = el('label', 'trip-date'); dateRow.appendChild(el('span', '', t('trip.date')));
        const di = el('input'); di.type = 'date'; di.value = p.date || '';
        di.addEventListener('change', () => { if (!saved) return; saved.plan.date = /^\d{4}-\d{2}-\d{2}$/.test(di.value) ? di.value : ''; saved.edited = true; writeTrip(saved); render(); });
        dateRow.appendChild(di); out.appendChild(dateRow);
        const acts = el('div', 'trip-acts');
        acts.appendChild(action(t('trip.pdf'), printView));
        acts.appendChild(action(t('trip.share'), async () => {
          const url = shareUrl();
          try { await navigator.clipboard.writeText(url); say(t('trip.copied')); flash(t('trip.copied')); } catch { window.prompt(t('trip.share'), url); }
          w.VATrack?.('trip_output', { kind: 'share', lang: o.lang });
        }));
        const wa = extLink(`https://wa.me/?text=${encodeURIComponent(shareText())}`, t('trip.wa'), t('advisor.extLink')); wa.classList.add('trip-act');
        wa.addEventListener('click', () => w.VATrack?.('trip_output', { kind: 'whatsapp', lang: o.lang }));
        acts.appendChild(wa);
        const cal = action(t('trip.ics'), () => {
          const blob = new Blob([icsOf(plan(), location.host)], { type: 'text/calendar;charset=utf-8' });
          const a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'al-ahsa-trip.ics'; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
          w.VATrack?.('trip_output', { kind: 'calendar', lang: o.lang });
        });
        if (!p.date) { cal.disabled = true; cal.title = t('trip.date'); }
        acts.appendChild(cal);
        const favs = [...new Set(p.days.flatMap((x) => x.stops).filter((s) => s.fav).map((s) => s.fav!))];
        if (favs.length && w.VAPlan) {
          acts.appendChild(action(t('trip.save'), () => {
            const cur = w.VAPlan!.get(); const add = favs.filter((f) => !cur.includes(f));
            w.VAPlan!.save([...cur, ...add]);
            say(t('trip.saved', { n: favs.length })); flash(t('trip.saved', { n: favs.length }));
            w.VATrack?.('trip_output', { kind: 'save', lang: o.lang });
          }));
        }
        out.appendChild(acts);
        const foot = el('p', 'trip-fine', t('trip.stored'));
        if (o.myTrip) { foot.appendChild(document.createTextNode(' ')); const a = el('a', '', t('trip.myTrip')); a.href = o.myTrip; foot.appendChild(a); }
        out.appendChild(foot);
        const clr = el('button', 'trip-clear', t('trip.clear')); clr.type = 'button';
        clr.addEventListener('click', () => { if (window.confirm(t('trip.clearAsk'))) { saved = null; writeTrip(null); dayIx = 0; mapOn = false; render(); } });
        out.appendChild(clr);
        body.appendChild(out);
      }
    }
    host.replaceChildren(head, body);
    host.setAttribute('aria-labelledby', 'trip-title');
    root.classList.toggle('has-plan', hasStops(p));
    wireDrag(grip);
  }

  function flash(text: string) {
    const f = el('p', 'trip-flash', text);
    host.appendChild(f);
    setTimeout(() => f.remove(), 2400);
  }

  // Bottom sheet on narrow screens: the header is the handle. A drag follows the finger and snaps open or
  // closed on release; a tap (or Enter / Space) toggles, so the sheet never depends on dragging.
  let dragged = false;
  function wireDrag(grip: HTMLElement) {
    let y0 = 0; let h0 = 0; let active = false;
    grip.addEventListener('pointerdown', (e) => {
      if (!window.matchMedia('(max-width: 899px)').matches) return;
      active = true; dragged = false; y0 = e.clientY; h0 = host.getBoundingClientRect().height;
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', (e) => {
      if (!active) return;
      const dy = y0 - e.clientY;
      if (Math.abs(dy) > 6) dragged = true;
      if (dragged) { host.style.blockSize = `${Math.max(56, Math.min(window.innerHeight * 0.92, h0 + dy))}px`; host.classList.add('is-dragging'); }
    });
    const end = (e: PointerEvent) => {
      if (!active) return;
      active = false; host.classList.remove('is-dragging');
      if (dragged) {
        const h = host.getBoundingClientRect().height; host.style.blockSize = '';
        api.show(h > window.innerHeight * 0.3);
        setTimeout(() => { dragged = false; }, 0);
      }
      try { grip.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    };
    grip.addEventListener('pointerup', end); grip.addEventListener('pointercancel', end);
  }

  const api: Board = {
    show(v: boolean) {
      root.dataset.board = v ? 'open' : 'closed';
      host.querySelector('.trip-grip')?.setAttribute('aria-expanded', String(v));
      root.querySelector('.adv-board-btn')?.setAttribute('aria-expanded', String(v));
    },
    async openShared(code: string) {
      const raw = unpack(code);
      const fresh = raw ? await resolve(raw) : null;
      if (!fresh || !hasStops(fresh)) return;
      if (saved && hasStops(saved.plan)) shared = fresh;
      else { saved = { lang: o.lang, plan: fresh, edited: true }; writeTrip(saved); }
      dayIx = 0; render(); api.show(true);
    },
    hasPlan: () => hasStops(plan()),
  };

  // The chat (or another tab) wrote a new plan: redraw, unless the write was our own
  document.addEventListener('va-trip-change', () => {
    const now = readTrip();
    if (JSON.stringify(now?.plan) === JSON.stringify(saved?.plan)) { saved = now ?? saved; return; }
    saved = now; version++; clearTimeout(timer); render();
    if (now && hasStops(now.plan) && !now.edited) say(t('trip.title'));
  });

  host.hidden = false;
  render();
  // a plan saved while browsing in another language is re-read in this one (names and links follow the page language)
  if (saved && saved.lang !== o.lang && hasStops(saved.plan)) {
    const fresh = await resolve(saved.plan);
    if (fresh) { saved = { lang: o.lang, plan: fresh, edited: saved.edited }; writeTrip(saved); render(); }
  }
  return api;
}
