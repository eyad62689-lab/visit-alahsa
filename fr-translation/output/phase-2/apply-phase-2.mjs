// Writes the approved French phase-2 strings into the site sources. Re-runnable: every block it owns is
// replaced in place (marker-delimited regions, or a single fr entry located by its neighbours), so a second
// run after a final.json update rewrites the text with no duplication; a run on unchanged inputs changes nothing.
//
//   node fr-translation/output/phase-2/apply-phase-2.mjs          write
//   node fr-translation/output/phase-2/apply-phase-2.mjs --check  exit 1 if any file would change
//
// No argument is a path: the sources are fixed below, relative to this file.
// Sources (final.json, after tools/fr-typo.mjs):
//   output/sample-1/home                  HOME_COPY, home-chapters entries, ui keys of the home
//   output/sample-1/functional-report-404 ReportView, ReportThanksView, 404, shell ui keys
//   output/phase-2/ui-shell               nav/foot/list/fav/advisor ui keys, CATEGORY_LABELS, oasis-facts,
//                                         FRIDAY_WORD, groupsHint, OASIS_NAME
//   output/phase-2/about                  AboutView
//   output/phase-2/legal-a, legal-b       LegalView, SEO_DESC, LEGAL_SECTIONS_FR
//   output/phase-2/cards-a, cards-b       title_fr / summary_fr of the attractions (body_fr is refused)
// Values are passed through normalizeFr (idempotent on text the typography tool already fixed) and written
// as JSON string literals, so U+00A0 and U+2019 reach the source untouched.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '..');
const REPO = path.resolve(HERE, '..', '..', '..');
const CHECK = process.argv.includes('--check');
const { normalizeFr } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);

// ───────────── inputs ─────────────
const SOURCES = ['sample-1/home', 'sample-1/functional-report-404', 'phase-2/ui-shell', 'phase-2/about', 'phase-2/legal-a', 'phase-2/legal-b', 'phase-2/cards-a', 'phase-2/cards-b'];
const V = new Map(); // key -> { value, from }
const used = new Set();
let normalized = 0;
for (const s of SOURCES) {
  const j = JSON.parse(fs.readFileSync(path.join(OUT, ...s.split('/'), 'final.json'), 'utf8'));
  for (const [k, raw] of Object.entries(j)) {
    if (typeof raw !== 'string') throw new Error(`${s}: ${k} is not a string`);
    const value = normalizeFr(raw);
    if (value !== raw) normalized++;
    const prev = V.get(k);
    if (prev && prev.value !== value) throw new Error(`${k}: different values in ${prev.from} and ${s}`);
    V.set(k, { value, from: s });
  }
}
const get = (k) => {
  const e = V.get(k);
  if (!e) throw new Error(`missing key: ${k}`);
  used.add(k);
  return e.value;
};
const has = (k) => V.has(k);
const q = (s) => JSON.stringify(s);
const keysWith = (prefix) => [...V.keys()].filter((k) => k.startsWith(prefix));
// keys deliberately not written: no slot on the French pages of this phase
const SKIP = [/^HYBRID_COPY\./, /^404\.description$/];

// ───────────── file helpers (CRLF kept per file) ─────────────
const files = new Map();
const rd = (rel) => {
  if (!files.has(rel)) {
    const raw = fs.readFileSync(path.join(REPO, rel), 'utf8');
    files.set(rel, { raw, crlf: raw.includes('\r\n'), s: raw.replace(/\r\n/g, '\n') });
  }
  return files.get(rel);
};
const count = (s, a) => s.split(a).length - 1;
const once = (o, a, label) => { const n = count(o.s, a); if (n !== 1) throw new Error(`${label}: anchor found ${n}x: ${a.slice(0, 70)}`); return o.s.indexOf(a); };
/** Replace the body between `// @fr-apply:begin <id>` and `// @fr-apply:end <id>`; if absent, insert the
 *  delimited region at `where`: a string that must occur once (inserted before it, or `skip` characters
 *  into it), or a function of the file text returning an index. `c` is the comment leader. */
function region(rel, id, body, where, { indent = '', c = '//', skip = 0 } = {}) {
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
    if (!where) throw new Error(`${rel}: region ${id} missing and no insertion point`);
    const at = typeof where === 'function' ? where(o.s) : once(o, where, `${rel} ${id}`) + skip;
    if (!(at >= 0)) throw new Error(`${rel}: region ${id}: no insertion point`);
    o.s = o.s.slice(0, at) + block + o.s.slice(at);
  } else throw new Error(`${rel}: region ${id} markers ${b}/${e}`);
}
/** In a slice of the file (from `start` to the first `stop` after it), apply fn. */
function within(rel, start, stop, fn) {
  const o = rd(rel);
  const i = once(o, start, rel);
  const j = o.s.indexOf(stop, i + start.length);
  if (j < 0) throw new Error(`${rel}: no ${stop.slice(0, 40)} after ${start.slice(0, 40)}`);
  const seg = fn(o.s.slice(i, j));
  o.s = o.s.slice(0, i) + seg + o.s.slice(j);
}
const STR = String.raw`(?:'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")`;
/** In a multi-line record, put `fr: <v>,` right after the `tr:` entry (replacing an fr entry or its fallback). */
function setFrLine(seg, value, label) {
  const tr = new RegExp(String.raw`\n([ \t]+)tr: ${STR},`).exec(seg);
  if (!tr) throw new Error(`${label}: no tr entry`);
  const cleaned = seg.replace(new RegExp(String.raw`\n[ \t]*// fr: falls back to English until its batch lands`, 'g'), '')
    .replace(new RegExp(String.raw`\n[ \t]+fr: ${STR},`, 'g'), '');
  const t2 = new RegExp(String.raw`\n([ \t]+)tr: ${STR},`).exec(cleaned);
  const at = t2.index + t2[0].length;
  return `${cleaned.slice(0, at)}\n${t2[1]}fr: ${q(value)},${cleaned.slice(at)}`;
}
/** In a one-line record `{ …, tr: '…' }`, append `, fr: <v>` before the closing brace. */
function setFrInline(line, value, label) {
  const cleaned = line.replace(new RegExp(String.raw`, fr: ${STR}`, 'g'), '');
  const m = new RegExp(String.raw`(tr: ${STR})( \})`).exec(cleaned);
  if (!m) throw new Error(`${label}: no inline tr entry`);
  return cleaned.slice(0, m.index) + `${m[1]}, fr: ${q(value)}${m[2]}` + cleaned.slice(m.index + m[0].length);
}
function lineOf(rel, re, fn, label) {
  const o = rd(rel);
  const ms = [...o.s.matchAll(re)];
  if (ms.length !== 1) throw new Error(`${label}: line matched ${ms.length}x`);
  const m = ms[0];
  o.s = o.s.slice(0, m.index) + fn(m[0]) + o.s.slice(m.index + m[0].length);
}

// ───────────── 1) ui.ts: the fr block ─────────────
{
  const RESERVED = (k) => (k.startsWith('advisor.') && k !== 'advisor.close' && k !== 'advisor.send') || k === 'list.countLead' || k === 'list.top' || k.startsWith('meta.');
  const o = rd('src/i18n/ui.ts');
  const arBlock = o.s.slice(o.s.indexOf('\n  ar: {'), o.s.indexOf('\n  en: {'));
  const groups = [
    ['shell: skip link, menus, search, breadcrumbs, language suggestion, report form (output/sample-1/functional-report-404)', 'sample-1/functional-report-404'],
    ['home: site name, hero and facts (output/sample-1/home)', 'sample-1/home'],
    ['navigation, footer, attractions index, saved places, advisor buttons (output/phase-2/ui-shell)', 'phase-2/ui-shell'],
  ];
  const seen = new Set();
  let body = '    // fr (fr-FR): written by fr-translation/output/phase-2/apply-phase-2.mjs from the approved final.json files.\n'
    + '    // Keys that change page behaviour are held back (advisor.* except close/send, list.countLead, list.top, meta.*).\n';
  for (const [title, from] of groups) {
    const keys = [...V.keys()].filter((k) => k.startsWith('ui:') && V.get(k).from === from).map((k) => k.slice(3));
    body += `    // ${title}\n`;
    for (const k of keys) {
      if (RESERVED(k)) throw new Error(`reserved ui key in final.json: ${k}`);
      if (!arBlock.includes(`'${k}':`)) throw new Error(`ui key not in the ar block: ${k}`);
      if (seen.has(k)) continue;
      seen.add(k);
      body += `    '${k}': ${q(get(`ui:${k}`))},\n`;
    }
  }
  // the gold header button names the same destination as nav.plan (C43-b)
  body += `    // header gold button: the same text as nav.plan\n    'nav.planVisit': ${q(get('ui:nav.plan'))},\n`;
  const open = '\n  fr: {\n';
  const close = '  } as Record<string, string>,\n} as const;';
  const i = once(o, open, 'ui.ts fr block');
  let j = once(o, close, 'ui.ts end');
  if (j < i) throw new Error('ui.ts: fr block is not the last block');
  // a later phase's region at the end of the block (phase-3/apply-attractions.mjs) is kept as it is
  const later = o.s.indexOf('    // @fr-apply:begin ', i);
  if (later >= 0 && later < j) j = later;
  o.s = o.s.slice(0, i + open.length) + body + o.s.slice(j);
  console.log(`ui.ts: ${seen.size + 1} keys in the fr block`);
}

// ───────────── 2) attractions: title_fr / summary_fr ─────────────
{
  const dir = 'src/content/attractions';
  const cardKeys = [...V.keys()].filter((k) => /^phase-2\/cards-[ab]$/.test(V.get(k).from));
  const bySlug = new Map();
  for (const k of cardKeys) {
    const m = /^([a-z0-9-]+)\.(title|summary)$/.exec(k);
    if (!m) throw new Error(`card key is not title/summary (body_fr and the rest wait for phase 3): ${k}`);
    if (!bySlug.has(m[1])) bySlug.set(m[1], {});
    bySlug.get(m[1])[m[2]] = get(k);
  }
  // authorised edits of approved card text, shared with phase 3 (phase-3/card-overrides.json)
  const ovFile = path.join(OUT, 'phase-3', 'card-overrides.json');
  const overrides = fs.existsSync(ovFile) ? JSON.parse(fs.readFileSync(ovFile, 'utf8')) : {};
  for (const [k, ov] of Object.entries(overrides)) {
    const m = /^([a-z0-9-]+)\.(title|summary)$/.exec(k);
    const c = m && bySlug.get(m[1]);
    if (!c || !c[m[2]]) throw new Error(`card override ${k}: no such card text`);
    if (c[m[2]].split(ov.from).length !== 2) throw new Error(`card override ${k}: «${ov.from}» not found once`);
    c[m[2]] = c[m[2]].replace(ov.from, () => ov.to);
  }
  const mdFiles = fs.readdirSync(path.join(REPO, dir)).filter((f) => f.endsWith('.md'));
  if (bySlug.size !== mdFiles.length) throw new Error(`cards for ${bySlug.size} attractions, ${mdFiles.length} files`);
  for (const [slug, c] of bySlug) {
    if (!c.title || !c.summary) throw new Error(`${slug}: title and summary are both required`);
    const rel = `${dir}/${slug}.md`;
    if (!fs.existsSync(path.join(REPO, rel))) throw new Error(`no attraction file for ${slug}`);
    const o = rd(rel);
    const fm = o.s.slice(0, o.s.indexOf('\n---', 4));
    // body_fr and the other page fields belong to phase 3 (its `page` region); never written here
    if (/^body_fr:/m.test(fm.replace(/# @fr-apply:begin page\n[\s\S]*?# @fr-apply:end page\n/, ''))) throw new Error(`${rel}: body_fr outside the phase-3 page region`);
    // outside the generated region no French card field may exist
    const outside = fm.replace(/# @fr-apply:begin card\n[\s\S]*?# @fr-apply:end card\n/, '');
    if (/^(title|summary)_fr:/m.test(outside)) throw new Error(`${rel}: title_fr/summary_fr outside the generated region`);
    // the French card fields sit right before slug_ar, after the other languages' fields
    region(rel, 'card', `title_fr: ${q(c.title)}\nsummary_fr: ${q(c.summary)}\n`, '\nslug_ar:', { c: '#', skip: 1 });
  }
  console.log(`attractions: title_fr/summary_fr for ${bySlug.size} files`);
}

// ───────────── 3) home-copy.ts: HOME_LANGS and HOME_COPY.fr ─────────────
{
  const rel = 'src/data/home-copy.ts';
  const H = (k) => q(get(`HOME_COPY.${k}`));
  const pairs = (base, ids) => ids.map((id) => `['${id}', ${H(`${base}.${id}`)}]`).join(', ');
  const body = `  fr: {
    seo: {
      title: ${H('seo.title')},
      description: ${H('seo.description')},
      place: ${H('seo.place')},
      country: ${H('seo.country')},
    },
    arrow: '→',
    sep: ' ',
    // built under /fr/ in phase 2: the attractions index; the rest goes to English until its batch lands
    paths: { attractions: '/fr/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/en/trails/' },
    gate: {
      title: ${H('gate.title')},
      lead: ${H('gate.lead')},
      begin: ${H('gate.begin')},
      skip: ${H('gate.skip')},
    },
    rail: {
      label: ${H('rail.label')},
      items: [${pairs('rail.items', ['ch-gate', 'ch-water', 'ch-qarah', 'ch-map', 'ch-memory', 'ch-plan', 'ch-finale'])}],
    },
    water: {
      title: ${H('water.title')},
      lead: ${H('water.lead')},
      springsL: ${H('water.springsL')},
      srcLabel: ${H('water.srcLabel')},
      srcGuinness: ${H('water.srcGuinness')},
      srcMid: ${H('water.srcMid')},
      srcUnesco: ${H('water.srcUnesco')},
      srcEnd: ${H('water.srcEnd')},
      link: ${H('water.link')},
    },
    qarah: {
      title: ${H('qarah.title')},
      drag: ${H('qarah.drag')},
      timeLabel: ${H('qarah.timeLabel')},
      times: [${[0, 1, 2, 3].map((i) => H(`qarah.times.${i}`)).join(', ')}],
      link: ${H('qarah.link')},
    },
    map: {
      title: ${H('map.title')},
      lead: ${H('map.lead')},
      svgLabel: ${H('map.svgLabel')},
      km: ${H('map.km')},
      legend: ${H('map.legend')},
      empty: ${H('map.empty')},
      more: ${H('map.more')},
      link: ${H('map.link')},
    },
    memory: {
      title: ${H('memory.title')},
      lead: ${H('memory.lead')},
      track: ${H('memory.track')},
      link: ${H('memory.link')},
    },
    plan: {
      title: ${H('plan.title')},
      lead: ${H('plan.lead')},
      link: ${H('plan.link')},
      int: { legend: ${H('plan.int.legend')}, opts: [${pairs('plan.int.opts', ['heritage', 'nature', 'markets'])}] },
      dur: { legend: ${H('plan.dur.legend')}, opts: [${pairs('plan.dur.opts', ['1', '2', '3'])}] },
      com: { legend: ${H('plan.com.legend')}, opts: [${pairs('plan.com.opts', ['family', 'friends', 'solo'])}] },
      L: { wait: ${H('plan.L.wait')}, title: ${H('plan.L.title')}, days: [${[0, 1, 2].map((i) => H(`plan.L.days.${i}`)).join(', ')}], trail: ${H('plan.L.trail')}, place: ${H('plan.L.place')}, saved: ${H('plan.L.saved')} },
    },
    finale: {
      title: ${H('finale.title')},
      lead: ${H('finale.lead')},
      plan: ${H('finale.plan')},
      open: ${H('finale.open')},
      replay: ${H('finale.replay')},
    },
    saved: { count: ${H('saved.count')}, build: ${H('saved.build')} },
  },
`;
  const left = keysWith('HOME_COPY.').filter((k) => !used.has(k));
  if (left.length) throw new Error(`HOME_COPY keys with no slot: ${left.join(', ')}`);
  region(rel, 'home-copy', body, '};\n\nexport const isHomeLang', { indent: '  ' });
  const o = rd(rel);
  const m = /export const HOME_LANGS = \[([^\]]*)\] as const;/.exec(o.s);
  if (!m) throw new Error('HOME_LANGS');
  if (!m[1].includes("'fr'")) o.s = o.s.replace(m[0], `export const HOME_LANGS = [${m[1]}, 'fr'] as const;`);
}

// ───────────── 4) home-chapters.ts ─────────────
{
  const rel = 'src/data/home-chapters.ts';
  for (const slug of ['jalaniyah', 'qaisariyah']) {
    lineOf(rel, new RegExp(String.raw`\{ slug: '${slug}', date: \{[^\n]*\} \},`, 'g'), (l) => setFrInline(l, get(`MEMORY_CARDS.${slug}.date`), slug), `MEMORY_CARDS ${slug}`);
  }
  for (const id of ['heritage-1', 'heritage-2', 'heritage-3', 'nature-1', 'nature-2', 'nature-3', 'markets-1', 'markets-2', 'markets-3']) {
    lineOf(rel, new RegExp(String.raw`(?<='${id}': \{\n(?:    //[^\n]*\n)*)    title: \{[^\n]*\},`, 'g'), (l) => setFrInline(l, get(`TEMPLATES.${id}.title`), id), `TEMPLATES ${id}`);
  }
  within(rel, 'const ASFAR_NOTE: Record<HomeLang, string> = {', '\n};', (seg) => setFrLine(seg, get('ASFAR_NOTE'), 'ASFAR_NOTE'));
  for (const [c, id] of [['family', 'family'], ['friends', 'friends'], ['solo', 'soloWalk'], ['solo', 'soloMuseum']]) {
    within(rel, `      id: '${id}',\n`, '\n      },', (seg) => setFrLine(seg, get(`COMPANION_TIPS.${c}.${id}`), `tip ${id}`));
  }
}

// ───────────── 5) categories, oasis-facts, plan-data, schema, groupsHint ─────────────
{
  const C = (k) => q(get(`categories:CATEGORY_LABELS.${k}`));
  const cats = ['historic', 'museum', 'religious', 'nature', 'parks', 'market', 'farm', 'experience', 'taste', 'events'];
  const body = `  fr: {\n${cats.map((k) => `    ${k}: ${C(k)},`).join('\n')}\n  },\n`;
  region('src/lib/categories.ts', 'category-labels', body, '};\n\nexport const CATEGORY_ORDER', { indent: '  ' });

  const of = 'src/data/oasis-facts.ts';
  within(of, '  palms: {', '  fruitTrees: {', (seg) => {
    const p = seg.indexOf('    plus: {'), s = seg.indexOf('    short: {');
    return seg.slice(0, p) + setFrLine(seg.slice(p, s), get('oasis-facts:OASIS_FACTS.palms.plus'), 'palms.plus')
      + setFrLine(seg.slice(s), get('oasis-facts:OASIS_FACTS.palms.short'), 'palms.short');
  });
  within(of, '  fruitTrees: {', '  /** للرئيسية الجديدة', (seg) => setFrLine(seg, get('oasis-facts:OASIS_FACTS.fruitTrees.short'), 'fruitTrees.short'));
  within(of, '  springs: {', '  unescoYear:', (seg) => setFrLine(seg, get('oasis-facts:OASIS_FACTS.springs.plus'), 'springs.plus'));
  within(of, '  fruitsStatsSrc: {', '  } satisfies PerLang,\n} as const;', (seg) => setFrLine(seg, get('oasis-facts:OASIS_FACTS.fruitsStatsSrc'), 'fruitsStatsSrc'));

  lineOf('src/lib/plan-data.ts', /const FRIDAY_WORD: Record<HomeLang, string> = \{[^\n]*\};/g, (l) => setFrInline(l, get('plan-data:FRIDAY_WORD'), 'FRIDAY_WORD'), 'FRIDAY_WORD');

  // ORG_DESC.fr: the footer independence line every fr page shows (ui foot.independence), as for de/ru
  within('src/lib/schema.ts', 'const ORG_DESC: Record<Lang, string> = {', '\n};', (seg) => {
    const cleaned = seg.replace(/\n[ \t]*\/\/ fr: falls back to English until its batch lands/, '')
      .replace(new RegExp(String.raw`\n[ \t]*// French: the independence line[^\n]*`), '')
      .replace(new RegExp(String.raw`\n[ \t]+fr: (?:${STR}|useTranslations\('fr'\)\('foot\.independence'\)),`), '');
    if (/\n\s+fr:/.test(cleaned)) throw new Error('ORG_DESC: unexpected fr entry');
    get('ui:foot.independence');
    return `${cleaned}\n  // French: the independence line every fr page shows in its footer (ui foot.independence), reused verbatim\n  fr: useTranslations('fr')('foot.independence'),`;
  });
  within('src/lib/schema.ts', 'const OASIS_NAME: Record<Lang, string> = {', '\n};', (seg) => {
    const cleaned = seg.replace(/\n[ \t]*\/\/ fr: falls back to English until its batch lands/, '')
      .replace(new RegExp(String.raw`\n[ \t]+fr: ${STR},`), '');
    return `${cleaned}\n  fr: ${q(get('schema:OASIS_NAME'))},`;
  });

  region('src/components/views/AttractionsView.astro', 'groups-hint', `const GROUPS_HINT_FR = ${q(get('AttractionsView:groupsHint'))};\n`, '');
}

// ───────────── 6) views: localize blocks, 404, legal sections ─────────────
const obj = (pairs, ind) => pairs.map(([k, v]) => `${ind}${k}: ${v},`).join('\n');
const arr = (vals, ind) => `[\n${vals.map((v) => `${ind}  ${q(v)},`).join('\n')}\n${ind}]`;
/** values at `${prefix}.0`, `${prefix}.1`, … */
const list = (prefix) => { const out = []; for (let i = 0; has(`${prefix}.${i}`); i++) out.push(get(`${prefix}.${i}`)); return out; };
// insertion point of a new fr block: the line that closes `const C = localize(lang, { … });`
const localizeEnd = (s) => { const a = s.indexOf('const C = localize(lang, {'); const e = a < 0 ? -1 : s.indexOf('\n});\n', a); return e < 0 ? -1 : e + 1; };
{
  const R = (k) => q(get(`ReportView.${k}`));
  const report = ['eyebrow', 'title', 'lead', 'pageL', 'pagePh', 'msgL', 'msgPh', 'emailL', 'emailPh', 'submit', 'note'].map((k) => [k, R(k)]);
  region('src/components/views/ReportView.astro', 'report', `  fr: {\n${obj(report, '    ')}\n  },\n`, localizeEnd, { indent: '  ' });
  const T = (k) => q(get(`ReportThanksView.${k}`));
  region('src/components/views/ReportThanksView.astro', 'report-thanks', `  fr: {\n${obj(['title', 'd', 'back'].map((k) => [k, T(k)]), '    ')}\n  },\n`, localizeEnd, { indent: '  ' });

  region('src/pages/404.astro', 'not-found', `const FR_404 = { title: ${q(get('404.title'))}, heading: ${q(get('404.heading'))}, text: ${q(get('404.text'))} };\n`, '');
}
{
  const A = (k) => get(`about:${k}`);
  const secs = [];
  for (let i = 0; has(`about:sections.${i}.h`); i++) {
    const p = `about:sections.${i}`;
    const f = [['h', q(get(`${p}.h`))], ['ps', arr(list(`${p}.ps`), '        ')]];
    if (has(`${p}.list.0`)) f.push(['list', arr(list(`${p}.list`), '        ')]);
    if (has(`${p}.report`)) f.push(['report', q(get(`${p}.report`))]);
    if (has(`${p}.legal`)) f.push(['legal', q(get(`${p}.legal`))]);
    secs.push(`      {\n${obj(f, '        ')}\n      },`);
  }
  const body = `  fr: {
${obj([['title', q(A('title'))], ['seoTitle', q(A('seoTitle'))], ['seoDesc', q(A('seoDesc'))], ['lead', q(A('lead'))]], '    ')}
    sections: [
${secs.join('\n')}
    ],
${obj([['contactH', q(A('contactH'))], ['contactPre', q(A('contactPre'))], ['copyright', q(A('copyright'))]], '    ')}
  },
`;
  const left = keysWith('about:').filter((k) => !used.has(k));
  if (left.length) throw new Error(`about keys with no slot: ${left.join(', ')}`);
  region('src/components/views/AboutView.astro', 'about', body, localizeEnd, { indent: '  ' });
}
{
  const L = (k) => get(`legalview:${k}`);
  const body = `  fr: {
${obj([['title', q(L('title'))], ['updated', q(L('updated'))], ['introH', q(L('introH'))], ['intro', arr(list('legalview:intro'), '    ')], ['sections', 'LEGAL_SECTIONS_FR'], ['closingH', q(L('closingH'))], ['closing', arr(list('legalview:closing'), '    ')], ['contactPre', q(L('contactPre'))], ['copyright', q(L('copyright'))]], '    ')}
  },
`;
  const rel = 'src/components/views/LegalView.astro';
  region(rel, 'legal-view', body, localizeEnd, { indent: '  ' });
  within(rel, 'const SEO_DESC: Partial<Record<Lang, string>> = {', '\n};', (seg) => setFrLine(seg, get('legalview:SEO_DESC'), 'SEO_DESC'));

  const sections = [];
  for (let i = 0; has(`legal:sec-${i}.h`); i++) {
    const p = `legal:sec-${i}`;
    const subs = [];
    for (let j = 0; has(`${p}.subs.${j}.h`); j++) {
      const sp = `${p}.subs.${j}`;
      const f = [['h', q(get(`${sp}.h`))]];
      for (const part of ['before', 'list', 'after']) if (has(`${sp}.${part}.0`)) f.push([part, arr(list(`${sp}.${part}`), '        ')]);
      subs.push(`      {\n${obj(f, '        ')}\n      },`);
    }
    const head = [['n', q(get(`${p}.n`))], ['h', q(get(`${p}.h`))]];
    if (has(`${p}.lead`)) head.push(['lead', q(get(`${p}.lead`))]);
    sections.push(`  {\n${obj(head, '    ')}\n    subs: [\n${subs.join('\n')}\n    ],\n  },`);
  }
  if (sections.length !== 6) throw new Error(`LEGAL_SECTIONS_FR: ${sections.length} sections, 6 expected`);
  const left = keysWith('legal').filter((k) => !used.has(k));
  if (left.length) throw new Error(`legal keys with no slot: ${left.join(', ')}`);
  const legalRel = 'src/data/legal.ts';
  const lo = rd(legalRel);
  if (!lo.s.endsWith('\n')) lo.s += '\n';
  if (!lo.s.includes('// @fr-apply:begin legal-sections\n')) lo.s += '\n// @fr-apply:begin legal-sections\n// @fr-apply:end legal-sections\n';
  region(legalRel, 'legal-sections', `// French (fr-FR), from fr-translation/output/phase-2/legal-a and legal-b; as in LEGAL_SECTIONS_TR, without\n// the tour-guides directory item of the disclaimer (Arabic and English only)\nexport const LEGAL_SECTIONS_FR: LegalSection[] = [\n${sections.join('\n')}\n];\n`, '');
}

// ───────────── every input key must have a slot ─────────────
const unused = [...V.keys()].filter((k) => !used.has(k) && !SKIP.some((re) => re.test(k)));
if (unused.length) throw new Error(`keys with no slot: ${unused.join(', ')}`);

// ───────────── write ─────────────
let changed = 0;
for (const [rel, o] of files) {
  const next = o.crlf ? o.s.replace(/\n/g, '\r\n') : o.s;
  if (next === o.raw) continue;
  changed++;
  if (CHECK) console.log(`would change: ${rel}`);
  else fs.writeFileSync(path.join(REPO, rel), next);
}
const skipped = [...V.keys()].filter((k) => SKIP.some((re) => re.test(k)));
console.log(`${V.size} keys read, ${used.size} written, ${skipped.length} with no slot on the phase-2 pages (${skipped.join(', ')}); ${normalized} value(s) changed by normalizeFr`);
console.log(`${files.size} files checked, ${changed} ${CHECK ? 'would change' : 'changed'}`);
if (CHECK && changed) process.exit(1);
