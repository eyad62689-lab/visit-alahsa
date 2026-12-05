// تطبيق دفعة «دليل التأشيرات» للغةٍ اعتمدها حاكم خطّها (2026-10-17).
//
// التشغيل من جذر المستودع بعد APPROVE:
//   node --experimental-strip-types tools/translation/apply-visa-guide.mjs <zh|de|ru|ur>
//
// يقرأ `<lang>-translation/output/visa-guide/judge.json` (final_strings الـ138 بمفاتيح pack.json)
// ويكتب:
//   1. src/data/visa-guide.<lang>.ts — سجلّ VisaGuideContent مولَّد (لا يُحرَّر يدوياً)، والروابط
//      الداخلية محوَّلة إلى لغة الصفحة حيث صفحتها مبنية وإلا الإنجليزية (لا رابط إلى صفحة غير مبنية).
//   2. src/data/visa-guide.ts — سطر الاستيراد ومدخل السجلّ عند العلامتين @visa-lang-*.
//   3. src/lib/visa-guide.mjs — VISA_GUIDE_ALT وVISA_LANGS وVISA_UPDATED_LINE وVISA_FEES_LINE.
//   4. src/pages/<lang>/visa-guide/index.astro.
//   5. src/i18n/ui.ts — مفتاحا foot.l.visa وplan.visa في كتلة اللغة (بنهايات الأسطر كما في الملف).
//   6. <lang>-translation/memory/tm.json وscores.csv وglossary/termbase.json (إضافات الحاكم).
// التركية (tr): المدخل `tr-translation/output/tr-visa-1/final.json` (حقل strings على شكل دفعات خطّها)، والخطوة 6
// يتولّاها خطّها بأداة إنهاء الدفعة (المعجم بمفاتيح tr والأحكام batch_rulings) فلا تُكرَّر هنا.
// يتوقف عند أول نقص: مفتاح غائب، رقم عربي-هندي، عملة، عبارة شك، أو رابط خارجي ليس من الرسمية.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// اللغة واسم ملف الحكم من سطر الأوامر يُقيَّدان بقوائم مغلقة (لا مسار حرّاً من المستخدم إلى نظام الملفات)
const LANGS = ['zh', 'de', 'ru', 'ur', 'tr'];
const lang = LANGS.find((l) => l === process.argv[2]);
if (!lang) { console.error('usage: apply-visa-guide.mjs <zh|de|ru|ur|tr> [judge.json|judge-amend.json|final.json]'); process.exit(2); }
const OUT = path.join(ROOT, lang === 'tr' ? 'tr-translation/output/tr-visa-1' : `${lang}-translation/output/visa-guide`);
const read = (p) => readFileSync(p, 'utf8');
const readJson = (p) => JSON.parse(read(p));

const pack = readJson(path.join(OUT, 'pack.json'));
const JUDGE_FILES = lang === 'tr' ? ['final.json'] : ['judge.json', 'judge-amend.json'];
const judgeFile = JUDGE_FILES.find((f) => f === path.basename(process.argv[3] ?? JUDGE_FILES[0]));
if (!judgeFile) { console.error(`ملف الحكم يجب أن يكون أحد: ${JUDGE_FILES.join(' | ')}`); process.exit(2); }
const judge = readJson(path.join(OUT, judgeFile));
if (judge.decision !== 'APPROVE') { console.error(`judge.json: القرار ${judge.decision} — لا تطبيق بلا APPROVE`); process.exit(1); }
const S = judge.final_strings ?? judge.strings;
judge.score ??= judge.batch_score;
const keys = Object.keys(pack.strings);
const missing = keys.filter((k) => typeof S[k] !== 'string' || !S[k].trim());
if (missing.length) { console.error(`final_strings ناقصة ${missing.length} مفتاحاً: ${missing.slice(0, 5).join(', ')}`); process.exit(1); }
const extra = Object.keys(S).filter((k) => !pack.strings[k]);
if (extra.length) { console.error(`final_strings تحمل مفاتيح ليست في pack.json: ${extra.slice(0, 5).join(', ')}`); process.exit(1); }

// ── فحوص السلامة على النصوص قبل أي كتابة ──
const { VISA_OFFICIAL_LINKS, VISA_FORBIDDEN_PHRASES, visaLimits } = await import(pathToFileURL(path.join(ROOT, 'src/lib/visa-guide.mjs')).href);
const VISA_LIMITS = visaLimits(lang);
const official = new Set(Object.values(VISA_OFFICIAL_LINKS));
const problems = [];
for (const [k, v] of Object.entries(S)) {
  if (/[٠-٩۰-۹]/.test(v)) problems.push(`${k}: رقم غير لاتيني`);
  if (/ريال|دولار|\bSAR\b|\bUSD\b|[$€£¥]|риал|доллар|Riyal|Dollar|里亚尔|美元|ریال|ڈالر/i.test(v)) problems.push(`${k}: عملة أو رسم`);
  for (const ph of VISA_FORBIDDEN_PHRASES) if (v.toLowerCase().includes(ph.toLowerCase())) problems.push(`${k}: عبارة شك «${ph}»`);
  if (/ /.test(v)) problems.push(`${k}: U+00A0`);
  for (const m of v.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) if (!official.has(m[1])) problems.push(`${k}: رابط خارجي ليس من الرسمية ${m[1]}`);
  const enLinks = [...pack.strings[k].en.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  const tgLinks = [...v.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  if (enLinks.join('|') !== tgLinks.join('|')) problems.push(`${k}: روابط النص لا تطابق المصدر (${enLinks.length} ≠ ${tgLinks.length} أو href مختلف)`);
}
const tl = [...S['seo.title']].length, dl = [...S['seo.description']].length;
if (tl > VISA_LIMITS.titleMax) problems.push(`seo.title ${tl} حرفاً > ${VISA_LIMITS.titleMax}`);
if (dl < VISA_LIMITS.descMin || dl > VISA_LIMITS.descMax) problems.push(`seo.description ${dl} حرفاً خارج ${VISA_LIMITS.descMin}–${VISA_LIMITS.descMax}`);
if (lang === 'ur') for (const [k, v] of Object.entries(S)) if (/[يكة]/.test(v)) problems.push(`${k}: حرف عربي (ي/ك/ة) في نص أوردي`);
if (problems.length) { console.error('إخفاق الفحص قبل التطبيق:\n - ' + problems.join('\n - ')); process.exit(1); }

// ── تحويل الروابط الداخلية إلى لغة الصفحة ──
const BUILT = { zh: ['attractions', 'events', 'stay', 'plan-your-trip', 'plan', 'map'], de: ['attractions', 'events', 'stay', 'plan-your-trip', 'plan', 'map'], ru: ['attractions', 'events', 'stay', 'plan-your-trip', 'plan', 'map'], ur: ['attractions', 'events', 'map'], tr: ['attractions', 'events', 'stay', 'plan-your-trip', 'plan', 'map'] }[lang];
const mapHref = (href) => {
  if (/^https?:\/\//.test(href)) return href;
  const m = href.match(/^\/en\/([^/#]+)\/(#.*)?$/);
  if (!m) throw new Error(`رابط داخلي غير متوقع: ${href}`);
  return BUILT.includes(m[1]) ? `/${lang}/${m[1]}/${m[2] ?? ''}` : href;
};
const parseRich = (s) => {
  const parts = [];
  let i = 0;
  for (const m of s.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    if (m.index > i) parts.push(s.slice(i, m.index));
    parts.push({ t: m[1], href: mapHref(m[2]) });
    i = m.index + m[0].length;
  }
  if (i < s.length) parts.push(s.slice(i));
  return parts;
};

// ── بناء السجلّ من بنية pack.json (لا استيراد لـvisa-guide.ts: Node لا يحلّ استيراداً بلا امتداد) ──
const ROUTE_IDS = ['tourist', 'gcc', 'umrah', 'stopover', 'family', 'business', 'package', 'uk'];
const LINK_ROWS = ['tourist', 'gcc', 'umrah', 'stopover', 'family', 'business', 'package', 'uk', 'causeway'];
const idx = (prefix) => [...new Set(keys.filter((k) => k.startsWith(prefix)).map((k) => Number(k.slice(prefix.length).split('.')[0])))].sort((a, b) => a - b);
const C = {
  seo: { title: S['seo.title'], description: S['seo.description'] },
  h1: S.h1, lead: S.lead, feesLine: S.feesLine, verifyLine: S.verifyLine, updatedLine: S.updatedLine,
  intro: { h: S['intro.h'], parts: parseRich(S['intro.parts']) },
  table: {
    h: S['table.h'], caption: S['table.caption'],
    head: idx('table.head.').map((i) => S[`table.head.${i}`]),
    rows: idx('table.rows.').map((i) => idx(`table.rows.${i}.`).map((j) => S[`table.rows.${i}.${j}`])),
  },
  routes: ROUTE_IDS.map((id) => ({
    id, h: S[`routes.${id}.h`],
    who: S[`routes.${id}.who.label`] ? { label: S[`routes.${id}.who.label`], text: S[`routes.${id}.who.text`] } : { text: S[`routes.${id}.who.text`] },
    ...(S[`routes.${id}.validity.text`] ? { validity: { label: S[`routes.${id}.validity.label`], text: S[`routes.${id}.validity.text`] } } : {}),
    cta: { label: S[`routes.${id}.cta.label`], href: VISA_OFFICIAL_LINKS[id] },
  })),
  arrive: { h: S['arrive.h'], air: parseRich(S['arrive.air']), land: parseRich(S['arrive.land']), more: parseRich(S['arrive.more']) },
  next: { h: S['next.h'], items: idx('next.items.').map((i) => ({ label: S[`next.items.${i}.label`], parts: parseRich(S[`next.items.${i}.parts`]) })) },
  faq: { h: S['faq.h'], items: idx('faq.items.').map((i) => ({ q: S[`faq.items.${i}.q`], a: S[`faq.items.${i}.a`] })) },
  links: { h: S['links.h'], head: idx('links.head.').map((i) => S[`links.head.${i}`]), rows: LINK_ROWS.map((id, i) => ({ route: S[`links.rows.${i}.route`], href: VISA_OFFICIAL_LINKS[id], org: S[`links.rows.${i}.org`] })) },
};
if (C.table.rows.length !== 8 || C.faq.items.length !== 7 || C.next.items.length !== 5 || C.links.rows.length !== 9) throw new Error('بنية pack.json غير متوقعة');
// ru: the round seo-geo-ru-2026-12 (russian-traveller) adds the visa-free card for citizens of Russia (first in the
// body), puts its question first in the FAQ in place of the work-on-a-tourist-visa item (the FAQ stays at 7) and
// amends the last intro part. A regeneration without it would silently drop the card, so it is merged here.
let ruRound = null;
if (lang === 'ru') {
  const RT_PATH = path.join(ROOT, 'ru-translation/output/seo-geo-ru-2026-12/russian-traveller/ru-final.json');
  let RT;
  try { RT = readJson(RT_PATH); } catch { console.error(`ru: ${path.relative(ROOT, RT_PATH)} missing — the Russia card would be dropped`); process.exit(1); }
  const need = ['vg.russia.h', 'vg.russia.p1', 'vg.russia.p2', 'vg.russia.p3', 'vg.russia.src', 'vg.faq.ru1', 'vg.intro.last'];
  const gone = need.filter((k) => !RT[k]);
  if (gone.length) { console.error(`ru: russian-traveller ru-final.json lacks ${gone.join(', ')}`); process.exit(1); }
  const last = C.intro.parts.length - 1;
  if (typeof C.intro.parts[last] !== 'string' || !RT['vg.intro.last'].startsWith(C.intro.parts[last].replace(/[.\s]+$/, ''))) { console.error('ru: the last intro part changed in the judge; re-run the russian-traveller batch'); process.exit(1); }
  C.intro.parts[last] = RT['vg.intro.last'];
  const work = idx('faq.items.').filter((i) => /\bwork\b/i.test(pack.strings[`faq.items.${i}.q`].en));
  if (work.length !== 1) { console.error('ru: the work FAQ item not found once in pack.json'); process.exit(1); }
  C.faq.items.splice(idx('faq.items.').indexOf(work[0]), 1);
  C.faq.items.unshift({ q: RT['vg.faq.ru1'].q, a: RT['vg.faq.ru1'].a });
  const { visaOfficialLinks } = await import(pathToFileURL(path.join(ROOT, 'src/lib/visa-guide.mjs')).href);
  const ruOfficial = new Set(visaOfficialLinks('ru'));
  for (const p of RT['vg.russia.src']) if (typeof p !== 'string' && !ruOfficial.has(p.href)) { console.error(`ru: card source link not official: ${p.href}`); process.exit(1); }
  const strs = [RT['vg.russia.h'], RT['vg.russia.p1'], RT['vg.russia.p2'], RT['vg.russia.p3'], RT['vg.faq.ru1'].q, RT['vg.faq.ru1'].a, RT['vg.intro.last'], ...RT['vg.russia.src'].map((p) => (typeof p === 'string' ? p : p.t))];
  for (const v of strs) if (/[٠-٩]|риал|риял|рубл|\bSAR\b/i.test(v)) { console.error(`ru: digit or currency in a russian-traveller string: ${v.slice(0, 60)}`); process.exit(1); }
  ruRound = { russia: { h: RT['vg.russia.h'], parts: [RT['vg.russia.p1'], RT['vg.russia.p2'], RT['vg.russia.p3']], src: RT['vg.russia.src'] } };
}
// الروابط الرسمية داخل النصوص الغنية يجب أن تبقى هي نفسها
for (const p of [...C.arrive.land]) if (typeof p !== 'string' && /^https?:/.test(p.href) && !official.has(p.href)) throw new Error('رابط رسمي محرَّف');

const UP = lang.toUpperCase();
const today = new Date().toISOString().slice(0, 10);
// key order is render order: the ru card goes before intro
const OUTC = ruRound ? Object.fromEntries(Object.entries(C).flatMap(([k, v]) => (k === 'intro' ? [['russia', ruRound.russia], [k, v]] : [[k, v]]))) : C;
const ruSrcLine = ruRound ? '// and ru-translation/output/seo-geo-ru-2026-12/russian-traveller/ru-final.json (Russia card, first FAQ item, last intro part).\n' : '';
const tsOut = `// مولَّد بـtools/translation/apply-visa-guide.mjs من ${path.relative(ROOT, path.join(OUT, judgeFile)).split(path.sep).join('/')} (${today}، الدرجة ${judge.score}) — لا يُحرَّر يدوياً؛\n${ruSrcLine}// أي تعديل يمرّ بخط ${lang}-translation-pipeline ثم يُعاد التطبيق.\nimport type { VisaGuideContent } from './visa-guide';\n\nexport const VISA_${UP}: VisaGuideContent = ${JSON.stringify(OUTC, null, 2)};\n`;
const dataPath = path.join(ROOT, `src/data/visa-guide.${lang}.ts`);
try { if (read(dataPath).includes('"russia": {') && !tsOut.includes('"russia": {')) { console.error(`${lang}: the current file carries the Russia card and the new one would not; stopping`); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
// the same for the traveller-country cards (de: homeCountries, merged by hand until a de round step exists here)
try { if ((read(dataPath).includes('"homeCountries": [') && !tsOut.includes('"homeCountries": [')) || (read(dataPath).includes('"homeAdvice": [') && !tsOut.includes('"homeAdvice": ['))) { console.error(`${lang}: the current file carries homeCountries cards and the new one would not; stopping`); process.exit(1); } } catch (e) { if (e.code !== 'ENOENT') throw e; }
// and for FAQ items merged by hand outside this step (de: the D-A-CH visa question, which replaced «Darf ich mit
// einem Touristenvisum arbeiten?»; batch seo-geo-de-2026-12/dach-traveller): a re-run would restore the old list
const HAND_FAQ = { de: ['Brauchen Deutsche, Österreicher und Schweizer ein Visum für Saudi-Arabien?'] };
try {
  const cur = read(dataPath);
  for (const q of HAND_FAQ[lang] ?? []) {
    const key = `"q": ${JSON.stringify(q)}`;
    if (cur.includes(key) && !tsOut.includes(key)) { console.error(`${lang}: the current file carries the hand-merged FAQ item «${q}» and the new one would not; stopping`); process.exit(1); }
  }
} catch (e) { if (e.code !== 'ENOENT') throw e; }
writeFileSync(dataPath, tsOut);

// ── التسجيل في visa-guide.ts ──
const regPath = path.join(ROOT, 'src/data/visa-guide.ts');
let reg = read(regPath);
if (!reg.includes(`visa-guide.${lang}'`)) {
  reg = reg.replace('// @visa-lang-imports', `import { VISA_${UP} } from './visa-guide.${lang}';\n// @visa-lang-imports`);
  reg = reg.replace('  // @visa-lang-registry', `  ${lang}: VISA_${UP},\n  // @visa-lang-registry`);
  writeFileSync(regPath, reg);
}

// ── الثوابت ──
const mjsPath = path.join(ROOT, 'src/lib/visa-guide.mjs');
let mjs = read(mjsPath);
const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
if (!mjs.includes(`${lang}: '/${lang}/visa-guide/'`)) {
  mjs = mjs.replace(/export const VISA_GUIDE_ALT = \{([^}]*)\};/, (_m, body) => `export const VISA_GUIDE_ALT = {${body.trimEnd()}, ${lang}: '/${lang}/visa-guide/' };`);
  mjs = mjs.replace(/export const VISA_LANGS = \[([^\]]*)\];/, (_m, body) => `export const VISA_LANGS = [${body.trimEnd()}, '${lang}'];`);
  writeFileSync(mjsPath, mjs);
}
// سطرا التحديث والرسوم يُحدَّثان دائماً من النص المعتمد (دفعة التصحيح تغيّرهما)
const setLine = (name, value) => {
  const re = new RegExp(`(export const ${name} = \\{[^}]*)\\};`);
  mjs = mjs.replace(re, (_m, body) => {
    const entryRe = new RegExp(`,?\\s*${lang}: '(?:[^'\\\\]|\\\\.)*'`);
    const stripped = body.replace(entryRe, '');
    return `${stripped.trimEnd()}, ${lang}: ${q(value)} };`;
  });
};
setLine('VISA_UPDATED_LINE', S.updatedLine);
setLine('VISA_FEES_LINE', S.feesLine);
writeFileSync(mjsPath, mjs);

// ── الصفحة ──
const pageDir = path.join(ROOT, `src/pages/${lang}/visa-guide`);
mkdirSync(pageDir, { recursive: true });
writeFileSync(path.join(pageDir, 'index.astro'), `---\nimport VisaGuideView from '../../../components/views/VisaGuideView.astro';\n---\n<VisaGuideView lang="${lang}" />\n`);

// ── مفتاحا الواجهة في كتلة اللغة ──
const uiPath = path.join(ROOT, 'src/i18n/ui.ts');
let ui = read(uiPath);
const EOL = ui.includes('\r\n') ? '\r\n' : '\n';
const blockStart = ui.indexOf(`${EOL}  ${lang}: {`);
if (blockStart === -1) throw new Error(`كتلة ${lang} غائبة في ui.ts`);
const anchorRe = new RegExp(`(^[ \\t]*)'foot\\.l\\.getThere': '[^']*',`, 'm');
const after = ui.slice(blockStart);
const am = after.match(anchorRe);
if (!am) throw new Error(`مرساة foot.l.getThere غائبة في كتلة ${lang}`);
if (!after.slice(0, after.indexOf(`${EOL}  },`)).includes("'foot.l.visa'")) {
  const insert = `${am[0]}${EOL}${am[1]}'foot.l.visa': ${q(S['ui.foot.l.visa'])},${EOL}${am[1]}'plan.visa': ${q(S['ui.plan.visa'])},`;
  ui = ui.slice(0, blockStart) + after.replace(anchorRe, insert);
  writeFileSync(uiPath, ui);
}

// ── الذاكرة والمعجم والسجلّ ──
if (lang === 'tr') { console.log(`✓ tr: ${dataPath} · ${keys.length} سلسلة · الدرجة ${judge.score} · العنوان ${tl} والوصف ${dl} حرفاً (الذاكرة والمعجم بأداة إنهاء الدفعة)`); process.exit(0); }
const tmPath = path.join(ROOT, `${lang}-translation/memory/tm.json`);
const tm = readJson(tmPath);
const byField = new Map(tm.pairs.filter((p) => p.page === 'visa-guide').map((p) => [p.field, p]));
let replaced = 0;
for (const k of keys) {
  const cur = byField.get(k);
  if (!cur) tm.pairs.push({ en: pack.strings[k].en, [lang]: S[k], page: 'visa-guide', field: k, date: today });
  else if (cur[lang] !== S[k] || cur.en !== pack.strings[k].en) { cur.en = pack.strings[k].en; cur[lang] = S[k]; cur.date = today; replaced++; }
}
writeFileSync(tmPath, JSON.stringify(tm, null, 2) + '\n');

const tbPath = path.join(ROOT, `${lang}-translation/glossary/termbase.json`);
const tb = readJson(tbPath);
const adds = judge.termbase_additions ?? [];
let added = 0;
if (Array.isArray(tb.terms)) {
  for (const a of adds) if (a && a.en && !tb.terms.some((t) => t.en === a.en)) { tb.terms.push(a); added++; }
} else {
  for (const a of adds) { const k = a.key ?? a.ur; if (k && !tb.terms[k]) { const { key, ...rest } = a; tb.terms[k] = rest; added++; } }
}
// أحكام وبنود مفتوحة جديدة (الأوردو: _meta.calibration_rulings وopen_items) من قرارات المالك
let rulings = 0, openItems = 0;
if (tb._meta) {
  for (const r of judge.rulings_additions ?? []) {
    const list = tb._meta.calibration_rulings;
    if (Array.isArray(list) && !list.some((x) => JSON.stringify(x) === JSON.stringify(r) || (r.id && x.id === r.id))) { list.push(r); rulings++; }
    else if (list && !Array.isArray(list) && r.id && !list[r.id]) { const { id, ...rest } = r; list[id] = rest; rulings++; }
  }
  for (const o of judge.open_items_additions ?? []) {
    const list = tb._meta.open_items;
    if (Array.isArray(list) && !list.some((x) => JSON.stringify(x) === JSON.stringify(o) || (o.id && x.id === o.id))) { list.push(o); openItems++; }
    else if (list && !Array.isArray(list) && o.id && !list[o.id]) { const { id, ...rest } = o; list[id] = rest; openItems++; }
  }
}
if (added || rulings || openItems) writeFileSync(tbPath, JSON.stringify(tb, null, 2) + '\n');

const scoresPath = path.join(ROOT, `${lang}-translation/memory/scores.csv`);
const csv = (s) => `"${String(s).replace(/"/g, '""')}"`;
const row = [csv(`visa-guide${judgeFile === 'judge.json' ? '' : ' amend'} (${lang}): /${lang}/visa-guide/ ${judgeFile === 'judge.json' ? 'full page (138 strings) + ui foot.l.visa/plan.visa' : `correction batch (${judge.amended_keys?.length ?? '?'} keys)`}`), today, judge.loop ?? 1, judge.score, csv(`${judge.decision} (${(judge.notes ?? []).join('; ').slice(0, 600)})`)].join(',');
writeFileSync(scoresPath, read(scoresPath).replace(/\s*$/, '\n') + row + '\n');

console.log(`✓ ${lang}: ${dataPath} · ${keys.length} سلسلة (${replaced} زوج ذاكرة مُحدَّث) · ${added} إضافة معجم · ${rulings} حكماً و${openItems} بنداً مفتوحاً · الدرجة ${judge.score} · العنوان ${tl} والوصف ${dl} حرفاً`);
