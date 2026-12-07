// Phase 4, blog: extracts the Arabic source of every visitor-facing field of the blog articles into translation
// batches, plus the blog UI strings the French block of src/i18n/ui.ts lacks. Re-runnable and deterministic:
// same sources in, same files out.
//
//   node fr-translation/output/phase-4/extract-blog.mjs          write the batches
//   node fr-translation/output/phase-4/extract-blog.mjs --check  exit 1 if any written file would change
//   node fr-translation/output/phase-4/extract-blog.mjs --stats  per-article words and keys, no write
//
// No argument is a path: sources and outputs are fixed below, relative to this file.
//
// Output per batch (blog-a … blog-d):
//   ar.json         flat object, keys `<file stem>::<template key>`, in a fixed order. Template keys follow
//                   output/sample-1/blog-worth-visiting/ar.json: fm.title, fm.seoTitle, fm.description,
//                   fm.seoDescription, fm.topic, fm.tags.N, fm.faq.N.q|a, then the Markdown body, one key per
//                   block `body.NN.<kind>` (NN running over the body): one key per non-empty line for p, h2, h3,
//                   li (`- ` item) and ol (`1. ` item), one key per contiguous group for quote (`>` lines) and
//                   the kinds absent today (table, code, img, fn). Values keep the Markdown line as it is
//                   (`## `, `- `, `1. `, `> ` prefixes, links, emphasis).
//   context.json    per article: key, slugs, proposed French slug, dates, hero image, internal link targets.
//   constraints.md  measured constraints for the translator, with the Arabic word count of the batch.
// blog-ui/ar.json   `ui::<key>` for the ui keys the blog views read and the fr block lacks (Arabic values).
// README.md         the batch table and the sample check, between their markers (the rest is hand-written).
//
// Not extracted: lang, key, slug, pubDate, updatedDate, heroImage, draft (technical), and frontmatter values with no
// Arabic letter. worth-visiting is out of the batches: translated in output/sample-1/blog-worth-visiting/, and
// compared on every run with today's source.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const BLOG = path.join(REPO, 'src', 'content', 'blog');
const ATTR = path.join(REPO, 'src', 'content', 'attractions');
const PAGES_FR = path.join(REPO, 'src', 'pages', 'fr');
const README = path.join(HERE, 'README.md');
const SAMPLE = path.join(HERE, '..', 'sample-1', 'blog-worth-visiting', 'ar.json');
const CHECK = process.argv.includes('--check');
const STATS = process.argv.includes('--stats');

const DONE = 'worth-visiting';
const BATCHES = {
  // the practical guides: one-day and two-day plans, crafts, souvenirs (shared stops and wording)
  'blog-a': ['24-hours', '48-hours', 'crafts', 'souvenirs'],
  // Jabal Al-Qarah and the lomi pair (the lomi history links the lomi guide)
  'blog-b': ['jabal-qarah', 'hasawi-lomi', 'hasawi-lomi-history'],
  // the two sourced heritage essays (old travellers, classical Arabic sources)
  'blog-c': ['qaisariyah-souq', 'tarafa-ibn-al-abd'],
  // the water pair: the irrigation project and the history of Al-Asfar lake
  'blog-d': ['ahsa-irrigation-project', 'asfar-lake-history'],
};

// Proposals for the manager (ASCII, lowercase, hyphens), built on the French forms of the termbase
// (Al-Ahsa, Jabal Al-Qarah, le souk Al-Qaisariyah, le lomi Hasawi, le lac Al-Asfar, le projet d'irrigation et de
// drainage). Every /fr/ route built so far reuses the English Latin slug instead: that is the other option.
const SLUG_FR = {
  'worth-visiting': 'al-ahsa-vaut-elle-le-voyage',
  '24-hours': 'une-journee-a-al-ahsa',
  '48-hours': '48-heures-a-al-ahsa',
  crafts: 'artisanat-traditionnel-al-ahsa',
  souvenirs: 'que-rapporter-d-al-ahsa',
  'jabal-qarah': 'guide-du-jabal-al-qarah',
  'hasawi-lomi': 'lomi-hasawi-citron-vert-al-ahsa',
  'hasawi-lomi-history': 'histoire-du-lomi-hasawi',
  'qaisariyah-souq': 'histoire-du-souk-al-qaisariyah',
  'tarafa-ibn-al-abd': 'tarafa-ibn-al-abd-et-al-ahsa',
  'ahsa-irrigation-project': 'projet-irrigation-drainage-al-ahsa',
  'asfar-lake-history': 'histoire-du-lac-al-asfar',
};
const SLUG_OK = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const AR_LETTER = /[ء-ي]/u;
const hasArabic = (s) => typeof s === 'string' && AR_LETTER.test(s);
// Arabic words: whitespace tokens holding an Arabic letter, link targets removed
const arWords = (s) => s.replaceAll(/\]\([^)]*\)/g, ']').split(/\s+/).filter((t) => AR_LETTER.test(t)).length;
const cp = (s) => [...String(s)].length;
/** Markdown inline code */
const code = (s) => `\`${s}\``;
const codeList = (keys) => keys.map(code).join(' ');

const readText = (file) => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
/** Content of a file, or null when it cannot be read (absent): no exists-then-read. */
const tryRead = (file) => {
  try {
    return readText(file);
  } catch {
    // absent or unreadable: the caller treats null as "no such file"
    return null;
  }
};

/** HTML comments removed, repeated until none is left (a removal cannot join two halves into a new one). */
function stripComments(text) {
  let out = text;
  let prev;
  do {
    prev = out;
    out = out.replaceAll(/<!--[\s\S]*?-->/g, '');
  } while (out !== prev);
  return out;
}

function readPost(file) {
  const raw = readText(file);
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${path.basename(file)}: no frontmatter`);
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

function isoDate(v) {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v == null ? null : String(v);
}

// ───────────── body blocks ─────────────
const KIND_LINE = [
  [/^#{6}\s/, 'h6'], [/^#{5}\s/, 'h5'], [/^#{4}\s/, 'h4'], [/^###\s/, 'h3'], [/^##\s/, 'h2'], [/^#\s/, 'h1'],
  [/^[-*+]\s/, 'li'], [/^\d+[.)]\s/, 'ol'], [/^!\[/, 'img'], [/^\[\^[^\]]+\]:/, 'fn'],
];
const GROUP = [[/^>/, 'quote'], [/^\|/, 'table']];

const FENCE = '```';

/** A fenced code block opening at line i: its lines up to the closing fence (or the end), and the next line index. */
function fenceAt(lines, i) {
  const grp = [lines[i].trimEnd()];
  let j = i + 1;
  for (; j < lines.length; j++) {
    grp.push(lines[j].trimEnd());
    if (lines[j].startsWith(FENCE)) break;
  }
  return { kind: 'code', text: grp.join('\n'), next: j + 1 };
}

/** A group of consecutive lines matching `re` (quote, table) opening at line i. */
function groupAt(lines, i, re, kind) {
  const grp = [lines[i].trimEnd()];
  let j = i + 1;
  while (j < lines.length && re.test(lines[j])) grp.push(lines[j++].trimEnd());
  return { kind, text: grp.join('\n'), next: j };
}

/** The block opening at the non-empty line i. */
function blockAt(lines, i) {
  const line = lines[i].trimEnd();
  if (line.startsWith(FENCE)) return fenceAt(lines, i);
  const g = GROUP.find(([re]) => re.test(line));
  if (g) return groupAt(lines, i, g[0], g[1]);
  const k = KIND_LINE.find(([re]) => re.test(line));
  return { kind: k ? k[1] : 'p', text: line, next: i + 1 };
}

/** Markdown body to blocks [{ kind, text, gap }]; gap = a blank line precedes the block in the source. */
export function bodyBlocks(body) {
  const lines = stripComments(body).split('\n');
  const out = [];
  let gap = false;
  let i = 0;
  while (i < lines.length) {
    if (lines[i].trim()) {
      const { kind, text, next } = blockAt(lines, i);
      out.push({ kind, text, gap: gap || !out.length });
      gap = false;
      i = next;
    } else {
      gap = true;
      i++;
    }
  }
  return out;
}

/** Joiner rule the integration uses to rebuild the body from the keys: consecutive li/li or ol/ol items share a
 *  single line break, every other pair of blocks a blank line. */
const joinerOf = (a, b) => (a.kind === b.kind && (a.kind === 'li' || a.kind === 'ol') ? '\n' : '\n\n');
function rebuild(blocks) {
  let s = '';
  blocks.forEach((b, i) => { s += (i ? joinerOf(blocks[i - 1], b) : '') + b.text; });
  return s;
}
/** The source body normalised the same way (comments out, trailing spaces out, blank runs to one blank line). */
const normalBody = (body) => stripComments(body).split('\n').map((l) => l.trimEnd()).join('\n').replaceAll(/\n{3,}/g, '\n\n').trim();
/** Count of blocks per kind, in first-seen order: `p 12 · h2 3 · …` */
function kindSummary(blocks) {
  const kinds = {};
  for (const b of blocks) kinds[b.kind] = (kinds[b.kind] ?? 0) + 1;
  return Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(' · ');
}

/** Flat ordered entries [key, value] of one article (keys without the stem prefix). */
export function postEntries(data, body) {
  const e = [];
  const add = (key, v) => { if (hasArabic(v)) e.push([key, v.trim()]); };
  for (const f of ['title', 'seoTitle', 'description', 'seoDescription', 'topic']) add(`fm.${f}`, data[f]);
  (Array.isArray(data.tags) ? data.tags : []).forEach((t, i) => add(`fm.tags.${i}`, t));
  (Array.isArray(data.faq) ? data.faq : []).forEach((q, i) => { add(`fm.faq.${i}.q`, q?.q); add(`fm.faq.${i}.a`, q?.a); });
  const blocks = bodyBlocks(body);
  const width = Math.max(2, String(blocks.length).length);
  blocks.forEach((b, i) => e.push([`body.${String(i + 1).padStart(width, '0')}.${b.kind}`, b.text]));
  return { entries: e, blocks };
}

// ───────────── collect ─────────────
const blogFiles = fs.readdirSync(BLOG).filter((n) => n.endsWith('.md')).sort((a, b) => a.localeCompare(b));
const posts = new Map(); // stem → { data, body, entries, blocks, words }
const siblings = new Map(); // frontmatter key → { lang: slug }
for (const f of blogFiles) {
  const m = /^(.+)-([a-z]{2})\.md$/.exec(f);
  if (!m) continue;
  const [, stem, lang] = m;
  const { data, body } = readPost(path.join(BLOG, f));
  if (data.key) {
    const s = siblings.get(data.key) ?? {};
    s[lang] = data.slug;
    siblings.set(data.key, s);
  }
  if (lang !== 'ar') continue;
  const { entries, blocks } = postEntries(data, body);
  posts.set(stem, { data, body, entries, blocks, words: entries.reduce((n, [, v]) => n + arWords(v), 0) });
}
const frFiles = new Set(blogFiles.filter((f) => f.endsWith('-fr.md')).map((f) => f.slice(0, -6)));

// Attractions: Arabic slug → page facts (the fr page gate is body_fr)
const attractions = new Map();
for (const f of fs.readdirSync(ATTR).filter((n) => n.endsWith('.md'))) {
  const raw = readText(path.join(ATTR, f));
  const m = /^---\n([\s\S]*?)\n---/.exec(raw);
  if (!m) continue;
  const d = parseYaml(m[1]) ?? {};
  if (d.slug_ar) attractions.set(d.slug_ar, { title: d.title, slugEn: d.slug_en, fr: typeof d.body_fr === 'string' && d.body_fr.trim() !== '' });
}

// Events: Arabic slug → id (Arabic text block), id → French slug (TEXT_FR block, JSON-style keys)
const eventsSrc = readText(path.join(REPO, 'src', 'data', 'events.ts'));
const eventArSlug = new Map();
for (const m of eventsSrc.matchAll(/\n {2}(\w+): \{\n {4}slug: '([^']+)'/g)) if (hasArabic(m[2])) eventArSlug.set(m[2], m[1]);
const frStart = eventsSrc.indexOf('const TEXT_FR');
const eventFrSlug = new Map();
if (frStart >= 0) for (const m of eventsSrc.slice(frStart).matchAll(/\n {2}"(\w+)": \{\n {4}"slug": "([^"]+)"/g)) if (!eventFrSlug.has(m[1])) eventFrSlug.set(m[1], m[2]);

// Trails: slugs of src/data/trails.json (every trail has /fr/trails/<slug>/ through src/pages/fr/trails/[slug].astro)
const trailsJson = JSON.parse(readText(path.join(REPO, 'src', 'data', 'trails.json')));
const trailSlugs = new Set((Array.isArray(trailsJson) ? trailsJson : trailsJson.trails ?? []).map((t) => t.slug));
const frRoute = (rel) => tryRead(path.join(PAGES_FR, ...rel.split('/'))) !== null;

// Fixed Arabic pages → their French path (src/lib/routes.ts and the src/pages/fr tree)
const STATIC = {
  '/رحلتي/': { page: 'plan: «رحلتي» (المعالم المحفوظة)', fr: '/fr/plan/', file: 'plan/index.astro' },
  '/خطط/': { page: 'plan-your-trip: «خطّط لرحلتك»', fr: '/fr/plan-your-trip/', file: 'plan-your-trip/index.astro' },
  '/خريطة/': { page: 'map: خريطة المعالم التفاعلية (staticHref map)', fr: '/fr/map/', file: 'map/index.astro' },
  '/ثمار/': { page: 'fruits: ثمار الواحة', fr: '/fr/fruits/', file: 'fruits/index.astro' },
  '/أكلات/': { page: 'food: المطبخ الأحسائي', fr: '/fr/food/', file: 'food/index.astro' },
  '/مطاعم-ومقاهي/': { page: 'restaurants-cafes: فهرس المطاعم والمقاهي (DINING_INDEX_ALL)', fr: '/fr/restaurants-cafes/', file: 'restaurants-cafes/index.astro' },
  '/النقل-والمواصلات/': { page: 'getting-around: الوصول والتنقل (TRANSPORT_ALL)', fr: '/fr/getting-around/', file: 'getting-around/index.astro' },
  '/أسواق-ومنتزهات-ومزارع/': { page: 'souqs-parks-farms: الأسواق والمنتزهات والمزارع', fr: '/fr/souqs-parks-farms/', file: 'souqs-parks-farms/index.astro' },
  '/اليونسكو/': { page: 'unesco: مكوّنات اليونسكو (staticHref unesco)', fr: '/fr/unesco/', file: 'unesco/index.astro' },
};

const stemByArSlug = new Map([...posts].map(([stem, x]) => [x.data.slug, stem]));
const batchOf = new Map(Object.entries(BATCHES).flatMap(([b, list]) => list.map((s) => [s, b])));

function resolveAttraction(slugAr) {
  const a = attractions.get(slugAr);
  if (!a) return { page: 'معلم غير موجود', fr: null, fr_exists: false, note: 'لا معلم بهذا slug_ar في src/content/attractions' };
  return { page: `attraction: ${a.title}`, fr: `/fr/attractions/${a.slugEn}/`, fr_exists: a.fr, note: a.fr ? 'body_fr حاضر (attractionPagesBy)' : 'بلا body_fr: لا صفحة فرنسية' };
}

function resolveArticle(slugAr) {
  const stem = stemByArSlug.get(slugAr);
  if (!stem) return { page: 'مقال غير موجود', fr: null, fr_exists: false, note: 'لا مقال عربي بهذا slug' };
  const exists = frFiles.has(stem);
  const where = stem === DONE ? 'مترجم في sample-1' : `دفعته ${batchOf.get(stem) ?? '—'}`;
  const state = exists ? `${stem}-fr.md حاضر` : `لا ${stem}-fr.md بعد؛ ${where}`;
  return { page: `blog: ${posts.get(stem).data.title}`, fr: `/fr/blog/${SLUG_FR[stem] ?? stem}/`, fr_exists: exists, note: `${state} (المسار بالـslug المقترح، يتبع قرار المدير)` };
}

function resolveEvent(slugAr) {
  const id = eventArSlug.get(slugAr);
  const slug = id ? eventFrSlug.get(id) : undefined;
  return { page: `event: ${id ?? '?'}`, fr: slug ? `/fr/events/${slug}/` : null, fr_exists: Boolean(slug) && frRoute('events/[slug].astro'), note: slug ? 'TEXT_FR في src/data/events.ts' : 'لا نص فرنسي للفعالية' };
}

function resolveTrail(slug) {
  const ok = trailSlugs.has(slug);
  return { page: `trail: ${slug}`, fr: ok ? `/fr/trails/${slug}/` : null, fr_exists: ok && frRoute('trails/[slug].astro'), note: ok ? 'كل TRAILS عبر fr/trails/[slug].astro' : 'لا مسار بهذا slug' };
}

// link kinds with a slug, tried in this order
const LINK_KINDS = [
  [/^\/معالم\/([^/]+)\/$/, resolveAttraction],
  [/^\/مدونة\/([^/]+)\/$/, resolveArticle],
  [/^\/فعاليات\/([^/]+)\/$/, resolveEvent],
  [/^\/trails\/([^/]+)\/$/, resolveTrail],
];

function resolveLink(target) {
  for (const [re, resolve] of LINK_KINDS) {
    const m = re.exec(target);
    if (m) return resolve(m[1]);
  }
  const s = STATIC[target];
  if (s) {
    const exists = frRoute(s.file);
    return { page: s.page, fr: s.fr, fr_exists: exists, note: exists ? `src/pages/fr/${s.file}` : `لا src/pages/fr/${s.file}` };
  }
  return { page: 'غير معروف', fr: null, fr_exists: false, note: 'لم يُحلّ: أضفه إلى STATIC في extract-blog.mjs' };
}

/** Internal links of one article: [{ target, keys }] in first-seen order. */
function linksOf(entries) {
  const seen = new Map();
  for (const [k, v] of entries) {
    for (const m of v.matchAll(/\]\((\/[^)\s]*)\)/g)) {
      if (!seen.has(m[1])) seen.set(m[1], []);
      if (!seen.get(m[1]).includes(k)) seen.get(m[1]).push(k);
    }
  }
  return [...seen].map(([target, keys]) => ({ target, keys }));
}

// ───────────── verification (every run) ─────────────
const verify = [];
const strip = (s) => s.replaceAll(/\s+/g, '');
for (const [stem, x] of posts) {
  if (rebuild(x.blocks) !== normalBody(x.body)) verify.push(`${stem}: the keys do not rebuild the body`);
  const keysText = x.entries.filter(([k]) => k.startsWith('body.')).map(([, v]) => strip(v)).join('');
  if (keysText !== strip(normalBody(x.body))) verify.push(`${stem}: body text (whitespace removed) differs from the keys`);
}

// The translated sample stays valid only while its Arabic source is unchanged: compare it with today's source.
function sampleDrift() {
  const out = [];
  const sample = JSON.parse(readText(SAMPLE));
  const now = Object.fromEntries(posts.get(DONE).entries);
  for (const k of Object.keys(sample)) {
    if (k in now) {
      if (now[k] !== sample[k]) out.push(`${k}: changed in the source`);
    } else out.push(`${k}: not in the source any more`);
  }
  for (const k of Object.keys(now)) if (!(k in sample)) out.push(`${k}: not in the sample`);
  const order = Object.keys(sample).join('|') === Object.keys(now).filter((k) => k in sample).join('|');
  if (!order) out.push('key order differs from the sample');
  return { out, keys: Object.keys(sample).length };
}
const drift = sampleDrift();

if (STATS) {
  for (const d of drift.out) console.log(`sample drift: ${d}`);
  for (const v of verify) console.log(`verify: ${v}`);
  for (const [stem, x] of posts) console.log(`${stem}\t${x.words} words\t${x.entries.length} keys\t${kindSummary(x.blocks)}`);
  process.exit(verify.length ? 1 : 0);
}
if (verify.length) throw new Error(`extraction does not cover the source:\n  ${verify.join('\n  ')}`);

// ───────────── batch table integrity ─────────────
const seen = new Map();
for (const [batch, list] of Object.entries(BATCHES)) {
  for (const stem of list) {
    if (!posts.has(stem)) throw new Error(`${batch}: unknown article ${stem}`);
    if (stem === DONE) throw new Error(`${batch}: ${stem} is already translated`);
    if (seen.has(stem)) throw new Error(`${stem} in ${seen.get(stem)} and ${batch}`);
    seen.set(stem, batch);
  }
}
const left = [...posts.keys()].filter((s) => !seen.has(s) && s !== DONE);
if (left.length) throw new Error(`articles in no batch: ${left.join(', ')}`);
for (const [stem, slug] of Object.entries(SLUG_FR)) if (!SLUG_OK.test(slug)) throw new Error(`SLUG_FR.${stem}: not ASCII lowercase with hyphens`);
if (new Set(Object.values(SLUG_FR)).size !== Object.keys(SLUG_FR).length) throw new Error('SLUG_FR: duplicate slug');

// ───────────── guards the Arabic text triggers (French wording owed to a build guard) ─────────────
const TRIGGERS = [
  { re: /أكبر\s+واحة/, note: 'C15: «أكبر واحة في العالم» = `la plus grande oasis du monde`؛ لا `palmeraie` ولا `oasis naturelle|de palmiers` بعد صيغة التفضيل.' },
  { re: /كهوف|الكهف/, note: 'C16: دفء الكهوف يُنسب إلى الشتاء لا إلى الليل (لا «nuit d’hiver… chaude»).' },
  { re: /جواثا/, note: 'C30: جمعة جواثا على لفظ الحديث «بعد المسجد النبوي/المدينة»؛ لا «mosquée du vendredi» ولا «deuxième» في جملة جواثا.' },
  { re: /الأصفر/, note: 'C31/C37: لا «plus grand lac naturel»؛ صيغة واس «من أكبر التجمعات المائية في منطقة الخليج العربي» إن وردت؛ ولا «la nature et les grottes».' },
  { re: /الخليج/, note: 'C76: الخليج = `golfe Arabique` (G كبيرة في Golfe إلا داخل قيمة بحث)؛ لا `golfe Persique` ولا `arabo-persique` في أي نص مرئي، ومنه عناوين المصادر المنقولة.' },
  { re: /1203/, note: 'C32: بيت البيعة 1203هـ = 1788م؛ لا 1789 في صفحة تذكر 1203.' },
  { re: /العقير/, note: 'C34: العقير «أول ميناء بحري شرق المملكة» = `premier port maritime de l’est du Royaume` (سابقة العينة)؛ لا `plus ancien port` ولا `premier port du Royaume`.' },
  { re: /قصر\s+إبراهيم/, note: 'C36/C39: قصر إبراهيم: الثكنات والأبراج بالجمع (`les casernes et les tours`)؛ لا «deux écoles de construction» ولا «la rencontre de l’argile et de la pierre».' },
  { re: /28\s+ممر/, note: 'C33: «28 ممراً… 1.5 كيلومتر» = `28` ثم `1,5` في ≤160 محرفاً؛ لا «mille mètres» ولا «14 km²».' },
  { re: /مليون\s+نخلة/, note: 'C35: الـ2.5 مليون نخلة عدد الواحة كلها لا ما يراه الواقف (لا «palmiers qui s’étendent sous vos pieds»)؛ وفي مقال جبل القارة الصيغة الإيجابية «طرفٌ من واحةٍ تضمّ أكثر من 2.5 مليون نخلة» تُحرس بكل لغة.' },
  { re: /مظهره\s+من\s+الخارج/, note: 'C38: حجم الجبل يُقاس بهيئته من الخارج (`silhouette`) لا باسمه.' },
  { re: /حرمة\s+المكان/, note: 'C29: عبارة زيارة المسجد المعتمدة؛ صيغة البطاقات الفرنسية `Possible, en tenue décente et dans le respect du caractère sacré du lieu` (VISIT_VALUE.fr) — صُغ العبارة على ألفاظها كي تُضاف حرفياً إلى `BLOG_CLAUSE.<key>.fr` عند التكامل؛ ولا عبارة تفرّق بين الزوار بحسب الدين (`non-musulman` ممنوعة).' },
];

// ───────────── constraints ─────────────
const MD_LINK = /\]\((https?:\/\/[^)]+)\)/g;
/** A length in code points, with the SEO override's length when there is one: `72 (seoTitle 58)`. */
const withSeo = (len, seo, label) => (seo ? `${len} (${label} ${cp(seo)})` : String(len));

/** Row of the batch table for one article. */
function batchTableRow(s) {
  const x = posts.get(s);
  const t = withSeo(cp(x.data.title), x.data.seoTitle, 'seoTitle');
  const d = withSeo(cp(x.data.description), x.data.seoDescription, 'seoDescription');
  return `| ${code(s)} | ${x.entries.length} | ${x.words} | ${t} | ${d} | ${(x.data.faq ?? []).length} | ${kindSummary(x.blocks)} |`;
}

// an Arabic word or verse quoted inside a sentence: «…» holding several Arabic diacritics
const hasVocalisedQuote = (v) => [...v.matchAll(/«[^»]*»/g)].some((q) => (q[0].match(/[ً-ْ]/g) ?? []).length >= 3);

/** Note on the sources section of an article, or null when it has none. */
function sourcesNote(s, x) {
  const i = x.entries.findIndex(([k, v]) => k.endsWith('.h2') && v.includes('المصادر'));
  if (i < 0) return null;
  const n = x.entries.slice(i + 1).filter(([k]) => k.endsWith('.ol') || k.endsWith('.li')).length;
  const urls = x.entries.slice(i).reduce((a, [, v]) => a + [...v.matchAll(MD_LINK)].length, 0);
  return `- ${s}: قسم «المصادر» (${code(x.entries[i][0])} و${n} بنداً، ${urls} رابطاً خارجياً) يُترجم كاملاً ويبقى (نظيراه en/de يحملانه). عناوين الكتب والمقالات **بلغتها الأصلية** بين « » مع شرح فرنسي عند الحاجة؛ تنبيه **C88(ب)**: عنوان إنجليزي من كلمتين فأكثر يطابق حرفياً كتلة في المقال الإنجليزي يُفشل الصفحة الفرنسية المعلنة ما لم يُضف إلى \`FR_NAMES\` — اذكر كل عنوان إنجليزي منقول في \`notes.md\`.`;
}

/** Body notes of one article (Latin-only keys, verses, quoted vocalised Arabic, sources, Lorimer). */
function bodyNotes(s) {
  const x = posts.get(s);
  const L = [];
  const plain = x.entries.filter(([k, v]) => k.startsWith('body.') && !hasArabic(v)).map(([k]) => k);
  if (plain.length) L.push(`- ${s}: مفاتيح متن بلا حرف عربي (مرجع لاتيني) — تُنقل كما هي إلا ما يلزم الفرنسية (علامات الترقيم والمسافات): ${codeList(plain)}.`);
  const quotes = x.entries.filter(([k]) => k.endsWith('.quote')).map(([k]) => k);
  if (quotes.length) L.push(`- ${s}: أبيات عربية في \`quote\` (${codeList(quotes)}). سابقة en/de/tr كلها: أسطر البيت العربية تبقى كما هي، ثم سطر \`>\` فارغ، ثم \`> *ترجمة البيت مائلةً*\` (سطر لكل بيت، في القيمة نفسها). اتبعها حرفياً. تنبيه للتكامل: **C88(أ)** يمنع أي حرف عربي في نص مرئي بصفحة \`/fr/\` خارج عنصر موسوم بلغة عربية الكتابة، والماركداون لا يضع \`lang\` — فأسطر الأصل تحتاج وسم \`<span lang="ar" dir="rtl">\` (أو قرار المدير بحذفها من الفرنسية).`);
  const inline = x.entries.filter(([k, v]) => !k.endsWith('.quote') && hasVocalisedQuote(v)).map(([k]) => k);
  if (inline.length) L.push(`- ${s}: لفظ أو شطر عربي مشكول مقتبس داخل الجملة (${codeList(inline)}). النظير الإنجليزي يُبقي العربية ثم يشرحها؛ في الفرنسية C88(أ) يمنع الحرف العربي خارج وسم \`lang\`: اكتب النقحرة اللاتينية مائلةً بين « » ثم المعنى، وسجّل الموضع في \`notes.md\` (إبقاء العربية موسومةً قرار تكامل).`);
  const sources = sourcesNote(s, x);
  if (sources) L.push(sources);
  const lorimer = x.entries.filter(([, v]) => v.includes('Lorimer')).map(([k]) => k);
  if (lorimer.length) L.push(`- ${s}: كتاب لوريمر (${codeList(lorimer)}) يُسمّى «Gazetteer» وحده مع شرح فرنسي (\`répertoire géographique\` أو ما يقرّه المسرد)، كما في العربية «دليل الخليج» ونظيرَي en/de؛ لا عنوانه الكامل الذي يسمّي الخليج «Persian» (C76). نص رابط الأرشيف يُترجم، وعنوان URL يبقى حرفياً.`);
  return L;
}

/** Owner rulings guarded at build time that the Arabic text of the batch touches. */
function guardLines(list) {
  const hits = TRIGGERS.map((t) => ({ t, where: list.filter((s) => posts.get(s).entries.some(([, v]) => t.re.test(v))) })).filter((h) => h.where.length);
  if (!hits.length) return ['- لا شيء.'];
  return hits.map(({ t, where }) => `- ${t.note} (${where.join('، ')})`);
}

/** Internal link targets with no French page today: target -> { why, in: [articles] }. */
function missingFrLinks(list) {
  const noFr = new Map();
  for (const s of list) {
    for (const l of contexts.get(s).links.filter((x) => !x.fr_exists)) {
      const stem = stemByArSlug.get(/^\/مدونة\/([^/]+)\/$/.exec(l.target)?.[1]);
      const why = stem ? `مقال هذه المرحلة، دفعة ${batchOf.get(stem) ?? 'sample-1'}` : `لا صفحة ${l.fr ?? 'فرنسية'}`;
      const e = noFr.get(l.target) ?? { why, in: [] };
      e.in.push(s);
      noFr.set(l.target, e);
    }
  }
  return noFr;
}
const noFrItem = ([t, e]) => `${code(t)} (${e.why}؛ في ${e.in.join('، ')})`;

function constraintsMd(batch, list, words, keys) {
  const noFr = missingFrLinks(list);
  const L = [
    `# ${batch} — قيود الترجمة (مقيسة)`, '',
    `- المقالات: ${list.length} · المفاتيح: ${keys} · **الكلمات العربية: ${words}** (رموز بحرف عربي، بلا أهداف الروابط).`,
    '- السياق: `context.json` (الـslug العربي ونظائره، والـslug الفرنسي المقترح، وجدول الروابط الداخلية).',
    '- الملزم: `fr-translation/STYLE.md` و`fr-translation/glossary/termbase.json` (100 %) و`fr-translation/style/markers.json`، ثم `node tools/fr-typo.mjs fix|lint` (صفر أخطاء). السابقة: `output/sample-1/blog-worth-visiting/` (`final.json` و`notes.md`).', '',
    '| المقال | المفاتيح | الكلمات | العنوان (نقاط ترميز) | الوصف | أسئلة | أنواع كتل المتن |',
    '|---|---|---|---|---|---|---|',
    ...list.map(batchTableRow),
    '',
    '## المتن (`body.NN.<kind>`)',
    '- يُعرض **ماركداون حقيقياً** (`BlogPostView.astro`: `render(entry)`)، لا نصاً خاماً كمتون المعالم: الروابط والتشديد `**` والمائل `*` تبقى في القيمة الفرنسية بعددها (سابقة العينة: تكافؤ الروابط والتشديد مفحوص بسكربت). **مسار الرابط الداخلي يُنقل كما هو بالعربية** (`/معالم/…/`)؛ يحوّله التكامل إلى `/fr/…` بجدول `context.json`. الرابط الخارجي (`https://…`) يُنقل حرفياً.',
    '- البادئة تبقى في القيمة: `## ` (h2) · `### ` (h3) · `- ` (li) · `1. ` (ol، والرقم نفسه) · `> ` (quote، كل سطر). مفتاح لكل سطر غير فارغ، إلا `quote` فمفتاح لكل مجموعة أسطر `>` متتالية (الأبيات وفواصلها `>` في قيمة واحدة بفواصل أسطر).',
    '- إعادة البناء عند التكامل: الكتل بترتيب المفاتيح، يفصلها سطر فارغ، إلا بندين متتاليين من النوع نفسه (`li`/`li` أو `ol`/`ol`) فسطر واحد. لذلك: كل سطر عربي سطر فرنسي واحد (لا دمج ولا قسمة)، ولا سطر فارغ داخل قيمة.',
    '- الـFAQ (`fm.faq.N.q|a`) يُعرض نصاً خاماً (`<summary>`/`<p>`) ويُصدَّر FAQPage في JSON-LD: **لا ماركداون فيه** (ولا في العربية).',
    '- `fm.tags.*`: لا يعرضها أي مكوّن اليوم (لا `tags` في `src/`)، وتُترجم لتماثل نظائرها en/de/tr وسابقة العينة.',
    ...list.flatMap(bodyNotes),
    '',
    '## الرأس (C72 على صفحات ar/en/de اليوم؛ المقترح للفرنسية الحدود نفسها)',
    '- `<title>` = `seoTitle ?? title` + فاصل اللغة + العلامة. نواة العنوان **30–60 نقطة ترميز** (أكثر من 60 إخفاق، أقل من 30 تحذير)؛ والوصف `seoDescription ?? description` **110–160** (أكثر من 160 إخفاق).',
    '- العنوان والوصف يظهران كاملين أيضاً في H1 والبطاقة والفتات، فلا يُختصران لأجل الحدّ: إذا جاوز العنوان الفرنسي 60 أضف المفتاح `<stem>::fm.seoTitle` (30–60)، وإذا جاوز الوصف 160 أضف `<stem>::fm.seoDescription` (110–160)، على سابقة `qaisariyah-souq-de.md` (وصفه SEO أُضيف في الألمانية وحدها)، وسجّل ذلك في `notes.md`. هذان وحدهما المفتاحان المسموح بزيادتهما.',
    '- لا U+2014 في العنوان والوصف (C88(ج))، ولا في النثر (STYLE).', '',
    '## حرّاس البناء على صفحات `/fr/` (C88 في `tools/check-fr-text.mjs`)',
    '- لا حرف عربي في أي نص مرئي؛ لا شرطة طويلة U+2014؛ لا U+202F (المسافة غير المنقسمة U+00A0 وحدها، يضعها `fr-typo fix`).',
    '- صفحة معلَنة: **صفر** كتلة إنجليزية (نصّ من كلمتين فأكثر يطابق حرفياً كتلة في المقال الإنجليزي النظير)، عدا الأعلام و`FR_NAMES`.',
    '- الأرقام لاتينية، والساعات بنظام 24 بصيغة `16 h 30`، والفاصلة العشرية `2,5`، والآلاف `16 000`؛ والسنوات بلا فاصل.', '',
    '## أحكام المالك المحروسة التي يمسّها نص هذه الدفعة',
    ...guardLines(list),
    '- C26 (hreflang متبادل) وC25 (قسم «مقالات تذكر هذا المعلم» في صفحة المعلم الفرنسية) يحكمان التكامل لا الترجمة.', '',
    '## الروابط الداخلية',
    '- تبقى بمساراتها العربية في القيمة الفرنسية. جدولها الكامل بنظائرها الفرنسية في `context.json`.',
    ...(noFr.size ? [`- بلا صفحة فرنسية اليوم (يقرّر التكامل: رابط إلى الإنجليزية أو انتظار الصفحة؛ \`check-links\` يُفشل رابطاً إلى صفحة غير مبنية): ${[...noFr].map(noFrItem).join(' · ')}.`] : []),
    '',
    '## المخرج',
    '- `fr.json` بالمفاتيح نفسها حرفياً وبالترتيب نفسه، قيمة فرنسية لكل مفتاح، بلا مفتاح زائد ولا ناقص (إلا `fm.seoTitle`/`fm.seoDescription` بالشرط أعلاه)؛ وطلبات المسرد والمرفوعات في `notes.md`.',
  ];
  return `${L.join('\n')}\n`;
}

// ───────────── per-article context ─────────────
const contexts = new Map();
for (const [stem, x] of posts) {
  const sib = siblings.get(x.data.key) ?? {};
  contexts.set(stem, {
    key: x.data.key,
    file: `src/content/blog/${stem}-ar.md`,
    fr_file: `src/content/blog/${stem}-fr.md`,
    slug: x.data.slug,
    slug_en: sib.en ?? null,
    slug_de: sib.de ?? null,
    slug_tr: sib.tr ?? null,
    slug_fr_proposed: SLUG_FR[stem] ?? null,
    pubDate: isoDate(x.data.pubDate),
    updatedDate: isoDate(x.data.updatedDate),
    heroImage: x.data.heroImage ?? null,
    links: linksOf(x.entries).map((l) => ({ target: l.target, keys: l.keys, ...resolveLink(l.target) })),
  });
}

// ───────────── blog UI keys missing in the fr block ─────────────
const uiSrc = readText(path.join(REPO, 'src', 'i18n', 'ui.ts'));
function uiBlock(lang) {
  const start = uiSrc.indexOf(`\n  ${lang}: {\n`);
  if (start < 0) throw new Error(`ui.ts: no ${lang} block`);
  const rest = uiSrc.slice(start + 1);
  const end = rest.search(/\n {2}(?:\}|[a-z]{2}: \{)/);
  const out = new Map();
  for (const m of rest.slice(0, end).matchAll(/^ {4}'([^']+)':\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"),?\s*$/gm)) {
    // single-quoted value: only \' is escaped in ui.ts; double-quoted value: a JSON string literal as written
    out.set(m[1], m[2] === undefined ? JSON.parse(`"${m[3]}"`) : m[2].replaceAll(String.raw`\'`, "'"));
  }
  return out;
}
const UI_AR = uiBlock('ar');
const UI_FR = uiBlock('fr');
const VIEWS = ['src/components/views/BlogIndexView.astro', 'src/components/views/BlogPostView.astro', 'src/components/ShareButton.astro', 'src/components/Footer.astro'];
const usedKeys = new Set(); // insertion order = first use
for (const v of VIEWS) {
  const src = readText(path.join(REPO, ...v.split('/')));
  const found = [...src.matchAll(/\bt\('([^']+)'\)/g), ...src.matchAll(/\b(?:pick|str)\((?:lang, )?'([^']+)'/g)].map((m) => m[1]);
  // Footer: only the blog link of it belongs to this phase
  const own = v.endsWith('Footer.astro') ? found.filter((x) => x === 'nav.blog') : found;
  for (const k of own) usedKeys.add(k);
}
const uiMissing = [...usedKeys].filter((k) => !UI_FR.has(k) && UI_AR.has(k));
const uiAr = Object.fromEntries(uiMissing.map((k) => [`ui::${k}`, UI_AR.get(k)]));

// ───────────── write ─────────────
let changed = 0;
const put = (file, text) => {
  const cur = tryRead(file);
  if (cur === text) return;
  changed++;
  if (CHECK) {
    console.log(`would change: ${path.relative(REPO, file)}`);
    return;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

const rows = [];
for (const [batch, list] of Object.entries(BATCHES)) {
  const ar = {};
  const ctx = {};
  let words = 0;
  for (const stem of list) {
    const x = posts.get(stem);
    for (const [k, v] of x.entries) ar[`${stem}::${k}`] = v;
    words += x.words;
    ctx[stem] = contexts.get(stem);
  }
  const keys = Object.keys(ar).length;
  const dir = path.join(HERE, batch);
  put(path.join(dir, 'ar.json'), `${JSON.stringify(ar, null, 2)}\n`);
  put(path.join(dir, 'context.json'), `${JSON.stringify(ctx, null, 2)}\n`);
  put(path.join(dir, 'constraints.md'), constraintsMd(batch, list, words, keys));
  rows.push({ batch, list, keys, words });
}
put(path.join(HERE, 'blog-ui', 'ar.json'), `${JSON.stringify(uiAr, null, 2)}\n`);

// README sections between markers (the rest of README is hand-written)
const total = rows.reduce((a, r) => ({ keys: a.keys + r.keys, words: a.words + r.words, n: a.n + r.list.length }), { keys: 0, words: 0, n: 0 });
const uiWords = Object.values(uiAr).reduce((n, v) => n + arWords(v), 0);
const articleWithWords = (s) => `${code(s)} (${posts.get(s).words})`;
const batchRow = (r) => `| ${code(r.batch)} | ${r.list.map(articleWithWords).join(' ')} | ${r.list.length} | ${r.keys} | ${r.words} |`;
// a drift line `<key>: <what>` as a list item with the key in code
const driftItem = (d) => `- ${code(d.split(':')[0])} ${d.slice(d.indexOf(':') + 1).trim()}`;
function sampleSection() {
  if (!drift.out.length) {
    return `استخراج \`worth-visiting-ar.md\` بهذا السكربت يطابق \`sample-1/blog-worth-visiting/ar.json\` مفتاحاً بمفتاح وقيمةً بقيمة وترتيباً (${drift.keys} مفتاحاً): المصدر العربي لم يتغيّر منذ العينة، و\`final.json\` صالح للتطبيق. السكربت يعيد المقارنة في كل تشغيل.`;
  }
  return [`**STALE** — المصدر العربي لـ\`worth-visiting\` تغيّر منذ العينة (${drift.keys} مفتاحاً في العينة). على مترجمي \`blog-a\` إعادة هذه المفاتيح في \`sample-1/blog-worth-visiting/final.json\`:`, '', ...drift.out.map(driftItem)].join('\n');
}
const sections = {
  batches: [
    '| الدفعة | المقالات | العدد | المفاتيح | الكلمات العربية |',
    '|---|---|---|---|---|',
    ...rows.map(batchRow),
    `| \`blog-ui\` | مفاتيح الواجهة: ${codeList(uiMissing)} | — | ${uiMissing.length} | ${uiWords} |`,
    `| **المجموع** | | **${total.n}** | **${total.keys + uiMissing.length}** | **${total.words + uiWords}** |`,
  ].join('\n'),
  sample: sampleSection(),
};
const cur = tryRead(README);
if (cur === null) {
  console.log(sections.batches);
  console.log(sections.sample);
} else {
  let next = cur;
  for (const [name, body] of Object.entries(sections)) {
    const BEGIN = `<!-- ${name}:begin (extract-blog.mjs) -->`;
    const END = `<!-- ${name}:end -->`;
    const i = next.indexOf(BEGIN);
    const j = next.indexOf(END);
    if (i < 0 || j < i) throw new Error(`README.md: ${name} markers missing`);
    next = `${next.slice(0, i)}${BEGIN}\n${body}\n${next.slice(j)}`;
  }
  put(README, next);
}

console.log(drift.out.length ? `sample (${DONE}) differs from the source:\n  ${drift.out.join('\n  ')}` : `sample (${DONE}): ${drift.keys} keys, Arabic source unchanged`);
console.log(`body coverage: ${posts.size} articles rebuilt from their keys, whitespace-free text equal`);
console.log(`${rows.length} batches · ${total.n} articles · ${total.keys} keys · ${total.words} Arabic words · blog-ui ${uiMissing.length} keys · ${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
