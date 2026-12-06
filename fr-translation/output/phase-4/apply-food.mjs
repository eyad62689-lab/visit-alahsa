// Phase 4, food page: writes the reviewed French text of output/sample-1/guide-food into the site sources, so that
// /fr/food/ builds (FoodView fr block, DISH_GROUPS_FR, the page file, the food alt maps of the other languages).
// Re-runnable: every block written into an existing file sits in a marker-delimited region (`@fr-apply:begin/end
// <id>`) or is a single edit that is a no-op once made, so a run on unchanged inputs changes nothing.
//
//   node fr-translation/output/phase-4/apply-food.mjs          write
//   node fr-translation/output/phase-4/apply-food.mjs --check  exit 1 if any file would change
//
// No argument is a path: the sources are fixed below, relative to this file.
// Before anything is written, every Arabic value of the sample's ar.json is compared with today's source (the ar
// block and the Arabic seoCore/description of FoodView.astro, DISH_GROUPS_AR of src/data/dishes.ts). A changed or
// missing source value stops the run and is listed: the sample is then stale and goes back to translation.
// Wording that is not in the sample's final.json: none. dineHref is the French dining index (DINING_INDEX_ALL.fr),
// and the dish images are those of DISH_GROUPS_AR, in its order.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const SAMPLE = path.join(HERE, '..', 'sample-1', 'guide-food');
const CHECK = process.argv.includes('--check');
const { normalizeFr, lintFr, loadMarkers } = await import(pathToFileURL(path.join(REPO, 'tools', 'fr-typo.mjs')).href);
const q = (s) => JSON.stringify(s);
const count = (s, a) => s.split(a).length - 1;
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

const VIEW = 'src/components/views/FoodView.astro';
const DISHES = 'src/data/dishes.ts';
const PAGE = 'src/pages/fr/food/index.astro';
const ALT_FILES = ['src/pages/أكلات/index.astro', ...['en', 'zh', 'de', 'ru', 'ur', 'tr'].map((l) => `src/pages/${l}/food/index.astro`)];
const FIELDS = ['heroEyebrow', 'title', 'heroSum', 'listEyebrow', 'listH', 'more', 'less', 'methodH', 'methodP1', 'methodP2', 'dineCta'];
const DISH_FIELDS = ['k', 'name', 'alt', 'pre'];

// ───────────── file helpers (CRLF kept per file) ─────────────
const files = new Map();
const rd = (rel) => {
  if (!files.has(rel)) {
    let raw = null;
    try { raw = fs.readFileSync(path.join(REPO, rel), 'utf8'); } catch { raw = null; }
    files.set(rel, { raw, crlf: raw ? raw.includes('\r\n') : false, s: raw ? raw.replace(/\r\n/g, '\n') : '' });
  }
  return files.get(rel);
};
const gen = (rel, text, crlf = false) => { const o = rd(rel); o.s = text; o.crlf = crlf; };
const once = (o, a, label) => { const n = count(o.s, a); if (n !== 1) throw new Error(`${label}: anchor found ${n}x: ${a.slice(0, 80)}`); return o.s.indexOf(a); };
function region(rel, id, body, where) {
  const o = rd(rel);
  const begin = `// @fr-apply:begin ${id}\n`;
  const end = `// @fr-apply:end ${id}\n`;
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
/** Replace `from` by `to` once; a no-op when `to` is already there (re-run). */
function edit(rel, from, to) {
  const o = rd(rel);
  if (count(o.s, to) === 1) return;
  once(o, from, rel);
  o.s = o.s.replace(from, () => to);
}

// ───────────── the Arabic source today ─────────────
const unq = (s) => s.replace(/\\'/g, "'");
const view = rd(VIEW).s;
const arStart = view.indexOf('const C = localize(lang, {\n  ar: {\n');
const arEnd = view.indexOf('\n  },\n  en: {\n', arStart);
if (arStart < 0 || arEnd < 0) throw new Error(`${VIEW}: ar block not found`);
const arBlock = view.slice(arStart, arEnd);
const now = {};
for (const m of arBlock.matchAll(/^ {4}(\w+): '((?:[^'\\]|\\.)*)',$/gm)) now[`FoodView.${m[1]}`] = unq(m[2]);
now['FoodView.seoTitle'] = unq(/\nconst seoCore = ar \? '((?:[^'\\]|\\.)*)'/.exec(view)?.[1] ?? '');
now['FoodView.description'] = unq(/\nconst description = ar\n {2}\? '((?:[^'\\]|\\.)*)'/.exec(view)?.[1] ?? '');
const dishesSrc = rd(DISHES).s;
const arDishes = dishesSrc.slice(dishesSrc.indexOf('export const DISH_GROUPS_AR'), dishesSrc.indexOf('export const DISH_GROUPS_EN'));
const images = [];
for (const m of arDishes.matchAll(/\{ img: '([^']+)', alt: '((?:[^'\\]|\\.)*)', k: '((?:[^'\\]|\\.)*)', name: '((?:[^'\\]|\\.)*)',\s*pre: '((?:[^'\\]|\\.)*)' \}/g)) {
  const id = m[1].split('/').pop().replace(/-v\d+$/, '');
  images.push({ id, img: m[1] });
  Object.assign(now, { [`dishes.${id}.alt`]: unq(m[2]), [`dishes.${id}.k`]: unq(m[3]), [`dishes.${id}.name`]: unq(m[4]), [`dishes.${id}.pre`]: unq(m[5]) });
}
if (images.length !== 8) throw new Error(`${DISHES}: ${images.length} Arabic dishes read, 8 expected`);

const ar = readJson(path.join(SAMPLE, 'ar.json'));
const fin = readJson(path.join(SAMPLE, 'final.json'));
if (Object.keys(ar).join('\n') !== Object.keys(fin).join('\n')) throw new Error('guide-food: final.json keys differ from ar.json');
const stale = [];
for (const [k, v] of Object.entries(ar)) {
  if (!(k in now)) stale.push(`${k}: not in the source any more`);
  else if (now[k] !== v) stale.push(`${k}: changed in the source`);
}
const expected = [...FIELDS.map((f) => `FoodView.${f}`), 'FoodView.seoTitle', 'FoodView.description', ...images.flatMap(({ id }) => DISH_FIELDS.map((f) => `dishes.${id}.${f}`))];
for (const k of expected) if (!(k in ar)) stale.push(`${k}: in the source, not in the sample`);
if (stale.length) {
  console.log(`guide-food is stale (${stale.length}):\n  ${stale.join('\n  ')}`);
  process.exit(1);
}

// ───────────── French values ─────────────
const markers = loadMarkers();
const FR = {};
const problems = [];
for (const [k, raw] of Object.entries(fin)) {
  const v = normalizeFr(raw);
  if (v !== raw) problems.push(`${k}: not normalised in final.json`);
  for (const p of lintFr(v, { markers })) if (p.level === 'error') problems.push(`${k}: ${p.id} ${p.msg}`);
  FR[k] = v;
}
if (problems.length) throw new Error(`guide-food final.json:\n  ${problems.join('\n  ')}`);

// ───────────── FoodView.astro ─────────────
const frBlock = [
  '// French block: output/sample-1/guide-food/final.json (fr-translation phase 4, apply-food.mjs).',
  '// dineHref is the French dining index; the tab title and description have their own reviewed keys.',
  'const FR = {',
  ...FIELDS.map((f) => `  ${f}: ${q(FR[`FoodView.${f}`])},`),
  '  dineHref: DINING_INDEX_ALL.fr,',
  '  groups: DISH_GROUPS_FR,',
  '};',
  `const FR_SEO_TITLE = ${q(FR['FoodView.seoTitle'])};`,
  `const FR_DESCRIPTION = ${q(FR['FoodView.description'])};`,
  '',
].join('\n');
region(VIEW, 'FoodView-fr', frBlock, 'const C = localize(lang, {\n');
edit(VIEW, "DISH_GROUPS_UR, DISH_GROUPS_TR } from '../../data/dishes';", "DISH_GROUPS_UR, DISH_GROUPS_TR, DISH_GROUPS_FR } from '../../data/dishes';");
edit(VIEW, "const tr = lang === 'tr';\n", "const tr = lang === 'tr';\nconst fr = lang === 'fr';\n");
edit(VIEW, '  tr: TR,\n});', '  tr: TR,\n  fr: FR,\n});');
edit(VIEW, "Rice to Date Bread' : C.title;", "Rice to Date Bread' : fr ? FR_SEO_TITLE : C.title;");
edit(VIEW, " : 'A tour of Al-Ahsa’s cuisine:", " : fr ? FR_DESCRIPTION : 'A tour of Al-Ahsa’s cuisine:");
edit(VIEW, "tr ? '/tr/food/' : '/en/food/';", "tr ? '/tr/food/' : fr ? '/fr/food/' : '/en/food/';");
edit(VIEW, "tr ? '/tr/' : '/en/', siteUrl)", "tr ? '/tr/' : fr ? '/fr/' : '/en/', siteUrl)");

// ───────────── src/data/dishes.ts ─────────────
const dishLines = images.map(({ id, img }) => {
  const d = (f) => q(FR[`dishes.${id}.${f}`]);
  return `      { img: ${q(img)}, alt: ${d('alt')}, k: ${d('k')}, name: ${d('name')},\n        pre: ${d('pre')} },`;
});
region(DISHES, 'dishes-fr', [
  '// French block (fr-translation phase 4, apply-food.mjs): text from output/sample-1/guide-food/final.json, the',
  '// images and their order those of DISH_GROUPS_AR.',
  'export const DISH_GROUPS_FR: DishGroup[] = [',
  '  {',
  "    title: '',",
  '    dishes: [',
  ...dishLines,
  '    ],',
  '  },',
  '];',
  '',
].join('\n'), (s) => s.length);

// ───────────── pages ─────────────
gen(PAGE, [
  '---',
  '// French "Al-Ahsa cuisine" page: FR block of FoodView and DISH_GROUPS_FR (fr-translation phase 4, apply-food.mjs).',
  "import FoodView from '../../../components/views/FoodView.astro';",
  "const alt = { ar: '/أكلات/', en: '/en/food/', zh: '/zh/food/', de: '/de/food/', ru: '/ru/food/', ur: '/ur/food/', tr: '/tr/food/', fr: '/fr/food/' };",
  '---',
  '<FoodView lang="fr" alt={alt} />',
  '',
].join('\n'), rd('src/pages/tr/food/index.astro').crlf);
for (const rel of ALT_FILES) edit(rel, "tr: '/tr/food/' };", "tr: '/tr/food/', fr: '/fr/food/' };");

// ───────────── write ─────────────
let changed = 0;
for (const [rel, o] of files) {
  const out = o.crlf ? o.s.replace(/\n/g, '\r\n') : o.s;
  if (out === o.raw) continue;
  changed++;
  if (CHECK) { console.log(`would change: ${rel}`); continue; }
  fs.mkdirSync(path.dirname(path.join(REPO, rel)), { recursive: true });
  fs.writeFileSync(path.join(REPO, rel), out);
}
console.log(`guide-food: ${Object.keys(ar).length} keys, Arabic source unchanged · ${images.length} dishes · ${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
