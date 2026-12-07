// Phase-5 extractor of the French line (interactive map, terrain map, my-trip, plan-your-trip, the four games
// and their hub, the advisor UI). Writes one folder per translator batch under fr-translation/output/phase-5/
// (ar.json, context.json), plus summary.json and glossary-candidates.md, and refreshes the generated blocks
// of INVENTORY.md between their markers. Reads only the repository; no argument is a path.
//   node fr-translation/output/phase-5/extract-phase-5.mjs          write
//   node fr-translation/output/phase-5/extract-phase-5.mjs --check  compare only; exit 1 on any difference
import '../phase-3/_extract/ts-loader.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { REPO, readRepo, readValue, hasAr, isUrdu, arWords, leaves, at } from '../phase-3/_extract/lib.mjs';
import { viewEntries } from '../phase-3/_extract/views.mjs';

const OUT = path.dirname(fileURLToPath(import.meta.url));
const CHECK = process.argv.includes('--check');
const LIMIT = 150; // strings per batch (PLAN.md §3)
const req = createRequire(path.join(REPO, 'package.json'));
const YAML = req('yaml');
const imp = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);

const { ui } = await imp('src/i18n/ui.ts');
const { PLAY_PAGE } = await imp('src/data/play.ts');
const { ALWAN_ART, ALWAN_PAGE, ALWAN_RUNTIME } = await imp('src/data/play-alwan.ts');
const { EXPLORER_PLACES, EXPLORER_PAGE, EXPLORER_RUNTIME } = await imp('src/data/play-explorer.ts');
const { MERGE_STAGES, MERGE_PAGE, MERGE_RUNTIME } = await imp('src/data/play-merge.ts');
const { BLOCKS_COPY } = await imp('src/data/play-blocks.ts');
const MANIFEST_AR = JSON.parse(readRepo('public/oasis-blocks/manifest.ar.webmanifest'));
const MANIFEST_EN = JSON.parse(readRepo('public/oasis-blocks/manifest.en.webmanifest'));
const TERMBASE = JSON.parse(readRepo('fr-translation/glossary/termbase.json')).terms;

// entry: { k, ar, en, surface, src }
const E = [];
const add = (k, ar, en, surface, src) => {
  if (typeof ar !== 'string' || !hasAr(ar) || isUrdu(ar)) return;
  E.push({ k, ar, en: typeof en === 'string' ? en : undefined, surface, src });
};

// ───────────── ui keys (fixed lists, so --check does not move when keys get their French value) ─────────────
const UI = {
  map: ['map.eyebrow', 'map.title', 'map.lead.a', 'map.search.ph', 'map.filter.aria', 'map.count', 'map.list.aria', 'map.empty', 'map.pop.view', 'map.locate', 'map.terrain', 'meta.map.title', 'meta.map.desc'],
  terrain: ['tmap.title', 'tmap.lead', 'tmap.howto', 'tmap.open', 'tmap.loading', 'tmap.3d.on', 'tmap.3d.off', 'tmap.locate', 'tmap.list.title', 'tmap.classic', 'tmap.gest.win', 'tmap.gest.mac', 'tmap.gest.touch'],
  mytrip: ['plan.eyebrow', 'plan.title', 'plan.lead', 'plan.savedSuffix', 'plan.savedOne', 'plan.savedTwo', 'plan.savedFew', 'plan.clear', 'plan.clearConfirm', 'plan.routeLimit', 'plan.remove', 'plan.location', 'plan.waText', 'plan.shared.h', 'plan.shared.d', 'plan.shared.import', 'plan.shared.mine', 'plan.share', 'plan.print', 'plan.printNote', 'plan.empty.h', 'plan.empty.d', 'plan.empty.browse', 'plan.empty.map'],
  plantrip: ['plan.transport', 'plan.visa', 'plan.tools.h', 'plan.tools.p', 'plan.tools.cta', 'plan.tableEvent'],
  hub: ['foot.l.play'],
  advisor: ['advisor.open', 'advisor.title', 'advisor.intro', 'advisor.placeholder', 'advisor.notice', 'advisor.resting', 'advisor.rate', 'advisor.error', 'advisor.cards', 'advisor.chip1', 'advisor.chip2', 'advisor.chip3', 'advisor.thinking', 'advisor.reset'],
};
const uiAdd = (surface) => {
  for (const key of UI[surface]) {
    if (!(key in ui.ar)) throw new Error(`ui.ar has no ${key}`);
    add(`ui:${key}`, ui.ar[key], ui.en[key], surface, 'src/i18n/ui.ts');
  }
};
const viewAdd = (view, surface, opts) => {
  for (const e of viewEntries(view, opts).entries) add(e.key, e.ar, e.en, surface, `src/components/views/${view}.astro`);
};
const moduleAdd = (prefix, arObj, enObj, surface, src, skip = () => false) => {
  for (const [p, v] of leaves(arObj, '', [], skip)) {
    const en = at(enObj, p);
    add(`${prefix}.${p}`, typeof v === 'string' ? v : v.tpl, typeof en === 'string' ? en : undefined, surface, src);
  }
};

// maps + my-trip
uiAdd('map');
viewAdd('MapView', 'map');
uiAdd('terrain');
viewAdd('TerrainMapView', 'terrain');
uiAdd('mytrip');

// plan-your-trip
viewAdd('PlanTripView', 'plantrip', { skipInline: ['SAUDIPEDIA_AR'] });
uiAdd('plantrip');
{
  const src = readRepo('src/lib/tables.ts');
  const iName = src.indexOf('const nameHead = (');
  if (iName < 0) throw new Error('tables.ts: nameHead not found');
  const nameHead = readValue(src, iName + 'const nameHead = ('.length).v;
  const iCap = src.indexOf('caption: (', iName);
  if (iCap < 0) throw new Error('tables.ts: practical caption not found');
  const caption = readValue(src, iCap + 'caption: ('.length).v;
  add('tables:practical.nameHead', nameHead.ar, nameHead.en, 'plantrip', 'src/lib/tables.ts');
  add('tables:practical.caption', caption.ar, caption.en, 'plantrip', 'src/lib/tables.ts');
}
{
  const src = readRepo('src/components/home/HomeEventsNow.astro');
  const m = /const C = ar\s*\?\s*/.exec(src);
  if (!m) throw new Error('HomeEventsNow: copy not found');
  const arR = readValue(src, m.index + m[0].length);
  const iEn = src.indexOf(':', arR.end);
  const enV = readValue(src, iEn + 1).v;
  for (const [k, v] of Object.entries(arR.v)) add(`HomeEventsNow@C.${k}`, v, enV[k], 'plantrip', 'src/components/home/HomeEventsNow.astro');
}

// games (each game before the hub: the hub links to all four, and each game's breadcrumb links back)
for (const a of ALWAN_ART) add(`alwan:art.${a.id}`, a.ar, a.en, 'alwan', 'src/data/play-alwan.ts');
moduleAdd('alwan:page', ALWAN_PAGE.ar, ALWAN_PAGE.en, 'alwan', 'src/data/play-alwan.ts');
moduleAdd('alwan:runtime', ALWAN_RUNTIME.ar, ALWAN_RUNTIME.en, 'alwan', 'src/data/play-alwan.ts');

const KEEP = []; // [key, value, why]
for (const p of EXPLORER_PLACES) {
  add(`explorer:places.${p.id}.title`, p.ar.title, p.en.title, 'explorer', 'src/data/play-explorer.ts');
  add(`explorer:places.${p.id}.fact`, p.ar.fact, p.en.fact, 'explorer', 'src/data/play-explorer.ts');
}
moduleAdd('explorer:page', EXPLORER_PAGE.ar, EXPLORER_PAGE.en, 'explorer', 'src/data/play-explorer.ts');
moduleAdd('explorer:runtime', EXPLORER_RUNTIME.ar, EXPLORER_RUNTIME.en, 'explorer', 'src/data/play-explorer.ts', (p) => {
  if (p === 'wmAr') { KEEP.push(['explorer:runtime.wmAr', EXPLORER_RUNTIME.ar.wmAr, 'Arabic brand watermark drawn with lang=ar in every language; not translated']); return true; }
  return false;
});

for (const s of MERGE_STAGES) for (const f of ['name', 'note', 'tip']) add(`merge:stages.${s.target}.${f}`, s.ar[f], s.en[f], 'merge', 'src/data/play-merge.ts');
moduleAdd('merge:page', MERGE_PAGE.ar, MERGE_PAGE.en, 'merge', 'src/data/play-merge.ts');
moduleAdd('merge:runtime', MERGE_RUNTIME.ar, MERGE_RUNTIME.en, 'merge', 'src/data/play-merge.ts');

moduleAdd('blocks:copy', BLOCKS_COPY.ar, BLOCKS_COPY.en, 'blocks', 'src/data/play-blocks.ts', (p) => p === 'piece');
{
  // `piece` is an array in ar (two literals + one template mapped over sizes 3..10) and one {size} template in en
  const src = readRepo('src/data/play-blocks.ts');
  const iAr = src.indexOf('ar: {', src.indexOf('export const BLOCKS_COPY'));
  const iPiece = src.indexOf('piece: [', iAr);
  if (iAr < 0 || iPiece < 0) throw new Error('play-blocks.ts: ar piece array not found');
  const arr = readValue(src, iPiece + 'piece: '.length).v;
  const lits = arr.filter((x) => typeof x === 'string');
  const tpl = /`(قطعة من \$\{index \+ 3\} [^`]*)`/.exec(src.slice(iPiece));
  if (lits.length !== 2 || !tpl) throw new Error('play-blocks.ts: piece shape changed');
  const en = BLOCKS_COPY.en.piece;
  add('blocks:copy.piece.0', lits[0], en, 'blocks', 'src/data/play-blocks.ts');
  add('blocks:copy.piece.1', lits[1], en, 'blocks', 'src/data/play-blocks.ts');
  add('blocks:copy.piece.tpl', tpl[1].replace('$' + '{index + 3}', '{x1}'), en, 'blocks', 'src/data/play-blocks.ts');
}
for (const f of ['name', 'short_name', 'description']) add(`blocksManifest:${f}`, MANIFEST_AR[f], MANIFEST_EN[f], 'blocks', 'public/oasis-blocks/manifest.ar.webmanifest');

moduleAdd('play:page', PLAY_PAGE.ar, PLAY_PAGE.en, 'hub', 'src/data/play.ts');
uiAdd('hub');

uiAdd('advisor');

// ───────────── batches ─────────────
const SURFACE_LABEL = {
  map: 'الخريطة التفاعلية', terrain: 'خريطة التضاريس', mytrip: 'رحلتي', plantrip: 'خطّط لرحلتك',
  alwan: 'ألوان الأحساء', explorer: 'مستكشف الأحساء الصغير', merge: 'رحلة الدمج 2048', blocks: 'كتل الواحة',
  hub: 'مركز الألعاب', advisor: 'المستشار (الواجهة)',
};
const PLAN = [
  ['p5-maps-mytrip', ['map', 'terrain', 'mytrip']],
  ['p5-plan-trip', ['plantrip']],
  ['p5-play-alwan', ['alwan']],
  ['p5-play-explorer', ['explorer']],
  ['p5-play-merge', ['merge']],
  ['p5-play-blocks', ['blocks']],
  ['p5-play-hub', ['hub']],
  ['p5-advisor', ['advisor']],
];
const seen = new Set();
for (const e of E) { if (seen.has(e.k)) throw new Error(`duplicate key ${e.k}`); seen.add(e.k); }
const batches = [];
for (const [name, surfaces] of PLAN) {
  const items = E.filter((e) => surfaces.includes(e.surface));
  if (items.length <= LIMIT) { batches.push({ name, surfaces, items }); continue; }
  // split on key-prefix groups (text before the first '.') so one data block never straddles two batches
  const groups = [];
  for (const e of items) {
    const g = e.k.replace(/^([^.]+\.[^.]+).*$/, '$1');
    if (!groups.length || groups.at(-1).g !== g) groups.push({ g, items: [] });
    groups.at(-1).items.push(e);
  }
  // balanced parts: as few as LIMIT allows, each near the same size
  const target = Math.ceil(items.length / Math.ceil(items.length / LIMIT));
  const parts = [[]];
  for (const g of groups) {
    if (parts.at(-1).length && parts.at(-1).length + g.items.length > target) parts.push([]);
    parts.at(-1).push(...g.items);
  }
  parts.forEach((p, i) => batches.push({ name: `${name}-${i + 1}`, surfaces, items: p }));
}

// French forms already approved for names occurring in a batch (termbase + attraction card titles)
const norm = (s) => s.replace(/[ً-ٰٟـ]/g, '');
const ATTR = fs.readdirSync(path.join(REPO, 'src/content/attractions')).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(path.join(REPO, 'src/content/attractions', f), 'utf8'));
  const d = YAML.parse(m[1]);
  return { slug: f.replace(/\.md$/, ''), ar: d.title, fr: d.title_fr, bodyFr: Boolean(d.body_fr) };
});
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wordIn = (hay, w) => new RegExp(`(?:^|[^ء-ي])(?:[وفبك]?ال|[وفبلك]|لل)?${esc(w)}(?=$|[^ء-ي])`, 'u').test(hay);
const variantsOf = (t) => t.ar.split(/\s*[/|]\s*/).map(norm).filter((v) => v.length >= 3);
function frKnown(items) {
  const all = norm(items.map((e) => e.ar).join('\n'));
  const out = {};
  for (const t of TERMBASE) if (t.fr && t.ar && variantsOf(t).some((v) => wordIn(all, v))) out[t.ar] = t.fr;
  for (const a of ATTR) if (a.ar && a.fr && !(a.ar in out) && wordIn(all, norm(a.ar))) out[a.ar] = a.fr;
  return out;
}

// ───────────── outputs (built in memory, then written or compared) ─────────────
const files = new Map(); // relative path → content
const j = (o) => JSON.stringify(o, null, 2) + '\n';
for (const b of batches) {
  const ar = {}, en = {};
  for (const e of b.items) { ar[e.k] = e.ar; if (e.en) en[e.k] = e.en; }
  files.set(`${b.name}/ar.json`, j(ar));
  files.set(`${b.name}/context.json`, j({
    _doc: 'reference only: en = the English counterpart of the same key (consult only when the Arabic is ambiguous; Arabic governs); fr_known = French forms already approved for names that occur here',
    en, fr_known: frKnown(b.items),
  }));
}

const count = (items) => ({ strings: items.length, words: items.reduce((n, e) => n + arWords(e.ar), 0) });
const bySurface = Object.fromEntries(Object.keys(SURFACE_LABEL).map((s) => [s, count(E.filter((e) => e.surface === s))]));
const placeholders = [...new Set(E.flatMap((e) => e.ar.match(/\{[a-zA-Z_0-9]+\}/g) ?? []))].sort();
const noEn = E.filter((e) => !e.en).map((e) => e.k);
// Arabic source lint: reported, never fixed
const HASAWI_OK = /(?:البشت|بشت|البشوت|الحياكة|حياكة|الأرز|الرز|الخبز الأحمر)\s+(?:ال)?حساوي|(?:معرض اللومي|مزرعة الليمون)\s+الحساوي/;
const lint = [];
for (const e of E) {
  for (const m of e.ar.matchAll(/(?:\S+\s+){0,2}(?:ال)?حساوي(?:[ةه]|تين|ين)?/g)) if (!HASAWI_OK.test(m[0])) lint.push([e.k, `«الحساوي»: ${m[0]}`]);
  if (/[٠-٩۰-۹]/.test(e.ar)) lint.push([e.k, 'أرقام غير لاتينية']);
  if (/أكبر واحة نخيل|أكبر واحة طبيعية/.test(e.ar)) lint.push([e.k, '«أكبر واحة» موصوفة']);
}
files.set('summary.json', j({
  _doc: 'generated by extract-phase-5.mjs; counts are Arabic source strings and Arabic words',
  total: count(E),
  surfaces: bySurface,
  batches: batches.map((b) => ({ name: b.name, surfaces: b.surfaces, ...count(b.items) })),
  placeholders,
  keep: KEEP.map(([k, v, why]) => ({ key: k, value: v, why })),
  no_english_counterpart: noEn,
  source_lint: lint.map(([k, w]) => ({ key: k, what: w })),
}));

// ───────────── glossary candidates ─────────────
const CURATED = [
  ['بلبل', 'اسم المستشار (التميمة)'],
  ['ألعاب الاكتشاف', 'اسم مركز الألعاب'],
  ['ألوان الأحساء', 'اسم لعبة'],
  ['مستكشف الأحساء الصغير', 'اسم لعبة'],
  ['كتل الواحة', 'اسم لعبة'],
  ['رحلة الدمج 2048', 'اسم لعبة'],
  ['جواز المستكشف', 'مصطلح لعبة'],
  ['جواز الرحلة', 'مصطلح لعبة'],
  ['ختم', 'مصطلح لعبة'],
  ['نمط الرحلة', 'مصطلح لعبة'],
  ['الكلاسيكي', 'مصطلح لعبة'],
  ['صينية القطع', 'مصطلح لعبة'],
  ['محطات', 'مصطلح لعبة'],
  ['الخريطة التضاريسية', 'اسم صفحة'],
  ['خريطة معالم الأحساء', 'اسم صفحة'],
  ['رحلتي', 'اسم صفحة'],
  ['خطّط لرحلتك', 'اسم صفحة'],
  ['معالمي المحفوظة', 'اسم صفحة (عنوان /plan/)'],
  ['سعوديبيديا', 'اسم مصدر'],
  ['الهيئة السعودية للسياحة', 'جهة'],
  ['قرية النخيل', 'علم'],
  ['الديرة', 'لهجة (مقدمة المستشار)'],
];
const cands = [];
const addCand = (ar, kind) => { if (!cands.some((c) => norm(c.ar) === norm(ar))) cands.push({ ar, kind }); };
for (const [ar, kind] of CURATED) addCand(ar, kind);
for (const a of ALWAN_ART) addCand(a.ar, 'رسمة في ألوان الأحساء');
for (const p of EXPLORER_PLACES) addCand(p.ar.title, 'بطاقة في مستكشف الأحساء الصغير');
for (const s of MERGE_STAGES) addCand(s.ar.name, 'محطة في رحلة الدمج');
const stripAl = (s) => s.replace(/^ال/, '');
const cell = (s) => String(s).replaceAll('\\', '\\\\').replaceAll('|', '\\|').replaceAll('\n', ' ');
const rows = [];
for (const c of cands) {
  const n = norm(c.ar);
  const keys = E.filter((e) => wordIn(norm(e.ar), n)).map((e) => e.k);
  const exact = TERMBASE.filter((t) => t.ar && variantsOf(t).some((v) => v === n || stripAl(v) === stripAl(n)));
  const attr = ATTR.find((a) => a.ar && norm(a.ar) === n && a.fr);
  const near = exact.length || attr ? [] : TERMBASE.filter((t) => t.ar && t.fr && variantsOf(t).some((v) => v.length >= 4 && (wordIn(n, v) || wordIn(v, n)))).slice(0, 3);
  let status, fr;
  if (exact.length) { status = `موجود (${exact.map((t) => t.id).join('، ')})`; fr = exact.map((t) => t.fr).join(' / '); }
  else if (attr) { status = `بطاقة معلم (${attr.slug})`; fr = attr.fr; }
  else if (near.length) { status = `غير موجود؛ قريب: ${near.map((t) => `${t.id} «${t.ar}»`).join('، ')}`; fr = '—'; }
  else { status = 'غير موجود'; fr = '—'; }
  rows.push(`| ${cell(c.ar)} | ${cell(c.kind)} | ${keys.length ? `${keys.length}: ${keys.slice(0, 4).map((k) => `\`${k}\``).join('، ')}${keys.length > 4 ? '، …' : ''}` : '0'} | ${cell(status)} | ${cell(fr)} |`);
}
files.set('glossary-candidates.md', [
  '# مرشحات المسرد — المرحلة 5',
  '',
  '> مولَّد بـ`extract-phase-5.mjs` — لا يُحرَّر يدوياً. يقابل الأعلام وأسماء الألعاب ومصطلحات الواجهة الجديدة بـ`glossary/termbase.json` وبعناوين بطاقات المعالم (`title_fr`).',
  '> «موجود» = تطابق تام مع أحد بدائل `ar` في المسرد (مع/بلا «ال»). «بطاقة معلم» = يطابق `title` معلم له `title_fr`. «قريب» = مدخل يحتوي الاسم أو يحتويه الاسم، للمقارنة فقط لا للنسخ. المواضع = مفاتيح `ar.json` التي يرد فيها الاسم كلمةً تامة.',
  '',
  '| العربية | النوع | المواضع (عدد: أمثلة) | حاله في المسرد | الصيغة الفرنسية المعتمدة |',
  '|---|---|---|---|---|',
  ...rows,
  '',
].join('\n'));

// ───────────── INVENTORY.md generated blocks ─────────────
const blocks = {
  surfaces: [
    '| السطح | السلاسل | الكلمات العربية |',
    '|---|---|---|',
    ...Object.entries(bySurface).map(([s, c]) => `| ${SURFACE_LABEL[s]} (\`${s}\`) | ${c.strings} | ${c.words} |`),
    `| **المجموع** | **${E.length}** | **${count(E).words}** |`,
  ].join('\n'),
  batches: [
    '| # | الدفعة | الأسطح | السلاسل | الكلمات |',
    '|---|---|---|---|---|',
    ...batches.map((b, i) => `| ${i + 1} | \`${b.name}\` | ${b.surfaces.map((s) => SURFACE_LABEL[s]).join('، ')} | ${b.items.length} | ${count(b.items).words} |`),
  ].join('\n'),
};
// a missing file reads as null (no existence check before the read)
const readOrNull = (p) => {
  try { return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n'); } catch (e) { if (e.code === 'ENOENT') return null; throw e; }
};
const invPath = path.join(OUT, 'INVENTORY.md');
const invCur = readOrNull(invPath);
if (invCur !== null) {
  let inv = invCur;
  for (const [name, body] of Object.entries(blocks)) {
    const re = new RegExp(`(<!-- ${name}:begin -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
    if (!re.test(inv)) throw new Error(`INVENTORY.md: markers for ${name} missing`);
    inv = inv.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
  }
  files.set('INVENTORY.md', inv);
}

// ───────────── write or check ─────────────
let diff = 0;
for (const [rel, content] of files) {
  const p = path.join(OUT, rel);
  const cur = readOrNull(p);
  if (cur === content) continue;
  if (CHECK) { diff++; console.log(`DIFF ${rel}`); continue; }
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  console.log(`wrote ${rel}`);
}
// batch folders no longer produced
for (const d of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (d.isDirectory() && d.name.startsWith('p5-') && !batches.some((b) => b.name === d.name)) {
    if (CHECK) { diff++; console.log(`STALE DIR ${d.name}`); }
    else console.log(`note: folder ${d.name} is no longer produced (left in place)`);
  }
}
for (const b of batches) { const c = count(b.items); console.log(`${b.name.padEnd(20)} ${String(c.strings).padStart(4)} strings ${String(c.words).padStart(5)} words`); }
console.log(`total ${E.length} strings ${count(E).words} words; keep ${KEEP.length}; lint ${lint.length}`);
if (CHECK) { console.log(diff ? `--check: ${diff} difference(s)` : '--check: up to date'); process.exit(diff ? 1 : 0); }
