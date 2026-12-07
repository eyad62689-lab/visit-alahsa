// Phase 3, guides and data: writes the reviewed French text of the 14 data/section batches into the site sources,
// so that the French guide pages build (trails, events, fruits, UNESCO, visas, transport, emergency, online stores,
// farmers' markets, travel tools, Al-Asfar wildlife, restaurants and cafés, stay, attractions/leisure index).
// Re-runnable: generated files are rewritten whole, and every block written into an existing file sits in a
// marker-delimited region (`@fr-apply:begin/end <id>`) or replaces a single fr entry found by its neighbours, so a
// run on unchanged inputs changes nothing.
//
//   node fr-translation/output/phase-3/apply-data.mjs          write
//   node fr-translation/output/phase-3/apply-data.mjs --check  exit 1 if any file would change
//
// No argument is a path: the sources are fixed below, relative to this file.
// Inputs: phase-3/<batch>/fr.rev.json (reviewed text; keys and order of ar.json), each value through normalizeFr.
// Every Arabic source value is compared with the current source before anything is written (a stale batch stops
// the run). The ui:* keys of ui-sections are written by apply-attractions.mjs; this script owns the rest.
// Wording that is not in a fr.rev.json is limited to: the counted-noun forms and list joiners given by the
// reviews/notes of each batch (NOTE_TEXT below, each with its source), the two share-menu keys of the manager's
// brief (BRIEF_UI), four ruled ui keys (RULED_UI, each tied to its Arabic value), and number/time/date formatting done by Intl or by the fixed rules in frTime/frDecimal.
import './_extract/ts-loader.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readQuoted, readTemplate } from './_extract/lib.mjs';
import { viewEntries } from './_extract/views.mjs';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const { normalizeFr, NBSP } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);
const imp = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);
const AR_LETTER = /[ء-ي]/u;
const AR_TEXT = /[ء-ي،؛؟]/u;
const q = (s) => JSON.stringify(s);
const count = (s, a) => s.split(a).length - 1;

// ───────────── inputs ─────────────
const BATCHES = ['data-fruits', 'data-events', 'data-trails', 'data-unesco', 'data-visa', 'data-transport', 'data-emergency',
  'data-stores', 'data-markets-tools', 'data-wildlife', 'dining-a', 'dining-b', 'stay', 'ui-sections'];
const V = new Map(); // key -> { value, batch }
const AR = new Map(); // key -> Arabic source value recorded in ar.json
// batch -> the text as placed (normalizeFr), written as <batch>/final.json for the translation memory (tools/fr-tm-add.mjs)
const FINALS = new Map();
let normalized = 0;
for (const b of BATCHES) {
  const ar = JSON.parse(fs.readFileSync(path.join(HERE, b, 'ar.json'), 'utf8'));
  const rev = JSON.parse(fs.readFileSync(path.join(HERE, b, 'fr.rev.json'), 'utf8'));
  if (Object.keys(ar).join('\n') !== Object.keys(rev).join('\n')) throw new Error(`${b}: fr.rev.json keys differ from ar.json`);
  for (const [k, raw] of Object.entries(rev)) {
    if (typeof raw !== 'string' || !raw.trim()) throw new Error(`${b}: ${k} empty or not a string`);
    const value = normalizeFr(raw);
    if (value !== raw) normalized++;
    const prev = V.get(k);
    if (prev && prev.value !== value) throw new Error(`${k}: different values in ${prev.batch} and ${b}`);
    V.set(k, { value, batch: b });
    AR.set(k, ar[k]);
    (FINALS.get(b) ?? FINALS.set(b, {}).get(b))[k] = value;
  }
}
const used = new Set();
const has = (k) => V.has(k);
const get = (k) => {
  const e = V.get(k);
  if (!e) throw new Error(`missing key: ${k}`);
  used.add(k);
  return e.value;
};
const keysOf = (prefix) => [...V.keys()].filter((k) => k.startsWith(prefix));

// French text not carried by a fr.rev.json, each from the batch's own review or notes (quoted there verbatim)
const NOTE_TEXT = {
  // data-fruits/review.md «لوكيل التكامل» 1: `1 fruit` / `n fruits`
  fruit: ['fruit', 'fruits'],
  // data-events/notes.md (هـ): {count} = `un événement annuel` / `N événements annuels`; {examples} = `, dont « A » et « B »`;
  // {oneOff} = `, ainsi que les événements temporaires annoncés`
  annualEvent: ['événement annuel', 'événements annuels'],
  // the adjective of `un événement {x1}` (EventsView@evAr) for a single event: `un événement annuel`
  annualAdj: 'annuel',
  examplesLead: ', dont ',
  oneOff: ', ainsi que les événements temporaires annoncés',
  // ui-sections/notes.md and review.md: {x1} `12 lieux`
  place: ['lieu', 'lieux'],
  // stay/review.md: {x1} `13 adresses`; dining-a notes: the venues are «adresses» too
  address: ['adresse', 'adresses'],
  // data-trails/review.md §2 and notes: `{n} itinéraires suggérés`, `{durations}` = `<n> pour une demi-journée`…
  // data-markets-tools notes (heroLead): `{x1}` = `<n> marchés`
  market: ['marché', 'marchés'],
  // dining-a: singular forms = DiningDetailView.kindLabel (Restaurant / Café / Boulangerie), plurals =
  // DiningView.kindRestaurants / kindCafes / kindBakeries; notes «{x3} = N boulangeries»
  restaurant: ['restaurant', 'restaurants'],
  cafe: ['café', 'cafés'],
  bakery: ['boulangerie', 'boulangeries'],
  // dining-a/review.md on DiningView@hofufFaq.a: {x1} = `N quartiers`/`emplacements` (the «Emplacement» menu)
  emplacement: ['emplacement', 'emplacements'],
  // stay/notes.md: {x2} like `1 hôtel patrimonial, 1 hôtel et 11 chalets`; plurals as in StayView.faqs.0.q
  // («hôtels patrimoniaux») and faqs.2.a («chalets»)
  heritageInn: ['hôtel patrimonial', 'hôtels patrimoniaux'],
  hotel: ['hôtel', 'hôtels'],
  chalet: ['chalet', 'chalets'],
  // the manager's brief for this integration: French lists end with ` et `, no serial comma
  and: ' et ',
};
const BRIEF_UI = {
  // the manager's brief for this integration (C88 holds them): Arabic «انسخ رابط المشاركة» / «نُسخ الرابط ✓»
  'plan.copy': 'Copier le lien de partage',
  'plan.copied': 'Lien copié ✓',
};
// Ruled wording for ui keys the French pages showed in English (directions link, page-updated label, footer);
// written only while the Arabic value is still the one the ruling was made on. blog.updated is followed by
// a space and the fr-FR date («Mis à jour le 6 décembre 2026»).
const RULED_UI = {
  'plan.route': { ar: 'افتح المسار في خرائط قوقل', fr: 'Ouvrir l’itinéraire dans Google Maps' },
  'blog.updated': { ar: 'حُدّث في', fr: 'Mis à jour le' },
  'crumb.blog': { ar: 'المدونة', fr: 'Blog' },
  'cat.nature.t': { ar: 'الطبيعة', fr: 'Nature' },
};

// ───────────── file helpers (CRLF kept per file) ─────────────
const files = new Map();
const rd = (rel) => {
  if (!files.has(rel)) {
    const abs = path.join(REPO, rel);
    const raw = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
    files.set(rel, { raw, crlf: raw ? raw.includes('\r\n') : false, s: raw ? raw.replace(/\r\n/g, '\n') : '' });
  }
  return files.get(rel);
};
/** Whole generated file (LF). */
const gen = (rel, text) => { const o = rd(rel); o.s = text; o.crlf = false; };
const once = (o, a, label) => { const n = count(o.s, a); if (n !== 1) throw new Error(`${label}: anchor found ${n}x: ${a.slice(0, 80)}`); return o.s.indexOf(a); };
/** Replace the body between `<c> @fr-apply:begin <id>` and `<c> @fr-apply:end <id>`; if absent, insert the region
 *  before `where` (a string that must occur once) or at the index returned by `where(text)`. */
function region(rel, id, body, where, { indent = '', c = '//' } = {}) {
  const o = rd(rel);
  const begin = `${indent}${c} @fr-apply:begin ${id}\n`;
  const end = `${indent}${c} @fr-apply:end ${id}\n`;
  const block = begin + body + end;
  const b = count(o.s, begin), e = count(o.s, end);
  if (b === 1 && e === 1) {
    const i = o.s.indexOf(begin), j = o.s.indexOf(end) + end.length;
    if (j < i) throw new Error(`${rel}: region ${id} markers out of order`);
    o.s = o.s.slice(0, i) + block + o.s.slice(j);
  } else if (b === 0 && e === 0) {
    const at = typeof where === 'function' ? where(o.s) : once(o, where, `${rel} ${id}`);
    if (!(at >= 0)) throw new Error(`${rel}: region ${id}: no insertion point`);
    o.s = o.s.slice(0, at) + block + o.s.slice(at);
  } else throw new Error(`${rel}: region ${id} markers ${b}/${e}`);
}
/** Replace `from` by `to` once; a no-op when `to` is already there (re-run; `to` may contain `from`). */
function edit(rel, from, to) {
  const o = rd(rel);
  if (count(o.s, to) === 1) return;
  once(o, from, rel);
  o.s = o.s.replace(from, () => to);
}
/** Put a marker line `// @apply-<what>` entry once (registration lists of the *-i18n.ts files). */
function addBefore(rel, marker, line) {
  const o = rd(rel);
  if (o.s.includes(line)) return;
  const i = once(o, marker, rel);
  o.s = o.s.slice(0, i) + line + o.s.slice(i);
}

// ───────────── shared formatting ─────────────
/** `14:00` -> `14 h`, `09:30` -> `9 h 30` (French clock time, no leading zero). */
const frTime = (s) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(s);
  if (!m) return null;
  return `${Number(m[1])}${NBSP}h${m[2] === '00' ? '' : `${NBSP}${m[2]}`}`;
};
/** `2.1` -> `2,1` */
const frDecimal = (s) => (/^\d+\.\d+$/.test(s) ? s.replace('.', ',') : null);
const FR_DATE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** `2026-11-18` -> `18 novembre 2026` */
const frDate = (iso) => FR_DATE.format(new Date(`${iso}T00:00:00Z`));

// French pages that exist after this phase (prefix -> built). An internal link to a page not listed here keeps its
// English counterpart (the phase-2 rule: no link to a French page that is not built).
const ATTRACTIONS_FR = new Set();
for (const f of fs.readdirSync(path.join(REPO, 'src/content/attractions')).filter((x) => x.endsWith('.md'))) {
  const s = fs.readFileSync(path.join(REPO, 'src/content/attractions', f), 'utf8');
  const slug = /^slug_en:\s*(\S+)/m.exec(s)?.[1];
  if (slug && /^body_fr:/m.test(s)) ATTRACTIONS_FR.add(slug.replace(/^["']|["']$/g, ''));
}
const FR_BUILT = new Set(['attractions', 'souqs-parks-farms', 'events', 'fruits', 'restaurants-cafes', 'stay', 'trails', 'unesco',
  'visa-guide', 'getting-around', 'emergency', 'online-stores', 'farmers-markets', 'travel-tools', 'about', 'legal', 'report',
  // built in phase 4 (fr-translation/output/phase-4/apply-food.mjs)
  'food']);
/** An internal English path (`/en/<seg>/…`) in its French form when that page is built in French. */
function frHref(href) {
  if (/^(?:https?:|tel:|mailto:|#)/.test(href)) return href;
  const m = /^\/en\/([^/#]+)\/((?:[^/#]+\/)?)(#.*)?$/.exec(href);
  if (!m) throw new Error(`internal link not in the /en/<section>/ form: ${href}`);
  if (!FR_BUILT.has(m[1])) return href;
  if (m[1] === 'attractions' && m[2] && !ATTRACTIONS_FR.has(m[2].slice(0, -1))) return href;
  return `/fr/${m[1]}/${m[2]}${m[3] ?? ''}`;
}

// ───────────── rich text: `[t](href)`, `[t](page:x)`, `{tel:N}` ─────────────
const RICH_TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\{tel:([^}]+)\}/g;
function parseMd(s) {
  const parts = [];
  let i = 0;
  for (const m of s.matchAll(RICH_TOKEN)) {
    if (m.index > i) parts.push(s.slice(i, m.index));
    if (m[3] !== undefined) parts.push({ tel: m[3] });
    else if (m[2].startsWith('page:')) parts.push({ t: m[1], page: m[2].slice(5) });
    else parts.push({ t: m[1], href: m[2] });
    i = m.index + m[0].length;
  }
  if (i < s.length) parts.push(s.slice(i));
  return parts;
}
const isRich = (a) => Array.isArray(a) && a.some((p) => p && typeof p === 'object' && ('href' in p || 'tel' in p || 'page' in p))
  && a.every((p) => typeof p === 'string' || (p && typeof p === 'object' && ('t' in p || 'tel' in p)));
/** French rich parts: text from the md string, link targets from the English parts in the same order. */
function richFr(md, enParts, label) {
  const fr = parseMd(md);
  const enLinks = enParts.filter((p) => typeof p !== 'string');
  const frLinks = fr.filter((p) => typeof p !== 'string');
  if (enLinks.length !== frLinks.length) throw new Error(`${label}: ${frLinks.length} links in French, ${enLinks.length} in English`);
  let n = 0;
  return fr.map((p) => {
    if (typeof p === 'string') return p;
    const e = enLinks[n++];
    if ('tel' in p) { if (!('tel' in e) || e.tel !== p.tel) throw new Error(`${label}: phone ${p.tel} ≠ ${JSON.stringify(e)}`); return { tel: p.tel }; }
    if ('page' in p) { if (e.page !== p.page) throw new Error(`${label}: page link ${p.page} ≠ ${JSON.stringify(e)}`); return { t: p.t, page: p.page }; }
    if (!('href' in e)) throw new Error(`${label}: link kind differs`);
    return { t: p.t, href: frHref(e.href) };
  });
}

// ───────────── data objects: the English object with every Arabic leaf replaced ─────────────
const isTextAr = (s) => typeof s === 'string' && AR_TEXT.test(s) && !/^(?:\/|https?:)/.test(s);
// link and id fields: the English value (an internal /en/ link becomes its French page where it is built)
const KEEP_EN = new Set(['href', 'id', 'url', 'link', 'linkHref', 'img', 'src']);
/**
 * French object of a data module: walks the Arabic object (the source of the batch keys) beside the English one.
 * A text leaf takes its key `<prefix><path>` (rich arrays joined as one md string); a Latin leaf keeps the Arabic
 * value (numbers, times, brand names), formatted by `plain(path, value)`, except link and id fields, which keep
 * the English value (English official pages for a French reader). Every key read is checked against ar.json.
 */
function frObject(prefix, arObj, enObj, { plain = (p, v) => v, label = prefix } = {}) {
  const walk = (a, e, p) => {
    const key = `${prefix}${p}`;
    if (typeof a === 'string') {
      if (has(key)) { checkAr(key, a); return get(key); }
      if (isTextAr(a)) throw new Error(`${label}: Arabic leaf with no key ${key}`);
      const last = p.split('.').pop();
      if (KEEP_EN.has(last) && typeof e === 'string') return /^\/en\/[^/#]+\//.test(e) ? frHref(e) : e;
      return plain(p, a);
    }
    if (Array.isArray(a)) {
      if (isRich(a) && a.some((x) => typeof x === 'string')) {
        if (!has(key)) throw new Error(`${label}: rich text with no key ${key}`);
        const md = a.map((x) => (typeof x === 'string' ? x : x.tel !== undefined ? `{tel:${x.tel}}` : x.href !== undefined ? `[${x.t}](${x.href})` : `[${x.t}](page:${x.page})`)).join('');
        checkAr(key, md);
        return richFr(get(key), e, key);
      }
      if (!Array.isArray(e) || e.length !== a.length) throw new Error(`${label}: array ${key} differs in English`);
      return a.map((x, i) => walk(x, e[i], p ? `${p}.${i}` : String(i)));
    }
    if (a && typeof a === 'object') {
      if (!e || typeof e !== 'object') throw new Error(`${label}: object ${key} missing in English`);
      const out = {};
      for (const k of Object.keys(e)) if (!(k in a)) throw new Error(`${label}: English-only field ${key}.${k}`);
      for (const [k, v] of Object.entries(a)) out[k] = walk(v, e[k], p ? `${p}.${k}` : k);
      return out;
    }
    if (typeof a === 'function') throw new Error(`${label}: function at ${key} needs a French template`);
    return a;
  };
  return walk(arObj, enObj, '');
}
const staleAr = [];
function checkAr(key, current) {
  const rec = AR.get(key);
  if (rec !== undefined && rec !== current) staleAr.push(key);
}
const genHeader = (batch, what) => `// Generated by fr-translation/output/phase-3/apply-data.mjs from fr-translation/output/phase-3/${batch}/fr.rev.json.
// Do not edit by hand: change the text in the French pipeline and re-run the script.${what ? `\n// ${what}` : ''}\n`;

// ═════════════ 1) generated data files ═════════════
const DATA_UI = []; // [batch, ui key] written into the fr block of ui.ts (section 9)

// ── data-wildlife: src/data/asfar-wildlife.fr.ts + registration ──
{
  const { WILDLIFE_STRINGS } = await imp('src/data/asfar-wildlife.ts');
  const pack = {};
  for (const s of WILDLIFE_STRINGS) {
    const k = `wildlife:${s.key}`;
    if (has(k)) { checkAr(k, s.v.ar); pack[s.key] = get(k); continue; }
    if (isTextAr(s.v.ar)) throw new Error(`wildlife: no French text for ${s.key}`);
    pack[s.key] = s.v.ar; // punctuation-only strings (belts.N.after = '.')
  }
  gen('src/data/asfar-wildlife.fr.ts', `${genHeader('data-wildlife', 'Keys are the paths listed in WILDLIFE_STRINGS (asfar-wildlife.ts).')}export const WILDLIFE_FR: Record<string, string> = ${JSON.stringify(pack, null, 2)};\n`);
  const reg = 'src/data/asfar-wildlife-i18n.ts';
  addBefore(reg, '// @apply-imports', "import { WILDLIFE_FR } from './asfar-wildlife.fr';\n");
  addBefore(reg, '  // @apply-entries', '  fr: WILDLIFE_FR,\n');
}

// ── data-transport: src/data/transport.fr.ts + registration ──
{
  const { PAGE } = await imp('src/data/transport.ts');
  const fr = frObject('transport:', PAGE.ar, PAGE.en, {
    plain: (p, v) => {
      if (p === 'date') return frDate(v);
      if (/\.table\.rows\./.test(p)) return frTime(v) ?? frDecimal(v) ?? v;
      return v;
    },
  });
  gen('src/data/transport.fr.ts', `${genHeader('data-transport')}import type { TransportPage } from './transport';\n\nexport const TRANSPORT_FR: TransportPage = ${JSON.stringify(fr, null, 2)};\n`);
  const reg = 'src/data/transport-i18n.ts';
  addBefore(reg, '// @apply-imports', "import { TRANSPORT_FR } from './transport.fr';\n");
  addBefore(reg, '  // @apply-entries', '  fr: TRANSPORT_FR,\n');
  DATA_UI.push(['data-transport', 'foot.l.transport']);
}

// ── data-emergency: src/data/emergency.fr.ts + registration ──
{
  const { PAGE, PHRASES } = await imp('src/data/emergency.ts');
  const fr = frObject('emergency:', { ...PAGE.ar, phraseGloss: undefined }, { ...PAGE.en, phraseGloss: undefined });
  fr.phraseGloss = PHRASES.map(([a], i) => { checkAr(`emergency:phraseGloss.${i}`, a); return get(`emergency:phraseGloss.${i}`); });
  gen('src/data/emergency.fr.ts', `${genHeader('data-emergency', 'The phrases themselves stay Arabic and English on the page (PHRASES); phraseGloss is their French meaning.')}import type { EmergencyPage } from './emergency';\n\nexport const EMERGENCY_FR: EmergencyPage = ${JSON.stringify(fr, null, 2)};\n`);
  const reg = 'src/data/emergency-i18n.ts';
  addBefore(reg, '// @apply-imports', "import { EMERGENCY_FR } from './emergency.fr';\n");
  addBefore(reg, '  // @apply-entries', '  fr: EMERGENCY_FR,\n');
  DATA_UI.push(['data-emergency', 'foot.l.emergency']);
}

// ── data-visa: src/data/visa-guide.fr.ts + registry, VISA_LANGS and the per-language lines ──
{
  const { VISA_GUIDE } = await imp('src/data/visa-guide.ts');
  const fr = frObject('visa:', VISA_GUIDE.ar, VISA_GUIDE.en);
  gen('src/data/visa-guide.fr.ts', `${genHeader('data-visa', 'Internal links point to the French page where it is built, else to the English one.')}import type { VisaGuideContent } from './visa-guide';\n\nexport const VISA_FR: VisaGuideContent = ${JSON.stringify(fr, null, 2)};\n`);
  const reg = 'src/data/visa-guide.ts';
  addBefore(reg, '// @visa-lang-imports', "import { VISA_FR } from './visa-guide.fr';\n");
  addBefore(reg, '  // @visa-lang-registry', '  fr: VISA_FR,\n');
  const lib = 'src/lib/visa-guide.mjs';
  const o = rd(lib);
  const setLine = (name, value) => {
    const lines = o.s.split('\n');
    const i = lines.findIndex((l) => l.startsWith(`export const ${name} = {`) && l.endsWith('};'));
    if (i < 0) throw new Error(`${lib}: ${name} line`);
    const body = lines[i].slice(`export const ${name} = {`.length, -2).trimEnd().replace(/, fr: (?:'[^']*'|"(?:[^"\\]|\\.)*")$/, '');
    lines[i] = `export const ${name} = {${body}, fr: ${value} };`;
    o.s = lines.join('\n');
  };
  setLine('VISA_GUIDE_ALT', "'/fr/visa-guide/'");
  setLine('VISA_UPDATED_LINE', q(fr.updatedLine));
  setLine('VISA_FEES_LINE', q(fr.feesLine));
  edit(lib, "export const VISA_LANGS = ['ar', 'en', 'zh', 'ru', 'de', 'ur', 'tr'];", "export const VISA_LANGS = ['ar', 'en', 'zh', 'ru', 'de', 'ur', 'tr', 'fr'];");
  DATA_UI.push(['data-visa', 'foot.l.visa']);
}

// ── data-unesco: UNESCO_I18N.fr ──
{
  const { UNESCO_COMPONENTS } = await imp('src/data/unesco-components.ts');
  const view = viewEntries('UnescoComponentsView').entries;
  const page = {};
  for (const f of ['title', 'lead', 'comp', 'area', 'noImg', 'photo', 'via', 'viaUnesco', 'viaCommons', 'srcH', 'src', 'srcBounds', 'srcMaps', 'srcSite', 'seoTitle', 'seoDesc']) {
    const k = `unesco:page.${f}`;
    const e = view.find((x) => x.key === `UnescoComponentsView@C.${f}`);
    if (e) checkAr(k, e.ar.replace('{x1}', f === 'lead' ? '{total}' : '{n}'));
    page[f] = get(k);
  }
  if (!page.lead.includes('{total}') || !page.area.includes('{n}')) throw new Error('unesco: {total}/{n} missing');
  const comps = {};
  for (const c of UNESCO_COMPONENTS) {
    const o = {};
    for (const f of ['name', 'desc', 'imgNote']) {
      if (!c[f]) continue;
      checkAr(`unesco:comps.${c.id}.${f}`, c[f]);
      o[f] = get(`unesco:comps.${c.id}.${f}`);
    }
    comps[c.id] = o;
  }
  const line = (o) => `{ ${Object.entries(o).map(([k, v]) => `${k}: ${q(v)}`).join(', ')} }`;
  const body = `  fr: {\n    page: {\n${Object.entries(page).map(([k, v]) => `      ${k}: ${q(v)},`).join('\n')}\n    },\n    comps: {\n${Object.entries(comps).map(([id, o]) => `      '${id}': ${line(o)},`).join('\n')}\n    },\n  },\n`;
  region('src/data/unesco-components-i18n.ts', 'unesco', body, (s) => s.lastIndexOf('\n};') + 1, { indent: '  ' });
}

// ── data-stores: src/data/stores-directory.fr.json ──
{
  const arJ = JSON.parse(fs.readFileSync(path.join(REPO, 'src/data/stores-directory.ar.json'), 'utf8'));
  const g = (k, cur) => { checkAr(k, cur); return get(k); };
  const out = {
    lang: 'fr',
    seo: Object.fromEntries(['h1', 'title_tag', 'meta_description'].map((k) => [k, g(`stores:seo.${k}`, arJ.seo[k])])),
    sections: arJ.sections.map((s) => ({ id: s.id, title: g(`stores:sections.${s.id}.title`, s.title) })),
    stores: arJ.stores.map((s) => ({ id: s.id, name: g(`stores:stores.${s.id}.name`, s.name), platform: g(`stores:stores.${s.id}.platform`, s.platform), description: g(`stores:stores.${s.id}.description`, s.description) })),
    faq: arJ.faq.map((f, i) => ({ q: g(`stores:faq.${i}.q`, f.q), a: g(`stores:faq.${i}.a`, f.a) })),
  };
  gen('src/data/stores-directory.fr.json', `${JSON.stringify(out, null, 2)}\n`);
  const seoCore = tplFr(get('StoresDirectoryView@seoCore'), { x1: 'seo.title_tag' }, 'StoresDirectoryView@seoCore');
  edit(viewRel('StoresDirectoryView'), ": lang === 'en' ? `${seo.title_tag}: dates, crafts, local products` : seo.title_tag;", `: lang === 'en' ? \`\${seo.title_tag}: dates, crafts, local products\` : lang === 'fr' ? ${seoCore} : seo.title_tag;`);
  for (const k of keysOf('ui:stores.')) DATA_UI.push(['data-stores', k.slice(3)]);
}

// ── data-trails: src/data/trails.fr.json ──
{
  const TR = JSON.parse(fs.readFileSync(path.join(REPO, 'src/data/trails.json'), 'utf8'));
  const g = (k, cur) => { if (cur !== undefined) checkAr(k, cur); return get(k); };
  const out = {
    meta: { attribution: g('trails:meta.attribution', TR.meta.attribution.ar), unescoNote: g('trails:meta.unescoNote', TR.meta.unescoNote.ar) },
    seoDesc: g('trails:seoDesc'),
    listSep: g('trails:listSep'),
    sources: Object.fromEntries(Object.entries(TR.sources).map(([k, s]) => [k, g(`trails:sources.${k}`, typeof s.title === 'string' ? s.title : s.title.ar)])),
    trails: Object.fromEntries(TR.trails.map((t) => {
      const o = {};
      for (const f of ['title', 'tagline', 'intro', 'hook', 'tip']) if (t.ar[f]) o[f] = g(`trails:trails.${t.slug}.${f}`, t.ar[f]);
      o.stops = Object.fromEntries(t.stops.map((s) => {
        const so = {};
        for (const f of ['name', 'text', 'teaser']) if (s.ar[f]) so[f] = g(`trails:trails.${t.slug}.stops.${s.key}.${f}`, s.ar[f]);
        return [s.key, so];
      }));
      return [t.slug, o];
    })),
  };
  if (!out.seoDesc.includes('{n}') || !out.seoDesc.includes('{titles}')) throw new Error('trails: seoDesc needs {n} and {titles}');
  gen('src/data/trails.fr.json', `${JSON.stringify(out, null, 2)}\n`);
  for (const k of keysOf('ui:trails.').concat(keysOf('ui:meta.trails.'))) DATA_UI.push(['data-trails', k.slice(3)]);
}

// ═════════════ 2) views: fr blocks of `const X = localize(lang, {…})` ═════════════
// A position-aware reader of the `ar` block: every leaf is located in the source, then the block text is copied
// with each Arabic leaf replaced by its French key. Non-text code is kept, after the per-view substitutions of
// Arabic-only references (OASIS_FACTS.x.ar -> .fr, FRUIT_GROUPS_AR -> FRUIT_GROUPS_FR …); any Arabic-only
// reference left over stops the run.
const WS = /\s/;
function skipWs(src, i) {
  for (;;) {
    while (i < src.length && WS.test(src[i])) i++;
    if (src.startsWith('//', i)) { i = src.indexOf('\n', i); if (i < 0) return src.length; continue; }
    if (src.startsWith('/*', i)) { const e = src.indexOf('*/', i); if (e < 0) return src.length; i = e + 2; continue; }
    return i;
  }
}
function exprEnd(src, i) {
  let j = i, depth = 0;
  while (j < src.length) {
    const c = src[j];
    if (c === "'" || c === '"') { j = readQuoted(src, j).end; continue; }
    if (c === '`') { j = readTemplate(src, j).end; continue; }
    if (src.startsWith('//', j)) { j = src.indexOf('\n', j); continue; }
    if (src.startsWith('/*', j)) { j = src.indexOf('*/', j) + 2; continue; }
    if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) { if (depth === 0) break; depth--; }
    else if (c === ',' && depth === 0) break;
    j++;
  }
  return j;
}
/** Leaves of the value at src[i]: { path, kind: 'str'|'tpl'|'expr', start, end, v } ; returns the end index. */
function scan(src, i, p, out) {
  i = skipWs(src, i);
  const c = src[i];
  const leaf = (kind, end, v) => { out.push({ path: p, kind, start: i, end, v }); return end; };
  if (c === "'" || c === '"' || c === '`') {
    const r = c === '`' ? readTemplate(src, i) : readQuoted(src, i);
    const k = skipWs(src, r.end);
    if (k < src.length && !',}])'.includes(src[k])) { const e = exprEnd(src, i); return leaf('expr', e, src.slice(i, e)); }
    return leaf(typeof r.v === 'string' ? 'str' : 'tpl', r.end, r.v);
  }
  if (c === '{') {
    let j = i + 1;
    for (;;) {
      j = skipWs(src, j);
      if (src[j] === '}') return j + 1;
      let key, kEnd;
      if (src[j] === "'" || src[j] === '"') { const r = readQuoted(src, j); key = r.v; kEnd = r.end; }
      else { kEnd = j; while (kEnd < src.length && /[\w$-]/.test(src[kEnd])) kEnd++; key = src.slice(j, kEnd); }
      if (!key) { const e = exprEnd(src, j); out.push({ path: p ? `${p}.[spread]` : '[spread]', kind: 'expr', start: j, end: e, v: src.slice(j, e) }); j = e; if (src[j] === ',') j++; continue; }
      j = skipWs(src, kEnd);
      const q2 = p ? `${p}.${key}` : key;
      if (src[j] === ':') j = scan(src, j + 1, q2, out);
      else { const e = exprEnd(src, kEnd); out.push({ path: q2, kind: 'expr', start: kEnd - key.length, end: e, v: src.slice(kEnd - key.length, e) }); j = e; }
      j = skipWs(src, j);
      if (src[j] !== ',' && src[j] !== '}') j = exprEnd(src, j);
      if (src[j] === ',') j++;
    }
  }
  if (c === '[') {
    let j = i + 1, n = 0;
    const mark = out.length;
    for (;;) {
      j = skipWs(src, j);
      if (src[j] === ']') {
        const after = skipWs(src, j + 1);
        if (src[after] === '.') { out.length = mark; const e = exprEnd(src, i); return leaf('expr', e, src.slice(i, e)); }
        return j + 1;
      }
      j = scan(src, j, p ? `${p}.${n}` : String(n), out);
      n++;
      j = skipWs(src, j);
      if (src[j] !== ',' && src[j] !== ']') j = exprEnd(src, j);
      if (src[j] === ',') j++;
    }
  }
  const e = exprEnd(src, i);
  return leaf('expr', e, src.slice(i, e).trimEnd());
}
/** Quoted and template literals inside an expression source, with positions. */
function literalsIn(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (src.startsWith('//', i)) { const e = src.indexOf('\n', i); i = e < 0 ? src.length : e; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const r = c === '`' ? readTemplate(src, i) : readQuoted(src, i);
      out.push({ start: i, end: r.end, v: r.v });
      i = r.end;
      continue;
    }
    i++;
  }
  return out;
}
const URDU_ONLY = /[ٹڈڑںےہھکگیپچژۓۃۂ]/;
const litText = (v) => (typeof v === 'string' ? v : v.tpl);
const isArLiteral = (v) => AR_LETTER.test(litText(v)) && !URDU_ONLY.test(litText(v)) && !litText(v).startsWith('/');
/** The ${…} expressions of a raw template, in order. */
function tplExprs(raw) {
  const exprs = [];
  let i = 0;
  while (i < raw.length) {
    if (raw[i] === '\\') { i += 2; continue; }
    if (raw[i] === '$' && raw[i + 1] === '{') {
      let j = i + 2, depth = 1;
      while (j < raw.length && depth > 0) {
        const c = raw[j];
        if (c === "'" || c === '"') { j = readQuoted(raw, j).end; continue; }
        if (c === '`') { j = readTemplate(raw, j).end; continue; }
        if (c === '{') depth++;
        else if (c === '}') depth--;
        j++;
      }
      exprs.push(raw.slice(i + 2, j - 1).trim());
      i = j;
      continue;
    }
    i++;
  }
  return exprs;
}
/** French text with {xN} (or {name}) placeholders as a template literal; `exprs` maps placeholder -> code. */
function tplFr(text, exprs, label) {
  let out = '';
  let i = 0;
  for (const m of text.matchAll(/\{(\w+)\}/g)) {
    if (!(m[1] in exprs)) throw new Error(`${label}: no expression for {${m[1]}}`);
    out += text.slice(i, m.index).replace(/[\\`]/g, '\\$&').replace(/\$\{/g, '\\${') + '${' + exprs[m[1]] + '}';
    i = m.index + m[0].length;
  }
  out += text.slice(i).replace(/[\\`]/g, '\\$&').replace(/\$\{/g, '\\${');
  for (const k of Object.keys(exprs)) if (!text.includes(`{${k}}`)) throw new Error(`${label}: placeholder {${k}} missing in French`);
  return `\`${out}\``;
}
const AR_ONLY_REF = /\.ar\b|\bar[A-Z]\w*\(|\bAR_[A-Z]|_AR\b|\b\w+Ar\b|'ar'/;
const subst = (code, map) => { let s = code; for (const [a, b] of Object.entries(map)) s = s.split(a).join(b); return s; };
/**
 * fr block of `const <name> = localize(lang, {…})` in a view, inserted as a region before the closing brace.
 * opts.subs: literal substitutions in non-text code; opts.exprs: { key: { x1: code } } for templated leaves;
 * opts.leaf: { key: code } replacing a whole leaf (an expression leaf whose Arabic is not a plain literal).
 */
function localizeFr(view, name, { subs = {}, exprs = {}, leaf = {} } = {}) {
  const rel = `src/components/views/${view}.astro`;
  const o = rd(rel);
  const head = `const ${name} = localize(lang, {`;
  const at = once(o, head, rel) + head.length - 1;
  // the argument object: find its `ar:` entry and its closing brace
  const entries = [];
  scanTop(o.s, at, entries);
  const arE = entries.find((e) => e.key === 'ar');
  if (!arE) throw new Error(`${rel} ${name}: no ar block`);
  const close = entries.close;
  if (entries.some((e) => e.key === 'fr' && !e.inRegion)) throw new Error(`${rel} ${name}: an fr entry outside the region`);
  let arStart = arE.vStart, arEnd = arE.vEnd;
  if (/^[A-Z_][\w$]*$/.test(o.s.slice(arStart, arEnd).trim())) throw new Error(`${rel} ${name}: ar block is a constant (not handled)`);
  const blockSrc = o.s.slice(arStart, arEnd);
  const leaves = [];
  scan(blockSrc, 0, '', leaves);
  // the English block beside it: an Arabic internal path takes the English path at the same place (frHref)
  const enE = entries.find((e) => e.key === 'en');
  const enLeaves = new Map();
  if (enE) { const tmp = []; scan(o.s.slice(enE.vStart, enE.vEnd), 0, '', tmp); for (const x of tmp) enLeaves.set(x.path, x); }
  const base = name === 'C' ? view : `${view}.${name}`;
  const reps = [];
  for (const l of leaves) {
    const key = `${base}.${l.path}`;
    if (key in leaf) { reps.push([l.start, l.end, leaf[key]]); used.add(`leaf:${key}`); continue; }
    if (l.kind === 'str' && l.v.startsWith('/') && AR_LETTER.test(l.v)) {
      const e = enLeaves.get(l.path);
      if (!e || e.kind !== 'str' || !/^\/en\/[^/#]+\//.test(e.v)) throw new Error(`${rel}: Arabic path ${key} has no English path beside it`);
      reps.push([l.start, l.end, q(frHref(e.v))]);
      continue;
    }
    if (l.kind === 'str') {
      if (has(key)) { checkAr(key, l.v); reps.push([l.start, l.end, q(get(key))]); continue; }
      if (isArLiteral(l.v)) throw new Error(`${rel}: Arabic leaf with no key ${key}`);
      continue;
    }
    if (l.kind === 'tpl') {
      const arEx = tplExprs(l.v.tpl);
      if (has(key)) {
        const map = Object.fromEntries(arEx.map((e, n) => [`x${n + 1}`, exprs[key]?.[`x${n + 1}`] ?? subst(e, subs)]));
        if (exprs[key]) for (const [x, c] of Object.entries(exprs[key])) if (!(x in map)) map[x] = c;
        for (const [x, c] of Object.entries(map)) if (AR_ONLY_REF.test(c)) throw new Error(`${key}: {${x}} = ${c} is Arabic-only; give a French expression`);
        reps.push([l.start, l.end, tplFr(get(key), map, key)]);
        continue;
      }
      if (isArLiteral(l.v)) throw new Error(`${rel}: Arabic template with no key ${key}`);
      continue;
    }
    // expression leaf: its Arabic literals are `<key>.v0`, `.v1` … in source order
    const lits = literalsIn(l.v).filter((x) => isArLiteral(x.v));
    let code = l.v;
    for (let n = lits.length - 1; n >= 0; n--) {
      const x = lits[n];
      const k = `${key}.v${n}`;
      let rep;
      if (typeof x.v === 'string') { checkAr(k, x.v); rep = q(get(k)); }
      else {
        const arEx = tplExprs(x.v.tpl);
        const map = Object.fromEntries(arEx.map((e, m) => [`x${m + 1}`, exprs[k]?.[`x${m + 1}`] ?? subst(e, subs)]));
        rep = tplFr(get(k), map, k);
      }
      code = code.slice(0, x.start) + rep + code.slice(x.end);
    }
    if (code !== l.v || subst(code, subs) !== code) reps.push([l.start, l.end, code]);
  }
  let fr = blockSrc;
  for (const [s, e, r] of reps.sort((a, b) => b[0] - a[0])) fr = fr.slice(0, s) + r + fr.slice(e);
  // non-text code of the block: substitutions, then no Arabic-only reference and no Arabic letter may remain
  fr = subst(fr, subs);
  fr = fr.split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n'); // the Arabic block's own comments
  const codeOnly = fr.replace(/"(?:[^"\\\n]|\\.)*"/g, '""');
  if (AR_ONLY_REF.test(codeOnly)) throw new Error(`${rel} ${name}: Arabic-only reference left in the fr block: ${AR_ONLY_REF.exec(codeOnly)[0]} … ${codeOnly.slice(Math.max(0, AR_ONLY_REF.exec(codeOnly).index - 60), AR_ONLY_REF.exec(codeOnly).index + 40)}`);
  if (AR_LETTER.test(fr)) throw new Error(`${rel} ${name}: Arabic letter left in the fr block`);
  region(rel, `${view}-${name}`, `  fr: ${fr},\n`, (s) => s.lastIndexOf('\n', close) + 1, { indent: '  ' });
}
/** Top-level entries of the localize argument object at src[at] = '{' (keys and value ranges). */
function scanTop(src, at, out) {
  let j = at + 1;
  const regionAt = (i) => { const b = src.lastIndexOf('@fr-apply:begin', i), e = src.lastIndexOf('@fr-apply:end', i); return b > e; };
  for (;;) {
    j = skipWs(src, j);
    if (src[j] === '}') { out.close = j; return; }
    let kEnd = j; while (/[\w$]/.test(src[kEnd])) kEnd++;
    const key = src.slice(j, kEnd);
    let v = skipWs(src, kEnd);
    if (src[v] !== ':') { const e = exprEnd(src, j); out.push({ key, vStart: j, vEnd: e }); j = e; if (src[j] === ',') j++; continue; }
    const vs = skipWs(src, v + 1);
    const tmp = [];
    const ve = scan(src, vs, '', tmp);
    out.push({ key, vStart: vs, vEnd: ve, inRegion: regionAt(j) });
    j = skipWs(src, ve);
    if (src[j] === ',') j++;
  }
}

/** Constants of a view written as one region before `anchor` (generated text the code branches below read). */
function viewConsts(view, id, consts, anchor) {
  const rel = `src/components/views/${view}.astro`;
  const body = Object.entries(consts).map(([k, v]) => `const ${k} = ${v && typeof v === 'object' && 'code' in v ? v.code : JSON.stringify(v, null, 2)};\n`).join('');
  region(rel, id, body, anchor);
}
function viewRel(view) { return `src/components/views/${view}.astro`; }
/** The inline keys `<View>@<const>.<prop>` as an object. */
const inlineObj = (view, name) => Object.fromEntries(keysOf(`${view}@${name}.`).map((k) => [k.slice(`${view}@${name}.`.length), get(k)]));

// ═════════════ 3) shared French helpers: src/data/fr-nouns.ts (generated) ═════════════
{
  const nouns = Object.fromEntries(Object.entries(NOTE_TEXT).filter(([, v]) => Array.isArray(v)));
  gen('src/data/fr-nouns.ts', `// Generated by fr-translation/output/phase-3/apply-data.mjs (NOTE_TEXT: the counted-noun forms named by the
// phase-3 batch reviews and notes). Each entry is [singular, plural] for src/lib/fr-count.ts.
import type { FrForms } from '../lib/fr-count';

export const FR_NOUNS = ${JSON.stringify(nouns, null, 2)} as const satisfies Record<string, FrForms>;

/** Last joiner of a French list (no serial comma): «a, b et c». */
export const FR_AND = ${q(NOTE_TEXT.and)};
/** Lead of the examples clause of the events answer: «…, dont « A » et « B »». */
export const FR_EXAMPLES_LEAD = ${q(NOTE_TEXT.examplesLead)};
/** Clause added when a one-off event is listed beside the annual ones. */
export const FR_ONE_OFF = ${q(NOTE_TEXT.oneOff)};
/** Adjective of «un événement {x1}» when a single annual event is listed. */
export const FR_ANNUAL = ${q(NOTE_TEXT.annualAdj)};
`);
}
const FR_DEVIATIONS = []; // text changed on the reviewed value, each by a rule of the brief (listed in the report)

// ═════════════ 4) data-fruits ═════════════
{
  const { FRUIT_GROUPS_AR, FRUIT_GROUPS_EN } = await imp('src/data/fruits.ts');
  const groups = FRUIT_GROUPS_AR.map((g, gi) => {
    const ge = FRUIT_GROUPS_EN[gi];
    const out = {};
    for (const [k, v] of Object.entries(g)) {
      if (k === 'fruits') continue;
      const key = `fruitGroups.${gi}.${k}`;
      if (has(key)) { checkAr(key, v); out[k] = get(key); } else if (isTextAr(v)) throw new Error(`fruits: no key ${key}`); else out[k] = v;
    }
    out.fruits = g.fruits.map((f, fi) => {
      const id = f.img.split('/').pop().replace(/-v\d+$/, '');
      const fe = ge.fruits[fi];
      if (fe.img !== f.img) throw new Error(`fruits: order differs at ${id}`);
      const o = {};
      for (const [k, v] of Object.entries(f)) {
        const key = `fruits.${id}.${k}`;
        if (has(key)) { checkAr(key, v); o[k] = get(key); } else if (isTextAr(v)) throw new Error(`fruits: no key ${key}`); else o[k] = v;
      }
      return o;
    });
    return out;
  });
  const body = `// French groups: generated by fr-translation/output/phase-3/apply-data.mjs from data-fruits/fr.rev.json
export const FRUIT_GROUPS_FR: Group[] = ${JSON.stringify(groups, null, 2)};
`;
  region('src/data/fruits.ts', 'fruits', body, 'const FRUIT_GROUPS_BY_LANG');
  edit('src/data/fruits.ts', 'ur: FRUIT_GROUPS_UR, tr: FRUIT_GROUPS_TR };', 'ur: FRUIT_GROUPS_UR, tr: FRUIT_GROUPS_TR, fr: FRUIT_GROUPS_FR };');

  const view = 'FruitsView';
  const rel = viewRel(view);
  edit(rel, 'FRUIT_GROUPS_UR, FRUIT_GROUPS_TR } from', 'FRUIT_GROUPS_UR, FRUIT_GROUPS_TR, FRUIT_GROUPS_FR } from');
  edit(rel, "import { DE_HUB_NOUNS } from '../../data/de-nouns';\n", "import { DE_HUB_NOUNS } from '../../data/de-nouns';\nimport { frCount } from '../../lib/fr-count';\nimport { FR_NOUNS } from '../../data/fr-nouns';\n");
  localizeFr(view, 'C', {
    subs: { 'OASIS_FACTS.palms.short.ar': 'OASIS_FACTS.palms.short.fr', 'OASIS_FACTS.fruitTrees.short.ar': 'OASIS_FACTS.fruitTrees.short.fr', 'OASIS_FACTS.fruitsStatsSrc.ar': 'OASIS_FACTS.fruitsStatsSrc.fr', FRUIT_GROUPS_AR: 'FRUIT_GROUPS_FR' },
    exprs: { 'FruitsView.heroSum': { x2: 'frCount(nFruits, FR_NOUNS.fruit)' } },
  });
  viewConsts(view, 'FruitsView-consts', {
    FR_HEADS: inlineObj(view, 'fruitHeads'),
    FR_SEO_CORE: get('FruitsView@seoCore'),
    FR_DESCRIPTION: get('FruitsView@description'),
  }, 'const fruitHeads = ');
  edit(rel, ': tr ? TR_HEADS : { fruit:', ": tr ? TR_HEADS : lang === 'fr' ? FR_HEADS : { fruit:");
  edit(rel, ": lang === 'en' ? 'Seasonal Fruits of Al-Ahsa: Dates, Lime, Melon and Figs' : C.title;", ": lang === 'en' ? 'Seasonal Fruits of Al-Ahsa: Dates, Lime, Melon and Figs' : lang === 'fr' ? FR_SEO_CORE : C.title;");
  edit(rel, "Resmî kaynaklarla doğrulanmıştır.' : 'A season-by-season", "Resmî kaynaklarla doğrulanmıştır.' : lang === 'fr' ? FR_DESCRIPTION : 'A season-by-season");
  edit(rel, ": lang === 'tr' ? '/tr/fruits/' : '/en/fruits/';", ": lang === 'tr' ? '/tr/fruits/' : lang === 'fr' ? '/fr/fruits/' : '/en/fruits/';");
  edit(rel, ": lang === 'tr' ? '/tr/' : '/en/', siteUrl).href },\n    { '@type': 'ListItem', position: 2, name: C.title", ": lang === 'tr' ? '/tr/' : lang === 'fr' ? '/fr/' : '/en/', siteUrl).href },\n    { '@type': 'ListItem', position: 2, name: C.title");
  const tb = 'src/lib/tables.ts';
  const cap = get('tables:fruitsCaption');
  edit(tb, "ur: 'نخلستان کے پھلوں کے موسم، جیسے اوپر پھلوں کے ساتھ درج ہیں' }", `ur: 'نخلستان کے پھلوں کے موسم، جیسے اوپر پھلوں کے ساتھ درج ہیں', fr: ${q(cap)} }`);
}

// ═════════════ 5) data-events ═════════════
{
  const { EVENTS_AR, EVENTS_EN, EVENTS_TR } = await imp('src/data/events.ts');
  const fruitsTitle = get('FruitsView.title');
  const g = (k, cur) => { checkAr(k, cur); return get(k); };
  const texts = {};
  for (const t of EVENTS_TR) {
    const id = t.id;
    const a = EVENTS_AR.find((x) => x.id === id), e = EVENTS_EN.find((x) => x.id === id);
    const P = `events:${id}.`;
    const o = { slug: e.slug };
    for (const f of ['name', 'place', 'season', 'time', 'span', 'org', 'hours', 'pausedNote', 'intro']) if (a[f] !== undefined) o[f] = g(P + f, a[f]);
    o.acts = a.acts.map((x, i) => g(`${P}acts.${i}`, x));
    if (a.sections) {
      o.sections = a.sections.map((s, i) => (s.dated ? null : { h: g(`${P}sections.${i}.h`, s.h), ps: s.ps.map((p, j) => g(`${P}sections.${i}.ps.${j}`, p)) })).filter(Boolean);
    }
    if (a.faq) {
      o.faq = a.faq.map((x, i) => (x.dated ? null : { q: g(`${P}faq.${i}.q`, x.q), a: g(`${P}faq.${i}.a`, x.a) })).filter(Boolean);
    }
    if (a.related) {
      o.related = a.related.map((r, i) => {
        let label = g(`${P}related.${i}.label`, r.label);
        // the brief: a reference to the fruits page carries the French page's actual title
        if (label.includes('« Fruits d’Al-Ahsa »')) {
          const fixed = label.replace('« Fruits d’Al-Ahsa »', `« ${fruitsTitle} »`);
          FR_DEVIATIONS.push([`${P}related.${i}.label`, label, fixed]);
          label = fixed;
        }
        return { label, href: frHref(e.related[i].href) };
      });
    }
    for (const f of ['seoTitle', 'seoDesc']) if (a[f] !== undefined) o[f] = g(P + f, a[f]);
    if (a.after) {
      o.after = {};
      for (const f of ['time', 'span', 'seoTitle', 'seoDesc']) if (a.after[f] !== undefined) o.after[f] = g(`${P}after.${f}`, a.after[f]);
    }
    texts[id] = o;
  }
  for (const k of keysOf('events:')) if (!used.has(k)) throw new Error(`events: key not placed: ${k}`);
  const ev = 'src/data/events.ts';
  region(ev, 'events-text', `// French texts: generated by fr-translation/output/phase-3/apply-data.mjs from data-events/fr.rev.json
// (the recurring seasons, slugs shared with English, items of an expired dated edition left out as in TEXT_TR)
const TEXT_FR: TranslatedTexts = ${JSON.stringify(texts, null, 2)};
`, '// ── الدمج: Ev واحدة لكل فعالية ولغة');
  edit(ev, 'export const EVENTS_TR: Ev[] = RECURRING_IDS.map((id) => merge(id, TEXT_TR[id]));\n', 'export const EVENTS_TR: Ev[] = RECURRING_IDS.map((id) => merge(id, TEXT_TR[id]));\nexport const EVENTS_FR: Ev[] = RECURRING_IDS.map((id) => merge(id, TEXT_FR[id]));\n');
  edit(ev, 'tr: EVENTS_TR, fr: EVENTS_EN } satisfies Record<Lang, Ev[]>)[lang];\n// fr: falls back to English until its batch lands\n', 'tr: EVENTS_TR, fr: EVENTS_FR } satisfies Record<Lang, Ev[]>)[lang];\n');
  edit(ev, 'ur?: string; tr?: string } => {\n  const slugIn', 'ur?: string; tr?: string; fr?: string } => {\n  const slugIn');
  edit(ev, 'tr = slugIn(EVENTS_TR);\n', 'tr = slugIn(EVENTS_TR), fr = slugIn(EVENTS_FR);\n');
  edit(ev, "    ...(tr ? { tr: `/tr/events/${tr}/` } : {}),\n  };", "    ...(tr ? { tr: `/tr/events/${tr}/` } : {}),\n    ...(fr ? { fr: `/fr/events/${fr}/` } : {}),\n  };");
  for (const k of keysOf('ui:ev.')) DATA_UI.push(['data-events', k.slice(3)]);
  edit('src/lib/tables.ts', "ur: 'ہر سال لوٹنے والی تقریبات کی موسمی تقویم، تخمینی تاریخوں کے ساتھ' }", `ur: 'ہر سال لوٹنے والی تقریبات کی موسمی تقویم، تخمینی تاریخوں کے ساتھ', fr: ${q(get('tables:eventsCaption'))} }`);

  // EventsView: the opening answer on the French list, by the ar/en rule (counts and examples from the data)
  const vw = 'EventsView';
  const rel = viewRel(vw);
  edit(rel, 'EVENTS_TR, EVENTS_UR, EVENTS_ZH, evStatus', 'EVENTS_TR, EVENTS_UR, EVENTS_ZH, EVENTS_FR, evStatus');
  edit(rel, "import { DE_HUB_NOUNS, joinDe } from '../../data/de-nouns';\n", "import { DE_HUB_NOUNS, joinDe } from '../../data/de-nouns';\nimport { frCount, frList } from '../../lib/fr-count';\nimport { FR_NOUNS, FR_AND, FR_EXAMPLES_LEAD, FR_ONE_OFF, FR_ANNUAL } from '../../data/fr-nouns';\n");
  const nFr = 'EVENTS_FR.filter((e) => !e.oneOff).length';
  const one = tplFr(get('EventsView@evAr'), { x1: 'FR_ANNUAL' }, 'EventsView@evAr');
  const answer = tplFr(get('EventsView@answerAr'), {
    count: `(${nFr} === 1 ? ${one} : frCount(${nFr}, FR_NOUNS.annualEvent))`,
    examples: "exFr.length ? `${FR_EXAMPLES_LEAD}${frList(exFr.map((n) => `«\\u00a0${n}\\u00a0»`), FR_AND)}` : ''",
    oneOff: "EVENTS_FR.some((e) => e.oneOff) ? FR_ONE_OFF : ''",
  }, 'EventsView@answerAr');
  viewConsts(vw, 'EventsView-answer', {
    exFr: { code: 'firstTwo(EVENTS_FR)' },
    answerFr: { code: answer },
  }, 'const C = localize(lang, {');
  localizeFr(vw, 'C', { subs: { EVENTS_AR: 'EVENTS_FR' }, leaf: { 'EventsView.lead': 'answerFr' } });
  edit(rel, ": tr ? '/tr/attractions/' : '/en/attractions/';", ": tr ? '/tr/attractions/' : lang === 'fr' ? '/fr/attractions/' : '/en/attractions/';");
  edit(rel, "const detailBase = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : '/en/events/';", "const detailBase = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : lang === 'fr' ? '/fr/events/' : '/en/events/';");
  edit(rel, "    { name: t('crumb.home'), path: ar ? '/' : zh ? '/zh/' : de ? '/de/' : ru ? '/ru/' : ur ? '/ur/' : tr ? '/tr/' : '/en/' },", "    { name: t('crumb.home'), path: ar ? '/' : zh ? '/zh/' : de ? '/de/' : ru ? '/ru/' : ur ? '/ur/' : tr ? '/tr/' : lang === 'fr' ? '/fr/' : '/en/' },");

  const dv = 'EventDetailView';
  const drel = viewRel(dv);
  localizeFr(dv, 'C');
  edit(drel, "const listHref = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : '/en/events/';\nconst homeHref = ar ? '/' : zh ? '/zh/' : de ? '/de/' : ru ? '/ru/' : ur ? '/ur/' : tr ? '/tr/' : '/en/';\nconst detailBase = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : '/en/events/';",
    "const fr = lang === 'fr';\nconst listHref = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : fr ? '/fr/events/' : '/en/events/';\nconst homeHref = ar ? '/' : zh ? '/zh/' : de ? '/de/' : ru ? '/ru/' : ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/';\nconst detailBase = ar ? '/فعاليات/' : zh ? '/zh/events/' : de ? '/de/events/' : ru ? '/ru/events/' : ur ? '/ur/events/' : tr ? '/tr/events/' : fr ? '/fr/events/' : '/en/events/';");
  edit(drel, ": tr ? (venue.data.title_tr ?? venue.data.title_en ?? venue.data.title) : (venue.data.title_en ?? venue.data.title))", ": tr ? (venue.data.title_tr ?? venue.data.title_en ?? venue.data.title) : fr && venue.data.body_fr ? (venue.data.title_fr ?? venue.data.title_en ?? venue.data.title) : (venue.data.title_en ?? venue.data.title))");
  edit(drel, ": tr ? (venue.data.area_tr ?? venue.data.area_en) : venue.data.area_en) : undefined;", ": tr ? (venue.data.area_tr ?? venue.data.area_en) : fr ? (venue.data.area_fr ?? venue.data.area_en) : venue.data.area_en) : undefined;");
  edit(drel, ": tr ? vc.label_tr : vc.label_en);", ": tr ? vc.label_tr : fr ? vc.label_fr : vc.label_en);");
  edit(drel, ": tr ? vc.note_tr : vc.note_en,", ": tr ? vc.note_tr : fr ? vc.note_fr : vc.note_en,");
  edit(drel, 'const desc = ev.seoDesc ?? (ru || tr\n', 'const desc = ev.seoDesc ?? (ru || tr || fr\n');
  edit(drel, 'const venueHref = venue ? attractionHref(venue.data, lang) : undefined;', "const venueHref = venue ? attractionHref(venue.data, fr && !venue.data.body_fr ? 'en' : lang) : undefined;");
}

// ═════════════ 6) data-trails: the index view (the data file is written in section 1) ═════════════
{
  const vw = 'TrailsIndexView';
  const rel = viewRel(vw);
  const lead = tplFr(get('TrailsIndexView@heroLead'), {
    n: 'TRAILS.length',
    durations: 'frList(durCounts.map((x) => `${x.n} ${DUR_FR[x.d]}`), FR_AND)',
  }, 'TrailsIndexView@heroLead');
  viewConsts(vw, 'TrailsIndexView-fr', {
    DUR_FR: { code: `${JSON.stringify(inlineObj(vw, 'DUR_AR'))} as const` },
    FR_HERO_TITLE: get('TrailsIndexView@heroTitle'),
  }, 'const heroTitle = ');
  edit(rel, ": lang === 'de' ? 'Routen in Al-Ahsa' : title;", ": lang === 'de' ? 'Routen in Al-Ahsa' : lang === 'fr' ? FR_HERO_TITLE : title;");
  edit(rel, "        : t('trails.lead');\n", `        : lang === 'fr'\n          ? ${lead}\n          : t('trails.lead');\n`);
  const imp1 = "import { trailHref, type TrailLang } from '../../lib/trails';\n";
  edit(rel, imp1, `${imp1}import { frList } from '../../lib/fr-count';\nimport { FR_AND } from '../../data/fr-nouns';\n`);
}

/** Insert `ins` right after `anchor` (once); a no-op when `anchor + ins` is already there. */
function insertAfter(rel, anchor, ins) {
  const o = rd(rel);
  if (o.s.includes(anchor + ins)) return;
  const i = once(o, anchor, rel);
  o.s = o.s.slice(0, i + anchor.length) + ins + o.s.slice(i + anchor.length);
}
/** A TS object literal from a JSON-able value, with named leaves replaced by code (`"__CODE_<name>__"`). */
const tsLiteral = (v, codes = {}) => {
  let s = JSON.stringify(v, null, 2);
  for (const [name, code] of Object.entries(codes)) {
    const ph = q(`__CODE_${name}__`);
    if (count(s, ph) !== 1) throw new Error(`tsLiteral: placeholder ${name}`);
    s = s.replace(ph, () => code);
  }
  return s;
};
const indentBy = (s, pad) => s.split('\n').map((l, i) => (i ? pad + l : l)).join('\n');

// ═════════════ 7) data-markets-tools: farmers' markets and travel tools ═════════════
{
  // farmers' markets
  const mk = 'src/data/farmers-markets.ts';
  const { MARKETS, PAGE } = await imp(mk);
  edit(mk, "export type MarketsLang = 'ar' | 'en';", "export type MarketsLang = 'ar' | 'en' | 'fr';");
  for (const m of MARKETS) {
    for (const f of ['name', 'area', 'blurb']) {
      const fr = (() => { checkAr(`markets:${m.slug}.${f}`, m[f].ar); return get(`markets:${m.slug}.${f}`); })();
      if (m[f].en.includes("'")) throw new Error(`markets ${m.slug}.${f}: quote in the English value`);
      insertAfter(mk, `en: '${m[f].en}'`, `, fr: ${q(fr)}`);
    }
  }
  const arP = { ...PAGE.ar, fetched: '{d}' };
  const enP = { ...PAGE.en, fetched: '{d}' };
  const frP = frObject('markets:page.', { ...arP, fetched: undefined }, { ...enP, fetched: undefined });
  checkAr('markets:page.fetched', PAGE.ar.fetched('{d}'));
  frP.fetched = '__CODE_fetched__';
  const fetched = `(d: string) => ${tplFr(get('markets:page.fetched'), { d: 'd' }, 'markets:page.fetched')}`;
  region(mk, 'markets-page', `  // French: generated by fr-translation/output/phase-3/apply-data.mjs from data-markets-tools/fr.rev.json
  fr: ${indentBy(tsLiteral(frP, { fetched }), '  ')},
`, (s) => s.lastIndexOf('\n} as const;') + 1, { indent: '  ' });

  const vw = 'FarmersMarketsView';
  const rel = viewRel(vw);
  edit(rel, "const L: MarketsLang = lang === 'ar' ? 'ar' : 'en';", "const L: MarketsLang = lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en';");
  viewConsts(vw, 'FarmersMarketsView-fr', {
    FR_OPEN: get('FarmersMarketsView@openTxt'),
    FR_SHUT: get('FarmersMarketsView@shutTxt'),
  }, 'const openTxt = ');
  edit(rel, "const openTxt = ar ? 'مفتوح الآن' : 'Open now';\nconst shutTxt = ar ? 'مغلق الآن' : 'Closed now';", "const openTxt = ar ? 'مفتوح الآن' : L === 'fr' ? FR_OPEN : 'Open now';\nconst shutTxt = ar ? 'مغلق الآن' : L === 'fr' ? FR_SHUT : 'Closed now';");
  const lead = tplFr(get('FarmersMarketsView@heroLead'), { x1: 'frCount(MARKETS.length, FR_NOUNS.market)', x2: 'nHofuf', x3: 'nMubarraz' }, 'FarmersMarketsView@heroLead');
  edit(rel, "  : `${enCount(MARKETS.length, 'market')} in Al-Ahsa", `  : L === 'fr'\n    ? ${lead}\n  : \`\${enCount(MARKETS.length, 'market')} in Al-Ahsa`);
  edit(rel, "    { name: t('crumb.home'), path: ar ? '/' : '/en/' },", "    { name: t('crumb.home'), path: ar ? '/' : L === 'fr' ? '/fr/' : '/en/' },");
  edit(rel, "import { arCount, arNumWord, enCount, AR_NOUNS } from '../../lib/ar-count';\n", "import { arCount, arNumWord, enCount, AR_NOUNS } from '../../lib/ar-count';\nimport { frCount } from '../../lib/fr-count';\nimport { FR_NOUNS } from '../../data/fr-nouns';\n");
  for (const k of ['nav.markets', 'foot.l.tools']) DATA_UI.push(['data-markets-tools', k]);

  // travel tools
  const tt = 'src/data/travel-tools.ts';
  const T = await imp(tt);
  edit(tt, "export type ToolsLang = 'ar' | 'en';", "export type ToolsLang = 'ar' | 'en' | 'fr';");
  const frPage = frObject('tools:page.', T.PAGE.ar, T.PAGE.en);
  const frRun = frObject('tools:runtime.', T.RUNTIME.ar, T.RUNTIME.en);
  region(tt, 'tools-page', `  // French: generated by fr-translation/output/phase-3/apply-data.mjs from data-markets-tools/fr.rev.json
  fr: ${indentBy(tsLiteral(frPage), '  ')},
`, (s) => s.indexOf('\n} as const;', s.indexOf('export const PAGE = {')) + 1, { indent: '  ' });
  region(tt, 'tools-runtime', `  fr: ${indentBy(tsLiteral(frRun), '  ')},
`, (s) => s.indexOf('\n};\nexport type Runtime') + 1, { indent: '  ' });
  const cities = Object.fromEntries(T.CITIES.map(([zone, a]) => [zone, (checkAr(`tools:cities.${zone}`, a), get(`tools:cities.${zone}`))]));
  region(tt, 'tools-cities', `// French city names by time zone: generated by fr-translation/output/phase-3/apply-data.mjs
export const CITIES_FR: Readonly<Record<string, string>> = ${JSON.stringify(cities, null, 2)};
`, 'export const PAGE = {');
}

// ═════════════ 8) dining and stay: frontmatter fields, district names, index and detail views ═════════════
/** `<field>_fr` of a dining/stay entry, as a `# @fr-apply` region at the end of its frontmatter (YAML double-quoted). */
function fmFields(coll, prefix, id, fields) {
  const rel = `src/content/${coll}/${id}.md`;
  const o = rd(rel);
  if (o.raw === null) throw new Error(`${rel}: no such entry`);
  const end = o.s.indexOf('\n---', 4);
  const fm = parseYaml(o.s.slice(4, end + 1));
  const body = o.s.slice(o.s.indexOf('\n', end + 1) + 1).trim();
  const lines = [];
  for (const f of fields) {
    const key = `${prefix}${id}.${f}`;
    if (!has(key)) continue;
    checkAr(key, f === 'body' ? body : fm[f]);
    lines.push(`${f}_fr: ${q(get(key))}\n`);
  }
  for (const f of ['area', 'blurb', 'alt']) {
    // a field with English text but no French key would show English on the French card
    if (!has(`${prefix}${id}.${f}`) && fm[`${f}_en`] && fm[f]) throw new Error(`${rel}: ${f} has no French key`);
  }
  region(rel, 'fr', `# French fields: generated by fr-translation/output/phase-3/apply-data.mjs (do not edit here)\n${lines.join('')}`,
    (s) => s.indexOf('\n---', 4) + 1, { c: '#' });
}
const rating = [
  ['<strong>{lv.rating.toFixed(1)}</strong>', "<strong>{lang === 'fr' ? frDecimal1(lv.rating) : lv.rating.toFixed(1)}</strong>"],
  ["{lv.count.toLocaleString('en-US')}", "{lang === 'fr' ? frInt(lv.count) : lv.count.toLocaleString('en-US')}"],
];
const chain = (rel, f, end) => edit(rel, `tr ? (d.${f}_tr ?? d.${f}_en) : d.${f}_en${end}`, `tr ? (d.${f}_tr ?? d.${f}_en) : fr ? (d.${f}_fr ?? d.${f}_en) : d.${f}_en${end}`);

// ── dining ──
{
  const ids = [...new Set(keysOf('dining:').map((k) => k.slice(7).split('.')[0]))];
  for (const id of ids) fmFields('dining', 'dining:', id, ['area', 'blurb', 'alt', 'body']);
  for (const f of fs.readdirSync(path.join(REPO, 'src/content/dining')).filter((x) => x.endsWith('.md'))) {
    if (!ids.includes(f.slice(0, -3))) throw new Error(`dining ${f}: no French text in dining-a/b`);
  }

  // district names
  const dt = 'src/data/districts.ts';
  const { DISTRICTS, DISTRICT_NAMES } = await imp(dt);
  const names = Object.fromEntries(DISTRICTS.map((k) => { checkAr(`districts:${k}`, DISTRICT_NAMES.ar[k]); return [k, get(`districts:${k}`)]; }));
  edit(dt, "Record<'ar' | 'en' | 'zh' | 'de' | 'ru' | 'ur' | 'tr', Record<District, string>>", "Record<'ar' | 'en' | 'zh' | 'de' | 'ru' | 'ur' | 'tr' | 'fr', Record<District, string>>");
  region(dt, 'districts', `  // French: generated by fr-translation/output/phase-3/apply-data.mjs from dining-a/fr.rev.json
  fr: ${indentBy(JSON.stringify(names, null, 2), '  ')},
`, (s) => s.indexOf('\n};\n\n/** ') + 1, { indent: '  ' });

  // index
  const vw = 'DiningView';
  const rel = viewRel(vw);
  edit(rel, "const tr = lang === 'tr';\n\n// التقييمات", "const tr = lang === 'tr';\nconst fr = lang === 'fr';\n\n// التقييمات");
  edit(rel, "import { DE_HUB_NOUNS } from '../../data/de-nouns';\n", "import { DE_HUB_NOUNS } from '../../data/de-nouns';\nimport { frCount, frList, frDecimal1, frInt } from '../../lib/fr-count';\nimport { FR_NOUNS, FR_AND } from '../../data/fr-nouns';\n");
  for (const [f, end] of [['area', ','], ['alt', ','], ['blurb', ',']]) chain(rel, f, end);
  edit(rel, "|| (tr && !d.body_tr?.trim()) ? 'en' : lang) : d.maps,", "|| (tr && !d.body_tr?.trim()) || (fr && !d.body_fr?.trim()) ? 'en' : lang) : d.maps,");
  const towns = get('DiningView@townsAr');
  // the reviewed value is the template body of the town list (code): only this exact shape is accepted
  if (towns !== "${['Al-Hofuf', ...(mubarrazEntries.length ? ['Al-Mubarraz'] : []), ...(hasQarah ? ['Al-Qarah'] : [])].join(', ')} et alentours") throw new Error('DiningView@townsAr: unexpected template');
  const faq = (name, a) => `{ q: ${q(get(`${vw}@${name}.q`))},\n  a: ${a} }`;
  viewConsts(vw, 'DiningView-fr', {
    townsFr: { code: `\`${towns}\`` },
    countsFr: { code: tplFr(get('DiningView@countsAr'), { x1: 'frCount(RESTAURANTS.length, FR_NOUNS.restaurant)', x2: 'frCount(CAFES.length, FR_NOUNS.cafe)', x3: 'frCount(BAKERIES.length, FR_NOUNS.bakery)' }, 'DiningView@countsAr') },
    'hofufFaqFr: DiningFaq': { code: faq('hofufFaq', tplFr(get('DiningView@hofufFaq.a'), { x1: 'frCount(hofufByDistrict.length, FR_NOUNS.emplacement)', x2: 'frCount(nHofuf, FR_NOUNS.address)', x3: 'frList(hofufByDistrict.map((x) => `${DISTRICT_NAMES.fr[x.k]} (${x.n})`), FR_AND)' }, 'DiningView@hofufFaq.a')) },
    'mubarrazFaqFr: DiningFaq': { code: faq('mubarrazFaq', tplFr(get('DiningView@mubarrazFaq.a'), { x1: 'DISTRICT_NAMES.fr.mubarraz', x2: 'frCount(mubarrazEntries.length, FR_NOUNS.address)', x3: 'frList(mubarrazEntries.map((e) => e.data.name_en), FR_AND)' }, 'DiningView@mubarrazFaq.a')) },
    descriptionFr: { code: tplFr(get('DiningView@description'), { x1: 'countsFr', x2: 'townsFr' }, 'DiningView@description') },
  }, 'const C = localize(lang, {');
  localizeFr(vw, 'C', {
    subs: { 'DISTRICT_NAMES.ar': 'DISTRICT_NAMES.fr' },
    exprs: { 'DiningView.heroSum': { x1: 'frCount(nPlaces, FR_NOUNS.address)', x2: 'countsFr', x3: 'townsFr' } },
    leaf: { 'DiningView.faqs.4': 'hofufFaqFr', 'DiningView.faqs.5': 'mubarrazFaqFr' },
  });
  edit(rel, '  : zh || ur || tr ? `${C.title} ${titleSep(lang)} ${t(\'site.brand\')}`\n  : `${diningIndexTitle(', '  : zh || ur || tr || fr ? `${C.title} ${titleSep(lang)} ${t(\'site.brand\')}`\n  : `${diningIndexTitle(');
  edit(rel, '  : zh || ur || tr ? C.heroSum\n  : `Where to eat', '  : fr ? descriptionFr\n  : zh || ur || tr ? C.heroSum\n  : `Where to eat');
  edit(rel, ": tr ? '/tr/restaurants-cafes/' : '/en/restaurants-cafes/';", ": tr ? '/tr/restaurants-cafes/' : fr ? '/fr/restaurants-cafes/' : '/en/restaurants-cafes/';");
  edit(rel, ": ur ? '/ur/' : tr ? '/tr/' : '/en/' },\n    { name: C.title, path: selfPath },", ": ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/' },\n    { name: C.title, path: selfPath },");
  for (const [a, b] of rating) edit(rel, a, b);

  // detail
  const dv = 'DiningDetailView';
  const drel = viewRel(dv);
  edit(drel, "const zh = lang === 'zh';\nconst d = entry.data;", "const zh = lang === 'zh';\nconst fr = lang === 'fr';\nconst d = entry.data;");
  edit(drel, "import { attractionHref, diningHref } from '../../lib/routes';\n", "import { attractionHref, diningHref } from '../../lib/routes';\nimport { frDecimal1, frInt } from '../../lib/fr-count';\n");
  for (const f of ['area', 'blurb', 'alt']) chain(drel, f, ';');
  edit(drel, 'tr && d.body_tr?.trim() ? d.body_tr : d.body_en)', 'tr && d.body_tr?.trim() ? d.body_tr : fr && d.body_fr?.trim() ? d.body_fr : d.body_en)');
  edit(drel, "].map((e) => ({ id: e.data.slug_en, href: attractionHref(e.data, lang), title:", "].map((e) => ({ id: e.data.slug_en, href: attractionHref(e.data, fr && !e.data.body_fr ? 'en' : lang), title:");
  edit(drel, ": tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title), cat:", ": tr ? (e.data.title_tr ?? e.data.title_en ?? e.data.title) : fr ? (e.data.title_fr ?? e.data.title_en ?? e.data.title) : (e.data.title_en ?? e.data.title), cat:");
  localizeFr(dv, 'C');
  edit(drel, ": ur ? 'ur' : tr ? 'tr' : 'en'][d.district]) : '';", ": ur ? 'ur' : tr ? 'tr' : fr ? 'fr' : 'en'][d.district]) : '';");
  edit(drel, ": tr ? '/tr/restaurants-cafes/' : '/en/restaurants-cafes/';", ": tr ? '/tr/restaurants-cafes/' : fr ? '/fr/restaurants-cafes/' : '/en/restaurants-cafes/';");
  edit(drel, ": ur ? '/ur/' : tr ? '/tr/' : '/en/' },\n    { name: C.indexName", ": ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/' },\n    { name: C.indexName");
  for (const [a, b] of rating) edit(drel, a, b);
}

// ── stay ──
{
  const ids = [...new Set(keysOf('stay:').map((k) => k.slice(5).split('.')[0]))];
  for (const id of ids) fmFields('stay', 'stay:', id, ['area', 'blurb', 'alt', 'body']);

  const vw = 'StayView';
  const rel = viewRel(vw);
  edit(rel, "const tr = lang === 'tr';\n\n// التقييمات", "const tr = lang === 'tr';\nconst fr = lang === 'fr';\n\n// التقييمات");
  edit(rel, "import { DE_NOUNS, joinDe } from '../../data/de-nouns';\n", "import { DE_NOUNS, joinDe } from '../../data/de-nouns';\nimport { frCount, frList, frDecimal1, frInt } from '../../lib/fr-count';\nimport { FR_NOUNS, FR_AND } from '../../data/fr-nouns';\n");
  edit(rel, 'ur ? e.data.blurb_ur : e.data.blurb_tr));', 'ur ? e.data.blurb_ur : fr ? e.data.blurb_fr : e.data.blurb_tr));');
  for (const f of ['area', 'alt', 'blurb']) chain(rel, f, ',');
  edit(rel, ": tr ? (d.body_tr?.trim() ? 'tr' : 'en') : lang) : d.maps,", ": tr ? (d.body_tr?.trim() ? 'tr' : 'en') : fr ? (d.body_fr?.trim() ? 'fr' : 'en') : lang) : d.maps,");
  // the brief: the Al-Uqair link text names the French page by its title
  const uqairTitle = /^title_fr:\s*"([^"]+)"/m.exec(fs.readFileSync(path.join(REPO, 'src/content/attractions/uqair-beach.md'), 'utf8'))?.[1];
  if (!uqairTitle || !get('StayView.faqs.1.linkText').includes(`« ${uqairTitle} »`)) throw new Error(`StayView.faqs.1.linkText does not name «${uqairTitle}»`);
  const act = inlineObj(vw, 'ACT');
  viewConsts(vw, 'StayView-fr', {
    stayAnswerFr: { code: tplFr(get('StayView@stayAnswerAr'), { x1: 'frCount(PLACES.length, FR_NOUNS.address)', x2: 'frList(kindCounts.map((x) => frCount(x.n, KIND_FR[x.k])), FR_AND)' }, 'StayView@stayAnswerAr') },
    FR_STAY_DESCRIPTION: get('StayView@description'),
    ACT_FR: { code: `{ call: ${q(act.call)}, booking: ${q(act.booking)}, instagram: ${q(act.instagram)}, site: ${q(act.site)}, callFor: (n: string) => ${tplFr(act.callFor, { x1: 'n' }, 'StayView@ACT.callFor')} }` },
  }, 'const C = localize(lang, {');
  // KIND_FR before the answer that reads it
  region(rel, 'StayView-kinds', 'const KIND_FR = { chalet: FR_NOUNS.chalet, \'heritage-inn\': FR_NOUNS.heritageInn, hotel: FR_NOUNS.hotel } as const;\n', '// @fr-apply:begin StayView-fr\n');
  localizeFr(vw, 'C', { leaf: { 'StayView.heroSum': 'stayAnswerFr' } });
  const title = tplFr(get('StayView@pageTitle'), { x1: 'titleSep(lang)', x2: "t('site.brand')" }, 'StayView@pageTitle');
  edit(rel, "  : zh || ur || tr ? `${C.title} ${titleSep(lang)} ${t('site.brand')}`\n  : `Where to Stay", `  : fr ? ${title}\n  : zh || ur || tr ? \`\${C.title} \${titleSep(lang)} \${t('site.brand')}\`\n  : \`Where to Stay`);
  edit(rel, "  : zh || ur || tr ? C.heroSum\n  : 'Hotels and chalets", "  : fr ? FR_STAY_DESCRIPTION\n  : zh || ur || tr ? C.heroSum\n  : 'Hotels and chalets");
  edit(rel, "\n  : { call: 'Call', booking:", "\n  : fr\n  ? ACT_FR\n  : { call: 'Call', booking:");
  edit(rel, ": tr ? '/tr/stay/' : '/en/stay/';", ": tr ? '/tr/stay/' : fr ? '/fr/stay/' : '/en/stay/';");
  edit(rel, ": ur ? '/ur/' : tr ? '/tr/' : '/en/' },\n    { name: C.title, path: selfPath },", ": ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/' },\n    { name: C.title, path: selfPath },");
  for (const [a, b] of rating) edit(rel, a, b);

  const dv = 'StayDetailView';
  const drel = viewRel(dv);
  edit(drel, "const zh = lang === 'zh';\nconst d = entry.data;", "const zh = lang === 'zh';\nconst fr = lang === 'fr';\nconst d = entry.data;");
  edit(drel, "import ShareButton from '../ShareButton.astro';\n", "// kept before ShareButton: Astro orders a page's CSS by import position, and an import after it would move\n// ShareButton's rules ahead of this view's rules on every language\nimport { frDecimal1, frInt } from '../../lib/fr-count';\nimport ShareButton from '../ShareButton.astro';\n");
  for (const f of ['area', 'blurb', 'alt']) chain(drel, f, ';');
  edit(drel, 'tr ? d.body_tr : undefined) ?? d.body_en)', 'tr ? d.body_tr : fr ? d.body_fr : undefined) ?? d.body_en)');
  localizeFr(dv, 'C');
  edit(drel, ": tr ? '/tr/stay/' : '/en/stay/';", ": tr ? '/tr/stay/' : fr ? '/fr/stay/' : '/en/stay/';");
  edit(drel, ": ur ? '/ur/' : tr ? '/tr/' : '/en/' },\n    { name: C.indexName", ": ur ? '/ur/' : tr ? '/tr/' : fr ? '/fr/' : '/en/' },\n    { name: C.indexName");
  for (const [a, b] of rating) edit(drel, a, b);
}

// ═════════════ 9) ui-sections (keys other than ui:*), the ui.ts fr block, header and footer ═════════════
{
  const vw = 'AttractionsView';
  const rel = viewRel(vw);
  // list separator: written with the attractions batch; the reviewed value must be the one in the code
  if (get('AttractionsView@topSep') !== ' et ') throw new Error('AttractionsView@topSep changed: update topSep');
  edit(rel, "de ? ' und ' : n > 2 ? ', and ' : ' and ') : ', ');", "de ? ' und ' : fr ? ' et ' : n > 2 ? ', and ' : ' and ') : ', ');");
  const lead = tplFr(get('AttractionsView@heroLead'), {
    x1: 'frCount(items.length, FR_NOUNS.place)',
    x2: 'frList(groups.map((g) => `${catLabel(g.cat, \'fr\')} (${g.list.length})`), FR_AND)',
  }, 'AttractionsView@heroLead');
  edit(rel, "        : lead;\n\n// هيرو الصفحة", `        : leisure && fr\n          ? ${lead}\n        : lead;\n\n// هيرو الصفحة`);
  edit(rel, "import { DE_HUB_NOUNS, DE_GROUP_LABELS, joinDe } from '../../data/de-nouns';\n", "import { DE_HUB_NOUNS, DE_GROUP_LABELS, joinDe } from '../../data/de-nouns';\nimport { frCount, frList } from '../../lib/fr-count';\nimport { FR_NOUNS, FR_AND } from '../../data/fr-nouns';\n");
  viewConsts(vw, 'AttractionsView-markets', { FR_MARKETS_LINK: get('AttractionsView@markup.0') }, '// sizes الصور بحسب موضع البطاقة');
  edit(rel, "{leisure && g.cat === 'market' && (ar || lang === 'en') && (", "{leisure && g.cat === 'market' && (ar || lang === 'en' || fr) && (");
  edit(rel, "{ar ? 'أسواق المزارعين والأسواق اليومية' : 'Farmers’ markets and daily souqs'}", "{ar ? 'أسواق المزارعين والأسواق اليومية' : fr ? FR_MARKETS_LINK : 'Farmers’ markets and daily souqs'}");

  // seo-benefits: the five French strings and the French evidence rule (label_fr/value_fr), as ru/de
  const sb = 'src/data/seo-benefits.ts';
  const { SEO_BENEFITS, SEO_BENEFIT_KEYS } = await imp(sb);
  edit(sb, 'label_de?: string; value_de?: string; verified?: boolean }>;', 'label_de?: string; value_de?: string; label_fr?: string; value_fr?: string; verified?: boolean }>;');
  edit(sb, "export type BenefitLang = 'ar' | 'en' | 'ru' | 'de';", "export type BenefitLang = 'ar' | 'en' | 'ru' | 'de' | 'fr';");
  edit(sb, "lang === 'de' ? p.label_de && p.value_de : p.label_en && p.value_en)));", "lang === 'de' ? p.label_de && p.value_de : lang === 'fr' ? p.label_fr && p.value_fr : p.label_en && p.value_en)));");
  edit(sb, '{ ar: string; en: string; ru?: string; de?: string; requires:', '{ ar: string; en: string; ru?: string; de?: string; fr?: string; requires:');
  for (const k of SEO_BENEFIT_KEYS) {
    checkAr(`seoBenefits:${k}`, SEO_BENEFITS[k].ar);
    const de = SEO_BENEFITS[k].de;
    if (de.includes("'")) throw new Error(`seo-benefits ${k}: quote in de`);
    insertAfter(sb, `de: '${de}'`, `, fr: ${q(get(`seoBenefits:${k}`))}`);
  }
  edit(sb, "// The five `de` strings: de-translation/output/seo-geo-de-2026-12/ui-titles/de-final.json.\n", "// The five `de` strings: de-translation/output/seo-geo-de-2026-12/ui-titles/de-final.json.\n//\n// French: a `fr` string from fr-translation/output/phase-3/ui-sections (evidence: label_fr and value_fr). The French\n// attraction title is not composed from it yet: DetailView keeps seoTitle_fr or the page title.\n");

  // ui.ts: the ui:* keys of the data batches (ui-sections keys belong to apply-attractions.mjs) and the brief's keys
  const { ui } = await imp('src/i18n/ui.ts');
  const keys = keysOf('ui:').filter((k) => V.get(k).batch !== 'ui-sections');
  const lines = [];
  for (const k of keys) {
    const key = k.slice(3);
    checkAr(k, ui.ar[key]);
    lines.push(`    '${key}': ${q(get(k))},\n`);
  }
  for (const [key, v] of Object.entries(BRIEF_UI)) lines.push(`    '${key}': ${q(v)},\n`);
  for (const [key, { ar: arV, fr: frV }] of Object.entries(RULED_UI)) {
    if (ui.ar[key] !== arV) throw new Error(`ui.ts ar: ${key} is ${JSON.stringify(ui.ar[key])}, the ruling was made on ${JSON.stringify(arV)}`);
    lines.push(`    '${key}': ${q(frV)},\n`);
  }
  const uiRel = 'src/i18n/ui.ts';
  const uo = rd(uiRel);
  const frStart = once(uo, '\n  fr: {\n', uiRel);
  const frBlock = uo.s.slice(frStart, uo.s.indexOf('} as Record<string, string>', frStart)).replace(/ {4}\/\/ @fr-apply:begin data-ui\n[\s\S]*?\/\/ @fr-apply:end data-ui\n/, '');
  for (const l of lines) { const key = /'([^']+)'/.exec(l)[1]; if (frBlock.includes(`'${key}':`)) throw new Error(`ui.ts fr: ${key} already outside the data-ui region`); }
  region(uiRel, 'data-ui', `    // guide pages (phase 3): written by fr-translation/output/phase-3/apply-data.mjs from the data batches' fr.rev.json
${lines.join('')}`, '    // @fr-apply:begin attractions-ui\n', { indent: '    ' });

  // header and footer: the French guide pages exist, so their links leave the English fallback
  const hd = 'src/components/Header.astro';
  for (const seg of ['souqs-parks-farms', 'events', 'fruits', 'restaurants-cafes', 'stay']) edit(hd, `tr ? '/tr/${seg}/' : '/en/${seg}/',`, `tr ? '/tr/${seg}/' : fr ? '/fr/${seg}/' : '/en/${seg}/',`);
  edit(hd, "{ href: ar ? '/trails/' : fr ? '/en/trails/' : `/${lang}/trails/`, label: t('nav.trails') },", "{ href: ar ? '/trails/' : `/${lang}/trails/`, label: t('nav.trails') },");
  edit(hd, "    // أسواق المزارعين عربي/إنجليزي فقط (src/lib/routes.ts MARKETS_ALT)\n    ...(ar || lang === 'en' ? [{ href: marketsHref(lang)", "    // farmers' markets: the languages of MARKETS_ALT (src/lib/routes.ts)\n    ...(ar || lang === 'en' || fr ? [{ href: marketsHref(lang)");
  const ft = 'src/components/Footer.astro';
  edit(ft, "lang === 'tr' ? '/tr/souqs-parks-farms/' : '/en/souqs-parks-farms/';", "lang === 'tr' ? '/tr/souqs-parks-farms/' : fr ? '/fr/souqs-parks-farms/' : '/en/souqs-parks-farms/';");
  edit(ft, "lang === 'tr' ? '/tr/fruits/' : '/en/fruits/' },", "lang === 'tr' ? '/tr/fruits/' : fr ? '/fr/fruits/' : '/en/fruits/' },");
  for (const seg of ['restaurants-cafes', 'stay', 'events']) edit(ft, `tr ? '/tr/${seg}/' : '/en/${seg}/' },`, `tr ? '/tr/${seg}/' : fr ? '/fr/${seg}/' : '/en/${seg}/' },`);
  edit(ft, "{ label: t('nav.trails'), href: ar ? '/trails/' : fr ? '/en/trails/' : `/${lang}/trails/` },", "{ label: t('nav.trails'), href: ar ? '/trails/' : `/${lang}/trails/` },");
  edit(ft, "      ...(ar || lang === 'en' ? [{ label: t('foot.l.tools'), href: toolsHref(lang) }] : []),", "      ...(ar || lang === 'en' || fr ? [{ label: t('foot.l.tools'), href: toolsHref(lang) }] : []),");
  edit('src/data/home-copy.ts', "paths: { attractions: '/fr/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/en/trails/' },", "paths: { attractions: '/fr/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/fr/trails/' },");
}

// ═════════════ 10) French pages, alternates of the other languages, sitemap pairs ═════════════
{
  const page = (rel, text) => gen(`src/pages/fr/${rel}`, text);
  const head = (what) => `---\n// ${what}: generated by fr-translation/output/phase-3/apply-data.mjs (French text from the phase-3 batches)\n`;
  const AR_DIR = { events: 'فعاليات', fruits: 'ثمار', 'restaurants-cafes': 'مطاعم-ومقاهي', 'souqs-parks-farms': 'أسواق-ومنتزهات-ومزارع', stay: 'إقامة' };
  const altOf = (seg) => `{ ar: '/${AR_DIR[seg]}/', en: '/en/${seg}/', zh: '/zh/${seg}/', de: '/de/${seg}/', ru: '/ru/${seg}/', ur: '/ur/${seg}/', tr: '/tr/${seg}/', fr: '/fr/${seg}/' }`;
  // the alternates of every language version of these indexes gain the French page
  for (const seg of Object.keys(AR_DIR)) {
    for (const dir of ['en', 'zh', 'de', 'ru', 'ur', 'tr']) edit(`src/pages/${dir}/${seg}/index.astro`, `tr: '/tr/${seg}/' };`, `tr: '/tr/${seg}/', fr: '/fr/${seg}/' };`);
    edit(`src/pages/${AR_DIR[seg]}/index.astro`, `tr: '/tr/${seg}/' };`, `tr: '/tr/${seg}/', fr: '/fr/${seg}/' };`);
  }
  page('events/index.astro', `${head('French events list (EventsView fr block, EVENTS_FR)')}import EventsView from '../../../components/views/EventsView.astro';
const alt = ${altOf('events')};
---
<EventsView lang="fr" alt={alt} />
`);
  page('events/[slug].astro', `${head('French event page (EVENTS_FR, EventDetailView fr block); the recurring seasons only, as tr')}import EventDetailView from '../../../components/views/EventDetailView.astro';
import { eventsFor, eventAlt } from '../../../data/events';

export function getStaticPaths() {
  return eventsFor('fr').filter((ev) => !ev.oneOff).map((ev) => ({ params: { slug: ev.slug }, props: { ev } }));
}

const { ev } = Astro.props;
const alt = eventAlt(ev.id);
---
<EventDetailView ev={ev} lang="fr" alt={alt} />
`);
  page('fruits/index.astro', `${head('French seasonal fruits page (FruitsView fr block, FRUIT_GROUPS_FR)')}import FruitsView from '../../../components/views/FruitsView.astro';
const alt = ${altOf('fruits')};
---
<FruitsView lang="fr" alt={alt} />
`);
  page('souqs-parks-farms/index.astro', `${head('French souqs, parks and farms page (AttractionsView, leisure scope)')}import AttractionsView from '../../../components/views/AttractionsView.astro';
const alt = ${altOf('souqs-parks-farms')};
---
<AttractionsView lang="fr" alt={alt} scope="leisure" />
`);
  page('restaurants-cafes/index.astro', `${head('French restaurants and cafés index (DiningView fr block, *_fr card fields)')}import DiningView from '../../../components/views/DiningView.astro';
const alt = ${altOf('restaurants-cafes')};
---
<DiningView lang="fr" alt={alt} />
`);
  for (const [coll, seg, View, altFn] of [['dining', 'restaurants-cafes', 'DiningDetailView', 'diningAlt'], ['stay', 'stay', 'StayDetailView', 'stayAlt']]) {
    page(`${seg}/[slug].astro`, `${head(`French ${coll} page: built where the English body passes the threshold (100 words) and body_fr exists, the gate of ${altFn}`)}import { getCollection } from 'astro:content';
import { ${altFn} } from '../../../lib/routes';
import ${View} from '../../../components/views/${View}.astro';

export async function getStaticPaths() {
  const WORD_MIN_EN = 100;
  const words = (t: string) => t.trim().split(/\\s+/).filter(Boolean).length;
  const items = await getCollection('${coll}');
  return items
    .filter((e) => {
      const body = e.data.body_en.trim();
      return words(body) >= WORD_MIN_EN && body !== e.data.blurb_en && !!e.data.body_fr?.trim();
    })
    .map((entry) => ({
      params: { slug: entry.data.slug_en },
      props: { entry, alt: ${altFn}(entry.data) },
    }));
}
const { entry, alt } = Astro.props;
---
<${View} entry={entry} lang="fr" alt={alt} />
`);
  }
  page('stay/index.astro', `${head('French places-to-stay index (StayView fr block, *_fr card fields)')}import StayView from '../../../components/views/StayView.astro';
const alt = ${altOf('stay')};
---
<StayView lang="fr" alt={alt} />
`);
  page('trails/index.astro', `${head('French trails index (trails.fr.json)')}import TrailsIndexView from '../../../components/views/TrailsIndexView.astro';
import { trailsIndexAlt } from '../../../lib/trails';
---
<TrailsIndexView lang="fr" alt={trailsIndexAlt()} />
`);
  page('trails/[slug].astro', `${head('French trail page (trails.fr.json)')}import TrailView from '../../../components/views/TrailView.astro';
import { TRAILS, type Trail } from '../../../data/trails';
import { trailAlt } from '../../../lib/trails';

export function getStaticPaths() {
  return TRAILS.map((trail) => ({ params: { slug: trail.slug }, props: { trail } }));
}
const { trail } = Astro.props as { trail: Trail };
---
<TrailView trail={trail} lang="fr" alt={trailAlt(trail)} />
`);
  page('unesco/index.astro', `${head('French UNESCO components page (UNESCO_I18N.fr)')}import UnescoComponentsView from '../../../components/views/UnescoComponentsView.astro';
import { staticAlt } from '../../../lib/routes';
---
<UnescoComponentsView lang="fr" alt={staticAlt('unesco')} />
`);
  page('visa-guide/index.astro', `${head('French visa guide (visa-guide.fr.ts)')}import VisaGuideView from '../../../components/views/VisaGuideView.astro';
---
<VisaGuideView lang="fr" />
`);
  page('getting-around/index.astro', `${head('French getting-around page (transport.fr.ts)')}import TransportView from '../../../components/views/TransportView.astro';
import { TRANSPORT_ALT } from '../../../data/transport-i18n';
---
<TransportView lang="fr" alt={TRANSPORT_ALT} />
`);
  page('emergency/index.astro', `${head('French emergency page (emergency.fr.ts)')}import EmergencyView from '../../../components/views/EmergencyView.astro';
import { EMERGENCY_ALT } from '../../../data/emergency-i18n';
---
<EmergencyView lang="fr" alt={EMERGENCY_ALT} />
`);
  page('online-stores/index.astro', `${head('French online stores directory (stores-directory.fr.json)')}import StoresDirectoryView from '../../../components/views/StoresDirectoryView.astro';
---
<StoresDirectoryView lang="fr" />
`);
  page('farmers-markets/index.astro', `${head("French farmers' markets page (farmers-markets.ts fr entries)")}import FarmersMarketsView from '../../../components/views/FarmersMarketsView.astro';
import { MARKETS_ALT } from '../../../lib/routes';
---
<FarmersMarketsView lang="fr" alt={MARKETS_ALT} />
`);
  page('travel-tools/index.astro', `${head('French travel tools page (travel-tools.ts fr entries)')}import TravelToolsView from '../../../components/views/TravelToolsView.astro';
import { TOOLS_ALT } from '../../../lib/routes';
---
<TravelToolsView lang="fr" alt={TOOLS_ALT} />
`);

  // sitemap pairs
  const pd = 'src/lib/page-dates.ts';
  for (const seg of Object.keys(AR_DIR)) edit(pd, `tr: '/tr/${seg}/', lastmod:`, `tr: '/tr/${seg}/', fr: '/fr/${seg}/', lastmod:`);
  const trLine = "      tr: eventsFor('tr').find((x) => x.id === e.id && !x.oneOff) ? '/tr/events/' + eventsFor('tr').find((x) => x.id === e.id)!.slug + '/' : undefined,\n";
  edit(pd, trLine, `${trLine}${trLine.replaceAll("'tr'", "'fr'").replace("'/tr/events/'", "'/fr/events/'").replace('      tr:', '      fr:')}`);
}


// ═════════════ 11) checks, then write (or compare) ═════════════
{
  // every ui:* key of the data batches went through the section that owns it
  const owned = DATA_UI.map(([, k]) => k).sort().join('\n');
  const written = keysOf('ui:').filter((k) => V.get(k).batch !== 'ui-sections').map((k) => k.slice(3)).sort().join('\n');
  if (owned !== written) throw new Error('ui keys: the data sections and the ui.ts region disagree');
}
// inline keys (`<View>@…`): their Arabic source must still be in the view (a placeholder splits it)
for (const k of [...V.keys()].filter((x) => /^[A-Z]\w*View@/.test(x) && used.has(x))) {
  const src = rd(viewRel(k.slice(0, k.indexOf('@')))).raw.replace(/\r\n/g, '\n');
  const parts = AR.get(k).split(/\{\w+\}|\$\{[^}]*\}/).map((x) => x.trim()).filter((x) => AR_LETTER.test(x));
  for (const part of parts) if (!src.includes(part)) { staleAr.push(k); break; }
}
if (staleAr.length) throw new Error(`Arabic source changed since the batch (re-run the batch): ${staleAr.join(', ')}`);
// every reviewed value is placed; the ui:*/distance:* keys of ui-sections belong to apply-attractions.mjs
const unused = [...V.keys()].filter((k) => !used.has(k) && !(V.get(k).batch === 'ui-sections' && /^(?:ui|distance):/.test(k)));
if (unused.length) throw new Error(`reviewed keys not placed: ${unused.join(', ')}`);

for (const [b, obj] of FINALS) gen(`fr-translation/output/phase-3/${b}/final.json`, `${JSON.stringify(obj, null, 2)}\n`);

const changed = [];
for (const [rel, o] of files) {
  const out = o.crlf ? o.s.replace(/\n/g, '\r\n') : o.s;
  if (out === o.raw) continue;
  changed.push(rel);
  if (!CHECK) {
    fs.mkdirSync(path.dirname(path.join(REPO, rel)), { recursive: true });
    fs.writeFileSync(path.join(REPO, rel), out);
  }
}
const placed = used.size - [...used].filter((k) => k.startsWith('leaf:')).length;
console.log(`apply-data: ${V.size} reviewed values (${normalized} normalized), ${placed} placed; ${files.size} files read, ${changed.length} ${CHECK ? 'would change' : 'written'}`);
for (const rel of changed) console.log(`  ${rel}`);
if (FR_DEVIATIONS.length) {
  console.log('deviations from the reviewed text (rules of the brief):');
  for (const [k, a, b] of FR_DEVIATIONS) console.log(`  ${k}: ${q(a)} -> ${q(b)}`);
}
if (CHECK && changed.length) process.exit(1);
