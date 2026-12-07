// الطباعة الفرنسية: تطبيع آلي + كاشف مخالفات، دالتين نقيتين (تُختبران في الذاكرة: tools/test-fr-typo.mjs).
// القواعد من fr-translation/STYLE.md §الطباعة، والعبارات المقيَّدة من fr-translation/style/markers.json.
//
//   normalizeFr(text)  يضع المسافات غير المنقسمة ويوحّد الفاصلة العليا وعلامة الحذف — لا يغيّر كلمة.
//   lintFr(text)       يعيد قائمة مخالفات { id, level: 'error'|'warn', msg, at }.
//
// التشغيل على دفعة:  node tools/fr-typo.mjs lint|fix <اسم-الدفعة>
//   يمرّ على fr-translation/output/<الدفعة>/<الصفحة>/ : fix يكتب final.json من fr.rev.json (أو fr.json)، وlint يفحص أحدث ما وُجد. الوسيط اسم دفعة لا مسار.
//   Flat batch folders: node tools/fr-typo.mjs lint <phase>/<batch> (e.g. phase-4/blog-c) lints that folder alone.
//   A folder with edits.json is owned by its apply script: fix leaves its final.json untouched.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARABIC_SCRIPT_LANGS } from './check-fr-text.mjs';

export const NBSP = String.fromCodePoint(0xA0); // قبل : ; ! ? وداخل « » وبين العدد ووحدته وخانات الآلاف
export const NNBSP = NBSP; // قرار: U+00A0 وحدها (U+202F غائبة عن ملفات الخطوط المحمّلة)
const APOS = '’';

const UNITS = String.raw`km|m|cm|mm|h|min|s|ha|kg|g|t|l|°C|%|SAR|€|\$|ans|an|mois|jours|jour|heures|heure|minutes|minute|siècles|siècle|mètres|mètre|kilomètres|kilomètre|hectares|hectare|millions|million|milliards|milliard`;

/**
 * [start, end) ranges of the elements tagged with an Arabic-script language (`<span lang="ar" dir="rtl">…</span>`):
 * the same elements C88 drops before its checks (tools/check-fr-text.mjs, stripLangElements of check-ur-text.mjs),
 * so their content is neither normalised nor linted as French. Outermost element first, as C88 removes it.
 */
export function arabicLangRanges(text) {
  const open = /<(\w+)((?:[\s/][^<>]*)?)>/g;
  const lower = text.toLowerCase();
  const out = [];
  for (let m = open.exec(text); m; m = open.exec(text)) {
    const end = arabicElementEnd(lower, m);
    if (end < 0) continue;
    out.push([m.index, end]);
    // the element's content is skipped whole (outermost element only)
    open.lastIndex = end;
  }
  return out;
}

/** End offset of the element opened by the tag match `m` when it carries an Arabic-script lang, otherwise -1. */
function arabicElementEnd(lower, m) {
  const code = /\blang="([^"]*)"/i.exec(m[2])?.[1];
  if (code === undefined || !ARABIC_SCRIPT_LANGS.has(code.toLowerCase().split('-')[0])) return -1;
  const closeTag = `</${m[1].toLowerCase()}>`;
  const close = lower.indexOf(closeTag, m.index + m[0].length);
  return close < 0 ? -1 : close + closeTag.length;
}

/** يقسّم النص إلى مقاطع: ما يُطبَّع (نثر) وما يُترك كما هو (روابط، وسوم، شيفرة، نوائب القوالب).
 *  Elements tagged with an Arabic-script lang are kept whole (arabicLangRanges). */
function segments(text) {
  const out = [];
  const keep = /https?:\/\/[^\s)>\]]+|\]\([^)]*\)|<[^>]+>|`[^`]*`|\{[^{}]*\}|&[a-zA-Z#0-9]+;/g;
  const scan = (part) => {
    let last = 0;
    for (const m of part.matchAll(keep)) {
      if (m.index > last) out.push({ prose: true, s: part.slice(last, m.index) });
      out.push({ prose: false, s: m[0] });
      last = m.index + m[0].length;
    }
    if (last < part.length) out.push({ prose: true, s: part.slice(last) });
  };
  let from = 0;
  for (const [s, e] of arabicLangRanges(text)) {
    scan(text.slice(from, s));
    out.push({ prose: false, s: text.slice(s, e) });
    from = e;
  }
  scan(text.slice(from));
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
  t = t.replace(/([^\s(«;!?])[ \u00A0\u202F]*([;!?])(?=$|[\s»)\]*_"”…;!?])/gmu, `$1${NNBSP}$2`);
  // النقطتان — مسافة غير منقسمة قبلهما (لا الساعات 10:30 ولا النِّسب 1:2)
  t = t.replace(/(\P{Zs})[   ]*:(?=$|\s)/gmu, `$1${NBSP}:`);
  // خانات الآلاف: 16 000 ← مسافة رفيعة غير منقسمة
  t = t.replace(/(?<![\d,.])(\d{1,3})((?: \d{3})+)(?!\d)/g, (m, a, b) => a + b.replaceAll(' ', NNBSP));
  // العدد ووحدته، وصيغة الساعة «16 h 30»
  t = t.replace(new RegExp(String.raw`(\d) (?=(?:${UNITS})(?!\p{L}))`, 'gu'), `$1${NBSP}`);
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

// markers.json patterns as literal regexes, keyed by their exact JSON text (no pattern is compiled at run time).
// A marker added to markers.json needs its literal here: markerRe() throws on an unknown one, and the
// source check below throws on a literal that drifts from its text.
const MARKER_RE = new Map([
  [String.raw`nich[ée]e?s?\s+(?:au\s+c(?:œ|oe)ur|dans|au\s+creux|au\s+pied)`, /nich[ée]e?s?\s+(?:au\s+c(?:œ|oe)ur|dans|au\s+creux|au\s+pied)/giu],
  [String.raw`v[ée]ritables?\s+(?:joyaux?|tr[ée]sors?|havres?|[ée]crins?)`, /v[ée]ritables?\s+(?:joyaux?|tr[ée]sors?|havres?|[ée]crins?)/giu],
  [String.raw`v[ée]ritables?\s+(?:perles?|bijoux?|invitations?|voyages?)`, /v[ée]ritables?\s+(?:perles?|bijoux?|invitations?|voyages?)/giu],
  [String.raw`joyaux?\s+cach[ée]s?`, /joyaux?\s+cach[ée]s?/giu],
  [String.raw`tr[ée]sors?\s+cach[ée]s?`, /tr[ée]sors?\s+cach[ée]s?/giu],
  [String.raw`perles?\s+(?:rares?|cach[ée]es?)`, /perles?\s+(?:rares?|cach[ée]es?)/giu],
  [String.raw`secrets?\s+(?:les\s+)?mieux\s+gard[ée]s?`, /secrets?\s+(?:les\s+)?mieux\s+gard[ée]s?/giu],
  [String.raw`plonge[zr]\s+(?:dans|au\s+c(?:œ|oe)ur|en\s+plein)`, /plonge[zr]\s+(?:dans|au\s+c(?:œ|oe)ur|en\s+plein)/giu],
  [String.raw`laissez-vous\s+(?:s[ée]duire|envo[uû]ter|surprendre|tenter|porter|charmer|transporter|guider|bercer|emporter)`, /laissez-vous\s+(?:s[ée]duire|envo[uû]ter|surprendre|tenter|porter|charmer|transporter|guider|bercer|emporter)/giu],
  [String.raw`que\s+vous\s+soyez\b`, /que\s+vous\s+soyez\b/giu],
  [String.raw`[àa]\s+couper\s+le\s+souffle`, /[àa]\s+couper\s+le\s+souffle/giu],
  [String.raw`hors\s+du\s+temps`, /hors\s+du\s+temps/giu],
  [String.raw`voyage\s+dans\s+le\s+temps`, /voyage\s+dans\s+le\s+temps/giu],
  [String.raw`remonte[zr]\s+le\s+temps`, /remonte[zr]\s+le\s+temps/giu],
  [String.raw`le\s+temps\s+semble\s+s’[êe]tre\s+arr[êe]t[ée]`, /le\s+temps\s+semble\s+s’[êe]tre\s+arr[êe]t[ée]/giu],
  [String.raw`havres?\s+de\s+paix`, /havres?\s+de\s+paix/giu],
  [String.raw`[ée]crins?\s+de\s+verdure`, /[ée]crins?\s+de\s+verdure/giu],
  [String.raw`oasis\s+de\s+(?:paix|s[ée]r[ée]nit[ée]|calme)`, /oasis\s+de\s+(?:paix|s[ée]r[ée]nit[ée]|calme)/giu],
  [String.raw`entre\s+tradition\s+et\s+modernit[ée]`, /entre\s+tradition\s+et\s+modernit[ée]/giu],
  [String.raw`o[uù]\s+(?:le\s+pass[ée]|l’histoire)\s+(?:rencontre|c[ôo]toie)`, /o[uù]\s+(?:le\s+pass[ée]|l’histoire)\s+(?:rencontre|c[ôo]toie)/giu],
  [String.raw`alliant\s+tradition`, /alliant\s+tradition/giu],
  [String.raw`ne\s+manquez\s+(?:pas|surtout\s+pas|sous\s+aucun)`, /ne\s+manquez\s+(?:pas|surtout\s+pas|sous\s+aucun)/giu],
  [String.raw`sous\s+aucun\s+pr[ée]texte`, /sous\s+aucun\s+pr[ée]texte/giu],
  [String.raw`[àa]\s+ne\s+(?:pas|surtout\s+pas)\s+manquer`, /[àa]\s+ne\s+(?:pas|surtout\s+pas)\s+manquer/giu],
  [String.raw`exp[ée]riences?\s+(?:inoubliables?|uniques?|authentiques?)`, /exp[ée]riences?\s+(?:inoubliables?|uniques?|authentiques?)/giu],
  [String.raw`exp[ée]riences?\s+(?:immersives?|hors\s+du\s+commun|in[ée]dites?)`, /exp[ée]riences?\s+(?:immersives?|hors\s+du\s+commun|in[ée]dites?)/giu],
  [String.raw`souvenirs?\s+(?:inoubliables?|imp[ée]rissables?)`, /souvenirs?\s+(?:inoubliables?|imp[ée]rissables?)/giu],
  [String.raw`moments?\s+(?:inoubliables?|magiques?|d’exception)`, /moments?\s+(?:inoubliables?|magiques?|d’exception)/giu],
  [String.raw`riche\s+(?:patrimoine|histoire|h[ée]ritage)`, /riche\s+(?:patrimoine|histoire|h[ée]ritage)/giu],
  [String.raw`patrimoine\s+(?:riche|d’une\s+richesse)`, /patrimoine\s+(?:riche|d’une\s+richesse)/giu],
  [String.raw`pr[êe]t(?:e|s|es|\(e\)s?)?\s+[àa]\s+[^.?!]{0,60}\?`, /pr[êe]t(?:e|s|es|\(e\)s?)?\s+[àa]\s+[^.?!]{0,60}\?/giu],
  [String.raw`n’attendez\s+plus`, /n’attendez\s+plus/giu],
  [String.raw`sans\s+plus\s+attendre`, /sans\s+plus\s+attendre/giu],
  [String.raw`alors,?\s+qu’attendez-vous`, /alors,?\s+qu’attendez-vous/giu],
  [String.raw`il\s+convient\s+de\s+noter`, /il\s+convient\s+de\s+noter/giu],
  [String.raw`il\s+est\s+important\s+de\s+(?:noter|souligner)`, /il\s+est\s+important\s+de\s+(?:noter|souligner)/giu],
  [String.raw`il\s+va\s+sans\s+dire`, /il\s+va\s+sans\s+dire/giu],
  [String.raw`force\s+est\s+de\s+constater`, /force\s+est\s+de\s+constater/giu],
  [String.raw`(?:^|[.!?]\s)(?:en\s+somme|en\s+conclusion|en\s+d[ée]finitive|pour\s+conclure|en\s+r[ée]sum[ée]),`, /(?:^|[.!?]\s)(?:en\s+somme|en\s+conclusion|en\s+d[ée]finitive|pour\s+conclure|en\s+r[ée]sum[ée]),/giu],
  [String.raw`non\s+seulement[^.]{0,120}mais\s+(?:aussi|[ée]galement|encore)`, /non\s+seulement[^.]{0,120}mais\s+(?:aussi|[ée]galement|encore)/giu],
  [String.raw`(?:ce\s+n’est|n’est)\s+pas\s+(?:seulement|qu’un|qu’une|simplement)[^.]{0,80},?\s+(?:c’est|mais)`, /(?:ce\s+n’est|n’est)\s+pas\s+(?:seulement|qu’un|qu’une|simplement)[^.]{0,80},?\s+(?:c’est|mais)/giu],
  [String.raw`(?:bien\s+)?plus\s+qu’une?\s+(?:simple\s+)?[^,.]{2,40},`, /(?:bien\s+)?plus\s+qu’une?\s+(?:simple\s+)?[^,.]{2,40},/giu],
  [String.raw`imaginez(?:-vous)?\b`, /imaginez(?:-vous)?\b/giu],
  [String.raw`vous\s+(?:murmure|chuchote|raconte|conte|d[ée]voile\s+ses\s+secrets)`, /vous\s+(?:murmure|chuchote|raconte|conte|d[ée]voile\s+ses\s+secrets)/giu],
  [String.raw`(?:murmure|chuchote)nt?\s+(?:leurs?|ses|son)\s+histoires?`, /(?:murmure|chuchote)nt?\s+(?:leurs?|ses|son)\s+histoires?/giu],
  [String.raw`(?:un|le)\s+must(?:-see)?\b`, /(?:un|le)\s+must(?:-see)?\b/giu],
  ["must-have", /must-have/giu],
  [String.raw`\bspot\b`, /\bspot\b/giu],
  ["instagrammable", /instagrammable/giu],
  [String.raw`\bbucket\s+list`, /\bbucket\s+list/giu],
  [String.raw`pour\s+les\s+(?:petits|grands)\s+(?:et|comme\s+pour)\s+les\s+(?:grands|petits)`, /pour\s+les\s+(?:petits|grands)\s+(?:et|comme\s+pour)\s+les\s+(?:grands|petits)/giu],
  [String.raw`pour\s+le\s+plus\s+grand\s+(?:plaisir|bonheur)`, /pour\s+le\s+plus\s+grand\s+(?:plaisir|bonheur)/giu],
  [String.raw`(?:saura|sauront)\s+(?:vous\s+)?(?:s[ée]duire|ravir|charmer|combler|conqu[ée]rir)`, /(?:saura|sauront)\s+(?:vous\s+)?(?:s[ée]duire|ravir|charmer|combler|conqu[ée]rir)/giu],
  [String.raw`ravira\s+les`, /ravira\s+les/giu],
  [String.raw`comblera\s+les`, /comblera\s+les/giu],
  [String.raw`invitation\s+(?:au\s+voyage|[àa]\s+la\s+(?:d[ée]couverte|fl[âa]nerie|contemplation|d[ée]tente))`, /invitation\s+(?:au\s+voyage|[àa]\s+la\s+(?:d[ée]couverte|fl[âa]nerie|contemplation|d[ée]tente))/giu],
  ["tapisserie", /tapisserie/giu],
  ["kal[ée]idoscope", /kal[ée]idoscope/giu],
  [String.raw`symphonie\s+de`, /symphonie\s+de/giu],
  [String.raw`mosa[ïi]que\s+de\s+(?:cultures|saveurs|couleurs)`, /mosa[ïi]que\s+de\s+(?:cultures|saveurs|couleurs)/giu],
  [String.raw`ballet\s+de`, /ballet\s+de/giu],
  ["incontournables?", /incontournables?/giu],
  ["authentiques?|authenticit[ée]", /authentiques?|authenticit[ée]/giu],
  ["embl[ée]matiques?", /embl[ée]matiques?/giu],
  ["v[ée]ritables?", /v[ée]ritables?/giu],
  [String.raw`(?<!\p{L})uniques?(?!\p{L})`, /(?<!\p{L})uniques?(?!\p{L})/giu],
  ["magiques?|f[ée]eriques?|enchanteu(?:r|rs|se|ses)|fascinante?s?|envo[uû]tante?s?|majestueu(?:x|se|ses)", /magiques?|f[ée]eriques?|enchanteu(?:r|rs|se|ses)|fascinante?s?|envo[uû]tante?s?|majestueu(?:x|se|ses)/giu],
  ["immersi(?:on|ons|f|fs|ve|ves)", /immersi(?:on|ons|f|fs|ve|ves)/giu],
  [String.raw`au\s+c(?:œ|oe)ur\s+d`, /au\s+c(?:œ|oe)ur\s+d/giu],
  ["d[ée]couvr(?:ez|ir)", /d[ée]couvr(?:ez|ir)/giu],
  [String.raw`(?:vous\s+)?(?:offre|offrent|propose|proposent)(?!\p{L})`, /(?:vous\s+)?(?:offre|offrent|propose|proposent)(?!\p{L})/giu],
  [String.raw`invitent?\s+[àa]|t[ée]moignent?\s+d|au\s+fil\s+d`, /invitent?\s+[àa]|t[ée]moignent?\s+d|au\s+fil\s+d/giu],
  [String.raw`(?:^|[.!?…]\s)[^.!?…]{2,60}\s:\s[^.!?…]{2,80}[.!?…]`, /(?:^|[.!?…]\s)[^.!?…]{2,60}\s:\s[^.!?…]{2,80}[.!?…]/giu],
  [String.raw`\p{L}+,\s\p{L}+(?:\s\p{L}+)?\set\s\p{L}+`, /\p{L}+,\s\p{L}+(?:\s\p{L}+)?\set\s\p{L}+/giu],
  [String.raw`\([^)]{3,}\)`, /\([^)]{3,}\)/giu],
]);
for (const [text, re] of MARKER_RE) {
  if (re.source !== text) throw new Error(`fr-typo: MARKER_RE literal differs from its text: ${text}`);
}
/** @param {string} text */
function markerRe(text) {
  const re = MARKER_RE.get(text);
  if (!re) throw new Error(`fr-typo: marker without a literal in MARKER_RE (tools/fr-typo.mjs): ${text}`);
  re.lastIndex = 0;
  return re;
}

const HARD_RULES = [
  { id: 'AR', re: /[؀-ۿ]/u, msg: 'حرف عربي في نص فرنسي' },
  { id: 'DIGIT', re: /[٠-٩۰-۹]/u, msg: 'رقم عربي-هندي' },
  { id: 'TU', re: /(?<![\p{L}’'-])(?:tu|toi|tes|ta|t’(?=[aeiouyhéèê]))(?![\p{L}’'-])/iu, msg: 'مخاطبة بالمفرد (tu) — الموقع كله vous' },
  { id: 'TIME', re: /(?<![\d:])\d{1,2}:\d{2}(?![\d:])/u, msg: 'ساعة بنقطتين — الصيغة «16 h 30»' },
  { id: 'AMPM', re: /\d\s?(?:AM|PM|am|pm|a\.m\.|p\.m\.)(?!\p{L})/u, msg: 'AM/PM — نظام 24 ساعة' },
  { id: 'DEC', re: /(?<![\d.,/-])\d{1,3}\.\d{1,2}(?![\d.]|\s?[x×])/u, msg: 'فاصلة عشرية بنقطة — الصيغة «12,5»' },
  { id: 'THOU', re: /(?<![\d.,])\d{1,3},\d{3}(?!\d)/u, msg: 'فاصل آلاف بفاصلة — الصيغة «16 000»' },
  { id: 'MEDIAN', re: /\p{L}[·•.]\p{L}+[·•.]s(?!\p{L})|\p{L}·\p{L}/u, msg: 'كتابة شاملة بالنقطة الوسطى' },
  { id: 'EMDASH', re: /—/u, msg: 'شرطة طويلة (—) — الجملة الاعتراضية بفاصلتين أو قوسين' },
  { id: 'QUOTE', re: /"[^"\n]{2,}"|“[^”\n]{2,}”/u, msg: 'علامات تنصيص غير فرنسية — « »' },
  { id: 'CAPS', re: /(?<!\p{L})(?:A (?=\p{L})|(?:Etat|Etats|Egalement|Ecole|Eglise|Edifice|Epoque|Ete|Evénement|Evènement|Emirat|Emirats|Ile|Iles|Etape|Etapes|Etendue|Equipe|Emir)(?!\p{L}))/u, msg: 'حرف كبير بلا نبر (À É Î)' },
  { id: 'GULF', re: /golfe\s+Persique|Golfe\s+Persique|golfe\s+arabo-persique/iu, msg: 'الخليج «golfe Arabique» (قرار المالك)' },
  { id: 'DE_AL', re: /(?<!\p{L})(?:de|que|le|la|jusque|lorsque|puisque) (?=Al-[A-Z])/u, msg: 'إدغام واجب قبل «Al-» (d’Al-Ahsa)' },
];

// placeholder for a verbatim source title: a character normalizeFr and the rules leave alone
const VERBATIM_MARK = '\u0002';
/**
 * @param {string} text
 * @param {{markers?: ReturnType<typeof loadMarkers>, verbatim?: string[]}} [opt]
 *   verbatim: titles of non-French sources quoted letter for letter (their own punctuation, no French spacing);
 *   the typography check (TYPO) does not apply inside them. Every other rule still does.
 */
export function lintFr(text, opt = {}) {
  const markers = opt.markers ?? loadMarkers();
  const prose = segments(text).filter((g) => g.prose).map((g) => g.s).join('\u0001');
  const clean = prose.replaceAll('Visit Al-Ahsa', 'Visit_Al-Ahsa');
  const out = [];
  const ctx = (i) => clean.slice(Math.max(0, i - 20), i + 30).replaceAll('\u0001', '⟂');
  const typoText = (opt.verbatim ?? []).reduce((t, v) => (v ? t.replaceAll(v, VERBATIM_MARK) : t), text);
  if (normalizeFr(typoText) !== typoText) out.push({ id: 'TYPO', level: 'error', msg: 'مسافات غير منقسمة أو فاصلة عليا غير مطبَّعة (شغّل fix)', at: '' });
  for (const r of HARD_RULES) {
    const m = r.re.exec(clean);
    if (m) out.push({ id: r.id, level: 'error', msg: r.msg, at: ctx(m.index) });
  }
  for (const b of markers.banned) {
    const m = markerRe(b.re).exec(clean);
    if (m) out.push({ id: 'MARK', level: 'error', msg: `عبارة ممنوعة: ${b.why}`, at: ctx(m.index) });
  }
  for (const l of markers.limited) {
    const n = [...clean.matchAll(markerRe(l.re))].length;
    if (n > l.max) out.push({ id: 'MARK', level: 'warn', msg: `عبارة مقيَّدة وردت ${n} (الحد ${l.max}): ${l.why}`, at: '' });
  }
  return out;
}

// A page folder holding edits.json has its final.json written by the batch's apply script (scripted rulings edits,
// verbatim source titles): `fix` never overwrites it, and `lint` reads the verbatim titles from it.
const APPLY_OWNED = 'edits.json';
const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    // no such file (or not JSON): the folder is not owned by an apply script
    return null;
  }
};
const atSuffix = (p) => (p.at ? ` — «${p.at}»` : '');

/** Prints one lint problem and counts it. */
function reportProblem(p, label, key, tally) {
  const isError = p.level === 'error';
  if (isError) tally.errors++;
  else tally.warns++;
  console.log(`${isError ? '✗' : '!'} ${label} · ${key}: ${p.id} ${p.msg}${atSuffix(p)}`);
}

/** One page folder: fix writes final.json from the reviewed (or translated) text, and both commands lint. */
function processPage({ cmd, dir, label, markers, tally }) {
  const owned = readJson(path.join(dir, APPLY_OWNED));
  if (cmd === 'fix' && owned) {
    tally.skipped++;
    console.log(`- ${label}: final.json written by its apply script, not by fix`);
    return;
  }
  const pick = (names) => names.map((n) => path.join(dir, n)).find((f) => existsSync(f));
  // fix: المراجَع (أو المترجَم) ← final.json · lint: أحدث ما وُجد
  const src = cmd === 'fix' ? pick(['fr.rev.json', 'fr.json']) : pick(['final.json', 'fr.rev.json', 'fr.json']);
  if (!src) return;
  const data = JSON.parse(readFileSync(src, 'utf8'));
  const verbatim = Array.isArray(owned?.verbatim) ? owned.verbatim : [];
  for (const [k, v] of Object.entries(data)) {
    if (typeof v !== 'string') continue;
    tally.fields++;
    const t = cmd === 'fix' ? normalizeFr(v) : v;
    if (t !== v) {
      data[k] = t;
      tally.changed++;
    }
    for (const p of lintFr(t, { markers, verbatim })) reportProblem(p, label, k, tally);
  }
  if (cmd === 'fix') writeFileSync(path.join(dir, 'final.json'), `${JSON.stringify(data, null, 2)}\n`);
}

/** Page subfolders of a batch (folders starting with `_` are working folders), in name order. */
const pageFolders = (root) => readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort((a, b) => a.localeCompare(b));

function main() {
  const [, , cmd, batch] = process.argv;
  // a batch name, or <phase>/<batch> for the flat batch folders (one folder = one page set, no page subfolders)
  if (!['lint', 'fix'].includes(cmd) || !/^[a-z0-9-]{1,60}(?:\/[a-z0-9-]{1,60})?$/.test(batch ?? '')) {
    console.error('usage: node tools/fr-typo.mjs lint|fix <batch-name>|<phase>/<batch-name>');
    process.exit(2);
  }
  const root = path.join(here, '..', 'fr-translation', 'output', ...batch.split('/').map((s) => path.basename(s)));
  const markers = loadMarkers();
  const tally = { errors: 0, warns: 0, changed: 0, fields: 0, skipped: 0 };
  const flat = ['final.json', 'fr.rev.json', 'fr.json'].some((n) => existsSync(path.join(root, n)));
  const pages = flat ? ['.'] : pageFolders(root);
  for (const page of pages) processPage({ cmd, dir: path.join(root, page), label: page === '.' ? batch : page, markers, tally });
  if (tally.skipped) console.log(`${tally.skipped} folder(s) left to their apply script`);
  console.log(`fr-typo ${cmd}: ${pages.length} صفحة · ${tally.fields} حقلاً · ${tally.changed} طُبِّع · ${tally.errors} خطأ · ${tally.warns} تنبيه`);
  process.exit(tally.errors ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
