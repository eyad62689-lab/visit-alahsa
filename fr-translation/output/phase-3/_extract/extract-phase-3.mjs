// Phase-3 (data and sections) extractor of the French line: writes one folder per translator batch under
// fr-translation/output/phase-3/<batch>/ (ar.json, context.json, constraints.md) and _extract/summary.json.
// Re-runnable; reads only the repository (no argument is a path). Run: node fr-translation/output/phase-3/_extract/extract-phase-3.mjs
import './ts-loader.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import {
  HERE, REPO, readRepo, readValue, hasAr, arWords, constLiteral, leaves, isRich, richToMd, writeBatch,
} from './lib.mjs';
import { viewEntries } from './views.mjs';

const LIMIT = 2000; // Arabic words per batch
const req = createRequire(path.join(REPO, 'package.json'));
const YAML = req('yaml');
const imp = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);

const { ui } = await imp('src/i18n/ui.ts');
const { FRUIT_GROUPS_AR, FRUIT_GROUPS_EN } = await imp('src/data/fruits.ts');
const { DISH_GROUPS_AR, DISH_GROUPS_EN } = await imp('src/data/dishes.ts');
const { UNESCO_COMPONENTS } = await imp('src/data/unesco-components.ts');
const { VISA_GUIDE } = await imp('src/data/visa-guide.ts');
const TRANSPORT = (await imp('src/data/transport.ts')).PAGE;
const EMERGENCY = await imp('src/data/emergency.ts');
const MARKETS = await imp('src/data/farmers-markets.ts');
const TOOLS = await imp('src/data/travel-tools.ts');
const { WILDLIFE_STRINGS } = await imp('src/data/asfar-wildlife.ts');
const { DISTRICT_NAMES, DISTRICTS } = await imp('src/data/districts.ts');
const TRAILS = JSON.parse(readRepo('src/data/trails.json'));
const STORES_AR = JSON.parse(readRepo('src/data/stores-directory.ar.json'));
const STORES_EN = JSON.parse(readRepo('src/data/stores-directory.en.json'));
const TERMBASE = JSON.parse(readRepo('fr-translation/glossary/termbase.json')).terms;
const EVENTS_SRC = readRepo('src/data/events.ts');
const TEXT_AR = constLiteral(EVENTS_SRC, 'TEXT_AR');
const TEXT_EN = constLiteral(EVENTS_SRC, 'TEXT_EN');
const TEXT_TR = constLiteral(EVENTS_SRC, 'TEXT_TR');

// ───────────── entry builders ─────────────
// entry: { k, ar, en, src, group, exprs?, composite?, note? }
const AR_PUNCT = /[،؛؟]/;
const isText = (s) => typeof s === 'string' && (hasAr(s) || AR_PUNCT.test(s)) && !/^(?:\/|https?:)/.test(s);

/** Arabic leaves of a data object: rich arrays joined to one markdown string, functions rendered with
 *  their parameters as {param} placeholders. Returns [path, value]. */
function dataLeaves(o, p = '', out = [], skip = () => false) {
  if (typeof o === 'function') {
    const params = (/^\(?([^)=]*)\)?\s*=>/.exec(o.toString().replace(/:\s*[\w<>[\]|' ]+/g, ''))?.[1] ?? '')
      .split(',').map((s) => s.trim()).filter(Boolean);
    const v = o(...params.map((n) => `{${n}}`));
    if (isText(v)) out.push([p, v, { fn: o.toString() }]);
    return out;
  }
  if (typeof o === 'string') { if (isText(o)) out.push([p, o]); return out; }
  if (Array.isArray(o)) {
    // rich text = string runs with inline links; an array of link objects alone is a list of items
    if (isRich(o) && o.some((x) => typeof x === 'string')) { const v = richToMd(o); if (isText(v)) out.push([p, v, { rich: true }]); return out; }
    o.forEach((v, i) => dataLeaves(v, p ? `${p}.${i}` : String(i), out, skip));
    return out;
  }
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      const q = p ? `${p}.${k}` : k;
      if (skip(q, k)) continue;
      dataLeaves(v, q, out, skip);
    }
  }
  return out;
}
/** value at the same path of the English object, rendered like dataLeaves renders the Arabic one */
function enAt(o, p) {
  let cur = o;
  for (const k of p.split('.')) { if (cur == null) return undefined; cur = cur[k]; }
  if (typeof cur === 'string') return cur;
  if (Array.isArray(cur) && isRich(cur) && cur.some((x) => typeof x === 'string')) return richToMd(cur);
  if (typeof cur === 'function') {
    const params = (/^\(?([^)=]*)\)?\s*=>/.exec(cur.toString().replace(/:\s*[\w<>[\]|' ]+/g, ''))?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    return cur(...params.map((n) => `{${n}}`));
  }
  return undefined;
}
function fromData(prefix, arObj, enObj, src, groupDepth = 1, skip) {
  return dataLeaves(arObj, '', [], skip).map(([p, v, meta]) => ({
    k: `${prefix}${p}`, ar: v, en: enObj ? enAt(enObj, p) : undefined, src,
    group: `${prefix}${p.split('.').slice(0, groupDepth).join('.')}`,
    note: meta?.fn ? `function in the source (${meta.fn.replace(/\s+/g, ' ')}); its parameters are shown as {name}` : meta?.rich ? 'rich text: [text](href) links and {tel:N} are kept as markup' : undefined,
  }));
}
function fromView(view, opts = {}) {
  const { rel, entries } = viewEntries(view, opts);
  return entries.map((e) => ({
    k: opts.rename ? opts.rename(e.key) : e.key, ar: e.ar, en: e.en, src: rel, group: rel,
    exprs: Object.keys(e.exprs).length ? e.exprs : undefined, composite: e.composite,
  }));
}
function fromUi(keys) {
  return keys.map((k) => {
    if (!(k in ui.ar)) throw new Error(`ui key ${k} missing in ar`);
    return { k: `ui:${k}`, ar: ui.ar[k], en: ui.en[k], src: 'src/i18n/ui.ts', group: 'ui' };
  });
}
const uiMissing = (re) => Object.keys(ui.ar).filter((k) => re.test(k) && !(k in ui.fr));
/** the `{ ar: …, en: … }` literal that follows `marker`, searched from `after` in a repo file */
function langObj(rel, after, marker) {
  const s = readRepo(rel);
  const from = s.indexOf(after);
  const i = s.indexOf(marker, from);
  if (from < 0 || i < 0) throw new Error(`${rel}: ${after} … ${marker} not found`);
  return readValue(s, i + marker.length).v;
}
function fromLangObj(k, rel, after, marker, note) {
  const o = langObj(rel, after, marker);
  return { k, ar: o.ar, en: o.en, src: rel, group: rel, note };
}

// ───────────── frontmatter collections (dining, stay) ─────────────
const words = (t) => (t ?? '').trim().split(/\s+/).filter(Boolean).length;
function collection(dir) {
  const base = path.join(REPO, 'src/content', dir);
  return fs.readdirSync(base).filter((f) => f.endsWith('.md')).sort().map((f) => {
    const raw = fs.readFileSync(path.join(base, f), 'utf8').replace(/\r\n/g, '\n');
    const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
    const data = YAML.parse(m[1]);
    return { file: `src/content/${dir}/${f}`, id: f.replace(/\.md$/, ''), data, body: m[2].trim() };
  }).sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0));
}
// the detail-page gate of the non-Arabic pages (DiningView/StayView: passesEn)
const gated = (e) => words(e.data.body_en) >= 100 && e.data.body_en.trim() !== e.data.blurb_en;

// ───────────── context helpers ─────────────
const norm = (s) => s.replace(/[ً-ٰٟـ]/g, '');
const ATTR_TITLES = fs.readdirSync(path.join(REPO, 'src/content/attractions')).filter((f) => f.endsWith('.md')).map((f) => {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(path.join(REPO, 'src/content/attractions', f), 'utf8'));
  const d = YAML.parse(m[1]);
  return d.title && d.title_fr ? { ar: d.title, fr: d.title_fr } : null;
}).filter(Boolean);
// whole-word occurrence, allowing the attached Arabic prefixes (و ف ب ل ك، ال، وال، بال، لل)
const wordIn = (hay, w) => new RegExp(`(?:^|[^ء-ي])(?:[وفبك]?ال|[وفبلك]|لل)?${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^ء-ي])`, 'u').test(hay);
function frKnown(entries) {
  const all = norm(entries.map((e) => e.ar).join('\n'));
  const out = {};
  for (const t of TERMBASE) {
    if (!t.fr || !t.ar) continue;
    const variants = t.ar.split(/\s*[/|]\s*/).map(norm).filter((v) => v.length >= 3);
    if (variants.some((v) => wordIn(all, v))) out[t.ar] = t.fr;
  }
  for (const a of ATTR_TITLES) if (!(a.ar in out) && wordIn(all, norm(a.ar))) out[a.ar] = a.fr;
  return out;
}

// ───────────── Arabic source lint (reported, never fixed) ─────────────
// the proper names exempted from «الأحسائي» (project rules): Hasawi bisht/weaving, rice, red bread, and the
// names «معرض اللومي الحساوي» and «مزرعة الليمون الحساوي»
const HASAWI_OK = /(?:البشت|بشت|البشوت|الحياكة|حياكة|الأرز|الرز|الخبز الأحمر)\s+(?:ال)?حساوي|(?:معرض اللومي|مزرعة الليمون)\s+الحساوي/;
const LINT = [
  ['«الحساوي» خارج الأعلام المستثناة', (s) => [...s.matchAll(/(?:\S+\s+){0,2}(?:ال)?حساوي(?:[ةه]|تين|ين)?/g)].map((m) => m[0]).filter((x) => !HASAWI_OK.test(x))],
  ['«واحة نخيل» في سياق «أكبر واحة»', (s) => (/أكبر واحة نخيل|أكبر واحات النخيل|أكبر واحة طبيعية/.test(s) ? [s.match(/أكبر واح[^،.]{0,25}/)[0]] : [])],
  ['«الناقة» إملاءً لكهف النقا', (s) => (/كهف الناقة|الناقة/.test(s) ? ['الناقة'] : [])],
  ['اللومي موصوفاً بالأسود', (s) => (/اللومي الأسود|لومي أسود/.test(s) ? ['اللومي الأسود'] : [])],
  ['أرقام غير لاتينية', (s) => s.match(/[٠-٩۰-۹]+/g) ?? []],
  ['قصر الملك عبدالعزيز بالعقير (محذوف نهائياً)', (s) => (/قصر الملك عبد ?العزيز (?:ب|في )?(?:ال)?عقير/.test(s) ? ['قصر الملك عبدالعزيز بالعقير'] : [])],
];
const lintHits = [];

// ───────────── batch assembly ─────────────
const summary = [];
const exclusions = [];
/** Packs entries into parts of at most LIMIT words without splitting a group; writes each part. */
function emit(base, entries, opts = {}) {
  const seen = new Set();
  for (const e of entries) {
    if (seen.has(e.k)) throw new Error(`${base}: duplicate key ${e.k}`);
    seen.add(e.k);
  }
  const groups = [];
  for (const e of entries) {
    const last = groups[groups.length - 1];
    if (last && last.id === e.group) last.items.push(e);
    else groups.push({ id: e.group, items: [e] });
  }
  const parts = [];
  let cur = [], n = 0;
  const total = entries.reduce((s, e) => s + arWords(e.ar), 0);
  const nParts = Math.max(1, Math.ceil(total / LIMIT));
  const target = total / nParts;
  for (const g of groups) {
    const w = g.items.reduce((s, e) => s + arWords(e.ar), 0);
    if (cur.length && (n + w > LIMIT || (parts.length < nParts - 1 && n >= target))) { parts.push(cur); cur = []; n = 0; }
    cur.push(...g.items); n += w;
  }
  if (cur.length) parts.push(cur);
  const names = opts.names ?? (parts.length === 1 ? [base] : parts.map((_, i) => `${base}-${'abcdefgh'[i]}`));
  if (names.length !== parts.length) throw new Error(`${base}: ${parts.length} parts for ${names.length} names`);
  parts.forEach((part, i) => {
    const keys = new Set(part.map((e) => e.k));
    for (const e of part) for (const [rule, f] of LINT) for (const hit of f(e.ar)) lintHits.push({ batch: names[i], key: e.k, rule, hit });
    const exprs = Object.fromEntries(part.filter((e) => e.exprs).map((e) => [e.k, e.exprs]));
    const notes = Object.fromEntries(part.filter((e) => e.note).map((e) => [e.k, e.note]));
    const composite = part.filter((e) => e.composite).map((e) => e.k);
    const lines = [...(opts.constraints ?? [])];
    if (Object.keys(exprs).length) lines.push(`قوالب فيها \`{x1}\`، \`{x2}\`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في \`context.json → exprs\`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (${Object.keys(exprs).length} مفتاحاً).`);
    if (composite.length) lines.push(`**قوالب مركّبة** (تعبيراتها نفسها تحمل نصاً عربياً، فنُقلت خاماً بـ\`\${…}\`): ${composite.map((k) => `\`${k}\``).join('، ')}. لا تُترجم آلياً؛ يُكتب لها في التطبيق قالب فرنسي مستقل يؤدي المعنى نفسه (انظر README-data).`);
    if (Object.keys(notes).length) lines.push(`ملاحظات بنيوية لبعض المفاتيح في \`context.json → notes\` (${Object.keys(notes).length}).`);
    for (const [k, lim] of opts.lengths ?? []) {
      const e = part.find((x) => x.k === k);
      if (e) lines.push(`\`${k}\`: ${lim} (العربي ${[...e.ar].length} نقطة ترميز${e.en ? `، الإنجليزي ${[...e.en].length}` : ''}).`);
    }
    const ctxExtra = {};
    if (Object.keys(exprs).length) ctxExtra.exprs = exprs;
    if (Object.keys(notes).length) ctxExtra.notes = notes;
    if (opts.ctx) Object.assign(ctxExtra, opts.ctx);
    const r = writeBatch({
      name: names[i],
      sources: [...new Set(part.map((e) => e.src))],
      ar: part.map((e) => [e.k, e.ar]),
      en: new Map(part.filter((e) => typeof e.en === 'string').map((e) => [e.k, e.en])),
      frKnown: frKnown(part),
      ctxExtra,
      constraints: lines,
      keep: (opts.keep ?? []).filter(([k]) => keys.has(k)),
    });
    summary.push({ ...r, part: parts.length > 1 ? `${i + 1}/${parts.length}` : undefined });
  });
}

const SEO_T = 'نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs)';
const SEO_D = 'وصف: 110–160 نقطة ترميز (SEO_LIMITS)';
const PLURAL = 'صيغ العدد العربية الخمس (one/two/few/many/other) تُقابلها في الفرنسية صيغتان (one/other عبر Intl.PluralRules)؛ تُترجم one وother، وتُملأ two/few/many بصيغة other نفسها (سابقة tr).';

// ── data-fruits ──
{
  const view = fromView('FruitsView');
  const data = [];
  FRUIT_GROUPS_AR.forEach((g, gi) => {
    const ge = FRUIT_GROUPS_EN[gi];
    for (const f of ['title', 'intro', 'introTagged']) if (isText(g[f])) data.push({ k: `fruitGroups.${gi}.${f}`, ar: g[f], en: ge?.[f], src: 'src/data/fruits.ts', group: `fg${gi}` });
    g.fruits.forEach((fr, fi) => {
      const id = fr.img.split('/').pop().replace(/-v\d+$/, '');
      const fe = ge?.fruits?.[fi];
      for (const [k, v] of Object.entries(fr)) if (k !== 'img' && k !== 'seasons' && isText(v)) data.push({ k: `fruits.${id}.${k}`, ar: v, en: fe?.[k], src: 'src/data/fruits.ts', group: `fg${gi}` });
    });
  });
  data.push(fromLangObj('tables:fruitsCaption', 'src/lib/tables.ts', 'export function fruitsTable', 'caption: (', 'caption of the fruit-season data table (fruitsTable in src/lib/tables.ts)'));
  emit('data-fruits', [...view, ...data], {
    lengths: [['FruitsView@seoCore', SEO_T], ['FruitsView@description', SEO_D]],
    constraints: [
      'التطبيق: كتلة `FRUIT_GROUPS_FR` في `src/data/fruits.ts` (على هيئة `FRUIT_GROUPS_TR`) وكتلة `fr:` في `localize` بـ`FruitsView.astro`؛ المفتاح `fruits.<id>` = اسم ملف الصورة بلا `-vN`.',
      '`k` تسمية المجموعة الظاهرة فوق اسم الثمرة؛ `season` سطر الموسم المعروض؛ `pre`/`post` شطرا النبذة حول وسم الموسم.',
      'أسماء الأصناف (الخلاص، الشيشي، الرزيز…) أعلام تُنقحر من الرسم العربي وتُطابق المسرد.',
    ],
  });
}

// ── data-food (remainder after sample-1/guide-food) ──
const foodReport = {};
{
  const sample = JSON.parse(readRepo('fr-translation/output/sample-1/guide-food/ar.json'));
  const view = fromView('FoodView', { rename: (k) => ({ 'FoodView@seoCore': 'FoodView.seoTitle', 'FoodView@description': 'FoodView.description' }[k] ?? k) });
  const data = [];
  DISH_GROUPS_AR.forEach((g, gi) => {
    const ge = DISH_GROUPS_EN[gi];
    if (isText(g.title)) data.push({ k: `dishGroups.${gi}.title`, ar: g.title, en: ge?.title, src: 'src/data/dishes.ts', group: 'dishes' });
    g.dishes.forEach((d, di) => {
      const id = d.img.split('/').pop().replace(/-v\d+$/, '');
      for (const [k, v] of Object.entries(d)) if (k !== 'img' && isText(v)) data.push({ k: `dishes.${id}.${k}`, ar: v, en: ge?.dishes?.[di]?.[k], src: 'src/data/dishes.ts', group: 'dishes' });
    });
  });
  const all = [...view, ...data];
  const same = all.filter((e) => sample[e.k] === e.ar).map((e) => e.k);
  const changed = all.filter((e) => e.k in sample && sample[e.k] !== e.ar).map((e) => e.k);
  const fresh = all.filter((e) => !(e.k in sample)).map((e) => e.k);
  const gone = Object.keys(sample).filter((k) => !all.some((e) => e.k === k));
  Object.assign(foodReport, { same: same.length, changed, fresh, gone, sampleKeys: Object.keys(sample).length });
  const rest = all.filter((e) => changed.includes(e.k) || fresh.includes(e.k));
  if (rest.length) emit('data-food', rest, { constraints: ['ما تبقّى بعد `sample-1/guide-food` (مفاتيحه المطابقة حرفياً لا تُعاد).'] });
}

// ── data-events (a: page strings; b…: the recurring seasons) ──
{
  const views = [
    ...fromView('EventsView', { skipLocalize: ['O'] }),
    ...fromView('EventDetailView', { skipLocalize: ['O'] }),
    ...fromUi(uiMissing(/^ev\./)),
    fromLangObj('tables:eventsCaption', 'src/lib/tables.ts', 'export function eventsTable', 'caption: (', 'caption of the events calendar data table (eventsTable in src/lib/tables.ts)'),
  ];
  const recurring = Object.keys(TEXT_TR);
  const texts = [];
  const trOmitted = [];
  for (const id of recurring) {
    const skip = (p, k) => k === 'slug' || k === 'dated' || k === 'status' || k === 'href';
    const ar = TEXT_AR[id];
    // items of an expired dated edition are not carried into the translated lines (TEXT_DE/RU/UR/TR precedent)
    const clean = (o) => {
      if (Array.isArray(o)) return o.map((x) => (x && typeof x === 'object' && x.dated && x.dated.expr !== undefined ? null : clean(x)));
      if (o && typeof o === 'object' && !('expr' in o) && !('tpl' in o)) return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, clean(v)]));
      return o;
    };
    const rows = fromData(`events:${id}.`, clean(ar), TEXT_EN[id], 'src/data/events.ts', 0, skip).map((e) => ({ ...e, group: `ev:${id}` }));
    const trKeys = new Set(leaves(TEXT_TR[id]).map(([p]) => `events:${id}.${p}`));
    for (const e of rows) if (!trKeys.has(e.k)) trOmitted.push(e.k);
    texts.push(...rows);
  }
  const datedSkipped = [];
  for (const id of recurring) {
    const walk = (o, p) => {
      if (Array.isArray(o)) o.forEach((x, i) => { if (x && typeof x === 'object' && x.dated !== undefined) datedSkipped.push(`events:${id}.${p}.${i}`); else walk(x, `${p}.${i}`); });
      else if (o && typeof o === 'object' && !('expr' in o) && !('tpl' in o)) for (const [k, v] of Object.entries(o)) walk(v, p ? `${p}.${k}` : k);
    };
    walk(TEXT_AR[id], '');
  }
  exclusions.push({ what: `events: one-off events (${Object.keys(TEXT_AR).filter((id) => !recurring.includes(id)).join(', ')}) and the \`O\` localize blocks of EventsView/EventDetailView`, why: 'one-off events are ar/en only (RECURRING_IDS feed every translated line)' });
  exclusions.push({ what: `events: items of the expired dated edition (${datedSkipped.join(', ')})`, why: 'dated items are not carried into translated lines (TEXT_DE/RU/UR/TR precedent)' });
  const keep = [];
  const lengths = texts.filter((e) => /\.(?:after\.)?seoTitle$/.test(e.k)).map((e) => [e.k, SEO_T]).concat(texts.filter((e) => /\.(?:after\.)?seoDesc$/.test(e.k)).map((e) => [e.k, SEO_D]));
  const cons = [
    'التطبيق: `TEXT_FR` في `src/data/events.ts` (على هيئة `TEXT_TR`: المواسم المتكرّرة وحدها، و`slug` يشارك الإنجليزية)، وكتلة `fr:` في `localize` الثابتة `C` بـ`EventsView.astro` و`EventDetailView.astro`، ومفاتيح `ev.*` في `ui.ts`.',
    PLURAL,
    '`cd.live.*` وحدات العدّاد الحي (يوم/ساعة/دقيقة/ثانية) تُعرض بجانب رقم.',
    `مفاتيح أسقطها خط tr ولم يترجمها (تبقى في الدفعة؛ تطبيقها للفرنسية بقرار المدير — انظر README-data): ${trOmitted.map((k) => `\`${k}\``).join('، ') || 'لا شيء'}.`,
    '«البشت الحساوي» في اسم المهرجان علمٌ مستثنى من قاعدة «الأحسائي».',
  ];
  emit('data-events', [...views, ...texts], { constraints: cons, lengths: [['EventsView.seoTitle', SEO_T], ['EventsView.seoDesc', SEO_D], ...lengths], keep });
}

// ── data-trails ──
{
  const keep = [];
  const rows = [...fromUi(uiMissing(/^(?:trails\.|meta\.trails\.)/)), ...fromView('TrailsIndexView')];
  rows.push({ k: 'trails:meta.attribution', ar: TRAILS.meta.attribution.ar, en: TRAILS.meta.attribution.en, src: 'src/data/trails.json', group: 'meta' });
  rows.push({ k: 'trails:meta.unescoNote', ar: TRAILS.meta.unescoNote.ar, en: TRAILS.meta.unescoNote.en, src: 'src/data/trails.json', group: 'meta' });
  rows.push({ k: 'trails:seoDesc', ar: '{n} مسارات مقترحة بين معالم الأحساء: {titles}.', en: '{n} suggested trails across Al-Ahsa’s landmarks: {titles}.', src: 'src/data/trails.ts', group: 'meta', note: 'trailsSeoDesc() in src/data/trails.ts: ar/en are code templates; the L10n file needs {n} and {titles} (schema regex)' });
  rows.push({ k: 'trails:listSep', ar: '، ', en: ', ', src: 'src/data/trails.ts', group: 'meta', note: 'joins the trail titles inside seoDesc' });
  for (const [key, s] of Object.entries(TRAILS.sources)) {
    if (typeof s.title === 'string') { rows.push({ k: `trails:sources.${key}`, ar: s.title, en: s.title, src: 'src/data/trails.json', group: 'sources' }); keep.push([`trails:sources.${key}`, 'عنوان المصدر لاتيني في الأصل (لا نظير عربي)؛ ملف L10n يلزمه مدخل لكل مصدر — يُنقل أو يُكيَّف كما فعل tr']); }
    else rows.push({ k: `trails:sources.${key}`, ar: s.title.ar, en: s.title.en, src: 'src/data/trails.json', group: 'sources' });
  }
  for (const t of TRAILS.trails) {
    for (const f of ['title', 'tagline', 'intro', 'hook', 'tip']) if (t.ar[f]) rows.push({ k: `trails:trails.${t.slug}.${f}`, ar: t.ar[f], en: t.en[f], src: 'src/data/trails.json', group: `t:${t.slug}` });
    for (const s of t.stops) for (const f of ['name', 'text', 'teaser']) if (s.ar[f]) rows.push({ k: `trails:trails.${t.slug}.stops.${s.key}.${f}`, ar: s.ar[f], en: s.en[f], src: 'src/data/trails.json', group: `t:${t.slug}` });
  }
  emit('data-trails', rows, {
    keep,
    lengths: [['ui:meta.trails.title', SEO_T], ['ui:meta.trails.desc', SEO_D]],
    constraints: [
      'التطبيق: ملف `src/data/trails.fr.json` بمخطط `L10nSchema` في `src/data/trails.ts` (على هيئة `trails.tr.json`)، وتسجيله في `L10N`، ومفاتيح `trails.*`/`meta.trails.*` في `ui.ts`.',
      '`trails:seoDesc` يلزمه `{n}` و`{titles}` حرفياً (تحقق regex في المخطط)، و`trails:listSep` فاصل العناوين داخله.',
      'مفاتيح المصادر والمسارات والمحطات تطابق `trails.json` كلها (يتحقق المخطط من تطابق المفاتيح).',
      '`seoClause` (ar/en) لا مقابل له في مخطط L10n فلم يُستخرج؛ وصف صفحة المسار الاختياري `trails.<slug>.seoDesc` لم يُكتب لأي لغة سابقة.',
      'مواعيد الجمعة في مقدمة مسار الهفوف التاريخي (تنبيه القيصرية) تُترجم كاملة بفعلها: قرار 2026-11-05.',
      '`ui:trails.duration.*` و`TrailsIndexView@DUR_AR.*` تسميات المدة؛ `ui:trails.mode.4x4` نمط التنقل بسيارة دفع رباعي.',
    ],
  });
}

// ── data-unesco ──
{
  const rename = (k) => k.replace(/^UnescoComponentsView@C\./, 'unesco:page.');
  const page = fromView('UnescoComponentsView', { rename }).map((e) => {
    if (e.k === 'unesco:page.lead') return { ...e, ar: e.ar.replace('{x1}', '{total}'), en: e.en?.replace('{x1}', '{total}'), exprs: undefined, note: '{total} = UNESCO_TOTAL_HA formatted with the page locale' };
    if (e.k === 'unesco:page.area') return { ...e, ar: e.ar.replace('{x1}', '{n}'), en: e.en?.replace('{x1}', '{n}'), exprs: undefined, note: '{n} = the component area in hectares, formatted with the page locale' };
    return e;
  });
  const comps = [];
  for (const c of UNESCO_COMPONENTS) for (const f of ['name', 'desc', 'imgNote']) if (c[f]) comps.push({ k: `unesco:comps.${c.id}.${f}`, ar: c[f], en: c[`${f}_en`], src: 'src/data/unesco-components.ts', group: 'comps' });
  emit('data-unesco', [...page, ...comps], {
    lengths: [['unesco:page.seoTitle', SEO_T], ['unesco:page.seoDesc', SEO_D]],
    constraints: [
      'التطبيق: `UNESCO_I18N.fr` في `src/data/unesco-components-i18n.ts` = `{ page, comps }` على هيئة `tr` تماماً؛ `viaEox` لاتيني ثابت لا يُترجم.',
      '`{total}` في `lead` و`{n}` في `area` يُحفظان حرفياً؛ الأرقام تُنسَّق بلغة الصفحة وقت البناء.',
      'أسماء المكوّنات أعلام اليونسكو: تُطابق المسرد وأسماء `title_fr` للمعالم المترجمة (انظر `fr_known`).',
    ],
  });
}

// ── data-visa ──
{
  const rows = [...fromData('visa:', VISA_GUIDE.ar, VISA_GUIDE.en, 'src/data/visa-guide.ts', 1), ...fromUi(['foot.l.visa'])];
  emit('data-visa', rows, {
    lengths: [['visa:seo.title', 'عنوان ≤ 60 نقطة ترميز (VISA_LIMITS في src/lib/visa-guide.mjs)'], ['visa:seo.description', 'وصف 140–160 نقطة ترميز (VISA_LIMITS)']],
    constraints: [
      'التطبيق: `src/data/visa-guide.fr.ts` (`VISA_FR: VisaGuideContent`) يولّده `tools/translation/apply-visa-guide.mjs` بعد توسيعه للفرنسية، كما وُلِّد `visa-guide.tr.ts` من `final.json`.',
      'النص الغني: `[نص](href)` روابط تُحفظ بنيتها؛ الـhref عربي في المصدر ويُحوَّل وقت التطبيق إلى مسار `/fr/` المقابل (نظيره الإنجليزي في `context.json → en`).',
      'الأسئلة الشائعة 5–7، والروابط الداخلية ≥ 5 (VISA_LIMITS) — لا يُحذف سؤال ولا رابط.',
      'أسماء التأشيرات والمنصات الرسمية (منصة التأشيرات الموحدة، «زيارة»…) تُطابق المسرد.',
    ],
  });
}

// ── data-transport ──
emit('data-transport', [...fromData('transport:', TRANSPORT.ar, TRANSPORT.en, 'src/data/transport.ts', 1), ...fromUi(['foot.l.transport'])], {
  lengths: [['transport:seoTitle', SEO_T], ['transport:seoDesc', SEO_D]],
  constraints: [
    'التطبيق: `src/data/transport.fr.ts` على هيئة `transport.tr.ts`، وتسجيله في `transport-i18n.ts`.',
    'الفقرات المركّبة (`Para`) نُقلت سطراً واحداً: `{tel:N}` رقم هاتف يُحفظ حرفياً، و`[نص](page:visa)` رابط داخلي إلى دليل التأشيرة.',
    '`listSep` فاصل القوائم (`، `) و`checked` لاحقة «آخر تحقق» تُترجمان بعلامات الفرنسية.',
  ],
});

// ── data-emergency ──
{
  const rows = fromData('emergency:', EMERGENCY.PAGE.ar, EMERGENCY.PAGE.en, 'src/data/emergency.ts', 1);
  EMERGENCY.PHRASES.forEach((p, i) => rows.push({ k: `emergency:phraseGloss.${i}`, ar: p[0], en: p[1], src: 'src/data/emergency.ts', group: 'phrases', note: 'the Arabic phrase itself stays Arabic on the page (PHRASES); this key is its French gloss shown beside it' }));
  rows.push(...fromUi(['foot.l.emergency']));
  emit('data-emergency', rows, {
    lengths: [['emergency:seoTitle', SEO_T], ['emergency:seoDesc', SEO_D]],
    constraints: [
      'التطبيق: `src/data/emergency.fr.ts` على هيئة `emergency.tr.ts` (`EmergencyPage` + `phraseGloss[]`)، وتسجيله في `emergency-i18n.ts`.',
      '**قائمة العبارات (`PHRASES`) تبقى عربية عمداً** ليُريها الزائر لمن يساعده؛ المترجَم شرحها الفرنسي `phraseGloss.N` بالترتيب نفسه.',
      'أرقام الطوارئ (911، 997، 998، 999، 937…) تُحفظ حرفياً.',
    ],
    keep: EMERGENCY.PHRASES.map((p, i) => [`emergency:phraseGloss.${i}`, `العبارة العربية «${p[0]}» تظهر كما هي؛ يُترجم الشرح فقط`]),
  });
}

// ── data-stores ──
{
  const rows = [...fromUi(uiMissing(/^stores\./)), ...fromView('StoresDirectoryView')];
  const S = 'src/data/stores-directory.ar.json';
  for (const k of ['h1', 'title_tag', 'meta_description']) rows.push({ k: `stores:seo.${k}`, ar: STORES_AR.seo[k], en: STORES_EN.seo[k], src: S, group: 'seo' });
  for (const s of STORES_AR.sections) rows.push({ k: `stores:sections.${s.id}.title`, ar: s.title, en: STORES_EN.sections.find((x) => x.id === s.id)?.title, src: S, group: 'sections' });
  const keep = [];
  for (const s of STORES_AR.stores) {
    const e = STORES_EN.stores.find((x) => x.id === s.id) ?? {};
    for (const f of ['name', 'platform', 'description']) if (s[f]) {
      rows.push({ k: `stores:stores.${s.id}.${f}`, ar: s[f], en: e[f], src: S, group: `s:${s.section}` });
      if (f === 'platform' && !hasAr(s[f])) keep.push([`stores:stores.${s.id}.platform`, 'اسم منصة لاتيني']);
    }
  }
  STORES_AR.faq.forEach((f, i) => { rows.push({ k: `stores:faq.${i}.q`, ar: f.q, en: STORES_EN.faq[i]?.q, src: S, group: 'faq' }); rows.push({ k: `stores:faq.${i}.a`, ar: f.a, en: STORES_EN.faq[i]?.a, src: S, group: 'faq' }); });
  exclusions.push({ what: 'stores: `meta`, `seo.keywords`, `evidence_internal`, `flags`, `docx_row`', why: 'not shown on the page (internal or SEO keywords list absent from the tr/en files)' });
  emit('data-stores', rows, {
    keep,
    lengths: [['stores:seo.title_tag', SEO_T], ['stores:seo.meta_description', SEO_D]],
    constraints: [
      'التطبيق: `src/data/stores-directory.fr.json` بالمفاتيح `lang/seo{h1,title_tag,meta_description}/sections/stores{id,name,platform,description}/faq` على هيئة `stores-directory.tr.json`، ومفاتيح `stores.*` في `ui.ts`.',
      'أسماء المتاجر علامات تجارية: تُنقحر من الرسم العربي ما لم يكن للمتجر اسم لاتيني يستعمله بنفسه (سابقة tr: «Eş-Şira Hurma»)؛ «سلة» و«زد» منصتان تُكتبان Salla وZid.',
      '«الأرز الحساوي» و«البشت الحساوي» علمان مستثنيان من قاعدة «الأحسائي».',
    ],
  });
}

// ── data-markets-tools (both pages are ar/en only today) ──
{
  const rows = [...fromUi(['nav.markets', 'foot.l.tools'])];
  rows.push(...fromView('FarmersMarketsView', { skipInline: ['nHofuf', 'nMubarraz'] }));
  rows.push(...fromData('markets:page.', MARKETS.PAGE.ar, MARKETS.PAGE.en, 'src/data/farmers-markets.ts', 1));
  for (const m of MARKETS.MARKETS) for (const f of ['name', 'area', 'blurb']) rows.push({ k: `markets:${m.slug}.${f}`, ar: m[f].ar, en: m[f].en, src: 'src/data/farmers-markets.ts', group: 'markets' });
  rows.push(...fromData('tools:page.', TOOLS.PAGE.ar, TOOLS.PAGE.en, 'src/data/travel-tools.ts', 1));
  rows.push(...fromData('tools:runtime.', TOOLS.RUNTIME.ar, TOOLS.RUNTIME.en, 'src/data/travel-tools.ts', 1));
  for (const [tz, a, e] of TOOLS.CITIES) rows.push({ k: `tools:cities.${tz}`, ar: a, en: e, src: 'src/data/travel-tools.ts', group: 'cities' });
  emit('data-markets-tools', rows, {
    lengths: [['markets:page.seoTitle', SEO_T], ['markets:page.seoDesc', SEO_D], ['tools:page.seoTitle', SEO_T], ['tools:page.seoDesc', SEO_D]],
    constraints: [
      '**الصفحتان عربية/إنجليزية فقط اليوم بقرار** (`ar || lang === \'en\'` في Header/Footer، و`MarketsLang`/`ToolsLang` ثنائيا اللغة)؛ الدفعة جاهزة إن قرر المدير فتحهما للفرنسية (README-data).',
      'التطبيق المقترح: كتلة `fr` في `PAGE`/`RUNTIME`/`MARKETS[].name|area|blurb` بتوسيع النوعين `MarketsLang` و`ToolsLang`، و`CITIES` يحتاج عموداً فرنسياً (أو `Intl.DisplayNames` غير متاح لأسماء المدن).',
      '`markets:page.fetched` دالة في المصدر: `{d}` تاريخ التحديث يُحفظ حرفياً.',
      'أسماء العملات تأتي من `Intl.DisplayNames` فلا تُترجم يدوياً.',
    ],
  });
}

// ── data-wildlife ──
emit('data-wildlife', WILDLIFE_STRINGS.filter((s) => isText(s.v.ar)).map((s) => ({ k: `wildlife:${s.key}`, ar: s.v.ar, en: s.v.en, src: 'src/data/asfar-wildlife.ts', group: s.key.split('.')[0] })), {
  constraints: [
    'التطبيق: `src/data/asfar-wildlife.fr.ts` = `Record<المفتاح, string>` بمفاتيح `WILDLIFE_STRINGS` على هيئة `asfar-wildlife.tr.ts`، وتسجيله في `asfar-wildlife-i18n.ts`.',
    'أسماء الطيور الشائعة تُترجم بأسمائها الفرنسية المعتمدة (CINFO/Avibase)، والأسماء العلمية اللاتينية لا تُمسّ.',
  ],
});

// ── dining ──
{
  const D = collection('dining');
  const view = [
    ...fromView('DiningView', { skipInline: ['MUBARRAZ_STRINGS'] }),
    ...fromView('DiningDetailView'),
  ];
  const dist = DISTRICTS.map((id) => ({ k: `districts:${id}`, ar: DISTRICT_NAMES.ar[id], en: DISTRICT_NAMES.en[id], src: 'src/data/districts.ts', group: 'districts' }));
  const cards = [], bodies = [];
  for (const e of D) {
    for (const f of ['area', 'blurb', 'alt']) if (e.data[f]) cards.push({ k: `dining:${e.id}.${f}`, ar: e.data[f], en: e.data[`${f}_en`], src: e.file, group: 'cards' });
    if (gated(e) && e.body) bodies.push({ k: `dining:${e.id}.body`, ar: e.body, en: e.data.body_en, src: e.file, group: `b:${e.id}` });
  }
  exclusions.push({ what: `dining: name (${D.length}) and description (${D.filter((e) => e.data.description).length})`, why: 'non-Arabic pages show name_en (the venue’s own Latin name); the schema has no description_fr (the tr/de/ru lines composed the page description from the card)' });
  exclusions.push({ what: `dining bodies below the gate: ${D.filter((e) => !gated(e)).map((e) => e.id).join(', ') || 'none'}`, why: 'no detail page outside ar (words(body_en) < 100 or body_en = blurb_en); the card links to Google Maps' });
  const cons = [
    'التطبيق: حقول `area_fr`/`blurb_fr`/`alt_fr`/`body_fr` في ترويسة كل ملف `src/content/dining/<id>.md` (موجودة في المخطط)، وكتل `fr:` في `localize` بـ`DiningView.astro`/`DiningDetailView.astro`، و`DISTRICT_NAMES.fr` في `src/data/districts.ts`، وفرع `fr` في سلاسل الاختيار في `DiningView.astro` (`area`/`alt`/`blurb`/`href`).',
    '`body` متن ماركداون عربي؛ **متن الفرنسية نص خام** يُكتب في `body_fr` بلا روابط ولا تشديد (قاعدة اللغات غير العربية)، وفقراته تُفصل بسطر فارغ.',
    'اسم المنشأة لا يُترجم (تعرض الصفحات غير العربية `name_en`)؛ إن ورد اسم المنشأة في المتن يُكتب كما في `name_en`.',
    '«الخبز الأحمر» = خبز التمر (طبق واحد باسمين)؛ «الخبز الأحمر الحساوي» علم مستثنى.',
  ];
  emit('dining', [...view, ...dist, ...cards, ...bodies], { constraints: cons, lengths: [['DiningView@description', SEO_D]] });
}

// ── stay ──
{
  const S = collection('stay');
  const view = [...fromView('StayView'), ...fromView('StayDetailView')];
  const cards = [], bodies = [];
  for (const e of S) {
    for (const f of ['area', 'blurb', 'alt']) if (e.data[f]) cards.push({ k: `stay:${e.id}.${f}`, ar: e.data[f], en: e.data[`${f}_en`], src: e.file, group: 'cards' });
    if (gated(e) && e.body) bodies.push({ k: `stay:${e.id}.body`, ar: e.body, en: e.data.body_en, src: e.file, group: `b:${e.id}` });
  }
  exclusions.push({ what: `stay: name (${S.length}) and description (${S.filter((e) => e.data.description).length})`, why: 'as dining: name_en shown outside ar; no description_fr in the schema' });
  exclusions.push({ what: `stay bodies below the gate: ${S.filter((e) => !gated(e)).map((e) => e.id).join(', ') || 'none'}`, why: 'no detail page outside ar' });
  emit('stay', [...view, ...cards, ...bodies], {
    lengths: [['StayView@pageTitle', SEO_T], ['StayView@description', SEO_D]],
    constraints: [
      'التطبيق: حقول `area_fr`/`blurb_fr`/`alt_fr`/`body_fr` في `src/content/stay/<id>.md`، وكتل `fr:` في `localize` بـ`StayView.astro`/`StayDetailView.astro`، وفروع `fr` في `StayView.astro` (`ACT`، `pageTitle`، `description`).',
      '`body_fr` نص خام بلا ماركداون؛ اسم المنشأة يبقى `name_en`.',
      'أسماء الشاليهات للعربية وحدها (قرار المالك 2026-11-08): لا تُنقحر في الفرنسية إن لم يكن لها `name_en`.',
    ],
  });
}

// ── ui-sections (attractions/leisure index and the attraction page) ──
{
  const detKeys = uiMissing(/^det\./).filter((k) => !['det.openAmap', 'det.ar', 'det.arNote'].includes(k));
  const rows = [
    // map.locate.err is also the error text of the attraction page's «how far am I» button (DetailView data-err)
    ...fromUi([...detKeys, ...uiMissing(/^map\.locate\.err$/), ...uiMissing(/^(?:crumb\.(?:attractions|leisure)|list\.(?:countLead|top)|list2\.|meta\.(?:attractions|leisure)\.)/)]),
    ...fromView('AttractionsView', { skipInline: ['groupsHint'] }),
  ];
  const DIST = langObj('src/lib/distance.ts', 'export const DIST_LABELS', '= ');
  for (const f of ['under', 'about']) rows.push({ k: `distance:${f}`, ar: DIST.ar[f], en: DIST.en[f], src: 'src/lib/distance.ts', group: 'distance', note: 'distance label of the «nearby» cards; {n} = kilometres' });
  const BEN = langObj('src/data/seo-benefits.ts', 'export const SEO_BENEFITS', '= ');
  for (const [key, v] of Object.entries(BEN)) rows.push({ k: `seoBenefits:${key}`, ar: v.ar, en: v.en, src: 'src/data/seo-benefits.ts', group: 'benefits', note: 'benefit clause of the attraction <title>: «[title] in [place]: [benefit]»; must stay short' });
  exclusions.push({ what: '`det.openAmap`, `det.ar`, `det.arNote`', why: 'openAmap is zh-only (Amap); det.ar/arNote (the AR-model link) render on the Arabic page only' });
  exclusions.push({ what: '`AttractionsView@groupsHint`, `DetailView@regionName`', why: 'groupsHint was translated in phase 2; regionName is the JSON-LD addressRegion per language (fr takes the Latin «Al-Ahsa»)' });
  emit('ui-sections', rows, {
    lengths: [['ui:meta.attractions.title', SEO_T], ['ui:meta.attractions.desc', SEO_D], ['ui:meta.leisure.title', SEO_T], ['ui:meta.leisure.desc', SEO_D]],
    constraints: [
      'التطبيق: مفاتيح `ui.ts` في كتلة `fr` (مناطق `@fr-apply` كما في apply-phase-2)، وكتلة `fr:`/فرع `fr` في `AttractionsView.astro`.',
      '`det.hoursNotice` يحمل `{op}` ويُقسَم عنده: `det.hoursNotice.op` هو الجزء الرابط بينهما (C12/C13: السطر يظهر مرة واحدة حين تُعرض مواعيد/رسوم).',
      '`det.unescoNo` يحمل `{n}` (رقم المكوّن) ويُقسَم عنده.',
      '`list.countLead`/`list.top` كانا محجوزين في المرحلة 2؛ `AttractionsView@topSep` فاصل «، و» بين آخر بندين في القائمة.',
      '`distance:*` في `DIST_LABELS` (`src/lib/distance.ts`) بمدخل `fr`؛ `{n}` رقم الكيلومترات.',
      '`seoBenefits:*` معجم «الفائدة» في عنوان صفحة المعلم (`src/data/seo-benefits.ts`، اليوم ar/en/ru/de): يُضاف حقل `fr` ويُوسَّع `BenefitLang` وشروط الدليل (`label_fr`/`value_fr`) — قرار بنيوي في README-data؛ النص قصير جداً لأنه ذيل العنوان.',
    ],
  });
}

// ───────────── out-of-phase ui keys (reported) ─────────────
const outUi = {
  'plan.*': 'PlanTripView/PlanView only (phase 4–5), including plan.visa, plan.transport and plan.tools.*',
  'map.* (except map.locate.err), tmap.*, meta.map.*': 'map pages (phase 4–5); map.locate.err went to ui-sections (also used by the attraction page)',
  'blog.*, meta.blog.*, crumb.blog': 'blog (phase 4–5)',
  'guides.*': 'tour-guides directory (ar/en only by decision)',
  'advisor.*': 'advisor (phase 4–5)',
  'cat.*': 'HomePaths (hybrid home; not rendered for fr)',
  'foot.l.play': 'games (phase 4–5)',
  'tables: practicalTable (nameHead, caption)': 'rendered by PlanTripView only (phase 4–5)',
  'foot.l.routes, foot.l.historic, foot.l.nature, foot.l.taste, foot.l.stay, nav.discover, lang.switch': 'not referenced by any component (dead keys)',
};
for (const [what, why] of Object.entries(outUi)) exclusions.push({ what: `ui: ${what}`, why });

const total = summary.reduce((s, b) => s + b.words, 0);
fs.writeFileSync(path.join(HERE, 'summary.json'), JSON.stringify({ batches: summary, totalWords: total, food: foodReport, exclusions, lint: lintHits }, null, 2) + '\n');
for (const b of summary) console.log(`${b.name.padEnd(22)} keys ${String(b.keys).padStart(4)}  words ${String(b.words).padStart(5)}${b.part ? `  (${b.part})` : ''}`);
console.log(`total words ${total}; food: ${JSON.stringify({ same: foodReport.same, changed: foodReport.changed, fresh: foodReport.fresh, gone: foodReport.gone })}`);
console.log(`lint hits ${lintHits.length}`);
for (const h of lintHits) console.log(`  ${h.rule} | ${h.key} | ${h.hit}`);
