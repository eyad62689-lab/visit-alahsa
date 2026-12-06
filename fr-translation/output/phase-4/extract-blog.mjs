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
const arWords = (s) => s.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((t) => AR_LETTER.test(t)).length;
const cp = (s) => [...String(s)].length;

const readText = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
/** Content of a file, or null when it cannot be read (absent): no exists-then-read. */
const tryRead = (file) => { try { return readText(file); } catch { return null; } };

function stripComments(text) {
  let out = text;
  for (let prev; prev !== out;) { prev = out; out = out.replace(/<!--[\s\S]*?-->/g, ''); }
  return out;
}

function readPost(file) {
  const raw = readText(file);
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${path.basename(file)}: no frontmatter`);
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

const isoDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? null : String(v));

// ───────────── body blocks ─────────────
const KIND_LINE = [
  [/^#{6}\s/, 'h6'], [/^#{5}\s/, 'h5'], [/^#{4}\s/, 'h4'], [/^###\s/, 'h3'], [/^##\s/, 'h2'], [/^#\s/, 'h1'],
  [/^[-*+]\s/, 'li'], [/^\d+[.)]\s/, 'ol'], [/^!\[/, 'img'], [/^\[\^[^\]]+\]:/, 'fn'],
];
const GROUP = [[/^>/, 'quote'], [/^\|/, 'table']];

/** Markdown body to blocks [{ kind, text, gap }]; gap = a blank line precedes the block in the source. */
export function bodyBlocks(body) {
  const lines = stripComments(body).split('\n');
  const out = [];
  let gap = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\s+$/, '');
    if (!line.trim()) { gap = true; continue; }
    if (/^```/.test(line)) {
      const grp = [line];
      for (i++; i < lines.length; i++) { grp.push(lines[i].replace(/\s+$/, '')); if (/^```/.test(lines[i])) break; }
      out.push({ kind: 'code', text: grp.join('\n'), gap: gap || !out.length });
      gap = false;
      continue;
    }
    const g = GROUP.find(([re]) => re.test(line));
    if (g) {
      const grp = [line];
      while (i + 1 < lines.length && g[0].test(lines[i + 1])) grp.push(lines[++i].replace(/\s+$/, ''));
      out.push({ kind: g[1], text: grp.join('\n'), gap: gap || !out.length });
      gap = false;
      continue;
    }
    const k = KIND_LINE.find(([re]) => re.test(line));
    out.push({ kind: k ? k[1] : 'p', text: line, gap: gap || !out.length });
    gap = false;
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
const normalBody = (body) => stripComments(body).split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n{3,}/g, '\n\n').trim();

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

function resolveLink(target) {
  let m = /^\/معالم\/([^/]+)\/$/.exec(target);
  if (m) {
    const a = attractions.get(m[1]);
    if (!a) return { page: 'معلم غير موجود', fr: null, fr_exists: false, note: 'لا معلم بهذا slug_ar في src/content/attractions' };
    return { page: `attraction: ${a.title}`, fr: `/fr/attractions/${a.slugEn}/`, fr_exists: a.fr, note: a.fr ? 'body_fr حاضر (attractionPagesBy)' : 'بلا body_fr: لا صفحة فرنسية' };
  }
  m = /^\/مدونة\/([^/]+)\/$/.exec(target);
  if (m) {
    const stem = stemByArSlug.get(m[1]);
    if (!stem) return { page: 'مقال غير موجود', fr: null, fr_exists: false, note: 'لا مقال عربي بهذا slug' };
    const exists = frFiles.has(stem);
    const where = stem === DONE ? 'مترجم في sample-1' : `دفعته ${batchOf.get(stem) ?? '—'}`;
    return { page: `blog: ${posts.get(stem).data.title}`, fr: `/fr/blog/${SLUG_FR[stem] ?? stem}/`, fr_exists: exists, note: `${exists ? `${stem}-fr.md حاضر` : `لا ${stem}-fr.md بعد؛ ${where}`} (المسار بالـslug المقترح، يتبع قرار المدير)` };
  }
  m = /^\/فعاليات\/([^/]+)\/$/.exec(target);
  if (m) {
    const id = eventArSlug.get(m[1]);
    const slug = id ? eventFrSlug.get(id) : undefined;
    return { page: `event: ${id ?? '?'}`, fr: slug ? `/fr/events/${slug}/` : null, fr_exists: Boolean(slug) && frRoute('events/[slug].astro'), note: slug ? 'TEXT_FR في src/data/events.ts' : 'لا نص فرنسي للفعالية' };
  }
  m = /^\/trails\/([^/]+)\/$/.exec(target);
  if (m) {
    const ok = trailSlugs.has(m[1]);
    return { page: `trail: ${m[1]}`, fr: ok ? `/fr/trails/${m[1]}/` : null, fr_exists: ok && frRoute('trails/[slug].astro'), note: ok ? 'كل TRAILS عبر fr/trails/[slug].astro' : 'لا مسار بهذا slug' };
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
for (const [stem, x] of posts) {
  if (rebuild(x.blocks) !== normalBody(x.body)) verify.push(`${stem}: the keys do not rebuild the body`);
  const strip = (s) => s.replace(/\s+/g, '');
  const keysText = x.entries.filter(([k]) => k.startsWith('body.')).map(([, v]) => strip(v)).join('');
  if (keysText !== strip(normalBody(x.body))) verify.push(`${stem}: body text (whitespace removed) differs from the keys`);
}

// The translated sample stays valid only while its Arabic source is unchanged: compare it with today's source.
function sampleDrift() {
  const out = [];
  const sample = JSON.parse(readText(SAMPLE));
  const now = Object.fromEntries(posts.get(DONE).entries);
  for (const k of Object.keys(sample)) {
    if (!(k in now)) out.push(`${k}: not in the source any more`);
    else if (now[k] !== sample[k]) out.push(`${k}: changed in the source`);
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
  for (const [stem, x] of posts) {
    const kinds = {};
    for (const b of x.blocks) kinds[b.kind] = (kinds[b.kind] ?? 0) + 1;
    console.log(`${stem}\t${x.words} words\t${x.entries.length} keys\t${Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(' · ')}`);
  }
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
function constraintsMd(batch, list, words, keys) {
  const L = [];
  L.push(`# ${batch} — قيود الترجمة (مقيسة)`, '');
  L.push(`- المقالات: ${list.length} · المفاتيح: ${keys} · **الكلمات العربية: ${words}** (رموز بحرف عربي، بلا أهداف الروابط).`);
  L.push('- السياق: `context.json` (الـslug العربي ونظائره، والـslug الفرنسي المقترح، وجدول الروابط الداخلية).');
  L.push('- الملزم: `fr-translation/STYLE.md` و`fr-translation/glossary/termbase.json` (100 %) و`fr-translation/style/markers.json`، ثم `node tools/fr-typo.mjs fix|lint` (صفر أخطاء). السابقة: `output/sample-1/blog-worth-visiting/` (`final.json` و`notes.md`).', '');
  L.push('| المقال | المفاتيح | الكلمات | العنوان (نقاط ترميز) | الوصف | أسئلة | أنواع كتل المتن |');
  L.push('|---|---|---|---|---|---|---|');
  for (const s of list) {
    const x = info.get(s);
    const kinds = {};
    for (const b of x.blocks) kinds[b.kind] = (kinds[b.kind] ?? 0) + 1;
    const t = `${cp(x.data.title)}${x.data.seoTitle ? ` (seoTitle ${cp(x.data.seoTitle)})` : ''}`;
    const d = `${cp(x.data.description)}${x.data.seoDescription ? ` (seoDescription ${cp(x.data.seoDescription)})` : ''}`;
    L.push(`| \`${s}\` | ${x.entries.length} | ${x.words} | ${t} | ${d} | ${(x.data.faq ?? []).length} | ${Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(' · ')} |`);
  }
  L.push('');
  L.push('## المتن (`body.NN.<kind>`)');
  L.push('- يُعرض **ماركداون حقيقياً** (`BlogPostView.astro`: `render(entry)`)، لا نصاً خاماً كمتون المعالم: الروابط والتشديد `**` والمائل `*` تبقى في القيمة الفرنسية بعددها (سابقة العينة: تكافؤ الروابط والتشديد مفحوص بسكربت). **مسار الرابط الداخلي يُنقل كما هو بالعربية** (`/معالم/…/`)؛ يحوّله التكامل إلى `/fr/…` بجدول `context.json`. الرابط الخارجي (`https://…`) يُنقل حرفياً.');
  L.push('- البادئة تبقى في القيمة: `## ` (h2) · `### ` (h3) · `- ` (li) · `1. ` (ol، والرقم نفسه) · `> ` (quote، كل سطر). مفتاح لكل سطر غير فارغ، إلا `quote` فمفتاح لكل مجموعة أسطر `>` متتالية (الأبيات وفواصلها `>` في قيمة واحدة بفواصل أسطر).');
  L.push('- إعادة البناء عند التكامل: الكتل بترتيب المفاتيح، يفصلها سطر فارغ، إلا بندين متتاليين من النوع نفسه (`li`/`li` أو `ol`/`ol`) فسطر واحد. لذلك: كل سطر عربي سطر فرنسي واحد (لا دمج ولا قسمة)، ولا سطر فارغ داخل قيمة.');
  L.push('- الـFAQ (`fm.faq.N.q|a`) يُعرض نصاً خاماً (`<summary>`/`<p>`) ويُصدَّر FAQPage في JSON-LD: **لا ماركداون فيه** (ولا في العربية).');
  L.push('- `fm.tags.*`: لا يعرضها أي مكوّن اليوم (لا `tags` في `src/`)، وتُترجم لتماثل نظائرها en/de/tr وسابقة العينة.');
  for (const s of list) {
    const x = info.get(s);
    const plain = x.entries.filter(([k, v]) => k.startsWith('body.') && !hasArabic(v)).map(([k]) => k);
    if (plain.length) L.push(`- ${s}: مفاتيح متن بلا حرف عربي (مرجع لاتيني) — تُنقل كما هي إلا ما يلزم الفرنسية (علامات الترقيم والمسافات): ${plain.map((k) => `\`${k}\``).join(' ')}.`);
    const quotes = x.entries.filter(([k]) => k.endsWith('.quote')).map(([k]) => k);
    if (quotes.length) L.push(`- ${s}: أبيات عربية في \`quote\` (${quotes.map((k) => `\`${k}\``).join(' ')}). سابقة en/de/tr كلها: أسطر البيت العربية تبقى كما هي، ثم سطر \`>\` فارغ، ثم \`> *ترجمة البيت مائلةً*\` (سطر لكل بيت، في القيمة نفسها). اتبعها حرفياً. تنبيه للتكامل: **C88(أ)** يمنع أي حرف عربي في نص مرئي بصفحة \`/fr/\` خارج عنصر موسوم بلغة عربية الكتابة، والماركداون لا يضع \`lang\` — فأسطر الأصل تحتاج وسم \`<span lang="ar" dir="rtl">\` (أو قرار المدير بحذفها من الفرنسية).`);
    // an Arabic word or verse quoted inside a sentence: «…» holding several Arabic diacritics
    const inline = x.entries.filter(([k, v]) => !k.endsWith('.quote') && [...v.matchAll(/«[^»]*»/g)].some((q) => (q[0].match(/[ً-ْ]/g) ?? []).length >= 3)).map(([k]) => k);
    if (inline.length) L.push(`- ${s}: لفظ أو شطر عربي مشكول مقتبس داخل الجملة (${inline.map((k) => `\`${k}\``).join(' ')}). النظير الإنجليزي يُبقي العربية ثم يشرحها؛ في الفرنسية C88(أ) يمنع الحرف العربي خارج وسم \`lang\`: اكتب النقحرة اللاتينية مائلةً بين « » ثم المعنى، وسجّل الموضع في \`notes.md\` (إبقاء العربية موسومةً قرار تكامل).`);
    const i = x.entries.findIndex(([k, v]) => k.endsWith('.h2') && /المصادر/.test(v));
    if (i >= 0) {
      const n = x.entries.slice(i + 1).filter(([k]) => k.endsWith('.ol') || k.endsWith('.li')).length;
      const urls = x.entries.slice(i).reduce((a, [, v]) => a + [...v.matchAll(MD_LINK)].length, 0);
      L.push(`- ${s}: قسم «المصادر» (\`${x.entries[i][0]}\` و${n} بنداً، ${urls} رابطاً خارجياً) يُترجم كاملاً ويبقى (نظيراه en/de يحملانه). عناوين الكتب والمقالات **بلغتها الأصلية** بين « » مع شرح فرنسي عند الحاجة؛ تنبيه **C88(ب)**: عنوان إنجليزي من كلمتين فأكثر يطابق حرفياً كتلة في المقال الإنجليزي يُفشل الصفحة الفرنسية المعلنة ما لم يُضف إلى \`FR_NAMES\` — اذكر كل عنوان إنجليزي منقول في \`notes.md\`.`);
    }
    const lorimer = x.entries.filter(([, v]) => /Lorimer/.test(v)).map(([k]) => k);
    if (lorimer.length) L.push(`- ${s}: كتاب لوريمر (${lorimer.map((k) => `\`${k}\``).join(' ')}) يُسمّى «Gazetteer» وحده مع شرح فرنسي (\`répertoire géographique\` أو ما يقرّه المسرد)، كما في العربية «دليل الخليج» ونظيرَي en/de؛ لا عنوانه الكامل الذي يسمّي الخليج «Persian» (C76). نص رابط الأرشيف يُترجم، وعنوان URL يبقى حرفياً.`);
  }
  L.push('');
  L.push('## الرأس (C72 على صفحات ar/en/de اليوم؛ المقترح للفرنسية الحدود نفسها)');
  L.push('- `<title>` = `seoTitle ?? title` + فاصل اللغة + العلامة. نواة العنوان **30–60 نقطة ترميز** (أكثر من 60 إخفاق، أقل من 30 تحذير)؛ والوصف `seoDescription ?? description` **110–160** (أكثر من 160 إخفاق).');
  L.push('- العنوان والوصف يظهران كاملين أيضاً في H1 والبطاقة والفتات، فلا يُختصران لأجل الحدّ: إذا جاوز العنوان الفرنسي 60 أضف المفتاح `<stem>::fm.seoTitle` (30–60)، وإذا جاوز الوصف 160 أضف `<stem>::fm.seoDescription` (110–160)، على سابقة `qaisariyah-souq-de.md` (وصفه SEO أُضيف في الألمانية وحدها)، وسجّل ذلك في `notes.md`. هذان وحدهما المفتاحان المسموح بزيادتهما.');
  L.push('- لا U+2014 في العنوان والوصف (C88(ج))، ولا في النثر (STYLE).', '');
  L.push('## حرّاس البناء على صفحات `/fr/` (C88 في `tools/check-fr-text.mjs`)');
  L.push('- لا حرف عربي في أي نص مرئي؛ لا شرطة طويلة U+2014؛ لا U+202F (المسافة غير المنقسمة U+00A0 وحدها، يضعها `fr-typo fix`).');
  L.push('- صفحة معلَنة: **صفر** كتلة إنجليزية (نصّ من كلمتين فأكثر يطابق حرفياً كتلة في المقال الإنجليزي النظير)، عدا الأعلام و`FR_NAMES`.');
  L.push('- الأرقام لاتينية، والساعات بنظام 24 بصيغة `16 h 30`، والفاصلة العشرية `2,5`، والآلاف `16 000`؛ والسنوات بلا فاصل.', '');
  L.push('## أحكام المالك المحروسة التي يمسّها نص هذه الدفعة');
  const hits = TRIGGERS.map((t) => ({ t, where: list.filter((s) => info.get(s).entries.some(([, v]) => t.re.test(v))) })).filter((h) => h.where.length);
  for (const { t, where } of hits) L.push(`- ${t.note} (${where.join('، ')})`);
  if (!hits.length) L.push('- لا شيء.');
  L.push('- C26 (hreflang متبادل) وC25 (قسم «مقالات تذكر هذا المعلم» في صفحة المعلم الفرنسية) يحكمان التكامل لا الترجمة.', '');
  L.push('## الروابط الداخلية');
  const noFr = new Map();
  for (const s of list) {
    for (const l of contexts.get(s).links) {
      if (l.fr_exists) continue;
      const stem = stemByArSlug.get(/^\/مدونة\/([^/]+)\/$/.exec(l.target)?.[1]);
      const why = stem ? `مقال هذه المرحلة، دفعة ${batchOf.get(stem) ?? 'sample-1'}` : `لا صفحة ${l.fr ?? 'فرنسية'}`;
      const e = noFr.get(l.target) ?? { why, in: [] };
      e.in.push(s);
      noFr.set(l.target, e);
    }
  }
  L.push('- تبقى بمساراتها العربية في القيمة الفرنسية. جدولها الكامل بنظائرها الفرنسية في `context.json`.');
  if (noFr.size) L.push(`- بلا صفحة فرنسية اليوم (يقرّر التكامل: رابط إلى الإنجليزية أو انتظار الصفحة؛ \`check-links\` يُفشل رابطاً إلى صفحة غير مبنية): ${[...noFr].map(([t, e]) => `\`${t}\` (${e.why}؛ في ${e.in.join('، ')})`).join(' · ')}.`);
  L.push('');
  L.push('## المخرج');
  L.push('- `fr.json` بالمفاتيح نفسها حرفياً وبالترتيب نفسه، قيمة فرنسية لكل مفتاح، بلا مفتاح زائد ولا ناقص (إلا `fm.seoTitle`/`fm.seoDescription` بالشرط أعلاه)؛ وطلبات المسرد والمرفوعات في `notes.md`.');
  return `${L.join('\n')}\n`;
}

// ───────────── per-article context ─────────────
const info = posts;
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
    out.set(m[1], m[2] !== undefined ? m[2].replace(/\\'/g, "'") : JSON.parse(`"${m[3]}"`));
  }
  return out;
}
const UI_AR = uiBlock('ar');
const UI_FR = uiBlock('fr');
const VIEWS = ['src/components/views/BlogIndexView.astro', 'src/components/views/BlogPostView.astro', 'src/components/ShareButton.astro', 'src/components/Footer.astro'];
const usedKeys = [];
for (const v of VIEWS) {
  const src = readText(path.join(REPO, ...v.split('/')));
  const found = [...src.matchAll(/\bt\('([^']+)'\)/g), ...src.matchAll(/\b(?:pick|str)\((?:lang, )?'([^']+)'/g)].map((m) => m[1]);
  // Footer: only the blog link of it belongs to this phase
  for (const k of v.endsWith('Footer.astro') ? found.filter((x) => x === 'nav.blog') : found) if (!usedKeys.includes(k)) usedKeys.push(k);
}
const uiMissing = usedKeys.filter((k) => !UI_FR.has(k) && UI_AR.has(k));
const uiAr = Object.fromEntries(uiMissing.map((k) => [`ui::${k}`, UI_AR.get(k)]));

// ───────────── write ─────────────
let changed = 0;
const put = (file, text) => {
  const cur = tryRead(file);
  if (cur === text) return;
  changed++;
  if (CHECK) { console.log(`would change: ${path.relative(REPO, file)}`); return; }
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
const sections = {
  batches: [
    '| الدفعة | المقالات | العدد | المفاتيح | الكلمات العربية |',
    '|---|---|---|---|---|',
    ...rows.map((r) => `| \`${r.batch}\` | ${r.list.map((s) => `\`${s}\` (${posts.get(s).words})`).join(' ')} | ${r.list.length} | ${r.keys} | ${r.words} |`),
    `| \`blog-ui\` | مفاتيح الواجهة: ${uiMissing.map((k) => `\`${k}\``).join(' ')} | — | ${uiMissing.length} | ${uiWords} |`,
    `| **المجموع** | | **${total.n}** | **${total.keys + uiMissing.length}** | **${total.words + uiWords}** |`,
  ].join('\n'),
  sample: drift.out.length
    ? [`**STALE** — المصدر العربي لـ\`worth-visiting\` تغيّر منذ العينة (${drift.keys} مفتاحاً في العينة). على مترجمي \`blog-a\` إعادة هذه المفاتيح في \`sample-1/blog-worth-visiting/final.json\`:`, '', ...drift.out.map((d) => `- \`${d.split(':')[0]}\` ${d.slice(d.indexOf(':') + 1).trim()}`)].join('\n')
    : `استخراج \`worth-visiting-ar.md\` بهذا السكربت يطابق \`sample-1/blog-worth-visiting/ar.json\` مفتاحاً بمفتاح وقيمةً بقيمة وترتيباً (${drift.keys} مفتاحاً): المصدر العربي لم يتغيّر منذ العينة، و\`final.json\` صالح للتطبيق. السكربت يعيد المقارنة في كل تشغيل.`,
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
    const i = next.indexOf(BEGIN), j = next.indexOf(END);
    if (i < 0 || j < i) throw new Error(`README.md: ${name} markers missing`);
    next = `${next.slice(0, i)}${BEGIN}\n${body}\n${next.slice(j)}`;
  }
  put(README, next);
}

console.log(drift.out.length ? `sample (${DONE}) differs from the source:\n  ${drift.out.join('\n  ')}` : `sample (${DONE}): ${drift.keys} keys, Arabic source unchanged`);
console.log(`body coverage: ${posts.size} articles rebuilt from their keys, whitespace-free text equal`);
console.log(`${rows.length} batches · ${total.n} articles · ${total.keys} keys · ${total.words} Arabic words · blog-ui ${uiMissing.length} keys · ${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
