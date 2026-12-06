// الطباعة الفرنسية: تطبيع آلي + كاشف مخالفات، دالتين نقيتين (تُختبران في الذاكرة: tools/test-fr-typo.mjs).
// القواعد من fr-translation/STYLE.md §الطباعة، والعبارات المقيَّدة من fr-translation/style/markers.json.
//
//   normalizeFr(text)  يضع المسافات غير المنقسمة ويوحّد الفاصلة العليا وعلامة الحذف — لا يغيّر كلمة.
//   lintFr(text)       يعيد قائمة مخالفات { id, level: 'error'|'warn', msg, at }.
//
// التشغيل على دفعة:  node tools/fr-typo.mjs lint|fix <اسم-الدفعة>
//   يمرّ على fr-translation/output/<الدفعة>/<الصفحة>/ : fix يكتب final.json من fr.rev.json (أو fr.json)، وlint يفحص أحدث ما وُجد. الوسيط اسم دفعة لا مسار.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const NBSP = String.fromCodePoint(0xA0); // قبل : ; ! ? وداخل « » وبين العدد ووحدته وخانات الآلاف
export const NNBSP = NBSP; // قرار: U+00A0 وحدها (U+202F غائبة عن ملفات الخطوط المحمّلة)
const APOS = '’';

const UNITS = 'km|m|cm|mm|h|min|s|ha|kg|g|t|l|°C|%|SAR|€|\\$|ans|an|mois|jours|jour|heures|heure|minutes|minute|siècles|siècle|mètres|mètre|kilomètres|kilomètre|hectares|hectare|millions|million|milliards|milliard';

/** يقسّم النص إلى مقاطع: ما يُطبَّع (نثر) وما يُترك كما هو (روابط، وسوم، شيفرة، نوائب القوالب). */
function segments(text) {
  const out = [];
  const keep = /https?:\/\/[^\s)>\]]+|\]\([^)]*\)|<[^>]+>|`[^`]*`|\{[^{}]*\}|&[a-zA-Z#0-9]+;/g;
  let last = 0;
  for (const m of text.matchAll(keep)) {
    if (m.index > last) out.push({ prose: true, s: text.slice(last, m.index) });
    out.push({ prose: false, s: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ prose: true, s: text.slice(last) });
  return out;
}

function normalizeProse(s) {
  let t = s;
  t = t.replaceAll('...', '…');
  // الفاصلة العليا الطباعية بين حرفين (l'oasis ← l’oasis)
  t = t.replace(/(\p{L})'(\p{L})/gu, `$1${APOS}$2`);
  // علامتا التنصيص الفرنسيتان
  t = t.replace(/«[   ]*/g, `«${NBSP}`).replace(/[   ]*»/g, `${NBSP}»`);
  // ; ! ? — مسافة رفيعة غير منقسمة قبلها (لا تُمسّ إن التصقت بحرف بعدها: ليست علامة ترقيم نثرية)
  t = t.replace(/([^\s\u00A0\u202F(«;!?])[ \u00A0\u202F]*([;!?])(?=$|[\s»)\]*_"”…;!?])/gmu, `$1${NNBSP}$2`);
  // النقطتان — مسافة غير منقسمة قبلهما (لا الساعات 10:30 ولا النِّسب 1:2)
  t = t.replace(/(\P{Zs})[   ]*:(?=$|\s)/gmu, `$1${NBSP}:`);
  // خانات الآلاف: 16 000 ← مسافة رفيعة غير منقسمة
  t = t.replace(/(?<![\d,.])(\d{1,3})((?: \d{3})+)(?![\d])/g, (m, a, b) => a + b.replaceAll(' ', NNBSP));
  // العدد ووحدته، وصيغة الساعة «16 h 30»
  t = t.replace(new RegExp(`(\\d) (?=(?:${UNITS})(?![\\p{L}]))`, 'gu'), `$1${NBSP}`);
  t = t.replace(/(\d[  ]h) (?=\d{2}(?!\d))/g, (m, a) => `${a.replace(' ', NBSP)}${NBSP}`);
  // n° و p. قبل رقم، وn° قبل حرف كبير (n° M/19)
  t = t.replace(/\b(n°|p\.) (?=\d)/g, `$1${NBSP}`);
  t = t.replace(/\bn° (?=[A-Z])/g, `n°${NBSP}`);
  return t;
}

/** @param {string} text */
export function normalizeFr(text) {
  return segments(text).map((g) => (g.prose ? normalizeProse(g.s) : g.s)).join('');
}

const here = path.dirname(fileURLToPath(import.meta.url));
const MARKERS_FILE = path.join(here, '..', 'fr-translation', 'style', 'markers.json');
/** @returns {{banned: {re: string, why: string}[], limited: {re: string, max: number, why: string}[]}} */
export function loadMarkers() {
  if (!existsSync(MARKERS_FILE)) return { banned: [], limited: [] };
  return JSON.parse(readFileSync(MARKERS_FILE, 'utf8'));
}

const HARD_RULES = [
  { id: 'AR', re: /[؀-ۿ]/u, msg: 'حرف عربي في نص فرنسي' },
  { id: 'DIGIT', re: /[٠-٩۰-۹]/u, msg: 'رقم عربي-هندي' },
  { id: 'TU', re: /(?<![\p{L}’'-])(?:tu|toi|tes|ta|t’(?=[aeiouyhéèê]))(?![\p{L}’'-])/iu, msg: 'مخاطبة بالمفرد (tu) — الموقع كله vous' },
  { id: 'TIME', re: /(?<![\d:])\d{1,2}:\d{2}(?![\d:])/u, msg: 'ساعة بنقطتين — الصيغة «16 h 30»' },
  { id: 'AMPM', re: /\d\s?(?:AM|PM|am|pm|a\.m\.|p\.m\.)(?![\p{L}])/u, msg: 'AM/PM — نظام 24 ساعة' },
  { id: 'DEC', re: /(?<![\d.,/-])\d{1,3}\.\d{1,2}(?![\d.]|\s?(?:x|×))/u, msg: 'فاصلة عشرية بنقطة — الصيغة «12,5»' },
  { id: 'THOU', re: /(?<![\d.,])\d{1,3},\d{3}(?!\d)/u, msg: 'فاصل آلاف بفاصلة — الصيغة «16 000»' },
  { id: 'MEDIAN', re: /\p{L}[·•.]\p{L}+[·•.]s(?![\p{L}])|\p{L}·\p{L}/u, msg: 'كتابة شاملة بالنقطة الوسطى' },
  { id: 'EMDASH', re: /—/u, msg: 'شرطة طويلة (—) — الجملة الاعتراضية بفاصلتين أو قوسين' },
  { id: 'QUOTE', re: /"[^"\n]{2,}"|“[^”\n]{2,}”/u, msg: 'علامات تنصيص غير فرنسية — « »' },
  { id: 'CAPS', re: /(?<![\p{L}])(?:A (?=\p{L})|(?:Etat|Etats|Egalement|Ecole|Eglise|Edifice|Epoque|Ete|Evénement|Evènement|Emirat|Emirats|Ile|Iles|Etape|Etapes|Etendue|Equipe|Emir)(?![\p{L}]))/u, msg: 'حرف كبير بلا نبر (À É Î)' },
  { id: 'GULF', re: /golfe\s+Persique|Golfe\s+Persique|golfe\s+arabo-persique/iu, msg: 'الخليج «golfe Arabique» (قرار المالك)' },
  { id: 'DE_AL', re: /(?<![\p{L}])(?:de|que|le|la|jusque|lorsque|puisque) (?=Al-[A-Z])/u, msg: 'إدغام واجب قبل «Al-» (d’Al-Ahsa)' },
];

/** @param {string} text @param {{markers?: ReturnType<typeof loadMarkers>}} [opt] */
export function lintFr(text, opt = {}) {
  const markers = opt.markers ?? loadMarkers();
  const prose = segments(text).filter((g) => g.prose).map((g) => g.s).join('\u0001');
  const clean = prose.replaceAll('Visit Al-Ahsa', 'Visit_Al-Ahsa');
  const out = [];
  const ctx = (i) => clean.slice(Math.max(0, i - 20), i + 30).replaceAll('\u0001', '⟂');
  if (normalizeFr(text) !== text) out.push({ id: 'TYPO', level: 'error', msg: 'مسافات غير منقسمة أو فاصلة عليا غير مطبَّعة (شغّل fix)', at: '' });
  for (const r of HARD_RULES) {
    const m = r.re.exec(clean);
    if (m) out.push({ id: r.id, level: 'error', msg: r.msg, at: ctx(m.index) });
  }
  for (const b of markers.banned) {
    const m = new RegExp(b.re, 'iu').exec(clean);
    if (m) out.push({ id: 'MARK', level: 'error', msg: `عبارة ممنوعة: ${b.why}`, at: ctx(m.index) });
  }
  for (const l of markers.limited) {
    const n = (clean.match(new RegExp(l.re, 'giu')) ?? []).length;
    if (n > l.max) out.push({ id: 'MARK', level: 'warn', msg: `عبارة مقيَّدة وردت ${n} (الحد ${l.max}): ${l.why}`, at: '' });
  }
  return out;
}

function main() {
  const [, , cmd, batch] = process.argv;
  if (!['lint', 'fix'].includes(cmd) || !/^[a-z0-9-]{1,60}$/.test(batch ?? '')) {
    console.error('usage: node tools/fr-typo.mjs lint|fix <batch-name>');
    process.exit(2);
  }
  const root = path.join(here, '..', 'fr-translation', 'output', path.basename(batch));
  const markers = loadMarkers();
  let errors = 0, warns = 0, changed = 0, fields = 0;
  const pages = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort((a, b) => a.localeCompare(b));
  for (const page of pages) {
    const pick = (names) => names.map((n) => path.join(root, page, n)).find((f) => existsSync(f));
    // fix: المراجَع (أو المترجَم) ← final.json · lint: أحدث ما وُجد
    const src = cmd === 'fix' ? pick(['fr.rev.json', 'fr.json']) : pick(['final.json', 'fr.rev.json', 'fr.json']);
    if (!src) continue;
    const data = JSON.parse(readFileSync(src, 'utf8'));
    for (const [k, v] of Object.entries(data)) {
      if (typeof v !== 'string') continue;
      fields++;
      let t = v;
      if (cmd === 'fix') { t = normalizeFr(v); if (t !== v) { data[k] = t; changed++; } }
      for (const p of lintFr(t, { markers })) {
        if (p.level === 'error') errors++; else warns++;
        console.log(`${p.level === 'error' ? '✗' : '!'} ${page} · ${k}: ${p.id} ${p.msg}${p.at ? ` — «${p.at}»` : ''}`);
      }
    }
    if (cmd === 'fix') writeFileSync(path.join(root, page, 'final.json'), `${JSON.stringify(data, null, 2)}\n`);
  }
  console.log(`fr-typo ${cmd}: ${pages.length} صفحة · ${fields} حقلاً · ${changed} طُبِّع · ${errors} خطأ · ${warns} تنبيه`);
  process.exit(errors ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
