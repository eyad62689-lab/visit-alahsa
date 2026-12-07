// فاحص التضارب — حلقة تحقق مستقلة تعمل على المخرج المبنيّ (dist) لا على المصدر.
//
// السبب في اختيار dist: فحص المصدر يثبت أن الكود مكتوب صحيحاً، وفحص dist يثبت أن
// الزائر يرى الرقم الصحيح فعلاً. المؤشر الرابع في دراسة التطوير («عدد التضاربات
// داخل الموقع = صفر») يقاس على ما يُنشر لا على ما يُكتب.
//
// يُشغَّل في postbuild. يخرج بـ1 عند أي إخفاق فيفشل البناء قبل النشر.
// قاعدة الموقع: أرقام لاتينية (0-9) في كل النصوص.

import { readFile, readdir } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { checkTrails, EXPECT, L10N_LANGS } from './check-trails.mjs';
import { checkVisaGuide, checkRuEmbassy, checkEmbassies, VISA_GUIDE_ALT, VISA_LANGS, VISA_PREVIEW_NOTE } from './check-visa-guide.mjs';
import { checkVisitCards, expectFromSource, noticeStrings, LANGS as VISIT_LANGS } from './check-visit-card.mjs';
import { checkMosqueCards, checkBlogVisitWording, EXPECT as MOSQUE_EXPECT } from './check-mosque-card.mjs';
import { checkJawathaFriday, EXPECT as JAWATHA_EXPECT } from './check-jawatha-friday.mjs';
import { checkAsfarWording, EXPECT as ASFAR_EXPECT } from './check-asfar-wording.mjs';
import { checkGulfName, EXPECT as GULF_EXPECT } from './check-gulf-name.mjs';
import { checkTrText, collectTrFields, MIN_FIELDS as TR_MIN_FIELDS } from './check-tr-text.mjs';
import { checkFrText, loadFrContext, MIN_FR_PAGES as FR_MIN_PAGES } from './check-fr-text.mjs';
import { checkHeaders } from './check-headers.mjs';
import { checkBaiahYear, EXPECT as BAIAH_EXPECT } from './check-baiah-year.mjs';
import { checkQarahPassages, EXPECT as QARAH_EXPECT } from './check-qarah-passages.mjs';
import { checkUqairPort, EXPECT as UQAIR_EXPECT } from './check-uqair-port.mjs';
import { checkQarahPalms, EXPECT as PALMS_EXPECT } from './check-qarah-palms.mjs';
import { checkIbrahimMaterials, EXPECT as IBRAHIM_EXPECT } from './check-ibrahim-materials.mjs';
import { checkAsfarNotes, EXPECT as ASFAR_NOTES_EXPECT } from './check-asfar-notes.mjs';
import { checkQarahSilhouette, EXPECT as SILHOUETTE_EXPECT } from './check-qarah-silhouette.mjs';
import { checkIbrahimTowers, EXPECT as TOWERS_EXPECT } from './check-ibrahim-towers.mjs';
import { checkIbrahimMaterialsIntro, EXPECT as MATERIALS_EXPECT } from './check-ibrahim-materials-intro.mjs';
import { checkHubaishChandal, EXPECT as HUBAISH_EXPECT } from './check-hubaish-chandal.mjs';
import { checkZhUqair, EXPECT as ZH_UQAIR_EXPECT } from './check-zh-uqair.mjs';
import { checkNavTitles, EXPECT as NAV_TITLES_EXPECT } from './check-nav-titles.mjs';
import { checkUrLetterforms, checkUrRulings, checkUrRound1Rulings, checkUrRound2Rulings, checkUrOwnerRulings, stripLangElements, FORBIDDEN_LETTERS, REQUIRED_LETTERS } from './check-ur-text.mjs';
import { checkNastaliqSubset, PACKAGE as NASTALIQ_PACKAGE } from './check-nastaliq-subset.mjs';
import { checkNastaliqDeferral } from './check-nastaliq-deferral.mjs';
import { checkGuides, parseGuideSource, mentionsGuidesIndex, riyadhDay, GUIDES_AR_DIR, GUIDES_EN_DIR } from './check-guides.mjs';
import { auditSeoMeta, checkSeoMeta, loadBaseline as loadSeoBaseline } from './check-seo-meta.mjs';
import { checkImageDims } from './check-image-dims.mjs';
import { checkEventsData, parseEventsSource, EXPECT as EVENTS_DATA_EXPECT } from './check-events-data.mjs';
import { checkPausedData, checkPausedRender } from './check-events-paused.mjs';
import { checkAttractionData, RULINGS as ATTRACTION_RULINGS } from './check-attraction-data.mjs';
import { checkHoursProse, collectAttractionFiles } from './check-hours-prose.mjs';
import { checkWorker, readInstalled, readDistWorker, pageWorkerUrl } from './maplibre-worker.mjs';
import { createRouterScriptCheck } from './check-router-scripts.mjs';
import { createHashCollector } from './csp-hashes.mjs';
import { checkCspHashes } from './check-csp-hashes.mjs';
import { checkRobotsYandex } from './check-robots-yandex.mjs';
import { ANSWER_WORDS_RU, ANSWER_WORDS_DE, ANSWER_WORDS_FR } from '../src/lib/seo-len.mjs';
import { checkDrift, driftReport } from './translation/drift.mjs';
import { readAttractions as readLockAttractions, loadLock, LOCK_PATH } from './translation/lock.mjs';

// كل قراءة نصّية تمرّ من هنا فتُوحَّد نهايات الأسطر على LF قبل أي تعبير نمطي. نسخة ويندوز
// العاملة بـcore.autocrlf=true تحمل ملفات المصدر بـCRLF بينما CI على لينكس يراها LF، وأنماطٌ
// مثل /^hoursSpec:\n/ كانت تقرأ الترويسة فارغةً محلياً فيُخفق C24 هنا وينجح هناك (2026-09-16).
// التوحيد عند القراءة لا في كل نمط: فحصٌ قادم يُكتب بـ\n فيسلك على المنصتين سلوكاً واحداً.
const readText = async (p) => (await readFile(p, 'utf8')).replace(/\r\n?/g, '\n');
// قيمة حقل frontmatter من سطر واحد «key: value» أو «key: "value"» — بلا تعابير نمطية
// متراجعة: قراءة خطية للسطر الأول الذي يبدأ بالمفتاح، مع نزع علامات الاقتباس المحيطة.
const fmField = (head, key, quotes = '"') => {
  const line = head.split(/\r?\n/).find((l) => l.startsWith(key + ':'));
  if (line === undefined) return undefined;
  let v = line.slice(key.length + 1).trim();
  if (v && quotes.includes(v[0])) v = v.slice(1);
  if (v && quotes.includes(v[v.length - 1])) v = v.slice(0, -1);
  return v || undefined;
};

// وجود الرقم num في النص بحدود رقمية لا ترقيمية (لا رقم قبله ولا «رقم:» أو «رقم.» قبله، ولا رقم
// بعده ولو بعد فاصل)، دون بناء تعبير نمطي من مدخل — «2018.» آخر الجملة رقم صحيح، أما «18» فلا تُقبل
// لـ«8»، و«8:00» لا تُقبل لـ«8». (Semgrep detect-non-literal-regexp على طلب الدمج #38.)
const numInText = (text, num) => {
  const isD = (c) => c >= '0' && c <= '9';
  const isSep = (c) => c === ':' || c === '.' || c === ',';
  for (let i = text.indexOf(num); i !== -1; i = text.indexOf(num, i + 1)) {
    const b1 = text[i - 1] ?? '', b2 = text[i - 2] ?? '', a1 = text[i + num.length] ?? '', a2 = text[i + num.length + 1] ?? '';
    if (!isD(b1) && !(isSep(b1) && isD(b2)) && !isD(a1) && !(isSep(a1) && isD(a2))) return true;
  }
  return false;
};

const ROOT = process.cwd();
// DIST من البيئة لاختبار الكسر على نسخة dist مؤقتة؛ الافتراضي dist الجذر بلا تغيير.
const DIST = process.env.DIST ? path.resolve(process.env.DIST) : path.join(ROOT, 'dist');
const SRC_ATTRACTIONS = path.join(ROOT, 'src/content/attractions');
// الرئيسية الفرنسية تدخل حرّاس الرئيسيات (C19، C79) متى وُجدت صفحتها في المصدر: من يومها يُخفق غيابها من dist
// أو خلوّها من هوية الواحة أو من اسم الموقع، ولا تُشترط قبل أن تُكتب.
const FR_HOME_SRC = existsSync(path.join(ROOT, 'src/pages/fr/index.astro'));

const results = [];
const pass = (id, msg) => results.push({ id, level: 'ok', msg });
const fail = (id, msg) => results.push({ id, level: 'fail', msg });
const warn = (id, msg) => results.push({ id, level: 'warn', msg });

// مصطلحات محلّ نزاع توثيقي.
//   blocking: true  → ورودها يفشل البناء (حُسمت ورُفضت)
//   blocking: false → تحذير فقط (بانتظار قرار، لا يُعطَّل النشر بسببها)
// المرجع: قاعدة «لا تُختلق أي معلومة» في CLAUDE.md.
const PENDING_TERMS = [
  { term: 'اللومي الأسود', blocking: true, why: 'وصف غير صحيح حُذف من المصدر بتصحيح إياد 2026-08-28' },
];

// أسماء مرادفة: ورود الاسم الشائع يلزمه ورود الاسم الموثّق في الصفحة نفسها،
// وإلا بدا طبقاً أو معلماً مفقوداً من صفحته. («الخبز الأحمر» = خبز التمر —
// تأكيد إياد 2026-08-30.)
// canonicals مصفوفة: يكفي ورود أحدها. الصفحات الصينية تحمل اسم منشأة رسمياً
// بالإنجليزية (Hasawi Red Bread — اسم خرائط قوقل لا يُترجم) واقترانها الموثّق
// بالصينية 椰枣面包 (دفعة indexes 2026-09-02) — فالإنجليزي أو الصيني يفي بالشرط.
// والصفحة الروسية مثلها (دفعة ru-dining 2026-09-18): الاسم نفسه على بطاقة المخبز
// لاتينيّ حتى ب5، واقترانه الموثّق بالروسية «Финиковый хлеб» في سطر المخابز.
const SYNONYM_PAIRS = [
  { alias: 'الخبز الأحمر', canonicals: ['خبز التمر'] },
  // والألمانية كذلك (ج6 de-din 2026-09-19): «…for Hasawi Red Bread» اسم المخبز اللاتيني على بطاقته،
  // واقترانه الموثّق «Dattelbrot» في سطر المخابز وسؤال الخبز الأحمر.
  // والأوردية كذلك (ur-dining-1/2 2026-10-21): الاسم اللاتيني نفسه على البطاقة، وقرينه «کھجور کی روٹی»
  // في سطر المخابز وسؤال الخبز الأحمر وملخّص الصفحة.
  // And French (phase 3 dining, 2026-12-06): the same Latin bakery name on its card (search attribute), and its
  // glossary pair «pain aux dattes» (termbase date-bread) in the bakeries line and the red-bread question.
  { alias: 'red bread', canonicals: ['date bread', '椰枣面包', 'Финиковый хлеб', 'Dattelbrot', 'کھجور کی روٹی', /[Hh]urma ekmeğ/, 'pain aux dattes'] },
  { alias: '红面包', canonicals: ['椰枣面包'] },
  // الروسية تصرّف الاسم بست حالات («красным хлебом» في المتن) فالمرساة على
  // **العبارة** بجذعيها لا على الصفة وحدها — «красные» وحدها تطابق أي أحمر آخر.
  // ولا \w ولا \b: آسكيّان في JS فلا يطابقان السيريلية ولا يُخفقان.
  // والموثّق يتصرّف كذلك: في عنوان الطبق «Финиковый хлеб»، وفي جملة جارية «финиковым
  // хлебом» (أسئلة «خطّط لرحلتك»، ب8 2026-09-18) — فالقرين نمطٌ على جذعيه بأيّ حالة
  // وبأيّ حرف أول، لا سلسلة حرفية تفوت صيغ الجرّ. الشرط نفسه: الاسم الموثّق في الصفحة.
  { alias: 'красн[а-яё]{2,3}\\s+хлеб[а-яё]{0,2}', canonicals: [/[Фф]иников[а-яё]{2,3}\s+хлеб[а-яё]{0,2}/] },
  // @de-food:c5b — الألمانية تصرّف الصفة («rotes Brot»، «rotem Brot») فالمرساة على العبارة
  // بجذعيها، بحدٍّ أيسر صريح لا \b (‏«Karotten Brot» تحوي «rotten Brot»، وä/ö/ü/ß ليست حروف كلمة
  // في JS). والقرين اسم الطبق مركّباً ثابتاً — لا يتصرّف فتكفيه سلسلة حرفية.
  { alias: '(?<![A-Za-zÄÖÜäöüß])rot(?:e|es|er|en|em)?\\s+Brot', canonicals: ['Dattelbrot'] },
  // والأوردية (دفعة b19-ui، خط ur-translation-pipeline): «لال روٹی» على بطاقة خبز التمر، وقرينها اسم الطبق
  // المعتمد «کھجور کی روٹی» (cat.taste.d). لا تصريف لهما في الجملة فتكفي السلسلة الحرفية.
  { alias: 'لال روٹی', canonicals: ['کھجور کی روٹی'] },
  // والتركية (tr-stay-dining-1): الاسم اللاتيني نفسه على بطاقة المخبز، وقرينه «hurma ekmeği» في سطر المخابز
  // وسؤال الخبز الأحمر. يتصرّف بلاحقة الإضافة («hurma ekmeğinin») فالقرين نمط على الجذع لا سلسلة حرفية،
  // وكذلك «Kırmızı ekmek» المقتبس (صفحة الطعام) يلزمه القرين نفسه.
  { alias: 'Kırmızı ekmek', canonicals: [/[Hh]urma ekmeğ/] },
];

// أسماء أدلة صفحات المعالم في dist (المسارات العربية تُرمَّز بـpercent-encoding)
const AR_ATTRACTIONS_DIR = decodeURIComponent('%D9%85%D8%B9%D8%A7%D9%84%D9%85');

// تقشير الوسوم حتى الاستقرار: تمريرة واحدة تُبقي «<script» إن كان الوسم متداخلاً
// (‏<<script>>)، وCodeQL يعدّها js/incomplete-multi-character-sanitization ويُفشل الفحص.
// المدخل هنا dist المبني لا مدخل زائر، لكن الشكل الثابت يُغلق التنبيه بلا استثناء.
// نزع نمط حتى الاستقرار وبلا حساسية لحالة الأحرف — الشكل الذي لا يعدّه CodeQL
// bad-tag-filter ولا incomplete-multi-character-sanitization.
const stripUntilStable = (html, re, sep = '') => {
  let prev;
  do { prev = html; html = html.replace(re, sep); } while (html !== prev);
  return html;
};

const stripTags = (html, sep = '') => {
  let prev;
  do { prev = html; html = html.replace(/<[^<>]*>/g, sep); } while (html !== prev);
  return html;
};
// يحذف كل عنصر يحمل lang="en" حتى أول وسم إغلاق باسمه (كما كان التعبير النمطي
// بالإرجاع الخلفي يفعل) لكن بمسح خطي: وسم الفتح بلا «<» داخله، والإغلاق بـindexOf.
// المسح نفسه في tools/check-ur-text.mjs (stripLangElements) بشرط اللغة وسيطاً — تنفيذ واحد
// يستعمله هذا الحارس وحرّاس نص /ur/.
const stripLangEnElements = (html) => stripLangElements(html, (code) => code === 'en').html;

async function listHtml(dir) {
  const out = [];
  async function walk(d) {
    let entries;
    try { entries = await readdir(d, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.name.endsWith('.html')) out.push(p);
    }
  }
  await walk(dir);
  return out;
}

async function main() {
  if (!existsSync(DIST)) {
    console.error('✗ فاحص التضارب: مجلد dist غير موجود — شغّل البناء أولاً.');
    process.exit(1);
  }

  // ── المصدر: العدد الحقيقي للمعالم ────────────────────────────────────────
  const mdFiles = (await readdir(SRC_ATTRACTIONS)).filter((f) => f.endsWith('.md'));
  const truth = mdFiles.length;

  // ── C1: صفحات المعالم المولَّدة في dist تطابق عدد الملفات ────────────────
  const arDir = path.join(DIST, AR_ATTRACTIONS_DIR);
  let builtPages = 0;
  try {
    const entries = await readdir(arDir, { withFileTypes: true });
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      if (existsSync(path.join(arDir, e.name, 'index.html'))) builtPages++;
    }
  } catch { /* يُلتقط أدناه */ }
  if (builtPages === truth) pass('C1', `صفحات المعالم العربية المبنية = ${truth}`);
  else fail('C1', `صفحات المعالم المبنية ${builtPages} بينما ملفات المجموعة ${truth}`);

  // ── C2: llms.txt مولَّد ويحمل العدد الصحيح ───────────────────────────────
  const llmsPath = path.join(DIST, 'llms.txt');
  if (!existsSync(llmsPath)) {
    fail('C2', 'llms.txt غير موجود في dist');
  } else {
    const llms = await readText(llmsPath);
    const m = llms.match(/المعالم \((\d+) معلماً/);
    if (!m) fail('C2', 'تعذّر استخراج عدد المعالم من llms.txt');
    else if (Number(m[1]) === truth) pass('C2', `llms.txt يعلن ${truth} معلماً`);
    else fail('C2', `llms.txt يعلن ${m[1]} معلماً بينما الحقيقة ${truth}`);
  }

  // ── C3: الرقم المعروض في الصفحة الرئيسية (بطاقات الحقائق) ────────────────
  // البطاقة الثالثة نصّها العدد ولصيقتها «معلماً ووجهةً للاكتشاف».
  const homePath = path.join(DIST, 'index.html');
  if (!existsSync(homePath)) {
    fail('C3', 'الصفحة الرئيسية غير موجودة في dist');
  } else {
    const home = await readText(homePath);
    // النصّ المرئي وحده: تُنزع الوسوم ثم يُلتقط ما قبل اللصيقة مباشرةً.
    // تُنزع كتل script/style أولاً (كما في C4): بلا ذلك يقرن التقشير المتكرر «<» في سكربت سابق
    // (`i < n`) بـ«>» في سكربت لاحق (`=>`) فيبتلع النصّ المرئي بينهما — اختفت لصيقة العدد كلها
    // في الرئيسية ذات الفصول.
    const visibleHome = stripUntilStable(stripUntilStable(home, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi), /<style\b[^>]*>[\s\S]*?<\/style\b[^>]*>/gi);
    const text = stripTags(visibleHome, '');
    const m = text.match(/(?<![\d.,+MK万])([\d.,+MK万]+)[\p{Cc}\s]*معلماً ووجهةً للاكتشاف/u);
    if (!m) fail('C3', 'تعذّر استخراج عدد المعالم من بطاقات حقائق الرئيسية');
    else if (m[1] === String(truth)) pass('C3', `الرئيسية تعرض ${truth} معلماً`);
    else fail('C3', `الرئيسية تعرض «${m[1]}» بينما الحقيقة ${truth}`);
  }

  // ── C4: لا أرقام عربية-هندية في أي صفحة مبنية ────────────────────────────
  // النمط يحمل النطاقين معاً: U+0660–0669 (العربية-الهندية) وU+06F0–06F9 (الفارسية، وهي عرف
  // الأوردو) — فصفحات /ur/ داخلة فيه بلا فرع خاص.
  const htmlFiles = await listHtml(DIST);
  const indicDigits = /[٠-٩۰-۹]/;
  const withIndic = [];
  for (const f of htmlFiles) {
    const html = await readText(f);
    // يُستثنى ما بين وسوم script/style (بيانات خارجية قد تحمل نصوصاً)
    const visible = stripUntilStable(stripUntilStable(html, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi), /<style\b[^>]*>[\s\S]*?<\/style\b[^>]*>/gi);
    if (indicDigits.test(visible)) withIndic.push(path.relative(DIST, f));
  }
  if (withIndic.length === 0) pass('C4', `لا أرقام عربية-هندية في ${htmlFiles.length} صفحة`);
  else fail('C4', `أرقام عربية-هندية في ${withIndic.length} صفحة: ${withIndic.slice(0, 5).join(', ')}`);

  // ── C5: المصطلحات محلّ النزاع التوثيقي ───────────────────────────────────
  for (const { term, blocking, why } of PENDING_TERMS) {
    const hits = [];
    for (const f of htmlFiles) {
      const html = await readText(f);
      if (html.includes(term)) hits.push(path.relative(DIST, f));
    }
    if (hits.length === 0) { pass('C5', `«${term}» غير وارد في المخرج`); continue; }
    const msg = `«${term}» وارد في ${hits.length} صفحة (${hits.slice(0, 3).join(', ')}) — ${why}`;
    if (blocking) fail('C5', msg); else warn('C5', msg);
  }

  // ── C5b: كل اسم شائع مقرون باسمه الموثّق في الصفحة نفسها ─────────────────
  for (const { alias, canonicals } of SYNONYM_PAIRS) {
    const orphans = [];
    for (const f of htmlFiles) {
      const html = await readText(f);
      const aliasRe = new RegExp(alias, 'i');
      if (aliasRe.test(html) && !canonicals.some((c) => (c instanceof RegExp ? c.test(html) : html.includes(c)))) orphans.push(path.relative(DIST, f));
    }
    if (orphans.length === 0) pass('C5b', `«${alias}» مقرون دائماً بأحد: ${canonicals.map((c) => `«${c instanceof RegExp ? c.source : c}»`).join(' / ')}`);
    else fail('C5b', `«${alias}» بلا اقتران في ${orphans.length} صفحة: ${orphans.slice(0, 3).join(', ')}`);
  }

  // ── C6: البنود غير الموثّقة محجوبة عن بطاقة «معلومات الزيارة» ────────────
  // القاعدة: practical[].verified=false لا يُعرض. القيم كلها عبارات نائبة
  // («بانتظار التأكيد») ترد في نصوص أخرى مشروعة، فالفحص يقارن عدد صفوف <dt>
  // في البطاقة المبنية بعدد البنود الموثّقة في المصدر — لا بمطابقة النص.
  const rowMismatch = [];
  let checkedPages = 0;
  for (const f of mdFiles) {
    const raw = await readText(path.join(SRC_ATTRACTIONS, f));
    // بعض الملفات تكتب الرابط بين علامتَي اقتباس فتُنزع
    const slug = fmField(raw, 'slug_ar', '"\'');
    if (!slug) continue;
    const lines = raw.split('\n').filter((l) => /^\s*-\s*\{\s*label:/.test(l));
    const verifiedCount = lines.filter((l) => l.includes('verified: true')).length;
    const hasArea = /^area:/m.test(raw);
    const hasBest = /^bestTime:/m.test(raw);
    const expected = verifiedCount + (hasArea ? 1 : 0) + (hasBest ? 1 : 0);
    const page = path.join(DIST, AR_ATTRACTIONS_DIR, slug, 'index.html');
    if (!existsSync(page)) { rowMismatch.push(`${slug}: الصفحة غير مبنية`); continue; }
    const html = await readText(page);
    const card = html.match(/<dl class="info-list"[^>]*>([\s\S]*?)<\/dl>/);
    const rows = card ? (card[1].match(/<dt[\s>]/g) ?? []).length : 0;
    checkedPages++;
    if (rows !== expected) rowMismatch.push(`${slug}: ظهر ${rows} صفاً والموثّق ${expected}`);
  }
  if (rowMismatch.length === 0) pass('C6', `بطاقة معلومات الزيارة مطابقة للموثّق في ${checkedPages} صفحة`);
  else fail('C6', `تفاوت في ${rowMismatch.length} صفحة: ${rowMismatch.slice(0, 3).join(' · ')}`);

  // ── C7: sitemap يغطي كل صفحة مبنية ───────────────────────────────────────
  const smPath = path.join(DIST, 'sitemap.xml');
  if (!existsSync(smPath)) {
    fail('C7', 'sitemap.xml غير موجود في dist');
  } else {
    const sm = await readText(smPath);
    const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (locs.length > 0) pass('C7', `sitemap يحمل ${locs.length} رابطاً`);
    else fail('C7', 'sitemap فارغ');

    // ── C8: lastmod تواريخ حقيقية لا ملفَّقة ───────────────────────────────
    // الشروط: صيغة YYYY-MM-DD، لا تاريخ في المستقبل، ولا تاريخ واحد يعمّ كل
    // الروابط (علامة استنساخ ضحل أو تلفيق). غياب الحقل كلياً مقبول ومقصود.
    const mods = [...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
    if (mods.length === 0) {
      warn('C8', 'لا lastmod في sitemap — متوقّع إن بُني خارج مستودع git كامل');
    } else {
      const badFormat = mods.filter((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d));
      const today = new Date().toISOString().slice(0, 10);
      const future = mods.filter((d) => d > today);
      const distinct = new Set(mods).size;
      if (badFormat.length) fail('C8', `صيغة تاريخ غير صالحة: ${badFormat.slice(0, 3).join(', ')}`);
      else if (future.length) fail('C8', `${future.length} تاريخاً في المستقبل: ${future.slice(0, 3).join(', ')}`);
      else if (distinct === 1 && mods.length > 5) fail('C8', `كل الروابط بتاريخ واحد (${mods[0]}) — مؤشّر استنساخ ضحل`);
      else pass('C8', `${mods.length} lastmod من ${locs.length} رابطاً، ${distinct} تاريخاً مميزاً، أحدثها ${mods.slice().sort((a, b) => a.localeCompare(b)).at(-1)}`);
    }
  }

  // ── C12: لا سطر إسناد ولا تاريخ تحقق ولا ملاحظة مراجعة في صفحات المعالم ──────
  // ── C13: سطر المواعيد والرسوم الموحَّد ورابط المشغّل ──────────────────────
  // حقول source/source_*/sourceUrl/verifiedAt في بنود practical بيانات داخلية لا تُصيَّر.
  // C12 يُفشل البناء إن ظهر في أي صفحة معلم بأي لغة سطرُ .info-src أو عبارة إسناد/تحقق/مراجعة
  // معروفة أو أيّ قيمة source من ملفات المعالم (نصاً مرئياً أو JSON-LD أو سمةً)، أو رابطٌ خارجي
  // في البطاقة غير الخريطة والمشغّل. C13 يشترط السطر الموحَّد مرة واحدة بالضبط بنصّ القاموس
  // حيث تعرض البطاقة بلغة الصفحة مواعيد أو رسوماً ما لم يكن المعلم openSite، وغيابه حيث لا تعرضها
  // وفي كل صفحات المواقع المفتوحة (مع حدّ أدنى لعددها)، ورابطَ المشغّل على
  // المعالم الحاملة operatorUrl، مع حارس إيجابي لكل لغة. المنطق في tools/check-visit-card.mjs
  // (دالة نقية يُختبر كسرها على نسخة dist في الذاكرة).
  // ── C29: بند «الزيارة» في بطاقات المساجد — منشور حرفياً بصيغته المعتمدة بكل لغة يحمل
  // ترجمتها، والصيغ السابقة (التي كانت تفرّق بين الزوار بحسب الدين، والتي كانت تقصر الزيارة
  // على خارج أوقات الصلاة) غائبة عن المصدر وعن كل بطاقة وبكل لغة. ويمتدّ إلى صفحات المدونة:
  // لا عبارة تفرّق بين الزوار بحسب الدين (نصاً وJSON-LD)، وعبارة الزيارة المعتمدة منشورة في
  // مقالَي 24 و48 ساعة بكل لغة. المنطق في tools/check-mosque-card.mjs (دالتان نقيتان يُختبر
  // كسرهما في الذاكرة).
  {
    const sources = [];
    const byFile = new Map();
    for (const f of mdFiles) {
      const text = await readText(path.join(SRC_ATTRACTIONS, f));
      sources.push({ file: f, text });
      const head = text.split('\n---')[0];
      byFile.set(f, {
        slugAr: fmField(head, 'slug_ar'),
        slugEn: fmField(head, 'slug_en'),
      });
    }
    const pageCache = new Map();
    const pagesFor = (file, l) => {
      const e = byFile.get(file);
      const p = l === 'ar'
        ? path.join(DIST, AR_ATTRACTIONS_DIR, e?.slugAr ?? '', 'index.html')
        : path.join(DIST, l, 'attractions', e?.slugEn ?? '', 'index.html');
      return pageCache.get(p) ?? null;
    };
    const allPages = [];
    for (const [file, e] of byFile) {
      for (const l of ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr']) {
        const p = l === 'ar'
          ? path.join(DIST, AR_ATTRACTIONS_DIR, e.slugAr ?? '', 'index.html')
          : path.join(DIST, l, 'attractions', e.slugEn ?? '', 'index.html');
        if (!existsSync(p)) continue;
        const html = await readText(p);
        pageCache.set(p, html);
        allPages.push({ rel: `${l}/${file}`, html });
      }
    }
    const { problems, stats } = checkMosqueCards(sources, pagesFor, allPages);
    // صفحات المدونة المنشورة بكل اللغات، مقرونةً بمفتاح المقال من ترويسته
    const blogDir = path.join(ROOT, 'src/content/blog');
    const blogPages = [];
    for (const f of (await readdir(blogDir)).filter((x) => x.endsWith('.md'))) {
      const head = (await readText(path.join(blogDir, f))).split('\n---')[0];
      const val = (k) => head.match(new RegExp(`^${k}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'))?.[1];
      if (val('draft') === 'true') continue;
      const lang = val('lang'), slug = val('slug');
      const p = lang === 'ar'
        ? path.join(DIST, decodeURIComponent('%D9%85%D8%AF%D9%88%D9%86%D8%A9'), slug ?? '', 'index.html')
        : path.join(DIST, lang ?? '', 'blog', slug ?? '', 'index.html');
      if (!existsSync(p)) { problems.push(`المدونة: ${f} غير منشور في ${path.relative(DIST, p)}`); continue; }
      blogPages.push({ rel: `blog/${f}`, lang, key: val('key'), html: await readText(p) });
    }
    const blog = checkBlogVisitWording(blogPages);
    problems.push(...blog.problems);
    const per = Object.entries(stats).map(([l, n]) => `${l} ${n}`).join(' · ');
    if (problems.length) fail('C29', `بند الزيارة وعبارة المدونة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C29', `بند «الزيارة» منشور حرفياً بصيغته المعتمدة في بطاقات المساجد (${per}؛ الحدّ الأدنى ${MOSQUE_EXPECT.minPages})، والصيغ السابقة غائبة عن المصدر وعن بطاقات ${allPages.length} صفحة معلم؛ وفي ${blog.stats.pages} صفحة مدونة لا عبارة تفرّق بين الزوار بحسب الدين، وعبارة الزيارة المعتمدة في ${blog.stats.clauses} صفحات`);
  }
  // ── C30: جمعة جواثا على لفظ الحديث (حكم إياد 2026-09-29) — لا مسجد الجمعة في أي صفحة تذكر
  // جواثا، ولا «ثاني» في صفحتَي المسجد والمنتزه، وإيجاباً المسجد النبوي فيهما بكل لغة مبنية.
  // المنطق في tools/check-jawatha-friday.mjs (دالة نقية يُختبر كسرها في الذاكرة).
  {
    const pages = [];
    for (const f of htmlFiles) {
      const rel = path.relative(DIST, f).split(path.sep).join('/');
      const lang = /^(en|zh|de|ru|ur|tr|fr)\//.exec(rel)?.[1] ?? 'ar';
      pages.push({ rel, lang, html: await readText(f) });
    }
    const { problems, stats } = checkJawathaFriday(pages);
    const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
    if (problems.length) fail('C30', `جمعة جواثا: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C30', `جمعة جواثا على لفظ الحديث: المسجد النبوي في صفحتَي المسجد والمنتزه (${per}؛ الحدّ الأدنى ${JAWATHA_EXPECT.minPages}) بلا «ثاني»، ولا مسجد الجمعة في ${stats.jawathaPages} صفحة تذكر جواثا`);
  }
  // ── C31: بحيرة الأصفر بصياغة واس «من أكبر التجمعات المائية في منطقة الخليج العربي» (حكم إياد
  // 2026-09-29) — لا دعوى «أكبر البحيرات الطبيعية» في أي صفحة بأي لغة، وإيجاباً صياغة واس في صفحة
  // الأصفر بكل لغة مبنية. المنطق في tools/check-asfar-wording.mjs (دالة نقية يُختبر كسرها في الذاكرة).
  {
    const pages = [];
    for (const f of htmlFiles) {
      const rel = path.relative(DIST, f).split(path.sep).join('/');
      const lang = /^(en|zh|de|ru|ur|tr|fr)\//.exec(rel)?.[1] ?? 'ar';
      pages.push({ rel, lang, html: await readText(f) });
    }
    const { problems, stats } = checkAsfarWording(pages);
    const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
    if (problems.length) fail('C31', `صياغة بحيرة الأصفر: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C31', `بحيرة الأصفر بصياغة واس في صفحتها بكل لغة (${per}؛ الحدّ الأدنى ${ASFAR_EXPECT.minPages})، ولا دعوى «أكبر البحيرات الطبيعية» في ${stats.scanned} صفحة`);
    // ── C76: الخليج «الخليج العربي» في en/zh/de/ru/tr/fr (قرار إياد 2026-10-27). المنطق في tools/check-gulf-name.mjs؛
    // والأوردية في C59.
    {
      const g = checkGulfName(pages);
      const gper = Object.entries(g.stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      const gmin = Object.entries(GULF_EXPECT).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (g.problems.length) fail('C76', `الخليج العربي: ${g.problems.length} مشكلة — ${g.problems.slice(0, 4).join(' · ')}`);
      else pass('C76', `الخليج «العربي» في كل ورود (${g.stats.mentions}) بصفحات en/zh/de/ru/tr/fr إلا علم الشارع واسم مجلس التعاون، ولا «الفارسي»؛ الاسم الموصوف في صفحات ${gper} (الحدّ الأدنى ${gmin})`);
    }
    // ── C77: أحكام المعايرة التركية الملزمة (P8 علامة الفصل، P2 El-Ahsa، P5، P10 الأوقات، i/İ) على كل حقل
    // تركي منشور، بحارسين إيجابيين. المنطق في tools/check-tr-text.mjs، وحلقة كسره tools/test-tr-text.mjs.
    {
      const tr = checkTrText(collectTrFields(ROOT));
      if (tr.problems.length) fail('C77', `النص التركي: ${tr.problems.length} مشكلة — ${tr.problems.slice(0, 4).join(' · ')}`);
      else pass('C77', `أحكام المعايرة التركية في ${tr.stats.fields} حقلاً تركياً (الحدّ الأدنى ${TR_MIN_FIELDS}): ${tr.stats.suffixes} لاحقة بعلامة U+0027 وحدها، و«El-Ahsa» و«Arap Körfezi» والأوقات «08.00»، ولا i بنقطة مركّبة`);
    }
    // ── C88: نصّ الصفحات الفرنسية المبنية — لا عربي خارج عنصر موسوم، ولا كتلة إنجليزية في صفحة /fr/ معلَنة،
    // ولا U+2014 في العنوان والأوصاف وسطر الحقوق ولا U+202F في أي نص، ولا رابط /en/ له نظير /fr/ مبنيّ، بحرّاس إيجابية. المنطق في
    // tools/check-fr-text.mjs، وحلقة كسره tools/test-fr-text.mjs.
    {
      const fr = checkFrText(loadFrContext(ROOT, DIST));
      const s = fr.stats;
      for (const w of fr.warnings.slice(0, 3)) warn('C88', `فاصلة عليا ASCII في نصّ فرنسي (الطباعة ’): ${w}`);
      if (fr.problems.length) fail('C88', `النص الفرنسي: ${fr.problems.length} مشكلة — ${fr.problems.slice(0, 4).join(' · ')}`);
      else pass('C88', `${s.pages} صفحة /fr/ وكتلة fr في 404 بلا حرف عربي خارج ${s.foreign} عنصراً موسوماً، ولا U+2014 في العناوين والأوصاف وسطر الحقوق (${s.footers})، ولا U+202F؛ و${s.listed} صفحة معلَنة بلا كتلة إنجليزية، ولا رابط /en/ له نظير فرنسي مبنيّ (الحدّ الأدنى ${FR_MIN_PAGES} صفحة)`);
    }
    // ── C78: رؤوس HTTP مصدرها public/_headers وحده — لا [[headers]] في netlify.toml، وdist/_headers
    // يحمل رؤوس التخزين والأمان وCSP كاملةً بلا تكرار. المنطق في tools/check-headers.mjs (دالة نقية
    // يُختبر كسرها في الذاكرة). والسياسة إلزامية بلا unsafe-eval، فكل سكربت يُسلَّم لعامل الخريطة وحدة mjs.
    {
      const tomlPath = path.join(ROOT, 'netlify.toml');
      const hdrPath = path.join(DIST, '_headers');
      // ما تسلّمه الصفحات المبنية لعامل الخريطة: قيمة rtlPluginUrl في إعداد الخريطة التضاريسية
      const KEY = '"rtlPluginUrl":"';
      const workerScripts = [];
      for (const f of htmlFiles) {
        const html = await readText(f);
        const at = html.indexOf(KEY);
        if (at === -1) continue;
        const url = html.slice(at + KEY.length, html.indexOf('"', at + KEY.length));
        const local = url.startsWith('/') && !url.includes('..');
        workerScripts.push({
          page: path.relative(DIST, f).split(path.sep).join('/'),
          url,
          exists: local && existsSync(path.join(DIST, ...url.split('/'))),
        });
      }
      const { problems, stats } = checkHeaders({
        toml: existsSync(tomlPath) ? await readText(tomlPath) : '',
        headers: existsSync(hdrPath) ? await readText(hdrPath) : '',
        workerScripts,
      });
      if (problems.length) fail('C78', `رؤوس HTTP: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C78', `رؤوس HTTP من dist/_headers وحده (${stats.headers} رأساً على ${stats.paths} مسارات؛ CSP: ${stats.cspMode})، ولا [[headers]] في netlify.toml، وعامل الخريطة يستلم وحدة mjs في ${stats.workerScripts} صفحات`);
    }
    // ── C32: بيت البيعة بُني عام 1203هـ/1788م (حكم إياد 2026-09-30، بسند الدارة وسعوديبيديا) — لا
    // «1789» في صفحة تذكر 1203، وإيجاباً 1203…1788 في صفحة المعلم بكل لغة. المنطق في
    // tools/check-baiah-year.mjs (دالة نقية يُختبر كسرها في الذاكرة).
    {
      const { problems, stats } = checkBaiahYear(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C32', `سنة بيت البيعة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C32', `بيت البيعة 1203هـ/1788م في صفحته بكل لغة (${per}؛ الحدّ الأدنى ${BAIAH_EXPECT.minPages})، ولا «1789» في ${stats.hijriPages} صفحة تذكر 1203`);
    }
    // ── C33: ممرات جبل القارة «28 ممراً… 1.5 كيلومتر» (إفادة إياد 2026-09-30) — لا «14 كم²» بأي لغة،
    // ولا «ألف متر» في صفحة المعلم العربية ومقال الدليل، وإيجاباً 28…1.5 فيها. المنطق في
    // tools/check-qarah-passages.mjs (دالة نقية يُختبر كسرها في الذاكرة).
    {
      const { problems, stats } = checkQarahPassages(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C33', `ممرات جبل القارة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C33', `جبل القارة 28 ممراً و1.5 كم في المتن العربي ومقال الدليل (${per}؛ الحدّ الأدنى ${QARAH_EXPECT.minPages})، ولا «14 كم²» في ${stats.scanned} صفحة`);
    }
    // ── C34: ميناء العقير «أول ميناء بحري شرق المملكة» بصياغة الدارة (حكم إياد 2026-09-30) — لا
    // «أقدم/أول موانئ المنطقة/أول ميناء في المملكة» ونظائرها بأي لغة، وإيجاباً الصياغة المعتمدة في
    // صفحات المعالم الثلاثة ومقالَي الدليل ومسار الساحل. المنطق في tools/check-uqair-port.mjs.
    {
      const { problems, stats } = checkUqairPort(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C34', `ميناء العقير: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C34', `العقير «أول ميناء بحري شرق المملكة» في صفحاته بكل لغة (${per}؛ الحدّ الأدنى ${UQAIR_EXPECT.minPages})، ولا دعوى «أقدم» في ${stats.scanned} صفحة`);
    }
    // ── C35: مطلّ جبل القارة — الـ2.5 مليون نخلة عددُ الواحة لا مدى النظر (حكم إياد 2026-09-30) — لا
    // «نخلة تمتد تحتك» ونظائرها بأي لغة، وإيجاباً «طرفٌ من واحةٍ تضمّ…» في مقال الدليل بكل لغة.
    // المنطق في tools/check-qarah-palms.mjs.
    {
      const { problems, stats } = checkQarahPalms(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C35', `مطلّ جبل القارة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C35', `الـ2.5 مليون نخلة للواحة لا للمشهد في مقال جبل القارة بكل لغة (${per}؛ الحدّ الأدنى ${PALMS_EXPECT.minPages})، ولا صياغة المشهد القديمة في ${stats.scanned} صفحة`);
    }
    // ── C36: مواد بناء قصر إبراهيم بتقرير واس (حكم إياد 2026-09-30) — لا «مدرستان من البناء» ولا
    // «التقاء الطين والحجر» بأي لغة، وإيجاباً «جدران من الطين المخلوط بالقش» في صفحة القصر بكل لغة.
    // المنطق في tools/check-ibrahim-materials.mjs.
    {
      const { problems, stats } = checkIbrahimMaterials(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C36', `مواد قصر إبراهيم: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C36', `قصر إبراهيم بجدران الطين المخلوط بالقش في صفحته بكل لغة (${per}؛ الحدّ الأدنى ${IBRAHIM_EXPECT.minPages})، ولا «مدرستان من البناء» في ${stats.scanned} صفحة`);
    }
    // ── C37: ملاحظات القرّاء العميان على الأصفر (أحكام إياد 2026-10-01) — لا «الطبيعة والمغارات»
    // بأي لغة، وفي صفحة الأصفر: «شمال شرق نخيل الواحة» وجملة إعلان المحمية 2019. المنطق في
    // tools/check-asfar-notes.mjs.
    {
      const { problems, stats } = checkAsfarNotes(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C37', `ملاحظات الأصفر: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C37', `الأصفر شمال شرق نخيل الواحة ومحميتها منسوبة لإعلان 2019 بكل لغة (${per}؛ الحدّ الأدنى ${ASFAR_NOTES_EXPECT.minPages})، ولا «الطبيعة والمغارات» في ${stats.scanned} صفحة`);
    }
    // ── C38: حجم جبل القارة يُقاس بهيئته من الخارج لا باسمه (حكم إياد 2026-10-01) — لا «أكبر مما
    // يوحي به اسمه» ولا «по её названию» بأي لغة، وإيجاباً صيغة الهيئة في مقال الدليل بكل لغة.
    // المنطق في tools/check-qarah-silhouette.mjs.
    {
      const { problems, stats } = checkQarahSilhouette(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C38', `هيئة جبل القارة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C38', `حجم جبل القارة بهيئته من الخارج في مقال الدليل بكل لغة (${per}؛ الحدّ الأدنى ${SILHOUETTE_EXPECT.minPages})، ولا مقارنة بالاسم في ${stats.scanned} صفحة`);
    }
    // ── C39: مرافق قصر إبراهيم بالجمع (حكم إياد 2026-10-02) — لا «المسجد والثكنة والبرج» ولا
    // نظائرها المفردة بأي لغة، وإيجاباً صيغة الجمع في صفحة القصر بكل لغة ذات عدد نحوي.
    // المنطق في tools/check-ibrahim-towers.mjs.
    {
      const { problems, stats } = checkIbrahimTowers(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C39', `مرافق قصر إبراهيم: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C39', `مرافق قصر إبراهيم بالجمع في صفحته بكل لغة (${per}؛ الحدّ الأدنى ${TOWERS_EXPECT.minPages})، ولا صيغة مفردة في ${stats.scanned} صفحة`);
    }
    // ── C40: تمهيد مواد قصر إبراهيم «على الطريقة التقليدية في عمارة الخليج» (حكم إياد 2026-10-02) — لا «مواد الواحة
    // نفسها» ونظائرها بأي لغة (الشندل ليس من الواحة)، وإيجاباً التمهيد الجديد في صفحة القصر بكل لغة.
    // المنطق في tools/check-ibrahim-materials-intro.mjs.
    {
      const { problems, stats } = checkIbrahimMaterialsIntro(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C40', `تمهيد مواد قصر إبراهيم: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C40', `تمهيد «على الطريقة التقليدية في عمارة الخليج» في صفحة قصر إبراهيم بكل لغة (${per}؛ الحدّ الأدنى ${MATERIALS_EXPECT.minPages})، ولا «مواد الواحة» في ${stats.scanned} صفحة`);
    }
    // ── C41: شرح الشندل في متن مسجد الحبيش (حكم إياد 2026-10-02) — «خشبٌ كان يُجلب إلى الخليج» بكل لغة،
    // نظير شرط الشرح في C40. المنطق في tools/check-hubaish-chandal.mjs.
    {
      const { problems, stats } = checkHubaishChandal(pages);
      const per = Object.entries(stats.perLang).map(([l, n]) => `${l} ${n}`).join(' · ');
      if (problems.length) fail('C41', `شرح الشندل في الحبيش: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C41', `شرح الشندل في صفحة الحبيش بكل لغة (${per}؛ الحدّ الأدنى ${HUBAISH_EXPECT.minPages})`);
    }
    // ── C42: علل القرّاء الصينيين على العقير (2026-10-02) — لا «首座海港» ولا الضمائر الملتبسة المصلَحة
    // في أي صفحة صينية، و«第一座海港» في صفحات العقير الثلاث. المنطق في tools/check-zh-uqair.mjs.
    {
      const { problems, stats } = checkZhUqair(pages);
      if (problems.length) fail('C42', `صيغ العقير الصينية: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C42', `«第一座海港» في صفحات العقير الصينية (${stats.targets}؛ الحدّ الأدنى ${ZH_UQAIR_EXPECT.minPages})، ولا صيغة سابقة ملتبسة`);
    }
    // ── C43: اسم القسم في الترويسة = عنوان صفحته (حكم إياد 2026-10-04)، والزرّ الذهبي = رابط الخطة.
    // المنطق في tools/check-nav-titles.mjs.
    {
      const { problems, stats } = checkNavTitles(pages);
      if (problems.length) fail('C43', `أسماء الأقسام في الترويسة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C43', `أسماء المطاعم والإقامة والأسواق في الترويسة تطابق عناوين صفحاتها، والزرّ الذهبي يطابق رابط الخطة، في ${stats.langs} لغات (الحدّ الأدنى ${NAV_TITLES_EXPECT.minLangs})`);
    }
  }
  {
    const expects = [];
    for (const f of mdFiles) expects.push(expectFromSource(await readText(path.join(SRC_ATTRACTIONS, f))));
    const strings = noticeStrings(await readText(path.join(ROOT, 'src/i18n/ui.ts')));
    const pages = new Map();
    for (const e of expects) {
      for (const l of e.langs) {
        const p = l === 'ar'
          ? path.join(DIST, AR_ATTRACTIONS_DIR, e.slugAr ?? '', 'index.html')
          : path.join(DIST, l, 'attractions', e.slugEn ?? '', 'index.html');
        if (existsSync(p)) pages.set(`${l}:${e.slugEn}`, await readText(p));
      }
    }
    const { attr, notice, stats, operatorPages, openSites, openPages } = checkVisitCards(expects, pages, strings);
    if (attr.length) fail('C12', `${attr.length} إسناد منشور في صفحات المعالم: ${attr.slice(0, 3).join(' · ')}`);
    else pass('C12', `لا سطر إسناد ولا تاريخ تحقق ولا ملاحظة مراجعة في ${stats.pages} صفحة معلم بـ${VISIT_LANGS.length} لغات (نصاً وJSON-LD وسمات)، ولا رابط مصدر في البطاقة`);

    // تباين السطر ورابطه يبقى AA على خلفية البطاقة (قيس --c-ink-60 سابقاً 4.36:1 — دون العتبة)
    const css = await readText(path.join(ROOT, 'src/components/views/DetailView.astro'));
    const rules = [...css.matchAll(/\.info-note(?:\s+a(?::hover)?)?\s*\{[^}]*\}/g)].map((m) => m[0]);
    const banned = ['--c-ink-60', '--c-gold-deep', '--c-gold'];
    const used = banned.filter((t) => rules.some((r) => r.includes(`${t})`) || r.includes(`${t};`)));
    if (!rules.length) notice.push('تعذّر العثور على قاعدة .info-note');
    else if (used.length) notice.push(`لون دون AA في سطر المواعيد والرسوم: ${used.join(', ')} — قِس قبل التغيير`);

    const per = VISIT_LANGS.map((l) => `${l} ${stats.notice[l]}`).join(' · ');
    if (notice.length) fail('C13', `${notice.length} إخفاقاً في سطر المواعيد والرسوم: ${notice.slice(0, 3).join(' · ')}`);
    else pass('C13', `سطر المواعيد والرسوم الموحَّد مرة واحدة حيث تعرض البطاقة مواعيد أو رسوماً (${per}) وغائب في سواها وفي ${openSites} موقعاً مفتوحاً (${openPages} صفحة)، ورابط المشغّل في ${operatorPages} معلمين بكل لغة مبنية، وبلون يبلغ AA`);

    // ── C14: تسمية «Beste Tageszeit» الألمانية تطابق ما تحتها ──────────────
    // حكم خط de-translation-pipeline (2026-09-03) اختار «Tageszeit» (وقت النهار)
    // لا «Besuchszeit» (وقت الزيارة) بعدّ القيم: سبعُ قيم مصيَّرة كلها أوقات نهار،
    // والموسمي صفر — والقارئ الألماني يقرأ «Beste Zeit/Besuchszeit» موسماً.
    // شرط القلب كان مذكرةً في ملف ترجمة، وهو ما لن يقرأه محرّرٌ لا يعرف الألمانية
    // يوم يضيف قيمةً موسمية؛ فصار حارساً يُفشل البناء بدل أن تكذب التسمية بصمت.
    const SEASONAL_DE = /\b(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Frühling|Sommer|Herbst|Winter|Saison|Monat)\w*/;
    const deLies = [];
    for (const f of await listHtml(path.join(DIST, 'de'))) {
      const html = await readText(f);
      const m = html.match(/Beste Tageszeit<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/);
      const val = m && stripTags(m[1]).trim();
      const hit = val && val.match(SEASONAL_DE);
      if (hit) deLies.push(`${path.relative(DIST, f)} → «${hit[0]}»`);
    }
    // والروسية على النمط نفسه (دفعة ui.ru 2026-09-05 اختارت «Лучшее время дня» —
    // وقت النهار — بالعدّ ذاته): قيمة موسمية تحتها تكذّب التسمية فتُقلب إلى
    // «Лучшее время для визита» المحايدة. حدود الكلمات صريحة لأن \b لا تعمل مع
    // السيريلية بلا علم u؛ و«лет» وحدها مستثناة (تعني «سنوات») فتُمسك «лето/летом».
    const SEASONAL_RU = /(?:^|[^а-яё])(?:январ|феврал|март|апрел|июн|июл|август|сентябр|октябр|ноябр|декабр|весн|осен|зим|сезон|месяц)[а-яё]*|(?:^|[^а-яё])ма[йяе](?![а-яё])|(?:^|[^а-яё])лет(?:о|ом)(?![а-яё])/i;
    const ruLies = [];
    for (const f of await listHtml(path.join(DIST, 'ru'))) {
      const html = await readText(f);
      const m = html.match(/Лучшее время дня<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/);
      const val = m && stripTags(m[1]).trim();
      const hit = val && val.match(SEASONAL_RU);
      if (hit) ruLies.push(`${path.relative(DIST, f)} → «${hit[0].trim()}»`);
    }
    if (deLies.length) fail('C14', `قيمة موسمية تحت «Beste Tageszeit» — التسمية صارت كاذبة، حوّلها إلى «Beste Besuchszeit» في ui.de: ${deLies.slice(0, 3).join(' · ')}`);
    else if (ruLies.length) fail('C14', `قيمة موسمية تحت «Лучшее время дня» — التسمية صارت كاذبة، حوّلها إلى «Лучшее время для визита» في ui.ru: ${ruLies.slice(0, 3).join(' · ')}`);
    else pass('C14', 'تسميتا «Beste Tageszeit» و«Лучшее время дня» تطابقان قيمهما (صفر قيمة موسمية)');
  }

  // ── C9: مفتاح IndexNow منشور ومطابق للمفتاح في الإضافة ───────────────────
  // انفصال الاسم عن المحتوى أو عن ثابت الإضافة يجعل كل إشعار يُرفض بصمت.
  {
    const { KEY, HOST } = await import('../netlify/plugins/indexnow/submit.mjs');
    const keyFile = path.join(DIST, `${KEY}.txt`);
    if (!existsSync(keyFile)) {
      fail('C9', `ملف مفتاح IndexNow غير منشور: ${KEY}.txt`);
    } else {
      const content = (await readText(keyFile)).trim();
      if (content !== KEY) fail('C9', `محتوى ملف المفتاح «${content}» لا يطابق اسمه`);
      else if (HOST !== 'visit-alahsa.com') fail('C9', `نطاق IndexNow غير متوقّع: ${HOST}`);
      else pass('C9', `مفتاح IndexNow منشور ومطابق (${KEY.slice(0, 8)}…)`);
    }
  }

  // ── C10: لا تقييمات قوقل داخل أي JSON-LD مُصدَّر ──────────────────────────
  // بيانات المراجعات من Google Places تُعرض في الواجهة فقط. بثّها في الترميز
  // المهيكل مخالف لشروط قوقل ولإرشادات المراجعات الذاتية معاً، وعقوبته تطال
  // الدومين كله لا الصفحة. الحارس يفحص المخرج لا المصدر: ما يراه الزاحف.
  {
    const BANNED = ['aggregateRating', 'ratingValue', 'reviewCount', 'ratingCount', '"review"'];
    const htmlFiles = await listHtml(DIST);
    const hits = [];
    for (const f of htmlFiles) {
      const html = await readText(f);
      for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
        const found = BANNED.filter((k) => m[1].includes(k));
        if (found.length) hits.push(`${path.relative(DIST, f)} → ${found.join(', ')}`);
      }
    }
    if (hits.length) fail('C10', `تقييمات في JSON-LD (${hits.length} موضعاً): ${hits.slice(0, 3).join(' | ')}`);
    else pass('C10', `لا تقييمات في JSON-LD عبر ${htmlFiles.length} صفحة`);
  }

  // ── C11: عتبة نشر صفحات المنشآت مصونة على المصدر ─────────────────────────
  // العتبة (80 كلمة عربية / 100 إنجليزية، وألّا يكون المتن نسخة من النبذة)
  // مأخوذة من وسيط متون المعالم المقيس — docs/قرار-بنية-صفحات-المنشآت.md.
  // الفحص هنا على المصدر لا على dist لأن ما يُمنَع هو **توليد** الصفحة أصلاً:
  // dist لا يحوي دليلاً على منشأةٍ استُبعدت. والحارس يمنع تكرار ثغرة المعالم
  // الخمسة التي متنُها نسخة حرفية من نبذتها.
  {
    // المجموعتان (المنشآت وأماكن الإقامة) تتقاسمان النموذج والعتبة، فيفحصهما
    // الحارس معاً — وإلا نشأ فرعٌ بلا حارس مع أول مجموعة جديدة.
    const dirs = [['dining', path.join(ROOT, 'src/content/dining')], ['stay', path.join(ROOT, 'src/content/stay')]];
    const wc = (t) => t.trim().split(/\s+/).filter(Boolean).length;
    const fmOf = (raw) => (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) ?? ['', ''])[1];
    const bodyOf = (raw) => raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();
    const fld = (fm, n) => {
      const m = fm.match(new RegExp(`^${n}:\\s*(.+)$`, 'm'));
      if (!m) return '';
      const v = m[1].trim();
      return (v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")) ? v.slice(1, -1) : v;
    };
    const bad = [];
    let total = 0, publishedAr = 0, publishedEn = 0;
    for (const [label, dir] of dirs) {
      let files = [];
      try { files = (await readdir(dir)).filter((f) => f.endsWith('.md')); } catch { /* لا مجموعة بعد */ }
      total += files.length;
      for (const f of files) {
        const raw = await readText(path.join(dir, f));
        const fm = fmOf(raw), body = bodyOf(raw), bodyEn = fld(fm, 'body_en').trim();
        const blurb = fld(fm, 'blurb'), blurbEn = fld(fm, 'blurb_en');
        // متنٌ مكتوبٌ لكنه دون العتبة أو مطابقٌ للنبذة = خطأ صريح لا صمت
        if (body && (wc(body) < 80 || body === blurb)) bad.push(`${label}/${f} (ar: ${wc(body)} كلمة${body === blurb ? '، نسخة من النبذة' : ''})`);
        if (bodyEn && (wc(bodyEn) < 100 || bodyEn === blurbEn)) bad.push(`${label}/${f} (en: ${wc(bodyEn)} كلمة${bodyEn === blurbEn ? '، نسخة من النبذة' : ''})`);
        if (body && wc(body) >= 80 && body !== blurb) publishedAr++;
        if (bodyEn && wc(bodyEn) >= 100 && bodyEn !== blurbEn) publishedEn++;
      }
    }
    if (bad.length) fail('C11', `متونٌ دون عتبة النشر: ${bad.join(' | ')}`);
    else pass('C11', `${total} منشأة ومكان إقامة — صفحات مفردة منشورة: ${publishedAr} عربية و${publishedEn} إنجليزية`);
  }

  // ── C15: دعوى «أكبر واحة» بلا محدِّد النخيل ───────────────────────────────
  // السجل الرسمي عند غينيس عنوانه «Largest oasis» ونصّه «largest self-contained
  // oasis in the world» — فلا «نخيل» ولا «طبيعية». وقرار إياد (2026-09-03) وحّد
  // الدعوى على «أكبر واحة في العالم» بعد تناقض الرئيسية مع بطاقة الأرقام.
  // يُفحص المبنيّ لا المصدر: نصٌّ ألمانيٌّ أو صينيٌّ قادم قد يعيد المحدِّد بحسن نيّة.
  {
    const PALM_CLAIM = [
      { lang: 'ar', re: /أكبر\s+واحة[ٍِ]?\s+نخيل/ },
      { lang: 'ar', re: /أكبر\s+واحة[ٍِ]?\s+طبيعي/ },
      { lang: 'en', re: /largest\s+(?:natural\s+)?palm\s+oasis/i },
      { lang: 'en', re: /largest\s+natural\s+oasis/i },
      { lang: 'zh', re: /最大的(?:天然)?(?:椰枣|棕榈)绿洲/ },
      { lang: 'de', re: /größten?\s+Palmenoase/i },
      // الروسية أُضيفت مع دفعة ui.ru (2026-09-05): رصدت المرحلة 4 أن /ru/ كانت بلا حارس
      // (‏\w لا تطابق السيريلية في JS بلا علم u، فالمقاطع بـ[а-яё] صراحةً)
      { lang: 'ru', re: /крупнейш[а-яё]+\s+(?:пальмов[а-яё]+|фиников[а-яё]+|природн[а-яё]+)\s+оазис/i },
      // الفرنسية: «palmeraie» واحة نخيل بلفظ واحد، و«oasis naturelle/de palmiers» بعد صيغة التفضيل.
      // \s+ لا مسافة حرفية: الطباعة الفرنسية قد تضع U+00A0 بين الكلمات.
      { lang: 'fr', re: /plus\s+(?:grande|vaste)\s+palmeraie/i },
      { lang: 'fr', re: /plus\s+(?:grande|vaste)\s+oasis\s+(?:naturelle|de\s+palmiers)/i },
      // الواحة واحدة: شعار الرئيسية والتذييل «بين الواحات والنخيل» صار «بين البساتين والنخيل» (قرار إياد 2026-10-03)
      { lang: 'ar', re: /بين\s+الواحات\s+والنخيل/ },
      { lang: 'en', re: /among\s+(?:the|its)\s+oases\s+and\s+palms/i },
      { lang: 'de', re: /zwischen\s+Oasen\s+und\s+Dattelpalmen/ },
      { lang: 'ru', re: /среди\s+оазисов\s+и\s+пальм/i },
    ];
    // the claim as worded in each language (ar, en, zh, de, ru, fr): one pattern per wording
    const OK_CLAIMS = [
      /أكبر واحةٍ? (?:في العالم|على وجه الأرض)/i,
      /largest oasis (?:on earth|in the world)/i,
      /最大的绿洲/i,
      /größten Oase der Welt/i,
      /крупнейш[а-яё]+\s+оазис[а-яё]*\s+(?:в\s+мире|мира)/i,
      /la\s+plus\s+grande\s+oasis\s+du\s+monde/i,
    ];
    const offenders = [];
    let carriers = 0;
    for (const f of htmlFiles) {
      const html = await readText(f);
      for (const { lang, re } of PALM_CLAIM) {
        if (re.test(html)) offenders.push(`${path.relative(DIST, f)} (${lang})`);
      }
      if (OK_CLAIMS.some((re) => re.test(html))) carriers++;
    }
    // Web app manifests carry the claim too (install prompt, store listings): scan every
    // site.webmanifest in dist (root Arabic one and the per-language ones).
    const manifests = [path.join(DIST, 'site.webmanifest')];
    for (const d of await readdir(DIST, { withFileTypes: true })) {
      if (d.isDirectory() && existsSync(path.join(DIST, d.name, 'site.webmanifest'))) {
        manifests.push(path.join(DIST, d.name, 'site.webmanifest'));
      }
    }
    let manifestsScanned = 0;
    for (const f of manifests) {
      if (!existsSync(f)) continue;
      manifestsScanned++;
      const text = await readText(f);
      for (const { lang, re } of PALM_CLAIM) {
        if (re.test(text)) offenders.push(`${path.relative(DIST, f)} (${lang})`);
      }
    }
    if (manifestsScanned === 0) offenders.push('site.webmanifest (missing: nothing scanned)');
    if (offenders.length) {
      fail('C15', `دعوى «واحة نخيل» أو جمع «الواحات» عاد في ${offenders.length} صفحة: ${offenders.slice(0, 4).join(', ')} — غينيس تقول «Largest oasis»`);
    } else if (carriers === 0) {
      fail('C15', 'لا صفحة تحمل دعوى «أكبر واحة في العالم» — الحارس صار فارغاً، تحقّق من الصياغة');
    } else {
      pass('C15', `دعوى «أكبر واحة في العالم» موحّدة في ${carriers} صفحة — بلا محدِّد نخيل في أي لغة (و${manifestsScanned} بيانات تطبيق)`);
    }
  }

  // ── C16: دفء كهوف جبل القارة يُعزى للشتاء لا لليل ────────────────────────
  // الكهوف تحافظ على اعتدال يقارب 20°م طوال العام، فالمقابلة صيفٌ/شتاء لا نهارٌ/ليل.
  // كان الخطأ في المصدر العربي فورثته الترجمات الثلاث — حكم إياد 2026-09-03.
  {
    const NIGHT_WARMTH = [
      { lang: 'ar', re: /ذروة\s+القيظ[^]{0,80}?الليل/ },
      { lang: 'en', re: /(?:peak|height)\s+of\s+summer[^]{0,80}?night/i },
      { lang: 'zh', re: /盛夏[^]{0,60}?(?:入夜|夜间|夜里)/ },
      { lang: 'de', re: /Hochsommer[^]{0,100}?Nacht/i },
      // دليل الجبل: «تدخلها في ليلة شتاء فتجدها دافئة» صارت «في الشتاء» (حكم إياد 2026-10-04)
      { lang: 'ar', re: /ليلة\s+شتاء[^]{0,30}?داف/ },
      { lang: 'en', re: /winter\s+night[^]{0,30}?warm/i },
      { lang: 'zh', re: /冬夜[^]{0,20}?暖/ },
      { lang: 'de', re: /Winternacht[^]{0,60}?warm/i },
      { lang: 'ru', re: /зимн[а-яё]*\s+ноч[а-яё]*[^]{0,60}?тепл/i },
    ];
    const OK_WINTER = /قلب الشتاء|depth of winter|隆冬|tiefsten Winter/;
    const offenders = [];
    let carriers = 0;
    for (const f of htmlFiles) {
      const text = stripTags(await readText(f), ' ');
      for (const { lang, re } of NIGHT_WARMTH) {
        if (re.test(text)) offenders.push(`${path.relative(DIST, f)} (${lang})`);
      }
      if (OK_WINTER.test(text)) carriers++;
    }
    if (offenders.length) {
      fail('C16', `دفء الكهوف عاد منسوباً لليل في ${offenders.length} صفحة: ${offenders.slice(0, 4).join(', ')} — الاعتدال طوال العام فالمقابلة شتاء`);
    } else if (carriers === 0) {
      fail('C16', 'لا صفحة تقابل قيظ الكهوف بالشتاء — الحارس صار فارغاً، تحقّق من الصياغة');
    } else {
      pass('C16', `دفء كهوف جبل القارة منسوب للشتاء في ${carriers} صفحة — لا نسبة لليل في أي لغة`);
    }
  }

  // ── C17: الشرطة الطويلة ممنوعة في عناوين ووصف صفحات /de/ وسطر حقوق التذييل ─
  // شرطة الاعتراض الألمانية هي U+2013 (Halbgeviertstrich)؛ وU+2014 علامة
  // إنجليزية يقرؤها القارئ الألماني خللاً طباعياً. الفاصل رمزٌ الآن
  // (titleSep في i18n/utils) بعد أن كان محرفاً حرفياً في 15 قالباً — ووقع
  // فعلاً في عنوان /de/attractions/ أول ما بُنيت.
  // وسطر الحقوق المرئي في التذييل (`.ft-bar span`) كان محرفاً حرفياً أيضاً
  // فمرّ من الحارس الأول وظهر في كل صفحة ألمانية (2026-09-19). خارج النطاق عمداً:
  // `<meta name="copyright">` و`copyrightNotice` في JSON-LD — يُبنيان من titleSep نفسه
  // الذي يبني سطر التذييل، فلا يُفحصان مرتين.
  {
    const deFiles = htmlFiles.filter((f) => {
      const rel = path.relative(DIST, f).split(path.sep);
      return rel[0] === 'de';
    });
    const offenders = [];
    let footers = 0;
    for (const f of deFiles) {
      const html = await readText(f);
      const spots = [];
      const title = html.match(/<title>([^<]*)<\/title>/);
      if (title) spots.push(['title', title[1]]);
      for (const m of html.matchAll(/<meta[^>]+(?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)"[^>]+content="([^"]*)"/g))
        spots.push(['meta', m[1]]);
      const bar = html.match(/<div\b[^>]*\bclass="[^"]*\bft-bar\b[^"]*"[^>]*>\s*<span\b[^>]*>([\s\S]*?)<\/span>/);
      if (bar) {
        footers++;
        spots.push(['footer', bar[1]]);
        // حارس إيجابي: فاصلٌ سقط أو صار «-» يُمسَك هنا، وU+2014 يُمسكه السطر أدناه
        if (!bar[1].includes('\u2013') && !bar[1].includes('\u2014')) offenders.push(`${path.relative(DIST, f)} (footer بلا U+2013)`);
      }
      for (const [where, text] of spots)
        if (text.includes('\u2014')) offenders.push(`${path.relative(DIST, f)} (${where})`);
    }
    if (offenders.length) {
      fail('C17', `شرطة U+2014 الطويلة في ${offenders.length} موضع من صفحات /de/: ${offenders.slice(0, 4).join(', ')} — الألمانية تستعمل U+2013`);
    } else if (deFiles.length === 0) {
      fail('C17', 'لا صفحة /de/ في المخرج — الحارس صار فارغاً');
    } else if (footers === 0) {
      fail('C17', 'لا سطر حقوق (.ft-bar span) في أي صفحة /de/ — حارس التذييل صار فارغاً');
    } else {
      pass('C17', `عناوين ووصف ${deFiles.length} صفحة ألمانية وسطر حقوق ${footers} تذييلاً بشرطة U+2013 — لا U+2014`);
    }
  }

  // ── C79: عنوان الرئيسية ينتهي باسم الموقع في كل لغة ─────────────────────
  // عنوان الرئيسية يأتي من home-copy.ts لا من قالب «العنوان + الفاصل + الاسم» الذي تبني به
  // بقية الصفحات عناوينها، فبقيت أربع لغات بلا اسم الموقع في <title> دون أن يمسكها فحص.
  // الفحص على <title> المبني: ينتهي بـ« <فاصل اللغة> <الاسم>» ويحمل الاسم مرة واحدة.
  {
    const HOME = [['ar', 'index.html', 'زوروا الأحساء'], ...['en', 'zh', 'de', 'ru', 'ur', 'tr', ...(FR_HOME_SRC ? ['fr'] : [])].map((l) => [l, path.join(l, 'index.html'), 'Visit Al-Ahsa'])];
    const bad = [];
    for (const [l, rel, brand] of HOME) {
      const file = path.join(DIST, rel);
      const m = existsSync(file) ? (await readText(file)).match(/<title>([^<]*)<\/title>/) : null;
      if (!m) { bad.push(`${l}: بلا <title>`); continue; }
      // ASCII spaces around the separator: a U+00A0 before «|» (French typography) fails here on purpose
      const sep = { de: '\u2013', ar: '|', fr: '|' }[l] ?? '\u2014';
      if (!m[1].endsWith(` ${sep} ${brand}`)) bad.push(`${l}: «${m[1]}»`);
      else if (m[1].split(brand).length !== 2) bad.push(`${l}: الاسم مكرّر «${m[1]}»`);
    }
    if (bad.length) fail('C79', `عنوان الرئيسية لا ينتهي باسم الموقع في ${bad.length} لغة — ${bad.join(' · ')}`);
    else pass('C79', `عنوان الرئيسية في ${HOME.length} لغات ينتهي بفاصل اللغة واسم الموقع مرة واحدة`);
  }

  // ── C18: التهجئة الألمانية «Souk» لا «Souq» في صفحات /de/ ────────────────
  // حسم إياد 2026-09-04 بعد أن تنازع المعجم (Souq) ووثيقة المشروع (Souk)
  // وانقسم المستودع بينهما في تسعة مواضع. الإنجليزية تبقى «Souq» فالفحص
  // على نصّ صفحات /de/ وحدها بعد نزع الوسوم — لا على المصدر، كي يُمسك
  // ما يتسرّب من أي ترنري بلا فرع de أو من متن ألماني جديد.
  {
    const deFiles = await listHtml(path.join(DIST, 'de'));
    const offenders = [];
    for (const f of deFiles) {
      const html = await readText(f);
      let text = stripUntilStable(html, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi);
      text = stripUntilStable(text, /<link[^>]*>/gi);
      text = stripLangEnElements(text);
      text = stripTags(text, ' ');
      if (/\bSouqs?\b/.test(text)) offenders.push(path.relative(DIST, f));
    }
    if (!deFiles.length) fail('C18', 'لا صفحة /de/ في المخرج — الحارس صار فارغاً');
    else if (offenders.length) fail('C18', `تهجئة «Souq» في نصّ ألماني — القرار «Souk» (إياد 2026-09-04): ${offenders.slice(0, 3).join(' · ')}`);
    else pass('C18', `تهجئة «Souk» الألمانية موحّدة في ${deFiles.length} صفحة — لا «Souq»`);
  }

  // ── C19: sameAs/Wikidata واليونسكو — المصدر يطابق المنشور في اللغات الخمس ──
  // بند 3.1 (2026-09-04): كل معلم يحمل sameAs في ترويسته يجب أن تُصدَّر روابطه
  // حرفياً في TouristAttraction بكل لغة له، وأول رابط كيان Wikidata، ولا كيان
  // يتقاسمه معلمان (الخطأ الأرجح: نسخ ترويسة معلم إلى آخر). ومعرّف مكوّن اليونسكو
  // يُصدَّر identifier ومعه عقدة الواحة (1563) في isPartOf. والرئيسيات الأربع
  // تحمل sameAs الواحة (Q311341 + اليونسكو). حارس إيجابي: عشرة معالم وستة مكوّنات
  // على الأقل — وإلا صار الفحص فارغاً بحذف الحقول لا بصحّتها.
  {
    const parseLd = (html) => {
      const out = [];
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try { const j = JSON.parse(m[1]); out.push(...(Array.isArray(j) ? j : [j])); } catch { /* يُمسكه الفحص أدناه */ }
      }
      return out;
    };
    const WD = /^https:\/\/www\.wikidata\.org\/wiki\/Q\d+$/;
    const expected = [];
    const qOwner = new Map(), uOwner = new Map();
    const problems = [];
    for (const f of (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slugEn = fmField(head, 'slug_en');
      const slugAr = fmField(head, 'slug_ar');
      const unesco = fmField(head, 'unesco');
      const block = head.match(/^sameAs:[ \t]*\r?\n((?:[ \t]+-[ \t]+\S[^\r\n]*(?:\r?\n|$))+)/m)?.[1] ?? '';
      const sameAs = [...block.matchAll(/^[ \t]+-[ \t]+"?(\S+?)"?[ \t]*$/gm)].map((m) => m[1]);
      if (!sameAs.length && !unesco) continue;
      if (!sameAs.length || !WD.test(sameAs[0])) problems.push(`${f}: أول sameAs ليس كيان Wikidata`);
      if (sameAs.some((u) => !u.startsWith('https://'))) problems.push(`${f}: رابط sameAs بلا https`);
      if (sameAs.length) { const q = sameAs[0]; if (qOwner.has(q)) problems.push(`${f} و${qOwner.get(q)} يتقاسمان ${q.split('/').pop()}`); else qOwner.set(q, f); }
      if (unesco) { if (uOwner.has(unesco)) problems.push(`${f} و${uOwner.get(unesco)} يتقاسمان مكوّن اليونسكو ${unesco}`); else uOwner.set(unesco, f); }
      expected.push({ f, slugEn, slugAr, sameAs: sameAs.map((u) => encodeURI(u)), unesco, hasZh: /^title_zh:/m.test(head), hasDe: /^title_de:/m.test(head), hasRu: /^title_ru:/m.test(head), hasUr: /^title_ur:/m.test(head) });
    }
    let pagesChecked = 0;
    for (const e of expected) {
      const pages = [
        path.join(DIST, AR_ATTRACTIONS_DIR, e.slugAr, 'index.html'),
        path.join(DIST, 'en', 'attractions', e.slugEn, 'index.html'),
        ...(e.hasZh ? [path.join(DIST, 'zh', 'attractions', e.slugEn, 'index.html')] : []),
        ...(e.hasDe ? [path.join(DIST, 'de', 'attractions', e.slugEn, 'index.html')] : []),
        ...(e.hasRu ? [path.join(DIST, 'ru', 'attractions', e.slugEn, 'index.html')] : []),
        ...(e.hasUr ? [path.join(DIST, 'ur', 'attractions', e.slugEn, 'index.html')] : []),
      ];
      for (const p of pages) {
        let html;
        try { html = await readText(p); } catch { problems.push(`${e.f}: صفحة مفقودة ${path.relative(DIST, p)}`); continue; }
        const node = parseLd(html).find((n) => n['@type'] === 'TouristAttraction');
        const rel = path.relative(DIST, p);
        if (!node) { problems.push(`${rel}: لا TouristAttraction`); continue; }
        pagesChecked++;
        const got = Array.isArray(node.sameAs) ? node.sameAs : [node.sameAs].filter(Boolean);
        if (JSON.stringify(got) !== JSON.stringify(e.sameAs)) problems.push(`${rel}: sameAs المنشور لا يطابق المصدر`);
        const ident = node.identifier?.value;
        if ((ident ?? undefined) !== (e.unesco ?? undefined)) problems.push(`${rel}: معرّف اليونسكو ${ident ?? 'غائب'} ≠ ${e.unesco ?? 'لا شيء'}`);
        if (e.unesco) {
          const parts = Array.isArray(node.isPartOf) ? node.isPartOf : [node.isPartOf];
          if (!parts.some((x) => x?.identifier?.value === '1563' && x?.url === 'https://whc.unesco.org/en/list/1563/')) problems.push(`${rel}: عقدة الواحة (1563) غائبة من isPartOf`);
        }
      }
    }
    const homes = ['', 'en', 'zh', 'de', 'ru', 'ur', 'tr', ...(FR_HOME_SRC ? ['fr'] : [])];
    for (const home of homes) {
      const p = path.join(DIST, home, 'index.html');
      let html;
      try { html = await readText(p); } catch { problems.push(`الرئيسية /${home} مفقودة`); continue; }
      const dest = parseLd(html).find((n) => n['@type'] === 'TouristDestination');
      const sa = Array.isArray(dest?.sameAs) ? dest.sameAs : [];
      // مساواة تامة لا includes: CodeQL يقرأ includes على رابط فحصَ سلسلة فرعية
      // (js/incomplete-url-substring-sanitization) وإن كان على مصفوفة.
      const hasExact = (target) => sa.some((u) => u === target);
      if (!hasExact('https://www.wikidata.org/wiki/Q311341') || !hasExact('https://whc.unesco.org/en/list/1563/') || dest?.identifier?.value !== '1563')
        problems.push(`الرئيسية /${home}: الوجهة بلا sameAs الواحة (Q311341 + اليونسكو 1563)`);
    }
    const withQ = expected.filter((e) => e.sameAs.length).length;
    const withU = expected.filter((e) => e.unesco).length;
    if (withQ < 10 || withU < 6) fail('C19', `الحارس صار فارغاً: ${withQ} معلماً بـsameAs و${withU} بمكوّن يونسكو — المتوقع ≥10 و≥6`);
    else if (problems.length) fail('C19', `sameAs/اليونسكو: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C19', `sameAs في ${withQ} معلماً (${pagesChecked} صفحة) ومكوّنات اليونسكو ${withU} — المنشور يطابق المصدر، ولا كيان مشترك، والرئيسيات (${homes.length}) تحمل هوية الواحة`);
  }

  // ── C20: انقسام أداة التعريف في الروسية (حكم المعايرة P1 — 2026-09-05) ────
  // «Аль-Ахса» رأسُ الاسم: صيغة اليونسكو الروسية الرسمية واسم العلامة نفسها؛
  // و«Эль-» لما عداه (Эль-Хуфуф عنوانُ مقالة ru.wikipedia). التفاوت مقصود ومُسنَد
  // والتوحيد غير متاح: نحو «Эль-» يناقض اليونسكو ويكسر العلامة، ونحو ويكيبيديا
  // يعطي صيغةً ثالثة. **والمحظور تفاوتُ الاسم الواحد عن نفسه** — فالحارس يمنع
  // الاتجاهين معاً: لا «Эль-Ахс…» ولا «Аль-» أمام اسمٍ غير الأحساء. ومعه حارسٌ
  // إيجابيّ (ورود «Аль-Ахс…» فعلاً) كي لا يصير فارغاً بحذف النصّ لا بصحّته.
  // يُفحص المنشور لا المصدر: ما يتسرّب من ترنري بلا فرع ru أو من متن روسيّ جديد.
  // الجذع «Аль-Ахс» لا الصيغة التامة: الروسية تُصرّف الاسم بست حالات
  // (Аль-Ахса · Аль-Ахсы · Аль-Ахсе)، وحصرُه في المرفوع يجعل الحارس يكذب.
  {
    const ruFiles = await listHtml(path.join(DIST, 'ru'));
    const offenders = [];
    let carriers = 0;
    for (const f of ruFiles) {
      const html = await readText(f);
      let text = stripUntilStable(html, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi);
      text = stripUntilStable(text, /<style\b[^>]*>[\s\S]*?<\/style\b[^>]*>/gi);
      text = stripTags(text, ' ');
      const rel = path.relative(DIST, f);
      if (/Эль-Ахс/.test(text)) offenders.push(`${rel} → «Эль-Ахс…»`);
      const wrong = text.match(/Аль-(?!Ахс)[^\s<]*/);
      if (wrong) offenders.push(`${rel} → «${wrong[0]}»`);
      if (/Аль-Ахс/.test(text)) carriers++;
    }
    if (!ruFiles.length) fail('C20', 'لا صفحة /ru/ في المخرج — الحارس صار فارغاً');
    else if (offenders.length) fail('C20', `انقسام الأداة الروسية مكسور في ${offenders.length} موضع: ${offenders.slice(0, 4).join(' · ')} — «Аль-» للأحساء وحدها و«Эль-» لما عداها`);
    else if (carriers === 0) fail('C20', 'لا صفحة /ru/ تحمل «Аль-Ахса» — الحارس صار فارغاً، تحقّق من الصياغة');
    else pass('C20', `انقسام الأداة الروسية سليم في ${ruFiles.length} صفحة (${carriers} تحمل «Аль-Ахса») — لا «Эль-Ахс» ولا «Аль-» لغيرها`);
  }

  // ── C21: أسئلة المعالم الشائعة — المنشور يطابق المصدر، ولا رقم من خارج الصفحة ──
  // بند 3.2 (2026-09-05). القاعدة الحاكمة: السؤال يُبنى حصراً مما هو موثّق في
  // الصفحة نفسها (المتن + بنود practical الموثّقة التي تُصيَّر في بطاقة الزيارة).
  // الحارس يقرأ faq من ترويسة المصدر ويفحص كل صفحة معلم في كل لغة له:
  //   (أ) FAQPage المنشور يطابق حرفياً بنود اللغة (وجوداً وترتيباً ونصاً)، ولا
  //       FAQPage لصفحة بلا بند بلغتها — البوابة q_xx/a_xx كما في بطاقة الزيارة؛
  //   (ب) القسم المرئي يحمل عدد البنود نفسه (قوقل تشترط ظهور المحتوى المنظَّم)؛
  //   (ج) **كل رقم** في سؤال أو جواب (موعد، رسم، عدد، سنة) يرد في متن الصفحة
  //       أو بطاقتها بحدود رقمية — فلا يتسرّب موعد أو رسم من بند غير موثّق
  //       (لا يُصيَّر) ولا من خارج الصفحة. المطابقة على «8» لا تقبل «18».
  // القراءة من المصدر بصيغة محدَّدة (سلاسل مزدوجة التنصيص بهروب JSON) — سطرٌ
  // خارجها يُفشل الفحص بدل أن يتخطّاه، وحارس إيجابي ≥10 معالم بأسئلة.
  {
    const parseLd = (html) => {
      const out = [];
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try { const j = JSON.parse(m[1]); out.push(...(Array.isArray(j) ? j : [j])); } catch { /* يُمسكه الفحص أدناه */ }
      }
      return out;
    };
    const problems = [];
    const expected = [];
    for (const f of (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const block = head.match(/^faq:[ \t]*\r?\n((?:[ \t]+\S[^\r\n]*(?:\r?\n|$))+)/m)?.[1];
      if (!block) continue;
      const items = [];
      for (const raw of block.split(/\r?\n/)) {
        if (!raw.trim()) continue;
        const m = raw.match(/^[ \t]+(-[ \t]+)?([qa])(_en|_zh|_de|_ru|_ur|_tr|_fr)?:[ \t]*(".*")[ \t]*$/);
        if (!m) { problems.push(`${f}: سطر faq خارج الصيغة المحدَّدة — ${raw.trim().slice(0, 40)}`); continue; }
        if (m[1]) items.push({});
        if (!items.length) { problems.push(`${f}: حقل faq قبل أول بند`); continue; }
        let val;
        try { val = JSON.parse(m[4]); } catch { problems.push(`${f}: قيمة faq غير قابلة للتحليل — ${raw.trim().slice(0, 40)}`); continue; }
        items.at(-1)[m[2] + (m[3] ?? '')] = val;
      }
      if (items.some((it) => !it.q || !it.a)) problems.push(`${f}: بند faq بلا q أو a بالعربية`);
      expected.push({
        f, items,
        slugEn: fmField(head, 'slug_en'),
        slugAr: fmField(head, 'slug_ar'),
        hasZh: /^title_zh:/m.test(head), hasDe: /^title_de:/m.test(head), hasRu: /^title_ru:/m.test(head), hasUr: /^title_ur:/m.test(head),
        // fr: the page gate is body_fr (attractionPagesBy('body_fr')), not title_fr
        hasFr: /^body_fr:/m.test(head),
      });
    }
    let pagesChecked = 0, questions = 0;
    for (const e of expected) {
      const pages = [
        ['', path.join(DIST, AR_ATTRACTIONS_DIR, e.slugAr, 'index.html')],
        ['_en', path.join(DIST, 'en', 'attractions', e.slugEn, 'index.html')],
        ...(e.hasZh ? [['_zh', path.join(DIST, 'zh', 'attractions', e.slugEn, 'index.html')]] : []),
        ...(e.hasDe ? [['_de', path.join(DIST, 'de', 'attractions', e.slugEn, 'index.html')]] : []),
        ...(e.hasRu ? [['_ru', path.join(DIST, 'ru', 'attractions', e.slugEn, 'index.html')]] : []),
        ...(e.hasUr ? [['_ur', path.join(DIST, 'ur', 'attractions', e.slugEn, 'index.html')]] : []),
        ...(e.hasFr ? [['_fr', path.join(DIST, 'fr', 'attractions', e.slugEn, 'index.html')]] : []),
      ];
      for (const [sfx, p] of pages) {
        const want = e.items.filter((it) => it['q' + sfx] && it['a' + sfx]).map((it) => ({ q: it['q' + sfx], a: it['a' + sfx] }));
        let html;
        try { html = await readText(p); } catch { problems.push(`${e.f}: صفحة مفقودة ${path.relative(DIST, p)}`); continue; }
        const rel = path.relative(DIST, p);
        pagesChecked++;
        const nodes = parseLd(html).filter((n) => n['@type'] === 'FAQPage');
        const visible = (html.match(/<details\b[^>]*\bclass="faq-item"/g) ?? []).length;
        if (!want.length) {
          if (nodes.length) problems.push(`${rel}: FAQPage منشور بلا بند بلغته في المصدر`);
          if (visible) problems.push(`${rel}: قسم أسئلة مرئي بلا بند بلغته في المصدر`);
          continue;
        }
        if (nodes.length !== 1) { problems.push(`${rel}: ${nodes.length} عقدة FAQPage والمتوقع واحدة`); continue; }
        const got = (nodes[0].mainEntity ?? []).map((m) => ({ q: m.name, a: m.acceptedAnswer?.text }));
        if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${rel}: FAQPage المنشور لا يطابق المصدر`);
        if (visible !== want.length) problems.push(`${rel}: القسم المرئي ${visible} بنداً والسكيما ${want.length}`);
        questions += want.length;
        // (ج) الأرقام: مصدرها المتن (<article class="prose">) وبطاقة الزيارة (<aside>) وحدهما
        const prose = html.match(/<article\b[^>]*\bclass="prose"[^>]*>[\s\S]*?<\/article>/)?.[0] ?? '';
        const aside = html.match(/<aside\b[^>]*\bclass="att-aside"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
        if (!prose || !aside) { problems.push(`${rel}: تعذّر عزل المتن أو بطاقة الزيارة لفحص الأرقام`); continue; }
        const srcText = stripTags(prose + ' ' + aside, ' ');
        for (const it of want) {
          for (const num of (it.q + ' ' + it.a).match(/\d+(?:[:.,]\d+)*/g) ?? []) {
            // الحدود رقمية لا ترقيمية: «2018.» آخر الجملة رقمٌ صحيح، أما «18» فلا تُقبل لـ«8»،
            // و«8:00» لا تُقبل لـ«8» (الصيغة في السؤال تطابق صيغة البطاقة حرفياً)
            if (!numInText(srcText, num))
              problems.push(`${rel}: الرقم «${num}» في السؤال «${it.q.slice(0, 30)}…» لا يرد في متن الصفحة ولا بطاقتها`);
          }
        }
      }
    }
    if (expected.length < 10) fail('C21', `الحارس صار فارغاً: ${expected.length} معلماً يحمل faq — المتوقع ≥10`);
    else if (problems.length) fail('C21', `أسئلة المعالم: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C21', `أسئلة شائعة في ${expected.length} معلماً (${pagesChecked} صفحة، ${questions} سؤالاً منشوراً) — FAQPage والقسم المرئي يطابقان المصدر، وكل رقم فيها من متن الصفحة أو بطاقتها`);
  }

  // ── C22: سلامة اللغة في النسخ الصينية والألمانية والروسية والأوردية (الخطوة 5 من خطة التفاعل العالمي) ──
  // كل صفحة zh/de/ru/ur **معلَنة** (تحمل hreflang) يجب أن يبقى نصّها غير المترجم دون 20%:
  // المقياس = كتل نصّ من كلمتين لاتينيتين فأكثر مطابقة حرفياً لكتلة في النظيرة
  // الإنجليزية، مقسومة على كل كتل الصفحة من كلمتين فأكثر بأي كتابة — بعد استثناء
  // أسماء الأعلام من المصدر (title/title_en/name_en/area_en/kicker_en تبقى لاتينية
  // في الألمانية عمداً) والعلامة والأرقام. والصفحات في src/i18n/unlisted.ts: بلا
  // hreflang وخارج sitemap ولا يشير إليها hreflang من أي صفحة، وnoindex متى وُسمت.
  {
    const THRESHOLD = 20;
    const unlistedSrc = await readText(path.join(ROOT, 'src/i18n/unlisted.ts'));
    const unlisted = [...unlistedSrc.matchAll(/\{\s*path:\s*'([^']+)',\s*noindex:\s*(true|false)/g)].map((m) => ({ path: m[1], noindex: m[2] === 'true' }));
    // الفاصل بلغة الصفحة (titleSep): «–» للألمانية و«|» للفرنسية و«—» لغيرهما
    const COPYRIGHT_LINE = /^© \d{4} Visit Al-Ahsa [–—|] visit-alahsa\.com$/;
    const names = new Set(['Visit Al-Ahsa', 'Al-Ahsa', 'VISIT AL-AHSA', 'visit-alahsa.com', 'Ctrl K', 'Esc']);
    for (const dir of ['src/content/attractions', 'src/content/dining', 'src/content/stay']) {
      for (const f of (await readdir(path.join(ROOT, dir))).filter((n) => n.endsWith('.md'))) {
        const head = (await readText(path.join(ROOT, dir, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
        for (const k of ['title', 'title_en', 'name_en', 'area_en', 'kicker_en']) {
          const m = head.match(new RegExp(`^${k}:\\s*"?([^"\\r\\n]+?)"?\\s*$`, 'm'));
          if (m) names.add(m[1].trim());
        }
      }
    }
    // إسناد صور مكوّنات اليونسكو أعلام لاتينية بالعمد (أصحاب الحقوق والرخص واسم المصدر الفضائي) لا نصّ متراجَع إليه
    for (const m of (await readText(path.join(ROOT, 'src/data/unesco-components.ts'))).matchAll(/\b(?:holder|license): '([^']+)'/g)) names.add(m[1]);
    names.add('EOX Sentinel-2 cloudless ↗');
    // قسم الحياة الفطرية في صفحة بحيرة الأصفر: الأسماء العلمية وأصحاب الصور والرخص والاستشهادات المرجعية لاتينية
    // بالعمد في كل اللغات (أعلام واستشهادات لا نصّ متراجَع إليه). صاحب الصورة يُرسم متبوعاً بالفاصل « ·» في العقدة نفسها.
    for (const m of (await readText(path.join(ROOT, 'src/data/asfar-wildlife.ts'))).matchAll(/\b(sci|holder|license|cite): '([^']+)'/g)) {
      names.add(m[2]);
      if (m[1] === 'holder') names.add(`${m[2]} ·`);
    }
    const chunksOf = (html) => {
      let body = stripUntilStable(html, /<head\b[^>]*>[\s\S]*?<\/head\b[^>]*>/gi);
      body = stripUntilStable(body, /<script\b[^>]*>[\s\S]*?<\/script\b[^>]*>/gi);
      body = stripUntilStable(body, /<style\b[^>]*>[\s\S]*?<\/style\b[^>]*>/gi);
      body = stripUntilStable(body, /<!--[\s\S]*?--!?>/g);
      // كتل اقتراح اللغة (LangSuggest: <div class="ls-opt" lang="de|tr|…">) نصٌّ بلغات **أخرى** بالبناء — كل كتلة
      // موسومة بلغتها ومخفية حتى يطابقها متصفح الزائر — فليست نصّاً إنجليزياً متراجَعاً إليه. كانت تُعدّ كذلك حيث
      // كانت لاتينية (الألمانية ثم التركية)، فتجاوز /zh/trails/ القصير (19 كتلة) العتبة بخيار التركية وحده
      // (2026-10-31). لا div متداخل داخلها، فأول </div> يغلقها.
      body = stripUntilStable(body, /<div class="ls-opt"[^>]*>[\s\S]*?<\/div>/g);
      const attrs = [...body.matchAll(/(?:alt|aria-label|placeholder)="([^"]{3,})"/g)].map((m) => m[1]);
      return [...stripTags(body, '\n').split(/\n+/), ...attrs]
        // «&» والفاصلة العليا تُفكّان قبل إسقاط بقية الكيانات: الاسم «Al-Koot Heritage Hotel &amp; Restaurant»
        // أو «Bayt Al-Bay&#39;ah» كان يصير «… Hotel Restaurant» فلا يطابق مجموعة الأسماء المستثناة (POL-DE-55).
        // تمريرةٌ واحدة: فكّ «&amp;» قبل غيره يفكّ «&amp;lt;» مرتين (CodeQL js/double-escaping)
        .map((t) => t.replace(/&[a-z]+;|&#x?[\da-f]+;/gi, (e) => { if (e === '&amp;') return '&'; return /^&(#39|#x27|apos);$/i.test(e) ? "'" : ' '; }).replace(/\s+/g, ' ').trim())
        // سطر الحقوق في التذييل اسم علامة وسنة ونطاق فقط — لا نصّ قابل للترجمة — فيُستثنى كالأسماء.
        .filter((t) => t.split(' ').length >= 2 && !/^[\d\s.,:%+\-–—/·]+$/.test(t) && !names.has(t) && !COPYRIGHT_LINE.test(t));
    };
    const smXml = existsSync(smPath) ? await readText(smPath) : '';
    const problems = [];
    const worst = {};
    let advertised = 0;
    for (const lang of ['zh', 'de', 'ru', 'ur', 'tr', 'fr']) {
      worst[lang] = { pct: 0, page: '' };
      for (const fp of await listHtml(path.join(DIST, lang))) {
        const html = await readText(fp);
        // فواصل المسار تُوحَّد على «/»: على ويندوز كان المسار «/ur\attractions\» فلا يطابق مدخل
        // unlisted.ts ولا صفّ sitemap، فيسقط فرع غير المعلَنة محلياً ويعمل على CI وحده.
        const pagePath = '/' + path.relative(DIST, fp).split(path.sep).join('/').replace(/index\.html$/, '');
        const isUnlisted = unlisted.some((u) => u.path === pagePath);
        const hasHreflang = /<link rel="alternate" hreflang=/.test(html);
        const noindex = /<meta name="robots" content="noindex/.test(html);
        if (isUnlisted) {
          if (hasHreflang) problems.push(`${pagePath}: غير معلَنة لكنها تحمل hreflang`);
          if (smXml.includes(`<loc>https://visit-alahsa.com${pagePath}</loc>`)) problems.push(`${pagePath}: غير معلَنة داخل sitemap`);
          const flag = unlisted.find((u) => u.path === pagePath).noindex;
          if (flag && !noindex) problems.push(`${pagePath}: موسومة noindex في unlisted.ts وليست كذلك`);
          continue;
        }
        if (!hasHreflang || noindex) continue; // غير معلَنة أصلاً (رحلتي، الرقيقة…)
        const enHref = html.match(/hreflang="en" href="https:\/\/visit-alahsa\.com([^"]+)"/)?.[1];
        if (!enHref) { problems.push(`${pagePath}: معلَنة بلا نظير إنجليزي`); continue; }
        const enFile = path.join(DIST, decodeURIComponent(enHref), 'index.html');
        if (!existsSync(enFile)) { problems.push(`${pagePath}: النظير الإنجليزي ${enHref} غير مبني`); continue; }
        const en = new Set(chunksOf(await readText(enFile)).filter((t) => /[A-Za-z]{2,}/.test(t)));
        const all = chunksOf(html);
        const same = all.filter((t) => /[A-Za-z]{2,}/.test(t) && en.has(t));
        const pct = all.length ? Math.round((100 * same.length) / all.length) : 0;
        advertised++;
        if (pct > worst[lang].pct) worst[lang] = { pct, page: pagePath };
        if (pct > THRESHOLD) problems.push(`${pagePath}: ${pct}% من كتل النصّ إنجليزية (${same.length}/${all.length}) — مثال: «${same[0]?.slice(0, 40)}»`);
      }
    }
    // لا صفحة معلَنة تشير بـhreflang إلى صفحة غير معلَنة
    for (const fp of await listHtml(DIST)) {
      const html = await readText(fp);
      for (const u of unlisted) {
        if (html.includes(`hreflang="${u.path.split('/')[1]}" href="https://visit-alahsa.com${u.path}"`)) problems.push(`${path.relative(DIST, fp)}: hreflang يشير إلى غير المعلَنة ${u.path}`);
      }
    }
    const summary = ['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => `${l} ≤ ${worst[l].pct}% (${worst[l].page || '—'})`).join(' · ');
    if (advertised < 50) fail('C22', `الحارس صار فارغاً: ${advertised} صفحة معلَنة مفحوصة — المتوقع ≥50`);
    else if (problems.length) fail('C22', `سلامة اللغة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C22', `${advertised} صفحة zh/de/ru/ur/tr/fr معلَنة كلها دون ${THRESHOLD}% إنجليزية (الأعلى: ${summary})؛ و${unlisted.length} صفحة غير معلَنة بلا hreflang وخارج sitemap`);
  }

  // ── C23: عتبة نشر المعالم وبطاقات المشاركة بلغة الصفحة (الخطوة 4 من خطة التفاعل العالمي) ──
  // (أ) صفحة المعلم الرقيقة (المتن + الأسئلة الشائعة دون 40 كلمة بالعربية أو
  //     الإنجليزية — القاعدة في src/lib/publish.ts) تبقى مبنية للزائر لكنها
  //     noindex بلا hreflang وخارج sitemap في كل لغاتها؛ وغير الرقيقة مفهرسة
  //     وداخل الخريطة. الحكم على ما يراه الزاحف في dist لا على المصدر.
  // (ب) كل صفحة قابلة للفهرسة تحمل og:image بلغتها: صورة محتوى، أو الافتراضية
  //     بلغة الصفحة (og-default.png للعربية وog-default-{lang}.png لغيرها) — لا
  //     بطاقة عربية لصفحة أجنبية. والملفات الستة موجودة في dist.
  // صفحات /ur/ خارج (أ) ما دامت في src/i18n/unlisted.ts: غير المعلَنة بلا hreflang وخارج الخريطة
  // بحكم C22 لا رقّةً، فشرط «غير الرقيقة معلَنة» لا يصدق عليها حتى تخرج من القائمة.
  {
    const THIN = 40;
    const wc = (t) => t.trim().split(/\s+/).filter(Boolean).length;
    const sectionText = (html, re) => { const m = html.match(re); return m ? stripTags(m[1], ' ') : ''; };
    // فقرة الإجابة (الخطوة 8) مركّبة من المتن نفسه فلا تُحسب — وإلا رفعت صفحةً رقيقة فوق العتبة بلا مصدر
    const contentWords = (raw) => {
      const html = raw.replace(/<p class="answer"[^>]*>[\s\S]*?<\/p>/, '');
      return wc(sectionText(html, /<article class="prose"[^>]*>([\s\S]*?)<\/article>/)) +
        wc(sectionText(html, /<section class="container att-faq"[^>]*>([\s\S]*?)<\/section>/));
    };
    const smXml = existsSync(smPath) ? await readText(smPath) : '';
    const inSitemap = (p) => smXml.includes(`<loc>https://visit-alahsa.com${encodeURI(p)}</loc>`);
    const problems = [];
    let thinCount = 0, checked = 0;
    const thinSlugs = [];
    for (const f of (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      if (!slugAr || !slugEn) { problems.push(`${f}: بلا slug`); continue; }
      const pages = [
        ['ar', `/${AR_ATTRACTIONS_DIR}/${slugAr}/`],
        ['en', `/en/attractions/${slugEn}/`],
        ...['zh', 'de', 'ru'].map((l) => [l, `/${l}/attractions/${slugEn}/`]),
      ].map(([l, p]) => [l, p, path.join(DIST, decodeURIComponent(p), 'index.html')]).filter(([, , fp]) => existsSync(fp));
      const htmlBy = Object.fromEntries(await Promise.all(pages.map(async ([l, , fp]) => [l, await readText(fp)])));
      if (!htmlBy.ar || !htmlBy.en) { problems.push(`${f}: صفحة عربية أو إنجليزية غير مبنية`); continue; }
      const thin = contentWords(htmlBy.ar) < THIN || contentWords(htmlBy.en) < THIN;
      if (thin) { thinCount++; thinSlugs.push(slugEn); }
      for (const [l, p] of pages) {
        checked++;
        const html = htmlBy[l];
        const noindex = /<meta name="robots" content="noindex/.test(html);
        const hasHreflang = /<link rel="alternate" hreflang=/.test(html);
        if (thin && !noindex) problems.push(`${p}: رقيقة (${contentWords(htmlBy.ar)}/${contentWords(htmlBy.en)} كلمة) بلا noindex`);
        if (!thin && noindex) problems.push(`${p}: noindex وهي فوق العتبة`);
        if (thin && hasHreflang) problems.push(`${p}: hreflang على صفحة رقيقة`);
        if (!thin && !hasHreflang) problems.push(`${p}: بلا hreflang`);
        if (thin && inSitemap(p)) problems.push(`${p}: رقيقة داخل sitemap`);
        if (!thin && !inSitemap(p)) problems.push(`${p}: غائبة عن sitemap`);
      }
    }
    // (ب) بطاقات المشاركة
    const ogFiles = ['og-default.png', 'og-default-en.png', 'og-default-zh.png', 'og-default-de.png', 'og-default-ru.png', 'og-default-ur.png', 'og-default-tr.png', 'og-default-fr.png'];
    for (const o of ogFiles) if (!existsSync(path.join(DIST, o))) problems.push(`${o} غير موجودة في dist`);
    let ogChecked = 0, ogDefault = 0;
    for (const fp of await listHtml(DIST)) {
      const html = await readText(fp);
      if (/<meta name="robots" content="noindex/.test(html)) continue;
      const lang = (html.match(/<html lang="([^"]+)"/)?.[1] ?? 'ar').split('-')[0];
      const og = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? '';
      if (!og) { problems.push(`${path.relative(DIST, fp)}: بلا og:image`); continue; }
      ogChecked++;
      const m = og.match(/\/og-default(?:-([a-z]{2}))?\.png$/);
      if (m) {
        ogDefault++;
        const imgLang = m[1] ?? 'ar';
        if (imgLang !== lang) problems.push(`${path.relative(DIST, fp)}: og:image بلغة ${imgLang} على صفحة ${lang}`);
      }
    }
    if (checked < 100) fail('C23', `الحارس صار فارغاً: ${checked} صفحة معلم مفحوصة — المتوقع ≥100`);
    else if (problems.length) fail('C23', `عتبة النشر/بطاقات المشاركة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C23', `${thinCount} معالم رقيقة (${thinSlugs.join('، ')}) noindex وخارج sitemap في ${checked} صفحة معلم؛ و${ogChecked} صفحة مفهرسة كلها بصورة OG بلغتها (${ogDefault} منها بالافتراضية)`);
  }

  // ── C24: الجداول والمواعيد المبنيَنة (الخطوة 8 من خطة التفاعل العالمي) ──
  // (أ) كل رقم في خلية جدول `data-table` وارد حرفياً في مصدر الجدول نفسه: بنود practical
  //     في ملفات المعالم، أو src/data/events.ts، أو src/data/fruits.ts — فلا يدخل الجداول
  //     رقم من خارج مصادر الحقيقة، ولا يتقادم جدول عن بطاقته. والجداول الثلاثة مطلوبة
  //     بالعربية والإنجليزية وبصفوف لا تقل عن عتبة (وإلا صار الحارس فارغاً بصمت).
  // (ب) openingHoursSpecification وisAccessibleForFree/offers في JSON-LD صفحات المعلم
  //     لا تظهر إلا حيث يحمل مصدر المعلم hoursSpec/fee، وتظهر في كل لغاته حيث يحملهما،
  //     وساعاتها ومبالغها واردة في المصدر حرفياً. وكل كتلة ld+json في dist تُحلَّل JSON.
  {
    const problems = [];
    const numsOf = (t) => t.match(/\d+(?:[.:]\d+)?/g) ?? [];
    // تمريرةٌ واحدة: فكّ «&amp;» أولاً يفكّ «&amp;quot;» مرتين (CodeQL js/double-escaping)
    const DEC = { '&amp;': '&', '&#39;': "'", '&quot;': '"', '&nbsp;': ' ' };
    const decode = (t) => t.replace(/&(?:amp|#39|quot|nbsp);/g, (e) => DEC[e]);
    const attrFiles = (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'));
    const heads = {};
    for (const f of attrFiles) heads[f] = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const SOURCES = {
      practical: Object.values(heads).map((h) => h.match(/^practical:\n([\s\S]*?)(?=^\S)/m)?.[1] ?? '').join('\n'),
      events: await readText(path.join(ROOT, 'src/data/events.ts')),
      fruits: await readText(path.join(ROOT, 'src/data/fruits.ts')),
    };
    const MIN_ROWS = { practical: 15, events: 8, fruits: 12 };
    const seen = {};
    const LD = new Map();
    let tables = 0, cells = 0, ldCount = 0;
    for (const fp of await listHtml(DIST)) {
      const html = await readText(fp);
      const rel = path.relative(DIST, fp);
      const lang = (html.match(/<html lang="([^"]+)"/)?.[1] ?? 'ar').split('-')[0];
      for (const m of html.matchAll(/<table class="va-table" data-table="([^"]+)">([\s\S]*?)<\/table>/g)) {
        const [, id, body] = m;
        const src = SOURCES[id];
        if (!src) { problems.push(`${rel}: جدول ${id} بلا مصدر معروف`); continue; }
        tables++;
        (seen[id] ??= new Set()).add(lang);
        const rows = (body.match(/<tbody>([\s\S]*)<\/tbody>/)?.[1].match(/<tr>/g) ?? []).length;
        if (rows < MIN_ROWS[id]) problems.push(`${rel}: جدول ${id} بـ${rows} صفوف — المتوقع ≥${MIN_ROWS[id]}`);
        for (const c of body.matchAll(/<(?:td|th scope="row")[^>]*>([\s\S]*?)<\/(?:td|th)>/g)) {
          cells++;
          const text = decode(stripTags(c[1], ' ')).trim();
          for (const n of numsOf(text)) if (!src.includes(n)) problems.push(`${rel}: الرقم ${n} في جدول ${id} («${text.slice(0, 30)}») غير وارد في مصدره`);
        }
      }
      const objs = [];
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try {
          const j = JSON.parse(m[1]);
          for (const o of Array.isArray(j) ? j : [j]) objs.push(...(Array.isArray(o?.['@graph']) ? o['@graph'] : [o]));
          ldCount++;
        } catch { problems.push(`${rel}: كتلة ld+json غير صالحة`); }
      }
      LD.set(fp, objs);
    }
    for (const id of Object.keys(SOURCES)) for (const l of ['ar', 'en']) if (!seen[id]?.has(l)) problems.push(`جدول ${id} غائب عن النسخة ${l}`);

    // (ب) المواعيد والرسوم المبنيَنة
    let hoursPages = 0, feePages = 0, attrPages = 0;
    for (const f of attrFiles) {
      const head = heads[f];
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      if (!slugAr || !slugEn) continue; // يبلّغ عنه C23
      const hoursSrc = head.match(/^hoursSpec:\n([\s\S]*?)(?=^\S)/m)?.[1];
      const feeSrc = head.match(/^fee:.*$/m)?.[0];
      const pages = [`/${AR_ATTRACTIONS_DIR}/${slugAr}/`, `/en/attractions/${slugEn}/`, ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => `/${l}/attractions/${slugEn}/`)]
        .map((p) => [p, path.join(DIST, decodeURIComponent(p), 'index.html')]).filter(([, fp]) => existsSync(fp));
      for (const [p, fp] of pages) {
        attrPages++;
        const objs = LD.get(fp) ?? [];
        const place = objs.find((o) => o?.['@type'] === 'TouristAttraction');
        if (!place) { problems.push(`${p}: بلا TouristAttraction في JSON-LD`); continue; }
        const ohs = place.openingHoursSpecification;
        if (hoursSrc && !(Array.isArray(ohs) && ohs.length)) problems.push(`${p}: المصدر يحمل hoursSpec والسكيما بلا openingHoursSpecification`);
        if (!hoursSrc && ohs) problems.push(`${p}: openingHoursSpecification بلا hoursSpec في المصدر`);
        if (hoursSrc && Array.isArray(ohs)) {
          hoursPages++;
          for (const h of ohs) {
            if (h?.['@type'] !== 'OpeningHoursSpecification') problems.push(`${p}: نوع مواعيد غير متوقع`);
            for (const k of ['opens', 'closes']) if (typeof h?.[k] !== 'string' || !hoursSrc.includes(`"${h[k]}"`)) problems.push(`${p}: ${k}=${h?.[k]} غير وارد في hoursSpec`);
            const days = Array.isArray(h?.dayOfWeek) ? h.dayOfWeek : [h?.dayOfWeek];
            if (!days.length || !days.every((d) => /^https:\/\/schema\.org\/(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day$/.test(d))) problems.push(`${p}: dayOfWeek غير صالح`);
          }
        }
        const hasFee = 'isAccessibleForFree' in place;
        if (feeSrc && !hasFee) problems.push(`${p}: المصدر يحمل fee والسكيما بلا isAccessibleForFree`);
        if (!feeSrc && (hasFee || place.offers)) problems.push(`${p}: isAccessibleForFree/offers بلا fee في المصدر`);
        if (feeSrc && hasFee) {
          feePages++;
          const free = /free:\s*true/.test(feeSrc);
          if (place.isAccessibleForFree !== free) problems.push(`${p}: isAccessibleForFree=${place.isAccessibleForFree} يخالف المصدر`);
          if (free && place.offers) problems.push(`${p}: offers على معلم مجاني`);
          if (!free) {
            const o = place.offers;
            const nums = [o?.price, o?.priceSpecification?.minPrice, o?.priceSpecification?.maxPrice].filter((v) => v !== undefined);
            if (o?.['@type'] !== 'Offer' || !nums.length) problems.push(`${p}: رسم مدفوع بلا Offer صالح`);
            for (const n of nums) if (!numInText(feeSrc, String(n))) problems.push(`${p}: المبلغ ${n} غير وارد في fee`);
          }
        }
      }
    }
    // (ج) فقرة الإجابة (answer/answer_en): تُنشر حرفياً أول المتن وفي وصف الصفحة بالعربية
    //     والإنجليزية فقط، بين 35 و45 كلمة، وكل رقم فيها وارد في بقية المتن أو بطاقة الزيارة
    //     (المتن دون الفقرة نفسها) — ولا فقرة لصفحة بلا answer في مصدرها.
    //     وصف الصفحة: حيث يحمل المصدر description/description_en (ar/en) فالوصف المنشور = المصدر حرفياً،
    //     بين 120 و158 نقطة ترميز، كل جملة منه جزء حرفي من فقرة الإجابة إن وُجدت وإلا من نصّ
    //     الملخص (.ah-sum) والمتن المنشور (.prose، بعد حذف فقرة الإجابة) — وهو الحاسم لمتن الصفحة العربي
    //     الذي لا يراه مخطط المحتوى (المخطط يفحص answer والملخص والمتن الإنجليزي فقط)؛ وكل رقم فيه وارد
    //     في متن الصفحة أو بطاقتها. بلا description تبقى القاعدة السابقة (الوصف = فقرة الإجابة).
    const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wc = (t) => t.trim().split(/\s+/).filter(Boolean).length;
    const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    let answerPages = 0;
    let descPages = 0;
    let editionPages = 0;
    const squash = (t) => t.replace(/\s+/g, ' ').trim();
    // Dated event editions held at an attraction (EVENT_META venue = attraction file id, with endISO): after
    // endISO (Saudi day, as editionOver in src/data/events.ts) the page must carry no answer paragraph, the
    // offSeasonDescription pair as its meta description and not the hand-written seoTitle; before it, the
    // answer, description and seoTitle as written. The check day is the Riyadh day at check time.
    const evMeta = parseEventsSource(SOURCES.events).meta;
    if (!evMeta) problems.push('EVENT_META غير مقروء ثابتاً — تعذّر ربط المعالم بنسخ فعالياتها المؤرَّخة');
    const checkDay = riyadhDay();
    const kbPath = path.join(DIST, 'data', 'advisor-kb.json');
    const kbEntries = existsSync(kbPath) ? (JSON.parse(await readText(kbPath)).entries ?? []) : undefined;
    let kbEditionCards = 0, offSeasonPrePages = 0;
    // Sentences of a page description: literal parts of the published summary (.ah-sum) and body (.prose
    // without the answer paragraph), numbers from the body or the visit card, length 120-158.
    const descFromPage = (p, html, d, what) => {
      const out = [];
      const dLen = [...d].length;
      if (dLen < 120 || dLen > 158) out.push(`${p}: ${what} ${dLen} نقطة ترميز — المطلوب 120–158`);
      const prose = (html.match(/<article\b[^>]*\bclass="prose"[^>]*>[\s\S]*?<\/article>/)?.[0] ?? '').replace(/<p class="answer"[^>]*>[\s\S]*?<\/p>/, '');
      const aside = html.match(/<aside\b[^>]*\bclass="att-aside"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
      const ahSum = unesc(stripTags(html.match(/<p class="ah-sum"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '', ' '));
      if (!prose || !aside || !ahSum) { out.push(`${p}: تعذّر عزل الملخص أو المتن أو بطاقة الزيارة لفحص ${what}`); return out; }
      const hay = squash(`${ahSum} ${unesc(stripTags(prose, ' '))}`);
      for (const x of d.split(/[.؟!?。]/).map((y) => squash(y)).filter(Boolean)) if (!hay.includes(x)) out.push(`${p}: جملة من ${what} ليست جزءاً حرفياً من الملخص والمتن المنشورين: «${x.slice(0, 40)}»`);
      const numText = stripTags(prose + ' ' + aside, ' ');
      for (const num of d.match(/\d+(?:[:.,]\d+)*/g) ?? []) if (!numInText(numText, num)) out.push(`${p}: الرقم «${num}» في ${what} لا يرد في متن الصفحة ولا بطاقتها`);
      return out;
    };
    for (const f of attrFiles) {
      const head = heads[f];
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      if (!slugAr || !slugEn) continue;
      // ru (answer_ru / description_ru / seoTitle_ru, ru-translation-pipeline): read the same way and held to the
      // same rules on the ru page; each only beside its ar/en pair (also enforced by the content schema).
      // de (answer_de / description_de / seoTitle_de, de-translation-pipeline): the same rules as ru, on the de page.
      let src = { ar: head.match(/^answer:\s*"(.*)"\s*$/m)?.[1], en: head.match(/^answer_en:\s*"(.*)"\s*$/m)?.[1], ru: head.match(/^answer_ru:\s*"(.*)"\s*$/m)?.[1], de: head.match(/^answer_de:\s*"(.*)"\s*$/m)?.[1], fr: head.match(/^answer_fr:\s*"(.*)"\s*$/m)?.[1] };
      if (Boolean(src.ar) !== Boolean(src.en)) problems.push(`${f}: answer بلغة واحدة`);
      if (src.ru && !src.en) problems.push(`${f}: answer_ru بلا answer/answer_en`);
      if (src.de && !src.en) problems.push(`${f}: answer_de بلا answer/answer_en`);
      if (src.fr && !src.en) problems.push(`${f}: answer_fr بلا answer/answer_en`);
      let dsrc = { ar: head.match(/^description:\s*"(.*)"\s*$/m)?.[1], en: head.match(/^description_en:\s*"(.*)"\s*$/m)?.[1], ru: head.match(/^description_ru:\s*"(.*)"\s*$/m)?.[1], de: head.match(/^description_de:\s*"(.*)"\s*$/m)?.[1], fr: head.match(/^description_fr:\s*"(.*)"\s*$/m)?.[1] };
      if (Boolean(dsrc.ar) !== Boolean(dsrc.en)) problems.push(`${f}: description بلغة واحدة`);
      if (dsrc.ru && !dsrc.en) problems.push(`${f}: description_ru بلا description/description_en`);
      if (dsrc.de && !dsrc.en) problems.push(`${f}: description_de بلا description/description_en`);
      if (dsrc.fr && !dsrc.en) problems.push(`${f}: description_fr بلا description/description_en`);
      // fr (answer_fr / description_fr / seoTitle_fr / offSeasonDescription_fr, fr line): the same rules on the fr page
      const osrc = { ar: head.match(/^offSeasonDescription:\s*"(.*)"\s*$/m)?.[1], en: head.match(/^offSeasonDescription_en:\s*"(.*)"\s*$/m)?.[1], fr: head.match(/^offSeasonDescription_fr:\s*"(.*)"\s*$/m)?.[1] };
      if (Boolean(osrc.ar) !== Boolean(osrc.en)) problems.push(`${f}: offSeasonDescription بلغة واحدة`);
      if (osrc.fr && !osrc.en) problems.push(`${f}: offSeasonDescription_fr بلا offSeasonDescription/offSeasonDescription_en`);
      const tsrc = { ar: head.match(/^seoTitle:\s*"(.*)"\s*$/m)?.[1], en: head.match(/^seoTitle_en:\s*"(.*)"\s*$/m)?.[1], ru: head.match(/^seoTitle_ru:\s*"(.*)"\s*$/m)?.[1], de: head.match(/^seoTitle_de:\s*"(.*)"\s*$/m)?.[1], fr: head.match(/^seoTitle_fr:\s*"(.*)"\s*$/m)?.[1] };
      const fileId = f.replace(/\.md$/, '');
      const dated = Object.entries(evMeta ?? {}).filter(([, m]) => m?.venue === fileId && typeof m?.endISO === 'string');
      if (dated.length > 1) problems.push(`${f}: ${dated.length} نسخ فعاليات مؤرَّخة في المعلم نفسه (${dated.map(([id]) => id).join('، ')})`);
      const edition = dated[0];
      if (edition && (src.ar || dsrc.ar || tsrc.ar || tsrc.en) && !osrc.ar) problems.push(`${f}: تقام فيه نسخة ${edition[0]} المؤرَّخة (حتى ${edition[1].endISO}) بلا offSeasonDescription لما بعدها`);
      if (!edition && osrc.ar) problems.push(`${f}: offSeasonDescription بلا نسخة فعالية مؤرَّخة في المعلم (venue + endISO في EVENT_META)`);
      const over = Boolean(edition) && checkDay > edition[1].endISO;
      const answerSrc = src;
      // after the edition: no answer in any language; ru/de have no offSeason pair, so their pages fall back to the summary
      if (over) { src = { ar: undefined, en: undefined, ru: undefined, de: undefined, fr: undefined }; dsrc = osrc; }
      // Advisor knowledge card (dist/data/advisor-kb.json): carries the answer as its ar/en summary while the
      // edition runs, and no trace of it after endISO.
      if (edition && answerSrc.ar) {
        const card = kbEntries?.find((x) => x?.kind === 'attraction' && x?.id === fileId);
        if (!kbEntries) problems.push('dist/data/advisor-kb.json مفقود — تعذّر فحص بطاقات المعالم ذات النسخ المؤرَّخة');
        else if (!card) problems.push(`${f}: بلا بطاقة في advisor-kb.json`);
        else {
          kbEditionCards++;
          const cardText = JSON.stringify(card);
          for (const l of ['ar', 'en']) {
            const leaked = cardText.includes(JSON.stringify(answerSrc[l]).slice(1, -1));
            if (over && leaked) problems.push(`advisor-kb.json/${fileId}: انتهت نسخة ${edition[0]} (${edition[1].endISO}) والبطاقة ما زالت تحمل answer${l === 'ar' ? '' : '_en'}`);
            if (!over && card.summary?.[l] !== answerSrc[l]) problems.push(`advisor-kb.json/${fileId}: ملخّص ${l} لا يطابق answer في المصدر`);
          }
        }
      }
      for (const [l, p] of [['ar', `/${AR_ATTRACTIONS_DIR}/${slugAr}/`], ['en', `/en/attractions/${slugEn}/`], ['ru', `/ru/attractions/${slugEn}/`], ['de', `/de/attractions/${slugEn}/`], ['fr', `/fr/attractions/${slugEn}/`]]) {
        if (!edition || !tsrc[l]) continue;
        const fp = path.join(DIST, decodeURIComponent(p), 'index.html');
        if (!existsSync(fp)) continue;
        editionPages++;
        const pageTitle = unesc(readFileSync(fp, 'utf8').match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
        if (over && pageTitle.includes(tsrc[l])) problems.push(`${p}: انتهت نسخة ${edition[0]} (${edition[1].endISO}) والعنوان ما زال seoTitle الخاص بها`);
        if (!over && !pageTitle.startsWith(`${tsrc[l]} `)) problems.push(`${p}: العنوان المنشور لا يبدأ بـseoTitle في المصدر`);
      }
      const pages = [['ar', `/${AR_ATTRACTIONS_DIR}/${slugAr}/`], ['en', `/en/attractions/${slugEn}/`], ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => [l, `/${l}/attractions/${slugEn}/`])]
        .map(([l, p]) => [l, p, path.join(DIST, decodeURIComponent(p), 'index.html')]).filter(([, , fp]) => existsSync(fp));
      for (const [l, p, fp] of pages) {
        const html = await readText(fp);
        const found = [...html.matchAll(/<p class="answer"[^>]*>([\s\S]*?)<\/p>/g)].map((m) => unesc(stripTags(m[1], ' ')).trim());
        const want = l === 'ar' || l === 'en' || l === 'ru' || l === 'de' || l === 'fr' ? src[l] : undefined;
        const dWant = l === 'ar' || l === 'en' || l === 'ru' || l === 'de' || l === 'fr' ? dsrc[l] : undefined;
        if (dWant) {
          descPages++;
          const metaDesc = unesc(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
          if (metaDesc !== dWant) problems.push(`${p}: وصف الصفحة المنشور لا يطابق ${over ? 'offSeasonDescription' : 'description'} في المصدر`);
          const dLen = [...dWant].length;
          if (dLen < 120 || dLen > 158) problems.push(`${p}: وصف الصفحة ${dLen} نقطة ترميز — المطلوب 120–158`);
          const prose0 = (html.match(/<article\b[^>]*\bclass="prose"[^>]*>[\s\S]*?<\/article>/)?.[0] ?? '').replace(/<p class="answer"[^>]*>[\s\S]*?<\/p>/, '');
          const aside0 = html.match(/<aside\b[^>]*\bclass="att-aside"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
          const ahSum = unesc(stripTags(html.match(/<p class="ah-sum"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '', ' '));
          if (!prose0 || !aside0) { problems.push(`${p}: تعذّر عزل المتن أو بطاقة الزيارة لفحص الوصف`); }
          else {
            // مرجع الجمل: فقرة الإجابة إن وُجدت، وإلا الملخص + المتن
            const hay = squash(want ?? `${ahSum} ${unesc(stripTags(prose0, ' '))}`);
            for (const s of dWant.split(/[.؟!?。]/).map((x) => squash(x)).filter(Boolean)) if (!hay.includes(s)) problems.push(`${p}: جملة من الوصف ليست جزءاً حرفياً من ${want ? 'فقرة الإجابة' : 'الملخص والمتن'}: «${s.slice(0, 40)}»`);
            const dSrcText = stripTags(prose0 + ' ' + aside0, ' ');
            for (const num of dWant.match(/\d+(?:[:.,]\d+)*/g) ?? []) if (!numInText(dSrcText, num)) problems.push(`${p}: الرقم «${num}» في الوصف لا يرد في متن الصفحة ولا بطاقتها`);
          }
        }
        // Before endISO the offSeasonDescription pair is not published yet: its sentences are held to the published
        // summary and body now, so an invented one fails today rather than at the first build after endISO.
        if (!over && (l === 'ar' || l === 'en' || l === 'fr') && osrc[l]) { offSeasonPrePages++; problems.push(...descFromPage(p, html, osrc[l], 'offSeasonDescription')); }
        if (!want) { if (found.length) problems.push(`${p}: فقرة إجابة بلا answer بلغتها في المصدر`); continue; }
        answerPages++;
        if (found.length !== 1 || found[0] !== want) { problems.push(`${p}: فقرة الإجابة المنشورة لا تطابق المصدر`); continue; }
        const words = wc(want);
        const { min: wMin, max: wMax } = { ru: ANSWER_WORDS_RU, de: ANSWER_WORDS_DE, fr: ANSWER_WORDS_FR }[l] ?? { min: 35, max: 45 };
        if (words < wMin || words > wMax) problems.push(`${p}: فقرة الإجابة ${words} كلمة — المطلوب ${wMin}–${wMax}`);
        const desc = unesc(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
        // ru/de without description_ru/_de: the meta description is the published summary (DetailView), never the answer
        const ahSumD = unesc(stripTags(html.match(/<p class="ah-sum"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '', ' ')).trim();
        const sumDesc = l === 'ru' || l === 'de' || l === 'fr';
        if (!dWant && !sumDesc && desc !== want) problems.push(`${p}: وصف الصفحة ليس فقرة الإجابة`);
        if (!dWant && sumDesc && (!ahSumD || desc !== ahSumD)) problems.push(`${p}: وصف الصفحة ليس الملخص المنشور (لا description_${l})`);
        const prose = (html.match(/<article\b[^>]*\bclass="prose"[^>]*>[\s\S]*?<\/article>/)?.[0] ?? '').replace(/<p class="answer"[^>]*>[\s\S]*?<\/p>/, '');
        const aside = html.match(/<aside\b[^>]*\bclass="att-aside"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
        if (!prose || !aside) { problems.push(`${p}: تعذّر عزل المتن أو بطاقة الزيارة لفحص أرقام الإجابة`); continue; }
        const srcText = stripTags(prose + ' ' + aside, ' ');
        for (const num of want.match(/\d+(?:[:.,]\d+)*/g) ?? []) if (!numInText(srcText, num)) problems.push(`${p}: الرقم «${num}» في فقرة الإجابة لا يرد في متن الصفحة ولا بطاقتها`);
      }
    }

    // (د) صفحة مكوّنات اليونسكو بلغاتها الثماني: المكوّنات الاثنا عشر كلها من src/data/unesco-components.ts
    //     تعريفاً بلا روابط معالم، وItemList بعددها، وصور الغير بإسنادها، وhreflang متبادل، وداخل sitemap.
    //     (كانت zh/de/ru/ur/tr حتى دفعات unesco-comp-* على الصفحة القديمة: ما يحمل unesco من المعالم بروابطه.)
    const smXml24 = existsSync(smPath) ? await readText(smPath) : '';
    const unescoAll = [...(await readText(path.join(process.cwd(), 'src/data/unesco-components.ts'))).matchAll(/\bid: '(1563-\d{3})'/g)].map((m) => m[1]);
    if (unescoAll.length !== 12) problems.push(`src/data/unesco-components.ts يحمل ${unescoAll.length} مكوّناً لا 12`);
    for (const [l, p] of [['ar', '/اليونسكو/'], ['en', '/en/unesco/'], ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((x) => [x, `/${x}/unesco/`])]) {
      const fp = path.join(DIST, p, 'index.html');
      let html;
      try { html = await readText(fp); } catch { problems.push(`صفحة اليونسكو ${p} مفقودة`); continue; }
      const ids = [...html.matchAll(/data-unesco="([^"]+)"/g)].map((m) => m[1]);
      const list = (LD.get(fp) ?? []).find((o) => o?.['@type'] === 'ItemList');
      {
        if (JSON.stringify(ids) !== JSON.stringify(unescoAll)) problems.push(`${p}: المكوّنات المنشورة (${ids.join('، ')}) ≠ الجدول الرسمي (${unescoAll.join('، ')})`);
        const listHtml = html.match(/<ol\b[^>]*class="list-grid"[\s\S]*?<\/ol>/)?.[0] ?? '';
        if (!listHtml) problems.push(`${p}: تعذّر عزل قائمة المكوّنات`);
        const attrDirs = l === 'ar' ? [`/${AR_ATTRACTIONS_DIR}/`, encodeURI(`/${AR_ATTRACTIONS_DIR}/`)] : [`/${l}/attractions/`];
        if (attrDirs.some((d) => listHtml.includes(`href="${d}`))) problems.push(`${p}: قائمة المكوّنات تربط بصفحات معالم — الصفحة تعريف مستقل`);
        if (list?.numberOfItems !== unescoAll.length || (list.itemListElement ?? []).length !== unescoAll.length) problems.push(`${p}: ItemList لا يحمل ${unescoAll.length} مكوّناً`);
        // صور img/unesco للغير بشروط ترخيصها: كل بطاقة تحملها تُسند صاحبها برابط مصدرها، والحرّة برابط رخصتها
        for (const card of listHtml.split(/<li\b/).slice(1)) {
          if (!card.includes('/img/unesco/')) continue;
          const id = card.match(/data-unesco="([^"]+)"/)?.[1];
          const cap = card.match(/<figcaption\b[\s\S]*?<\/figcaption>/)?.[0] ?? '';
          const src = /href="https:\/\/(whc\.unesco\.org\/en\/documents\/\d+|commons\.wikimedia\.org\/wiki\/File:[^"]+|s2maps\.eu)"/.test(cap);
          const free = /commons\.wikimedia|s2maps\.eu/.test(cap);
          if (!src) problems.push(`${p}: صورة المكوّن ${id} من img/unesco بلا رابط مصدرها`);
          else if (free && !/rel="license[^"]*"/.test(cap)) problems.push(`${p}: صورة المكوّن ${id} الحرّة بلا رابط رخصتها`);
        }
      }
      const other = l === 'ar' ? '/en/unesco/' : '/اليونسكو/';
      if (!new RegExp(`hreflang="${l === 'ar' ? 'en' : 'ar'}"[^>]*href="[^"]*(?:${escapeRe(other)}|${escapeRe(encodeURI(other))})"`).test(html)) problems.push(`${p}: بلا hreflang إلى ${other}`);
      if (!smXml24.includes(`<loc>https://visit-alahsa.com${encodeURI(p)}</loc>`)) problems.push(`${p}: غائبة عن sitemap`);
    }

    // أرضية descPages = 100: كل معلم قابل للفهرسة (54) يحمل description بلغتين = 108 صفحة؛ دونها تراجع في التعبئة
    // أو حارس فارغ. (كانت 2 يوم أُسِّس الحقل بمعلمَين فقط: جبل القارة وقصر إبراهيم.)
    if (tables < 6 || attrPages < 100 || ldCount < 300 || answerPages < 30 || unescoAll.length < 12 || descPages < 100) fail('C24', `الحارس صار فارغاً: ${tables} جداول، ${attrPages} صفحة معلم، ${ldCount} كتلة ld+json، ${answerPages} فقرة إجابة، ${descPages} وصفاً مخصّصاً، ${unescoAll.length} مكوّن يونسكو — المتوقع ≥6 و≥100 و≥300 و≥30 و≥100 و≥12`);
    else if (hoursPages < 16 || feePages < 40) fail('C24', `المواعيد المبنيَنة في ${hoursPages} صفحة والرسوم في ${feePages} — المتوقع ≥16 و≥40 (تراجع في المصدر؟)`);
    else if (problems.length) fail('C24', `الجداول/المواعيد المبنيَنة/الإجابات/اليونسكو: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C24', `${tables} جداول (${cells} خلية) أرقامها كلها من مصادرها؛ ${ldCount} كتلة ld+json صالحة؛ مواعيد مبنيَنة في ${hoursPages} صفحة معلم ورسوم في ${feePages} مطابقة لمصدرها؛ ${answerPages} فقرة إجابة (35–45 كلمة) مطابقة لمصدرها وأرقامها من صفحتها؛ ${descPages} وصفاً مخصّصاً (120–158) مطابقاً لمصدره وجمله حرفية من إجابة صفحته وأرقامه من صفحتها؛ ${editionPages} صفحة معلم تقام فيه نسخة فعالية مؤرَّخة بعنوانها ووصفها وإجابتها بحسب انتهاء النسخة (و${offSeasonPrePages} وصفاً لما بعد النسخة جمله من ملخص صفحته ومتنها، و${kbEditionCards} بطاقة مستشار بإجابتها أو بدونها)؛ صفحة اليونسكو باللغات الثماني تعرّف بالمكوّنات الاثني عشر بلا روابط معالم وصور الغير فيها بمصدرها ورخصتها`);
  }

  // ── C25: الربط الداخلي (الخطوة 9 من خطة التفاعل العالمي، ف4) ──
  // (أ) كل معلم يربطه مقالٌ (رابط /معالم/<slug>/ أو /<lang>/attractions/<slug>/ في صفحة
  //     المقال المبنية) تحمل صفحته بلغة المقال قسم «مقالات تذكر هذا المعلم» برابط إلى ذلك
  //     المقال — والعكس: لا رابط في القسم إلى مقال لا يذكره (المنشور = الفهرس العكسي).
  // (ب) صفحة المنشأة التي يحمل مصدرها district تعرض كل المعالم الحاملة للحيّ نفسه
  //     (عدداً وروابط)، ولا قسم لمنشأة بلا حيّ. حارس إيجابي على العددين.
  // (ج) مرآة (ب) على صفحة المعلم (ar/en): قسم «مطاعم ومقاهٍ قرب هذا المعلم» = المطاعم **المبنية**
  //     (لها صفحة في dist) التي حيّها = حيّ المعلم أو يحوي near معرّفه — لا رابط خارج هذه المجموعة،
  //     وبالسقف 4 (الأولوية للمسمّاة في near) فعددها min(4، المجموعة)؛ ولا قسم حين لا نتيجة،
  //     ولا قسم في zh/de/ru/ur. كل رابط حدث related_click من نوع dining.
  {
    const problems = [];
    const AR_BLOG_DIR = 'مدونة';
    const linksIn = (html, re) => [...html.matchAll(re)].map((m) => { try { return decodeURIComponent(m[1]); } catch { return m[1]; } });
    const hrefsOf = (block) => new Set(linksIn(block, /href="([^"]+)"/g));
    // (أ) المقالات → المعالم
    const expected = new Map(); // `${lang}:${slug}` → Set(postPath)
    const blogDirs = [['ar', path.join(DIST, AR_BLOG_DIR)], ['en', path.join(DIST, 'en', 'blog')], ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => [l, path.join(DIST, l, 'blog')])];
    let posts = 0;
    for (const [l, dir] of blogDirs) {
      let names;
      try { names = (await readdir(dir, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name); } catch { continue; }
      for (const n of names) {
        const fp = path.join(dir, n, 'index.html');
        if (!existsSync(fp)) continue;
        posts++;
        const html = await readText(fp);
        const postPath = l === 'ar' ? `/${AR_BLOG_DIR}/${n}/` : `/${l}/blog/${n}/`;
        // روابط الماركداون العربية تخرج مرمَّزة (percent-encoding) — تُفكّ في hrefsOf قبل المطابقة
        const prefix = l === 'ar' ? `/${AR_ATTRACTIONS_DIR}/` : `/${l}/attractions/`;
        for (const h of hrefsOf(html)) {
          const m = h.startsWith(prefix) ? h.slice(prefix.length).match(/^([^/?#]+)\/$/) : null;
          if (!m) continue;
          const k = `${l}:${m[1]}`;
          (expected.get(k) ?? expected.set(k, new Set()).get(k)).add(postPath);
        }
      }
    }
    let withMentions = 0, mentionLinks = 0;
    for (const f of (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      if (!slugAr || !slugEn) continue;
      const pages = [['ar', slugAr, `/${AR_ATTRACTIONS_DIR}/${slugAr}/`], ['en', slugEn, `/en/attractions/${slugEn}/`], ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => [l, slugEn, `/${l}/attractions/${slugEn}/`])]
        .map(([l, slug, p]) => [l, slug, p, path.join(DIST, decodeURIComponent(p), 'index.html')]).filter(([, , , fp]) => existsSync(fp));
      for (const [l, slug, p, fp] of pages) {
        const html = await readText(fp);
        const sec = html.match(/<section class="container mentions-sec"[\s\S]*?<\/section>/)?.[0] ?? '';
        const got = hrefsOf(sec);
        const want = expected.get(`${l}:${slug}`) ?? new Set();
        if (want.size) { withMentions++; mentionLinks += want.size; }
        const missing = [...want].filter((x) => !got.has(x));
        const extra = [...got].filter((x) => !want.has(x));
        if (missing.length) problems.push(`${p}: قسم المقالات بلا ${missing.slice(0, 2).join('، ')}`);
        if (extra.length) problems.push(`${p}: قسم المقالات يربط مقالاً لا يذكره — ${extra.slice(0, 2).join('، ')}`);
      }
    }
    // (ب) المنشآت → معالم الحيّ
    const SRC_DINING = path.join(ROOT, 'src/content/dining');
    const attrByDistrict = new Map();
    const attrMeta = new Map(); // معرّف ملف المعلم ← { district, slugAr, slugEn } لـ(ج)
    const attrById = new Map(); // معرّف ملف المعلم → روابطه، لحقل near في المنشأة
    for (const f of (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_ATTRACTIONS, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      const links = { ar: `/${AR_ATTRACTIONS_DIR}/${slugAr}/`, en: `/en/attractions/${slugEn}/` };
      attrById.set(f.replace(/\.md$/, ''), links);
      const dist = fmField(head, 'district');
      attrMeta.set(f.slice(0, -3), { district: dist, slugAr, slugEn });
      if (!dist) continue;
      (attrByDistrict.get(dist) ?? attrByDistrict.set(dist, []).get(dist)).push(links);
    }
    let diningWith = 0, diningChecked = 0, diningNear = 0;
    const diningRecs = []; // المنشآت المبنيّة (لغة ← مسارها في dist)، لـ(ج)
    for (const f of (await readdir(SRC_DINING)).filter((n) => n.endsWith('.md'))) {
      const head = (await readText(path.join(SRC_DINING, f))).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const dist = fmField(head, 'district');
      const slugAr = fmField(head, 'slug_ar');
      const slugEn = fmField(head, 'slug_en');
      if (!slugAr || !slugEn) continue;
      // near: [id, …] — معالم مجاورة من حيٍّ آخر يسمّيها المصدر صراحة؛ وحدها تُقبل من خارج الحيّ، وكلها واجبة
      const nearRaw = fmField(head, 'near');
      const near = nearRaw ? nearRaw.replace(/^\[|\]$/g, '').split(',').map((x) => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : [];
      for (const id of near) if (!attrById.has(id)) problems.push(`${f}: near «${id}» ليس معلماً`);
      if (near.length) diningNear++;
      const pages = [['ar', `/مطاعم-ومقاهي/${slugAr}/`], ['en', `/en/restaurants-cafes/${slugEn}/`]]
        .map(([l, p]) => [l, p, path.join(DIST, p, 'index.html')]).filter(([, , fp]) => existsSync(fp));
      // the ru page (if built) joins the reverse index of (c) only; its own sights panel is not part of (b)
      const ruDining = `/ru/restaurants-cafes/${slugEn}/`;
      const builtRu = existsSync(path.join(DIST, ruDining, 'index.html')) ? { ru: ruDining } : {};
      // the de page likewise (reverse index only)
      const deDining = `/de/restaurants-cafes/${slugEn}/`;
      const builtDe = existsSync(path.join(DIST, deDining, 'index.html')) ? { de: deDining } : {};
      // the fr page likewise (reverse index only)
      const frDining = `/fr/restaurants-cafes/${slugEn}/`;
      const builtFr = existsSync(path.join(DIST, frDining, 'index.html')) ? { fr: frDining } : {};
      diningRecs.push({ dist, near, built: { ...Object.fromEntries(pages.map(([l, p]) => [l, p])), ...builtRu, ...builtDe, ...builtFr } });
      for (const [l, p, fp] of pages) {
        diningChecked++;
        const html = await readText(fp);
        const sec = html.match(/<section class="dd-panel dd-sights"[\s\S]*?<\/section>/)?.[0] ?? '';
        const got = hrefsOf(sec);
        const want = new Set([...(dist ? attrByDistrict.get(dist) ?? [] : []), ...near.map((id) => attrById.get(id)).filter(Boolean)].map((x) => x[l]));
        if (!dist && !near.length && sec) problems.push(`${p}: قسم معالم الحيّ بلا district في المصدر`);
        if (want.size) diningWith++;
        const missing = [...want].filter((x) => !got.has(x));
        const extra = [...got].filter((x) => !want.has(x));
        if (missing.length) problems.push(`${p}: معالم الحيّ بلا ${missing.slice(0, 2).join('، ')}`);
        if (extra.length) problems.push(`${p}: معالم الحيّ تربط ${extra.slice(0, 2).join('، ')} من خارج الحيّ`);
      }
    }
    // (ج) المعالم → مطاعم قربها
    const DINING_NEAR_MAX = 4;
    // ru joins ar/en here once ui.ru carries det.nearDining.h (the DetailView gate); until then a ru section fails
    const uiSrc = await readText(path.join(ROOT, 'src/i18n/ui.ts'));
    const ruBlock = uiSrc.slice(uiSrc.indexOf('\n  ru: {'), uiSrc.indexOf('\n  ur: {'));
    // de the same, once ui.de carries det.nearDining.h (block: from «de: {» to «ru: {»)
    const deBlock = uiSrc.slice(uiSrc.indexOf('\n  de: {'), uiSrc.indexOf('\n  ru: {'));
    // fr the same, once ui.fr carries det.nearDining.h (the last block: from «fr: {» to the end of the file)
    const frBlock = uiSrc.slice(uiSrc.indexOf('\n  fr: {'));
    const nearLangs = new Set(['ar', 'en', ...(ruBlock.includes("'det.nearDining.h'") ? ['ru'] : []), ...(deBlock.includes("'det.nearDining.h'") ? ['de'] : []), ...(frBlock.includes("'det.nearDining.h'") ? ['fr'] : [])]);
    let nearDiningPages = 0, nearDiningLinks = 0;
    for (const [id, meta] of attrMeta) {
      const pagesA = [['ar', `/${AR_ATTRACTIONS_DIR}/${meta.slugAr}/`], ['en', `/en/attractions/${meta.slugEn}/`], ...['zh', 'de', 'ru', 'ur', 'tr', 'fr'].map((l) => [l, `/${l}/attractions/${meta.slugEn}/`])]
        .map(([l, p]) => [l, p, path.join(DIST, p, 'index.html')]).filter(([, , fp]) => existsSync(fp));
      for (const [l, p, fp] of pagesA) {
        const html = await readText(fp);
        const sec = html.match(/<section class="nearby-sec near-dining"[\s\S]*?<\/section>/)?.[0] ?? '';
        if (!nearLangs.has(l)) {
          if (sec) { problems.push(`${p}: قسم المطاعم القريبة في لغة بلا مفاتيحه`); }
          continue;
        }
        const all = diningRecs.filter((r) => r.built[l] && ((r.dist && r.dist === meta.district) || r.near.includes(id)));
        const want = new Set(all.map((r) => r.built[l]));
        const explicit = new Set(all.filter((r) => r.near.includes(id)).map((r) => r.built[l]));
        const got = hrefsOf(sec);
        if (!want.size) {
          if (sec) { problems.push(`${p}: قسم مطاعم قريبة بلا مطعم مبنيّ في حيّه أو في near`); }
          continue;
        }
        if (!sec) { problems.push(`${p}: لا قسم للمطاعم القريبة رغم ${want.size} مطعماً مبنياً`); continue; }
        nearDiningPages++; nearDiningLinks += got.size;
        const extra = [...got].filter((x) => !want.has(x));
        if (extra.length) problems.push(`${p}: المطاعم القريبة تربط ${extra.slice(0, 2).join('، ')} وليست حيّه ولا في near`);
        if (got.size !== Math.min(DINING_NEAR_MAX, want.size)) problems.push(`${p}: ${got.size} مطعماً في القسم والمتوقع ${Math.min(DINING_NEAR_MAX, want.size)}`);
        // المسمّاة في near تتقدّم: كلها حاضرة إن وسعها السقف، وإلا فالقسم كله منها
        const exMiss = [...explicit].filter((x) => !got.has(x));
        if (explicit.size <= DINING_NEAR_MAX ? exMiss.length : [...got].some((x) => !explicit.has(x))) problems.push(`${p}: المسمّاة في near لا تتقدّم على مطاعم الحيّ${exMiss.length ? ` — ناقص ${exMiss.slice(0, 2).join('، ')}` : ''}`);
        const tracked = (sec.match(/data-track="related_click" data-track-kind="dining"/g) ?? []).length;
        if (tracked !== got.size) problems.push(`${p}: ${tracked} من ${got.size} رابط مطعم فقط يحمل related_click/dining`);
      }
    }
    if (nearDiningPages < 6) fail('C25', `الحارس صار فارغاً: ${nearDiningPages} صفحة معلم تحمل قسم المطاعم القريبة — المتوقع ≥6`);
    else if (posts < 10 || withMentions < 20 || diningChecked < 20 || diningWith < 6) fail('C25', `الحارس صار فارغاً: ${posts} مقالات، ${withMentions} صفحة معلم بمقالات، ${diningChecked} صفحة منشأة (${diningWith} بمعالم حيّ) — المتوقع ≥10 و≥20 و≥20 و≥6`);
    else if (problems.length) fail('C25', `الربط الداخلي: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C25', `${withMentions} صفحة معلم تحمل قسم المقالات (${mentionLinks} رابطاً) مطابقاً للمقالات الـ${posts} التي تذكرها، و${diningWith} من ${diningChecked} صفحة منشأة تعرض معالم حيّها كاملةً (${diningNear} منشأة بمعالم مجاورة مسمّاة في near)، و${nearDiningPages} صفحة معلم (${[...nearLangs].join('/')}) تحمل قسم «مطاعم ومقاهٍ قرب هذا المعلم» (${nearDiningLinks} رابطاً) مطابقاً لفهرسها العكسي`);
  }

  // ── C26: تبادل hreflang (الخطوة 10 من خطة التفاعل العالمي — المدونة متعددة اللغات) ──
  // كل صفحة تعلن نظائرها: (أ) تُدرج نفسها بلغتها في المجموعة، (ب) كل نظير موجود في dist
  // ويعلن المجموعة نفسها حرفياً (تبادل تام لا أحادي)، (ج) x-default يساوي النظير العربي.
  // الحكم على ما يراه الزاحف في dist لا على المصدر — والمدونة بلغاتها الخمس أول من يجرّبه.
  {
    const problems = [];
    const dec = (u) => { try { return decodeURIComponent(u); } catch { return u; } };
    const pageSets = new Map(); // المسار (مفكوكاً) → { lang, alts: Map(lang → path), xdef }
    for (const fp of await listHtml(DIST)) {
      const html = await readText(fp);
      const alts = new Map();
      let xdef;
      for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/visit-alahsa\.com([^"]+)"/g)) {
        if (m[1] === 'x-default') xdef = dec(m[2]); else alts.set(m[1], dec(m[2]));
      }
      if (!alts.size) continue;
      const self = dec(html.match(/<link rel="canonical" href="https:\/\/visit-alahsa\.com([^"]+)"/)?.[1] ?? '');
      const lang = (html.match(/<html lang="([^"]+)"/)?.[1] ?? 'ar').split('-')[0];
      pageSets.set(self, { lang, alts, xdef, rel: path.relative(DIST, fp) });
    }
    let reciprocal = 0;
    for (const [self, { lang, alts, xdef, rel }] of pageSets) {
      if (alts.get(lang) !== self) { problems.push(`${rel}: لا تُدرج نفسها بلغتها (${lang}) في hreflang`); continue; }
      if (xdef !== alts.get('ar')) problems.push(`${rel}: x-default ≠ النظير العربي`);
      for (const [l, p] of alts) {
        if (p === self) continue;
        const other = pageSets.get(p);
        if (!other) { problems.push(`${rel}: النظير ${l} ${p} غير موجود أو بلا hreflang`); continue; }
        if (other.lang !== l) problems.push(`${rel}: النظير ${p} لغته ${other.lang} لا ${l}`);
        if (other.alts.get(lang) !== self) problems.push(`${rel}: النظير ${p} لا يعود إليها`);
        else if ([...alts].some(([k, v]) => other.alts.get(k) !== v) || other.alts.size !== alts.size) problems.push(`${rel}: مجموعة hreflang تختلف عن نظيرها ${p}`);
        else reciprocal++;
      }
    }
    if (pageSets.size < 300) fail('C26', `الحارس صار فارغاً: ${pageSets.size} صفحة تحمل hreflang — المتوقع ≥300`);
    else if (problems.length) fail('C26', `تبادل hreflang: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C26', `${pageSets.size} صفحة تحمل hreflang، ${reciprocal} رابط نظير كلها متبادلة بالمجموعة نفسها وx-default عربي`);
  }

  // ── C27: المسارات المقترحة (2026-09-26) ─────────────────────────────────
  // المنطق في tools/check-trails.mjs (دالة نقية يختبرها الكسر في الذاكرة)؛ هنا القراءة فقط:
  // المصدر src/data/trails.json وملفات zh/de/ru/ur، وصفحات /trails/ بلغاتها الست في dist.
  {
    const data = JSON.parse(await readText(path.join(ROOT, 'src/data/trails.json')));
    const l10n = {};
    for (const l of L10N_LANGS) {
      const fp = path.join(ROOT, `src/data/trails.${l}.json`);
      if (existsSync(fp)) l10n[l] = JSON.parse(await readText(fp));
    }
    const pages = {};
    const LANGS = ['ar', 'en', ...L10N_LANGS];
    for (const l of LANGS) {
      const base = l === 'ar' ? 'trails' : path.join(l, 'trails');
      const dir = path.join(DIST, base);
      const idxPath = path.join(dir, 'index.html');
      const trails = new Map();
      for (const e of existsSync(dir) ? await readdir(dir, { withFileTypes: true }) : []) {
        const fp = path.join(dir, e.name, 'index.html');
        if (e.isDirectory() && existsSync(fp)) trails.set(e.name, await readText(fp));
      }
      pages[l] = { index: existsSync(idxPath) ? await readText(idxPath) : null, trails };
    }
    const { problems, stats } = checkTrails(data, pages, l10n);
    const per = (f) => LANGS.map((l) => stats[l]?.[f] ?? 0).join('/');
    if (problems.length) fail('C27', `المسارات: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C27', `المسارات: ${EXPECT.trails} صفحات بكل لغة (${LANGS.join('/')}) و${per('stops')} محطة و${per('badges')} شارة يونسكو على المحطات المسمّاة وحدها و${per('landmarks')} رابط معلم و${per('sources')} مصدراً بـtarget=_blank rel=noopener؛ النصوص حرفية والإسناد في رأس الفهرس وذيل كل مسار وملاحظة اليونسكو مرة واحدة ولا وصف رسمي في العناوين والوسوم`);
  }

  // ── C28: دليل التأشيرات — صفر معلومة غير مؤكدة، الروابط الرسمية حرفياً، FAQPage مطابقة (أُعيد 2026-10-16) ──
  // المنطق في tools/check-visa-guide.mjs (دالة نقية يُختبر كسرها في الذاكرة)؛ هنا القراءة فقط،
  // ومعها مسحُ كل صفحات dist: ملاحظة المعاينة لا تظهر في أي صفحة من بناء الإنتاج.
  {
    const context = process.env.CONTEXT;
    const pages = {};
    const pagePaths = new Set();
    for (const l of VISA_LANGS) {
      const p = path.join(DIST, VISA_GUIDE_ALT[l], 'index.html');
      pagePaths.add(p);
      if (existsSync(p)) pages[l] = await readText(p);
    }
    const { problems, stats } = checkVisaGuide({ pages, sitemap: existsSync(smPath) ? await readText(smPath) : '', context });
    if (!context || context === 'production') {
      for (const f of htmlFiles) if (!pagePaths.has(f) && (await readText(f)).includes(VISA_PREVIEW_NOTE)) problems.push(`ملاحظة المعاينة في ${path.relative(DIST, f)} ببناء الإنتاج`);
    }
    // the Russian-traveller companion on /ru/emergency/ (embassy section and its consular source link)
    const emRu = path.join(DIST, 'ru/emergency/index.html');
    problems.push(...checkRuEmbassy(existsSync(emRu) ? await readText(emRu) : ''));
    // the German-traveller companion on /de/emergency/ (EMBASSIES.de: none until the batch registers them; an
    // unregistered «…-embassy» section fails)
    const emDe = path.join(DIST, 'de/emergency/index.html');
    problems.push(...checkEmbassies('de', existsSync(emDe) ? await readText(emDe) : ''));
    if (problems.length) fail('C28', `دليل التأشيرات: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else {
      const per = (f) => VISA_LANGS.map((l) => stats[l]?.[f] ?? 0).join('/');
      const previewNote = !context || context === 'production' ? 'غائبة (إنتاج)' : `حاضرة (${context})`;
      pass('C28', `دليل التأشيرات بلغاته (${VISA_LANGS.join('/')}): ${per('words')} كلمة بلا عبارة شك ولا رسم ولا عملة، ${per('external')} رابطاً خارجياً كلها رسمية بـtarget=_blank rel=noopener، ${per('faq')} أسئلة مطابقة لـFAQPage، ${per('internal')} روابط داخلية بشرطة ختامية، العنوان ${per('title')} والوصف ${per('desc')} حرفاً ضمن الحدود، hreflang متبادل في الصفحة وsitemap، وقسم سفارة روسيا برابطه في /ru/emergency/، وملاحظة المعاينة ${previewNote}`);
    }
  }

  // ── C44: لا أحرف تحكّم اتجاهية (U+200E/U+200F، U+202A–U+202E، U+2066–U+2069) في بيانات المصدر ──
  // بقايا نسخ من خرائط قوقل تُربك المحلّلات وتُرسَل إلى Places API كجزء من الاستعلام.
  {
    const BIDI = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/;
    const roots = [path.join(ROOT, 'src/data'), path.join(ROOT, 'src/content')];
    const hits = [];
    const lists = await Promise.all(roots.filter((d) => existsSync(d)).map(async (dir) =>
      (await readdir(dir, { recursive: true })).filter((f) => /\.(json|md)$/.test(f)).map((f) => path.join(dir, f))));
    const files = lists.flat();
    const texts = await Promise.all(files.map((f) => readText(f)));
    files.forEach((full, i) => {
      const m = texts[i].match(BIDI);
      if (m) hits.push(`${path.relative(ROOT, full)} (U+${m[0].codePointAt(0).toString(16).toUpperCase()})`);
    });
    if (hits.length) fail('C44', `أحرف تحكّم اتجاهية في ${hits.length} ملفاً: ${hits.slice(0, 4).join(' · ')}`);
    else pass('C44', 'لا أحرف تحكّم اتجاهية في src/data وsrc/content');
  }

  // ── C45–C52: نصّ صفحات /ur/ — حروف الأوردو لا العربية، وحرّاس أحكام المعايرة ──────────
  // المنطق في tools/check-ur-text.mjs (دوالّ نقية يُختبر كسرها على نسخة dist في الذاكرة)؛ هنا
  // القراءة فقط: كل صفحات dist/ur، والمعجم ur-translation/glossary/termbase.json الذي نُسخت منه
  // سلاسل الحرّاس ويُتحقَّق عند كل تشغيل أنها ما زالت واردة فيه. لكل حكم سطر نتيجة برقمه.
  {
    const urPages = [];
    for (const f of await listHtml(path.join(DIST, 'ur'))) urPages.push({ rel: path.relative(DIST, f).split(path.sep).join('/'), html: await readText(f) });
    const hex = (cp) => 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');
    const lf = checkUrLetterforms(urPages);
    if (lf.problems.length) fail('C45', `حروف عربية في نصّ أوردي: ${lf.problems.length} مشكلة — ${lf.problems.slice(0, 4).join(' · ')}`);
    else pass('C45', `لا ${FORBIDDEN_LETTERS.map(hex).join(' · ')} في نصّ ${lf.stats.pages} صفحة /ur/ (${lf.stats.blocks} كتلة نصّ وسمة، بعد إسقاط ${lf.stats.foreign} عنصراً موسوماً بلغة أخرى)، و${lf.stats.carriers} منها تحمل ${REQUIRED_LETTERS.map(hex).join(' و')} معاً`);

    const termbase = JSON.parse(await readText(path.join(ROOT, 'ur-translation/glossary/termbase.json')));
    const RULING_CHECKS = {
      P1: ['C46', 'أعلام الأماكن بصيغها المعتمدة', (s) => `لا صيغة صحفية محظورة لعلم مكان، والصيغ المعتمدة واردة في ${s.carriers} صفحة`],
      P2: ['C47', 'رأس الاسم', (s) => `رأس الاسم بهمزته الختامية في ${s.carriers} صفحة، ولا صيغة بلا همزة`],
      P7: ['C48', 'العملة', (s) => `لا رمز SAR في نصّ أوردي، وأول مبلغ في كل حقل يحمل اسم العملة كاملاً (${s.amounts} حقلاً)`],
      P8: ['C49', 'علامة الإضافة', (s) => `لا U+0650 ولا U+06C2 خارج مركّب مسجّل في المعجم (${s.registered} مركّباً مسجّلاً)`],
      P12: ['C50', 'جمع «غار»', () => 'لا جمع مؤنث لـ«غار» في نصّ /ur/'],
      P13: ['C51', 'صيغة الساعة', (s) => `${s.times} وقتاً بنظام 12 ساعة مع جزء اليوم — لا «:00» ولا ساعة 13 فأكثر ولا شرطة بين وقتين`],
      P16: ['C52', 'الدخيل المسحوب', () => 'لا دخيل مسحوب في نصّ /ur/'],
    };
    for (const r of checkUrRulings(urPages, termbase)) {
      const [id, label, ok] = RULING_CHECKS[r.id];
      if (r.problems.length) fail(id, `${label} (حكم المعايرة ${r.id}): ${r.problems.length} مشكلة — ${r.problems.slice(0, 4).join(' · ')}`);
      else pass(id, `${label} (حكم المعايرة ${r.id}): ${ok(r.stats)} — ${r.stats.blocks} كتلة نصّ أوردي`);
    }

    // ── C59–C65: حرّاس أحكام الجولة 1 (دفعة الواجهة ودفعتا المعالم الأوليان) ──
    // عنوانا كل معلم من المصدر لقاعدة عنوان القصور
    const titles = [];
    for (const f of mdFiles) {
      const text = await readText(path.join(SRC_ATTRACTIONS, f));
      const head = text.split('\n---')[0];
      titles.push({ file: f, ar: fmField(head, 'title'), ur: fmField(head, 'title_ur') });
    }
    const ROUND1_CHECKS = {
      P5: ['C59', 'الخليج العربي', (s) => `لا «خليج» بلا «عرب» ولا «فارس» ولا «خلیجی»، والاسم الموصوف وارد في ${s.carriers} صفحة`],
      P6: ['C60', 'اسم الثمرة لا الدخيل', () => 'لا دخيل لاسم الليمون في نصّ /ur/'],
      P9: ['C61', 'المدينتان بوصفهما', (s) => `${s.mentions} ذكراً للمدينتين، كلٌّ بوصفه بعده`],
      P10: ['C62', 'المقياس الأوردي للأعداد', (s) => `لا مقياس دخيلاً، ومقياس اللاکھ وارد في ${s.carriers} صفحة، و${s.compared} رقماً بكلمة مقياس يساوي كلٌّ منها رقماً في صفحته الإنجليزية، ولا رقم مجرّداً من لاك فأكثر`],
      N13: ['C63', 'الشرطة بين رقمين', (s) => `لا U+2013 خارج سنتَي عمر بين قوسين (${s.lifespans} موضعاً)`],
      N14: ['C64', 'عناوين القصور', (s) => `${s.titles} عنواناً أوردياً لقصر يبدأ كلٌّ منها بالاسم العام، ولا صيغة مسحوبة`],
      N33: ['C65', 'الفاصلة المنقوطة في صفحات المعالم', (s) => `لا «؛» في ${s.pages} صفحة معلم`],
    };
    // الصفحة الإنجليزية المقابلة لكل صفحة /ur/ (المسار نفسه تحت /en/) لمقارنة أرقام المقياس بالقيمة
    const counterparts = new Map();
    for (const { rel } of urPages) {
      const fp = path.join(DIST, 'en', rel.slice('ur/'.length));
      if (existsSync(fp)) counterparts.set(rel, await readText(fp));
    }
    for (const r of checkUrRound1Rulings(urPages, termbase, { titles, counterparts })) {
      const [id, label, ok] = ROUND1_CHECKS[r.id];
      if (r.problems.length) fail(id, `${label} (حكم الجولة 1 ${r.id}): ${r.problems.length} مشكلة — ${r.problems.slice(0, 4).join(' · ')}`);
      else pass(id, `${label} (حكم الجولة 1 ${r.id}): ${ok(r.stats)} — ${r.stats.blocks} كتلة نصّ أوردي`);
    }

    // ── C67–C70: حرّاس أحكام الجولة 2 (دفعات المعالم الثلاث التالية) ──
    const ROUND2_CHECKS = {
      P22: ['C67', 'رسم الضمائر الأربعة', (s) => `لا رسم بـU+06BE لأيٍّ من الضمائر الأربعة (رسمها المعتمد بـU+06C1 وارد في ${s.written} كتلة)`],
      N46: ['C68', 'سجلّ المساجد التاريخية', (s) => `لا صياغة مسحوبة لجملة الصلة، واسم السجلّ المعتمد وارد في ${s.carriers} صفحة`],
      N72: ['C69', 'الاسم الثاني بين علامتَي تنصيص', (s) => `${s.mentions} ذكراً للاسم، كلٌّ بين U+201C وU+201D`],
      N82: ['C70', 'الألف المقصورة في آخر اسم منقحر', (s) => `لا اسم بلا الألف الخنجرية U+0670، والاسم بعلامته وارد في ${s.carriers} صفحة`],
    };
    for (const r of checkUrRound2Rulings(urPages, termbase)) {
      const [id, label, ok] = ROUND2_CHECKS[r.id];
      if (r.problems.length) fail(id, `${label} (حكم الجولة 2 ${r.id}): ${r.problems.length} مشكلة — ${r.problems.slice(0, 4).join(' · ')}`);
      else pass(id, `${label} (حكم الجولة 2 ${r.id}): ${ok(r.stats)} — ${r.stats.blocks} كتلة نصّ أوردي`);
    }

    // ── C71: حكم المالك N406 — اسم «ليالي كفو» بفتحة الكاف ──
    for (const r of checkUrOwnerRulings(urPages, termbase)) {
      if (r.problems.length) fail('C71', `اسم كفو بفتحة (حكم المالك ${r.id}): ${r.problems.length} مشكلة — ${r.problems.slice(0, 4).join(' · ')}`);
      else pass('C71', `اسم كفو بفتحة (حكم المالك ${r.id}): ${r.stats.mentions} ذكراً في ${r.stats.carriers} صفحة، ولا «کفو» بلا فتحة — ${r.stats.blocks} كتلة نصّ أوردي`);
    }
  }

  // ── C53: وجه النستعليق المشذَّب المودَع يطابق الحزمة المثبّتة والنطاق المعلَن ─────────────
  // الملف في public/vendor ناتجُ tools/gen-nastaliq-subset.mjs (أداة خارج البناء)، فيتقادم بصمت إن
  // رُفعت الحزمة أو غُيّر unicode-range بلا إعادة توليد. المنطق في tools/check-nastaliq-subset.mjs
  // (دالة نقية يُختبر كسرها في الذاكرة)؛ هنا القراءة فقط: fonts.css وملف القفل وملف الحزمة
  // المثبّتة والملف كما نُشر في dist.
  {
    const lockPath = path.join(ROOT, 'tools/nastaliq-subset.lock.json');
    const lock = existsSync(lockPath) ? JSON.parse(await readText(lockPath)) : null;
    const pkgDir = path.join(ROOT, 'node_modules', NASTALIQ_PACKAGE);
    const pkgVersion = JSON.parse(await readText(path.join(pkgDir, 'package.json'))).version;
    const read = async (p) => (existsSync(p) ? readFile(p) : null);
    const { problems, stats } = checkNastaliqSubset({
      fontsCss: await readText(path.join(ROOT, 'src/styles/fonts.css')),
      lock, pkgVersion,
      sourceBuf: lock ? await read(path.join(pkgDir, lock.source)) : null,
      subsetBuf: lock ? await read(path.join(DIST, lock.file)) : null,
    });
    if (problems.length) fail('C53', `وجه النستعليق المشذَّب: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C53', `وجه النستعليق المشذَّب (${Math.round(stats.bytes / 1024)} كيلوبايت من ${Math.round(stats.sourceBytes / 1024)}) يطابق ${NASTALIQ_PACKAGE}@${pkgVersion} والنطاق المعلَن: ${stats.codePoints} محرفاً = محارف المصدر في النطاق تماماً (${stats.declaredWithoutGlyph} من ${stats.declared} محرفاً في النطاق لا يحملها الخط نفسه)، وجه واحد بمدى وزن 400–700، وجداول التشكيل حاضرة`);
  }

  // ── C66: وجه النستعليق لا يُطلب قبل رسم صورة الهيرو في صفحات /ur/ ─────────────────────────
  // سكربت في الرأس يضع الصنف nq-wait وقت التحليل الأول ويرفعه عند مدخل LCP لصورة الهيرو، وقاعدة
  // في tokens.css تُبقي سلسلتَي الخط على خط النظام ما دام الصنف. المنطق في
  // tools/check-nastaliq-deferral.mjs (دالة نقية يُختبر كسرها على نسخة dist في الذاكرة)؛ هنا القراءة فقط.
  {
    const pages = [];
    for (const f of htmlFiles) pages.push({ rel: path.relative(DIST, f).split(path.sep).join('/'), html: await readText(f) });
    const { problems, stats } = checkNastaliqDeferral(pages);
    if (problems.length) fail('C66', `إرجاء وجه النستعليق: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C66', `${stats.deferred} من ${stats.urPages} صفحة /ur/ تحمّل صورة الهيرو مسبقاً وتُرجئ وجه النستعليق إلى ما بعد رسمها (السكربت ينتظر الصورة المحمَّلة نفسها، وقاعدة الانتظار بلا الوجه وبلا خط عربي مستضاف)، ولا سكربت إرجاء في ${stats.otherPages} صفحة خارج /ur/`);
  }

  // ── C54–C58: دليل المرشدين السياحيين المرخّصين ───────────────────────────────────────────
  // المنطق في tools/check-guides.mjs (دالة نقية يُختبر كسرها على نسخة dist في الذاكرة)؛ هنا
  // القراءة فقط: ملفات src/content/guides، وفهرسا الدليل وصفحات المرشدين وصفحتا السياسات من
  // dist، وخريطة الموقع، وكل صفحة خارج الدليل تذكر فهرسه. بلا مرشد منشور تبقى الحرّاس عاملة:
  // تثبت أن الفهرس الفارغ noindex وخارج الخريطة ولا رابط إليه.
  {
    const srcDir = path.join(ROOT, 'src/content/guides');
    const srcFiles = existsSync(srcDir) ? (await readdir(srcDir, { recursive: true })).filter((f) => f.endsWith('.md')) : [];
    const sources = [];
    for (const f of srcFiles) sources.push(parseGuideSource(await readText(path.join(srcDir, f)), `src/content/guides/${f.split(path.sep).join('/')}`));
    const page = async (...seg) => { const p = path.join(DIST, ...seg, 'index.html'); return existsSync(p) ? readText(p) : null; };
    const dirs = { ar: path.join(DIST, GUIDES_AR_DIR), en: path.join(DIST, ...GUIDES_EN_DIR.split('/')) };
    const details = [];
    for (const lang of ['ar', 'en']) {
      let entries = [];
      try { entries = await readdir(dirs[lang], { withFileTypes: true }); } catch { /* الفهرس غائب: يُبلَّغ في C56 */ }
      for (const e of entries) {
        if (!e.isDirectory()) continue;
        const html = await page(...path.relative(DIST, dirs[lang]).split(path.sep), e.name);
        if (html) details.push({ lang, slug: e.name, rel: `${lang === 'ar' ? GUIDES_AR_DIR : GUIDES_EN_DIR}/${e.name}/index.html`, html });
      }
    }
    const inbound = [];
    for (const f of htmlFiles) {
      if (f.startsWith(dirs.ar + path.sep) || f.startsWith(dirs.en + path.sep)) continue;
      if (mentionsGuidesIndex(await readText(f))) inbound.push(path.relative(DIST, f).split(path.sep).join('/'));
    }
    const { problems, stats } = checkGuides({
      today: riyadhDay(),
      sources,
      index: { ar: await page(GUIDES_AR_DIR), en: await page(...GUIDES_EN_DIR.split('/')) },
      details,
      legal: { ar: await page(decodeURIComponent('%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B3%D8%A7%D8%AA')), en: await page('en', 'legal') },
      sitemap: existsSync(smPath) ? await readText(smPath) : '',
      inbound,
    });
    const state = stats.listed ? `${stats.publishable} مرشداً منشوراً` : 'بلا مرشد منشور';
    const OK = {
      C54: `وسائل تواصل المرشدين أزرار لا نصوص: ${stats.contactButtons} زر تواصل في ${stats.pages} صفحة من الدليل كلها بـdata-track، ولا رقم ولا بريد مرشد في نصّ أو سمة أو JSON-LD`,
      C55: `لا تقييم ولا سعر في ${stats.pages} صفحة من الدليل: لا مخطط تقييم أو عرض، ولا نجوم، ولا مبلغ بعملة، ولا عبارة ترتيب بالأفضلية`,
      C56: `إخلاء المسؤولية بنصّه في فهرسَي الدليل وصفحتَي السياسات، و${stats.details} صفحة مرشد تعرض رقم رخصتها كما في مصدره والجهة المرخِّصة؛ اللفظ «مرخّص» لا «معتمد»`,
      C57: `بوابة الرخصة: ${stats.sources} ملف مرشد في المصدر، ${stats.publishable} منشور و${stats.withheld} محجوب (مسودة أو رخصة منتهية) — المبنيّ والفهرس والخريطة تطابق المنشور، ولا رخصة منتهية في dist`,
      C58: `حالة الدليل مشتقة من العدّ (${state}): ${stats.listed ? `الفهرس مفهرَس وفي الخريطة ومربوط من ${stats.inbound} صفحة عربية وإنجليزية، ولا رابط من لغة أخرى` : 'الفهرس مبنيّ بحالته الفارغة، noindex، بلا hreflang، خارج الخريطة، ولا صفحة تربط إليه'}`,
    };
    for (const id of Object.keys(OK)) {
      if (problems[id].length) fail(id, `دليل المرشدين: ${problems[id].length} مشكلة — ${problems[id].slice(0, 4).join(' · ')}`);
      else pass(id, OK[id]);
    }
  }

  // ── C72: رأس الصفحة (العنوان والوصف وH1) في صفحات ar/en المفهرسة ──
  // المنطق في tools/check-seo-meta.mjs (دالة نقية)؛ هنا القراءة فقط: dist وملف الأساس.
  // دليل التأشيرات مستثنى (C28 يحكمه بحدوده). سقّاطة: مخالفو اليوم في tools/seo-head-baseline.json
  // لا يزدادون سوءاً ولا يُضاف إليهم، وكل مخالفة تُصلَح تُحذف من الملف.
  {
    const rows = auditSeoMeta(DIST);
    const { problems, stats } = checkSeoMeta(rows, loadSeoBaseline());
    if (problems.length) fail('C72', `رأس الصفحة: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else {
      pass('C72', `رأس ${stats.pages} صفحة ar/en مفهرسة: لا عنوان مكرّر ولا وصف مكرّر، وH1 واحد في كلٍّ، ولا مخالفة جديدة لحدّ النواة 60 أو الوصف 160 ولا مدرجة ازدادت سوءاً`);
      if (stats.tolerated) warn('C72', `${stats.tolerated} صفحة مدرجة في seo-head-baseline.json خارج الحدود (عنوان قصير ${stats.titleShort} · طويل ${stats.titleLong} · وصف قصير ${stats.descShort} · طويل ${stats.descLong}) — تُحذف من الملف كلما أُصلحت`);
    }
    // de: the same rules on the indexable /de/ pages, with their own ratchet file (tools/seo-head-baseline.de.json)
    const deRows = auditSeoMeta(DIST, 'de');
    const de = checkSeoMeta(deRows, loadSeoBaseline('de'));
    if (de.problems.length) fail('C72', `رأس الصفحة (de): ${de.problems.length} مشكلة — ${de.problems.slice(0, 4).join(' · ')}`);
    else {
      pass('C72', `رأس ${de.stats.pages} صفحة de مفهرسة: لا عنوان مكرّر ولا وصف مكرّر، وH1 واحد في كلٍّ، ولا مخالفة جديدة ولا مدرجة ازدادت سوءاً`);
      if (de.stats.tolerated) warn('C72', `${de.stats.tolerated} صفحة de مدرجة في seo-head-baseline.de.json خارج الحدود (عنوان قصير ${de.stats.titleShort} · طويل ${de.stats.titleLong} · وصف قصير ${de.stats.descShort} · طويل ${de.stats.descLong}) — تُحذف من الملف كلما أُصلحت`);
    }
    // fr (since fr-translation phase 4): the same rules on the indexable /fr/ pages, own ratchet file
    // (tools/seo-head-baseline.fr.json); a /fr/blog/ page is never tolerated
    const frRows = auditSeoMeta(DIST, 'fr');
    const fr = checkSeoMeta(frRows, loadSeoBaseline('fr'));
    const frBlog = frRows.filter((r) => r.path.startsWith('/fr/blog/')).length;
    // the index and the 12 articles of phase 4: fewer means the strict blog check went empty
    if (frBlog < 13) fr.problems.push(`صفحات المدونة الفرنسية المفحوصة ${frBlog} — الحدّ الأدنى 13`);
    if (fr.problems.length) fail('C72', `رأس الصفحة (fr): ${fr.problems.length} مشكلة — ${fr.problems.slice(0, 4).join(' · ')}`);
    else {
      pass('C72', `رأس ${fr.stats.pages} صفحة fr مفهرسة: لا عنوان مكرّر ولا وصف مكرّر، وH1 واحد في كلٍّ، ولا مخالفة جديدة ولا مدرجة ازدادت سوءاً، و${frBlog} صفحة مدونة فرنسية داخل الحدود كلها`);
      if (fr.stats.tolerated) warn('C72', `${fr.stats.tolerated} صفحة fr مدرجة في seo-head-baseline.fr.json خارج الحدود (عنوان قصير ${fr.stats.titleShort} · طويل ${fr.stats.titleLong} · وصف قصير ${fr.stats.descShort} · طويل ${fr.stats.descLong}) — تُحذف من الملف كلما أُصلحت`);
    }
  }

  // ── C73: انجراف الترجمة (تحذير لا إخفاق) ──────────────────────────────────────────────────
  // المنطق في tools/translation/drift.mjs (دالة نقية يُختبر كسرها في الذاكرة)؛ هنا القراءة فقط:
  // tools/translation/lock.json (بصمة body_en لكل زوج معلم/لغة وقت الترجمة) مقابل ترويسات المعالم الحالية.
  // يلتقط ما لا يلتقطه C22: نموّ ar/en مع بقاء body_zh/de/ru/ur قديماً. لا يُخفق البناء أبداً — الانجراف
  // يوقف على قرار إعادة الترجمة بخطها ثم `lock.mjs record`. المدخل الموسوم baseline = «مُفترَض متزامناً».
  {
    if (!existsSync(LOCK_PATH)) warn('C73', 'tools/translation/lock.json غائب — شغّل: node tools/translation/lock.mjs bootstrap');
    else {
      try {
        const current = readLockAttractions(SRC_ATTRACTIONS);
        for (const r of driftReport(checkDrift(loadLock(), current))) (r.level === 'ok' ? pass : warn)('C73', r.msg);
      } catch (e) {
        warn('C73', `تعذّرت قراءة سجل الانجراف أو ترويسات المعالم: ${e.message}`); // تحذير لا إخفاق، ولا انهيار للفاحص
      }
    }
  }

  // ── C75: تكافؤ sitemap وhreflang (2026-10-22) ──────────────────────────────────────────
  // كل صفحة مبنية قابلة للفهرسة (بلا noindex) تُعلن نفسها في hreflang يجب أن يكون <loc> لها في
  // sitemap؛ وبالعكس كل <loc> يقابل صفحة مبنية قابلة للفهرسة. الثغرة التي سدّها: /ur/stay/<slug>/
  // و/ur/restaurants-cafes/<slug>/ كانت تحمل hreflang="ur" وتغيب عن الخريطة لأن فرعي المنشآت فيها
  // كانا يُسقطان ur. C23 يغطي المعالم وحدها، وC26 تبادل hreflang لا الخريطة.
  // المقارنة على المسار مفكوك الترميز (loc يُرمَّز بالنسبة المئوية وhref قد يأتي مرمَّزاً أو لا — كما في C24-د).
  // الاستثناءات المقصودة: صفحات noindex (رحلتي، المعالم الرقيقة، دليل المرشدين الفارغ، غير المعلَن
  // الموسوم noindex…) لا تدخل الخريطة؛ وما سوى index.html (404.html، ملفات الحزم) ليس صفحة معلَنة؛
  // و/brand/ للتطوير المحلي فقط (CLAUDE.md الجذر) فتُستثنى إن وُجدت في dist.
  {
    const dec = (u) => { try { return decodeURIComponent(u); } catch { return u; } };
    const ORIGIN = 'https://visit-alahsa.com';
    const smXml = existsSync(smPath) ? await readText(smPath) : '';
    const locPaths = [...smXml.matchAll(new RegExp('<loc>([^<]+)</loc>', 'g'))].map((m) => dec(m[1].replace(ORIGIN, '')));
    const locSet = new Set(locPaths);
    const built = new Map(); // المسار المفكوك → { rel, indexable, selfHreflang }
    for (const fp of htmlFiles) {
      const rel = path.relative(DIST, fp).split(path.sep).join('/');
      if (!rel.endsWith('index.html')) continue;
      const pagePath = '/' + rel.slice(0, -'index.html'.length);
      if (pagePath.startsWith('/brand/')) continue;
      const html = await readText(fp);
      const noindex = /<meta[^>]+name="robots"[^>]*content="[^"]*noindex/i.test(html) || /<meta[^>]+content="[^"]*noindex[^"]*"[^>]*name="robots"/i.test(html);
      let selfHreflang = false;
      for (const m of html.matchAll(/<link rel="alternate" hreflang="(?!x-default)[^"]+" href="([^"]+)"/g)) {
        if (dec(m[1].replace(ORIGIN, '')) === pagePath) { selfHreflang = true; break; }
      }
      built.set(pagePath, { rel, indexable: !noindex, selfHreflang });
    }
    const problems = [];
    let declared = 0;
    for (const [p, b] of built) {
      if (!b.indexable || !b.selfHreflang) continue;
      declared++;
      if (!locSet.has(p)) problems.push(`${b.rel}: تحمل hreflang لنفسها وقابلة للفهرسة وغائبة عن sitemap`);
    }
    for (const p of locSet) {
      const b = built.get(p);
      if (!b) problems.push(`sitemap: <loc> ${p} بلا صفحة مبنية`);
      else if (!b.indexable) problems.push(`sitemap: <loc> ${p} صفحة noindex`);
    }
    if (locSet.size !== locPaths.length) problems.push(`sitemap: ${locPaths.length - locSet.size} <loc> مكرر`);
    if (locSet.size < 300 || declared < 300) fail('C75', `الحارس صار فارغاً: ${locSet.size} <loc> و${declared} صفحة معلَنة قابلة للفهرسة — المتوقع ≥300 لكلٍّ`);
    else if (problems.length) fail('C75', `تكافؤ sitemap وhreflang: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C75', `sitemap وhreflang متكافئان: ${locSet.size} <loc> كلها صفحات مبنية قابلة للفهرسة، و${declared} صفحة معلَنة بـhreflang كلها في الخريطة`);
  }

  // ── C74: كل <img> من /img/ يحمل width وheight عدديين ───────────────────────────────────────
  // المنطق في tools/check-image-dims.mjs (دالة نقية يُختبر كسرها على نسخة dist في الذاكرة)؛ هنا
  // القراءة فقط: كل صفحات dist. الأبعاد من src/data/image-widths.json عبر Photo وHeroPoster.
  {
    const pages = [];
    for (const f of htmlFiles) pages.push({ rel: path.relative(DIST, f).split(path.sep).join('/'), html: await readText(f) });
    const { problems, stats } = checkImageDims(pages);
    if (problems.length) fail('C74', `أبعاد الصور: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C74', `${stats.checked} صورة من /img/ في ${stats.pages} صفحة تحمل width وheight عدديين موجبين`);
  }

  // ── C80: ثوابت بيانات الفعاليات (تواريخ ISO، نافذة الأشهر، نص time، ما يخص النسخة الجارية) ──
  // ── C81: ثوابت البيانات المنظّمة في المعالم (hoursSpec، تواريخ التحقق، الأحكام المحسومة) ────
  // المنطق في tools/check-events-data.mjs وtools/check-attraction-data.mjs (دالتان نقيتان يُختبر
  // كسرهما على نسخ في الذاكرة)؛ هنا القراءة فقط، ومن المصدر لا من dist: الحقول بنيوية لا تُصيَّر
  // كلها، والخطأ فيها يُمسك قبل أن يتوزّع على صفحات اللغات.
  {
    const names = (await readdir(SRC_ATTRACTIONS)).filter((n) => n.endsWith('.md')).sort((a, b) => a.localeCompare(b));
    const files = [];
    for (const n of names) {
      const text = await readText(path.join(SRC_ATTRACTIONS, n));
      const end = text.startsWith('---\n') ? text.indexOf('\n---', 3) : -1;
      files.push({ slug: n.slice(0, -3), head: end === -1 ? '' : text.slice(4, end) });
    }
    {
      const parsed = parseEventsSource(await readText(path.join(ROOT, 'src/data/events.ts')));
      const { problems, stats } = checkEventsData({ ...parsed, attractionSlugs: new Set(files.map((f) => f.slug)) });
      if (problems.length) fail('C80', `بيانات الفعاليات: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C80', `${stats.events} فعالية (${stats.confirmed} مؤكدة، الحدّ الأدنى ${EVENTS_DATA_EXPECT.minConfirmed}): تواريخ ISO حقيقية مرتّبة تطابق نافذة الأشهر، و${stats.timeChecks} نص time في ${stats.langs} لغات يذكر يومي النسخة وسنتيها، وما يخص النسخة الجارية في المؤكدة وحدها`);
    }
    {
      const { problems, stats } = checkAttractionData(files, { today: riyadhDay() });
      if (problems.length) fail('C81', `البيانات المنظّمة في المعالم: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
      else pass('C81', `${stats.intervals} فترة hoursSpec في ${stats.specFiles} معالم بلا تداخل والفتح قبل الإغلاق، و${stats.dates} تاريخ تحقق حقيقي لا يتجاوز اليوم، و${stats.rulings} من ${ATTRACTION_RULINGS.length} حكماً محسوماً على المواعيد`);
    }
  }

  // ── C84: الفعالية الموقوفة مؤقتاً تُعرض موقوفةً ─────────────────────────────────
  // paused في EVENT_META يُبقي تاريخي الفعالية المعلنين، فكل موضع يعرضها يجب أن يعرف الإيقاف:
  // الصفحة وسكيماها، بطاقة القائمة، قسم «في موسمها الآن». المنطق في tools/check-events-paused.mjs
  // (دالتان نقيتان): المصدر أولاً، ثم مقابلته بما بُني في dist.
  {
    const parsed = parseEventsSource(await readText(path.join(ROOT, 'src/data/events.ts')));
    const data = checkPausedData(parsed);
    const rendered = checkPausedRender({
      ...parsed, today: riyadhDay(),
      read: (rel) => { const p = path.join(DIST, rel); return existsSync(p) ? readFileSync(p, 'utf8') : undefined; },
    });
    const problems = [...data.problems, ...rendered.problems];
    if (problems.length) fail('C84', `الإيقاف المؤقت: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C84', `${data.stats.paused} فعالية موقوفة مؤقتاً بيوم إعلان حقيقي وجملة إيقاف في ${data.stats.notes} نص، و${rendered.stats.paused} منها قائمة تُعرض موقوفةً في ${rendered.stats.pages} صفحة (السكيما والعدّاد والقائمة و«في موسمها الآن»)`);
  }

  // ── C83: المواعيد المكتوبة نثراً تطابق المنظّمة وتتطابق بين اللغات ─────────────────
  // الموعد الواحد مكتوب في بند practical بسبع لغات وفي hoursSpec وفقرة الإجابة والوصف والأسئلة
  // الشائعة والمتن؛ C24 يقابل JSON-LD بـhoursSpec وحده، وC21 يقبل أي رقم ورد في الصفحة. هنا تُقرأ
  // الأوقات والأيام من النص نفسه بكل لغة وتُقابل. المنطق في tools/check-hours-prose.mjs (دالة
  // نقية يختبر كسرَها tools/test-hours-prose.mjs)، ومن المصدر لا من dist: القيم تُصيَّر حرفياً.
  {
    const { problems, stats } = checkHoursProse(collectAttractionFiles(ROOT));
    if (problems.length) fail('C83', `المواعيد نثراً: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C83', `${stats.hoursRows} بند مواعيد في ${stats.rowLangs} نسخة لغوية تذكر الأوقات والأيام نفسها، وبنود ${stats.specFiles} معالم تطابق hoursSpec وقتاً ويوماً، و${stats.proseFields} حقل نثر (إجابة ووصف وأسئلة ومتن) لا يذكر وقتاً من خارج بطاقة الزيارة، و${stats.dayFields} منها لا يخصّ يوماً بموعد وساعاته في hoursSpec كغيره`);
  }

  // ── C82: عامل MapLibre المستضاف ذاتياً من إصدار المكتبة المثبّتة نفسه ─────────────
  // عامل إصدار آخر يُسقط الخريطة التضاريسية بصمت إلى التراجع (Leaflet) والبناء أخضر. الفحص يقابل
  // ملفات dist/vendor/maplibre-<الإصدار>/ بملفات الحزمة بايتاً ببايت، ومسار workerUrl في كل صفحة
  // تحمل ضبط الخريطة. المنطق في tools/maplibre-worker.mjs (دالة نقية يُختبر كسرها في الذاكرة).
  {
    const installed = readInstalled(ROOT);
    const pages = [];
    for (const f of await listHtml(DIST)) {
      const html = await readText(f);
      if (html.includes('id="tmap-cfg"')) pages.push({ rel: path.relative(DIST, f).split(path.sep).join('/'), workerUrl: pageWorkerUrl(html) });
    }
    const { problems, stats } = checkWorker({ version: installed.version, source: installed.files, ...readDistWorker(DIST, installed.version), pages });
    if (problems.length) fail('C82', `عامل MapLibre: ${problems.length} مشكلة — ${problems.slice(0, 4).join(' · ')}`);
    else pass('C82', `عامل MapLibre ${stats.version} في dist يطابق الحزمة المثبّتة (${stats.files} ملف) و${stats.pages} صفحة تشير إليه`);
  }

  // ── C85: سكربت مضمَّن يسجّل مستمعاً لـClientRouter نصّه ثابت بين الصفحات ──────────────
  // سكربت define:vars نصّه يتغيّر مع الصفحة أو اللغة، فيعيد ClientRouter تشغيله في كل صفحة جديدة
  // وتبقى مستمعاته القديمة حيّة بقيم صفحة سابقة (تقدّم المسار في خانة مسار آخر، والبحث بلغة أخرى).
  // كل صفحة تعمل سليمة إن فُتحت وحدها، فلا يمسكه إلا هذا الفحص واختبار التنقّل tools/test-router-nav.mjs.
  // المنطق في tools/check-router-scripts.mjs (دالة نقية يختبر كسرها test-router-nav.mjs --unit).
  {
    // صفحةً صفحة: لا يُحمل HTML الصفحات كلها معاً (نفدت ذاكرة بناء نتلايفي بذلك)
    const routerCheck = createRouterScriptCheck();
    for (const f of await listHtml(DIST)) routerCheck.add(path.relative(DIST, f).split(path.sep).join('/'), await readText(f));
    const { problems, stats } = routerCheck.result();
    if (problems.length) fail('C85', `سكربتات التنقّل: ${problems.length} مشكلة — ${problems.slice(0, 3).join(' · ')}`);
    else pass('C85', `${stats.scripts} سكربت define:vars يسجّل مستمعاً للتنقّل في ${stats.pages} صفحة، ونصّ كلٍّ منها واحد في كل الصفحات`);
  }

  // ── C86: السياسة الصارمة (بصمات بلا 'unsafe-inline') تغطي كل سكربت مضمَّن ───────────────────
  // tools/gen-csp-hashes.mjs يكتبها في dist/_headers قبل هذا الفحص؛ هنا تُقابَل بالصفحات المبنية نفسها.
  // المنطق في tools/check-csp-hashes.mjs (دالة نقية يختبر كسرها tools/test-csp-hashes.mjs).
  {
    const hdrPath = path.join(DIST, '_headers');
    const collector = createHashCollector();
    for (const f of await listHtml(DIST)) collector.add(path.relative(DIST, f).split(path.sep).join('/'), await readText(f));
    const { problems, stats } = checkCspHashes({ headers: existsSync(hdrPath) ? await readText(hdrPath) : '', collected: collector.result() });
    if (problems.length) fail('C86', `بصمات CSP: ${problems.length} مشكلة — ${problems.slice(0, 3).join(' · ')}`);
    else pass('C86', `${stats.distinct} بصمة تغطي ${stats.scripts} سكربتاً مضمَّناً في ${stats.pages} صفحة؛ السياسة الصارمة ${stats.policyLength} محرفاً بلا 'unsafe-inline'، وبقية توجيهاتها كالنافذة`);
  }

  // ── C87: robots.txt لا يحجب الجذر ولا /ru/ عن ياندكس (البحث وإجابات الذكاء الاصطناعي) ──────────
  // /ru/ مدخل الموقع الرئيسي إلى ياندكس، وYandexAdditional/YandexAdditionalBot يقرّران ظهور المحتوى في
  // إجاباته الذكية؛ «Disallow: /» تبلغهما عبر مجموعة * أو مجموعة باسمهما تُسقط النسخة الروسية بصمت.
  // المنطق في tools/check-robots-yandex.mjs (دالة نقية يختبر كسرها tools/test-robots-yandex.mjs).
  {
    const robotsPath = path.join(DIST, 'robots.txt');
    if (!existsSync(robotsPath)) fail('C87', 'robots.txt غير موجود في dist');
    else {
      const { problems, stats } = checkRobotsYandex(await readText(robotsPath));
      if (problems.length) fail('C87', `robots.txt يحجب ياندكس: ${problems.length} مشكلة — ${problems.slice(0, 3).join(' · ')}`);
      else pass('C87', `robots.txt يسمح بـ/ و/ru/ لـ${stats.tokens} رموز (* وYandex وYandexBot وYandexComBot وYandexAdditional وYandexAdditionalBot) في ${stats.checked} فحص مجموعة×مسار، و${stats.yandexGroups} مجموعة باسم ياندكس`);
    }
  }

  // ── التقرير ──────────────────────────────────────────────────────────────
  const failed = results.filter((r) => r.level === 'fail');
  const warned = results.filter((r) => r.level === 'warn');
  const mark = { ok: '✓', warn: '!', fail: '✗' };
  console.log('\n── فاحص التضارب (dist) ───────────────────────────────');
  for (const r of results) console.log(`  ${mark[r.level]} ${r.id}  ${r.msg}`);
  console.log('──────────────────────────────────────────────────────');
  if (failed.length) {
    console.error(`✗ ${failed.length} إخفاق — البناء لا يصلح للنشر.\n`);
    process.exit(1);
  }
  const tail = warned.length ? ` (و${warned.length} تحذيراً موقوفاً على قرار)` : '';
  console.log(`✓ ${results.length - warned.length} فحصاً نجحت — لا تضارب${tail}.\n`);
}

main().catch((e) => { console.error('✗ فاحص التضارب انهار:', e); process.exit(1); });
