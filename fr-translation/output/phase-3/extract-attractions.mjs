// Phase 3, attractions: extracts the Arabic source of every visitor-facing attraction field into translation
// batches. Re-runnable and deterministic: same sources in, same files out.
//
//   node fr-translation/output/phase-3/extract-attractions.mjs          write the batches
//   node fr-translation/output/phase-3/extract-attractions.mjs --check  exit 1 if any written file would change
//   node fr-translation/output/phase-3/extract-attractions.mjs --stats  per-attraction words and keys, no write
//
// No argument is a path: sources and outputs are fixed below, relative to this file.
//
// Output per batch (attr-NN/):
//   ar.json         flat object, keys `<file stem>::<template key>`, in a fixed order. Template keys follow
//                   output/sample-1/attraction-jabal-al-qarah/ar.json: fm.kicker, fm.area, fm.bestTime, fm.answer,
//                   fm.description, fm.seoTitle, fm.offSeasonDescription, fm.practical.N.label|value,
//                   fm.faq.N.q|a, fm.galleryTitle, fm.cta.label|note, then the Markdown body block by block:
//                   body.pNN (paragraph), body.hNN (## heading), body.lNN (list item), NN running over the body.
//   context.json    per attraction: title_ar, title_fr, summary_fr (phase 2, not re-translated), title_en.
//   constraints.md  measured constraints for the translator, with the Arabic word count of the batch.
// The batch table in README.md (between its batches markers) is rewritten from the same data.
//
// Not extracted: title/summary (done in phase 2), internal fields (source*, sourceUrl, verifiedAt, nextReview,
// verified), slugs, coordinates, urls, tags, sameAs, seo.place (no French title composer), and values with no
// Arabic letter (copied as they are at apply time). jabal-al-qarah is out of the batches: translated in full
// in output/sample-1/attraction-jabal-al-qarah/final.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const SRC = path.join(REPO, 'src', 'content', 'attractions');
const README = path.join(HERE, 'README.md');
const CHECK = process.argv.includes('--check');
const STATS = process.argv.includes('--stats');

// Done in the sample (sample-1/attraction-jabal-al-qarah/final.json), ready to apply.
const DONE = new Set(['jabal-al-qarah']);

// Batches of related attractions (one terminology per family), close in Arabic word count.
const BATCHES = {
  // the 11 mosques and the ribat carrying the shared visit formula (C29): one batch, one French formula
  'attr-01': ['abubakr-mosque', 'bubakr-ribat', 'dibs', 'hubaish', 'jabri-mosque', 'jalaniyah', 'jawatha-mosque', 'qubba-mosque', 'tahimiyah-e', 'tahimiyah-s', 'umzurainiq'],
  // palaces and forts, with the Uqair port complex (site, castle, port mosque under restoration)
  'attr-02': ['qasr-ibrahim', 'khuzam', 'sahood', 'muhairis', 'baiah', 'al-uqair', 'uqair-castle', 'uqair-mosque'],
  // museums and heritage houses (incl. the historic school, the pottery and the Land of Civilisations village)
  'attr-03': ['abdulrazaq-museum', 'ahsa-house-museum', 'ahsa-museum', 'dhafar-museum', 'khalifa-museum', 'najim-museum', 'dar-alturath', 'ameeriah', 'duqat-algharash', 'ardh-alhadarat'],
  // souqs and the Palm Village
  'attr-04': ['qaisariyah', 'hamidiyah-souq', 'women-souq', 'craftsmen-souq', 'palm-village'],
  // mountains, natural lake, beaches
  'attr-05': ['tuwaither', 'arbaa', 'shaban', 'thulaim', 'kanzan', 'kanzan-park', 'asfar', 'salwa-beach', 'uqair-beach'],
  // parks, gardens, park lakes, zoo, farms
  'attr-06': ['king-abdullah-park', 'national-park', 'jawatha-park', 'koot-park', 'musa-park', 'najm-park', 'mushaqar', 'stadium-park', 'sawsan-gardens', 'taraf-zoo', 'delfoon-lake', 'hubail-lake', 'lemon-farm', 'strawberry-farm', 'zaki-alsalem-farm'],
};

const AR_LETTER = /[ء-ي]/u;
const hasArabic = (s) => typeof s === 'string' && AR_LETTER.test(s);
// Arabic words: whitespace tokens holding an Arabic letter, link targets removed
const arWords = (s) => s.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((t) => AR_LETTER.test(t)).length;

function readAttraction(stem) {
  const raw = fs.readFileSync(path.join(SRC, `${stem}.md`), 'utf8').replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${stem}: no frontmatter`);
  return { data: parseYaml(m[1]) ?? {}, body: m[2] };
}

const LIST_ITEM = /^\s*(?:[-*+]|\d+[.)])\s+/;
const HEADING = /^(#{2,6})\s+/;

/** Markdown body to blocks [{ tag: 'p'|'h'|'l', text }]; soft line breaks become spaces. */
export function bodyBlocks(body) {
  const out = [];
  let text = body;
  for (let prev; prev !== text;) { prev = text; text = text.replace(/<!--[\s\S]*?-->/g, ''); }
  text = text.trim();
  if (!text) return out;
  for (const block of text.split(/\n[ \t]*\n/)) {
    let para = [];
    let item = null;
    const flushPara = () => { if (para.length) out.push({ tag: 'p', text: para.join(' ') }); para = []; };
    const flushItem = () => { if (item) out.push({ tag: 'l', text: item.join(' ') }); item = null; };
    for (const rawLine of block.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      const h = HEADING.exec(line);
      if (h) { flushPara(); flushItem(); out.push({ tag: 'h', text: line.slice(h[0].length).trim() }); continue; }
      const li = LIST_ITEM.exec(rawLine);
      if (li) { flushPara(); flushItem(); item = [rawLine.slice(li[0].length).trim()]; continue; }
      if (item) item.push(line);
      else para.push(line);
    }
    flushPara(); flushItem();
  }
  return out;
}

/** Flat ordered entries [key, arabic] of one attraction (keys without the slug prefix). */
export function attractionEntries(data, body) {
  const e = [];
  const add = (key, v) => { if (hasArabic(v)) e.push([key, v.trim()]); };
  for (const f of ['kicker', 'area', 'bestTime', 'answer', 'description', 'seoTitle', 'offSeasonDescription']) add(`fm.${f}`, data[f]);
  (Array.isArray(data.practical) ? data.practical : []).forEach((p, i) => {
    add(`fm.practical.${i}.label`, p?.label);
    add(`fm.practical.${i}.value`, p?.value);
  });
  (Array.isArray(data.faq) ? data.faq : []).forEach((q, i) => {
    add(`fm.faq.${i}.q`, q?.q);
    add(`fm.faq.${i}.a`, q?.a);
  });
  add('fm.galleryTitle', data.galleryTitle);
  if (data.cta && typeof data.cta === 'object') { add('fm.cta.label', data.cta.label); add('fm.cta.note', data.cta.note); }
  const blocks = bodyBlocks(body);
  const width = Math.max(2, String(blocks.length).length);
  blocks.forEach((b, i) => e.push([`body.${b.tag}${String(i + 1).padStart(width, '0')}`, b.text]));
  return e;
}

// ───────────── collect ─────────────
const stems = fs.readdirSync(SRC).filter((n) => n.endsWith('.md')).map((n) => n.slice(0, -3)).sort((a, b) => a.localeCompare(b));
const info = new Map();
for (const stem of stems) {
  const { data, body } = readAttraction(stem);
  const entries = attractionEntries(data, body);
  info.set(stem, {
    data, entries,
    words: entries.reduce((n, [, v]) => n + arWords(v), 0),
    hidden: (data.practical ?? []).map((p, i) => (p?.verified ? null : i)).filter((i) => i !== null),
  });
}

// The translated sample stays valid only while its Arabic source is unchanged: compare it with today's source.
function sampleDrift() {
  const out = [];
  for (const stem of DONE) {
    const file = path.join(HERE, '..', 'sample-1', `attraction-${stem}`, 'ar.json');
    const sample = JSON.parse(fs.readFileSync(file, 'utf8'));
    const now = Object.fromEntries(info.get(stem).entries);
    for (const k of Object.keys(sample)) {
      if (k === 'fm.title' || k === 'fm.summary') continue; // applied in phase 2
      if (!(k in now)) out.push(`${stem}: ${k} not in the source any more`);
      else if (now[k] !== sample[k]) out.push(`${stem}: ${k} changed in the source`);
    }
    for (const k of Object.keys(now)) if (!(k in sample)) out.push(`${stem}: ${k} not in the sample`);
  }
  return out;
}
const drift = sampleDrift();

if (STATS) {
  for (const d of drift) console.log(`sample drift: ${d}`);
  for (const stem of stems) {
    const x = info.get(stem);
    console.log(`${stem}\t${x.data.category}\t${x.words}\t${x.entries.length}`);
  }
  process.exit(0);
}

// ───────────── batch table integrity ─────────────
const seen = new Map();
for (const [batch, list] of Object.entries(BATCHES)) {
  for (const stem of list) {
    if (!info.has(stem)) throw new Error(`${batch}: unknown attraction ${stem}`);
    if (DONE.has(stem)) throw new Error(`${batch}: ${stem} is already translated`);
    if (seen.has(stem)) throw new Error(`${stem} in ${seen.get(stem)} and ${batch}`);
    seen.set(stem, batch);
  }
}
const left = stems.filter((s) => !seen.has(s) && !DONE.has(s));
if (left.length) throw new Error(`attractions in no batch: ${left.join(', ')}`);

// ───────────── constraints ─────────────
const MOSQUE_VISIT_AR = 'متاحة، مع اللباس المحتشم واحترام حرمة المكان';
function constraintsMd(batch, list, words, keys) {
  const has = (pred) => list.filter((s) => info.get(s).entries.some(([k]) => pred(k)));
  const answers = has((k) => k === 'fm.answer');
  const descs = has((k) => k === 'fm.description');
  const seoT = has((k) => k === 'fm.seoTitle');
  const off = has((k) => k === 'fm.offSeasonDescription');
  const lists = has((k) => /^body\.l/.test(k));
  const mosques = list.filter((s) => (info.get(s).data.practical ?? []).some((p) => typeof p?.value === 'string' && p.value.includes(MOSQUE_VISIT_AR)));
  const hidden = list.filter((s) => info.get(s).hidden.length).map((s) => `${s} (${info.get(s).hidden.join(', ')})`);
  const L = [];
  L.push(`# ${batch} — قيود الترجمة (مقيسة)`, '');
  L.push(`- المعالم: ${list.length} · المفاتيح: ${keys} · **الكلمات العربية: ${words}** (رموز بحرف عربي، بلا أهداف الروابط).`);
  L.push('- السياق: `context.json` (العنوان العربي، و`title_fr`/`summary_fr` المعتمدان في المرحلة 2 — لا يُعاد ترجمتهما، والاسم في المتن يطابق `title_fr`؛ و`title_en` للمرجع).');
  L.push('- الملزم: `fr-translation/STYLE.md` و`fr-translation/glossary/termbase.json` (100 %) و`fr-translation/style/markers.json`، ثم `node tools/fr-typo.mjs fix|lint` (صفر أخطاء).', '');
  L.push('## المتن (`body.*`)');
  L.push('- يُعرض نصاً خاماً (`DetailView.astro`: `bodyText` → فقرات `<p>`): السطر الفارغ يفصل الفقرات، و`## ` في أول الفقرة عنوان h2، ولا ماركداون غير ذلك. الفرنسية: **لا روابط** (يبقى نص الرابط أو يُعاد صوغه بلا عنوان URL — سابقة `final.json` لجبل القارة `body.p10`)، **لا `**` ولا `*`**، ولا قوائم بشرطة.');
  L.push('- `body.hNN` عنوان فرعي: نص العنوان وحده بلا `## ` (يضيفه التطبيق). `body.pNN` فقرة. `body.lNN` بند قائمة في العربية: يُترجم جملةً تامة (يصير فقرة مستقلة؛ سابقة التركية دمج البنود في نثر الفقرة).');
  if (lists.length) L.push(`- بنود قوائم في: ${lists.join('، ')}.`);
  for (const s of list) {
    const e = info.get(s).entries;
    const i = e.findIndex(([k, v]) => /^body\.h/.test(k) && v === 'المصادر');
    if (i >= 0) L.push(`- ${s}: قسم «المصادر» (\`${e[i][0]}\` وما يليه من بنود روابط) لا يُعرض رابطاً في المتن الخام، ونظراؤه en/tr/de بلا هذا القسم — **ينتظر قرار المدير** (حذفه من الفرنسية أو نقل أسماء المصادر نصاً)؛ ترجم أسماء المصادر نصاً بلا عناوين URL حتى يُقرَّر.`);
  }
  L.push('- كل فقرة عربية فقرة فرنسية واحدة (لا دمج ولا قسمة) كي يبقى التطابق مفتاحاً بمفتاح.', '');
  L.push('## حرّاس البناء على صفحات `/fr/` (C88 في `tools/check-fr-text.mjs`، وC15، وC21)');
  L.push('- لا حرف عربي في أي نص مرئي؛ لا شرطة طويلة U+2014؛ لا U+202F (المسافة غير المنقسمة U+00A0 وحدها، يضعها `fr-typo fix`).');
  L.push('- صفحة معلَنة: **صفر** كتلة إنجليزية (نصّ من كلمتين فأكثر يطابق حرفياً كتلة في الصفحة الإنجليزية)، عدا الأعلام في `title`/`title_en`/`area_en`/`kicker_en` و`FR_NAMES`. فاسم مركّب إنجليزي (مثل «Land of Civilisations») يُكتب بصيغة المسرد الفرنسية أو يُقرن بشرح فرنسي، لا ينقل كتلةً منفردة.');
  L.push('- C15: «أكبر واحة في العالم» بلا نخيل: لا `plus grande palmeraie` ولا `oasis naturelle|de palmiers`.');
  L.push('- C21: كل رقم في سؤال أو جواب `fm.faq.*` يرد في متن الصفحة أو بطاقتها بالفرنسية؛ والأسئلة تُعرض فقط حين يُترجم السؤال والجواب معاً.');
  L.push('- الأرقام لاتينية، والساعات بنظام 24 بصيغة `16 h 30` (STYLE §4، قاعدة TIME في `fr-typo`)، والفاصلة العشرية `12,5`، والآلاف `16 000`.', '');
  L.push('## بطاقة الزيارة (`fm.practical.*`)');
  L.push('- تُعرض البنود الموثّقة (`verified: true`) وحدها، وفي الفرنسية فقط ما تُرجمت تسميته وقيمته معاً. التسمية قصيرة (عمود `dt`).');
  if (hidden.length) L.push(`- بنود غير موثّقة (لا تُعرض اليوم، تُترجم لتكتمل التغطية): ${hidden.join('، ')}.`);
  L.push('- قيمة بلا حرف عربي (رقم أو رمز خالص) لا تُستخرج وتُنسخ كما هي عند التطبيق.');
  if (mosques.length) L.push(`- مساجد (C29، \`tools/check-mosque-card.mjs\`): قيمة «${MOSQUE_VISIT_AR}» صيغة معتمدة موحّدة — تُترجم **حرفاً واحداً** في كل البطاقات (${mosques.join('، ')})، وتُضاف إلى \`VISIT_VALUE.fr\` عند التطبيق.`);
  L.push('');
  L.push('## حقول بقيود طول');
  if (answers.length) L.push(`- \`fm.answer\` (${answers.join('، ')}): العربية والإنجليزية 35–45 كلمة (المخطط، وC24)؛ الروسية والألمانية بالحدّ نفسه (\`ANSWER_WORDS_RU/DE\` في \`src/lib/seo-len.mjs\`) — المقترح للفرنسية **35–45 كلمة**، وكل رقم فيها وارد في المتن أو البطاقة.`);
  if (descs.length) L.push(`- \`fm.description\` (في ${descs.length} من معالم الدفعة):**120–158 نقطة ترميز**، وكل جملة (التقسيم على . ؟ !) جزء حرفي من \`fm.answer\` الفرنسية إن وُجدت وإلا من \`summary_fr\` أو المتن الفرنسي (\`descriptionSourceOk\` في \`src/content.config.ts\`). ترجم الإجابة أولاً ثم ركّب الوصف من جملها.`);
  if (seoT.length) L.push(`- \`fm.seoTitle\` (${seoT.join('، ')}): 30–60 نقطة ترميز (\`SEO_LIMITS\`).`);
  if (off.length) L.push(`- \`fm.offSeasonDescription\` (${off.join('، ')}): 120–158 نقطة ترميز، جمله من الملخص أو المتن فقط (لا من الإجابة).`);
  if (!answers.length && !descs.length && !seoT.length && !off.length) L.push('- لا حقول بقيود طول في هذه الدفعة.');
  L.push('- `fm.kicker` تسمية علوية من كلمتين أو ثلاث.', '');
  L.push('## المخرج');
  L.push('- `fr.json` بالمفاتيح نفسها حرفياً وبالترتيب نفسه، قيمة فرنسية لكل مفتاح، بلا مفتاح زائد ولا ناقص؛ وطلبات المسرد والمرفوعات في `notes.md`.');
  return `${L.join('\n')}\n`;
}

// ───────────── write ─────────────
let changed = 0;
const put = (file, text) => {
  let cur = null;
  try { cur = fs.readFileSync(file, 'utf8'); } catch { /* new file */ }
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
    const x = info.get(stem);
    for (const [k, v] of x.entries) ar[`${stem}::${k}`] = v;
    words += x.words;
    ctx[stem] = { title_ar: x.data.title, title_fr: x.data.title_fr ?? null, summary_fr: x.data.summary_fr ?? null, title_en: x.data.title_en ?? null, slug_en: x.data.slug_en, category: x.data.category };
  }
  const keys = Object.keys(ar).length;
  const dir = path.join(HERE, batch);
  put(path.join(dir, 'ar.json'), `${JSON.stringify(ar, null, 2)}\n`);
  put(path.join(dir, 'context.json'), `${JSON.stringify(ctx, null, 2)}\n`);
  put(path.join(dir, 'constraints.md'), constraintsMd(batch, list, words, keys));
  rows.push({ batch, list, keys, words });
}

// README batch table (between markers; the rest of README is hand-written)
const BEGIN = '<!-- batches:begin (extract-attractions.mjs) -->';
const END = '<!-- batches:end -->';
const total = rows.reduce((a, r) => ({ keys: a.keys + r.keys, words: a.words + r.words, n: a.n + r.list.length }), { keys: 0, words: 0, n: 0 });
const table = [
  BEGIN,
  '| الدفعة | المعالم | العدد | المفاتيح | الكلمات العربية |',
  '|---|---|---|---|---|',
  ...rows.map((r) => `| \`${r.batch}\` | ${r.list.map((s) => `\`${s}\``).join(' ')} | ${r.list.length} | ${r.keys} | ${r.words} |`),
  `| **المجموع** | | **${total.n}** | **${total.keys}** | **${total.words}** |`,
  END,
].join('\n');
if (fs.existsSync(README)) {
  const cur = fs.readFileSync(README, 'utf8');
  const i = cur.indexOf(BEGIN), j = cur.indexOf(END);
  if (i < 0 || j < i) throw new Error('README.md: batches markers missing');
  put(README, cur.slice(0, i) + table + cur.slice(j + END.length));
} else {
  console.log(table);
}

console.log(drift.length ? `sample (${[...DONE].join(', ')}) differs from the source:\n  ${drift.join('\n  ')}` : `sample (${[...DONE].join(', ')}): Arabic source unchanged, final.json ready to apply`);
console.log(`${rows.length} batches · ${total.n} attractions · ${total.keys} keys · ${total.words} Arabic words · ${changed} file(s) ${CHECK ? 'would change' : 'written'}`);
if (CHECK && changed) process.exit(1);
