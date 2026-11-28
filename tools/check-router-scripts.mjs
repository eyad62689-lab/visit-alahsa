// C85: السكربت المضمَّن الكلاسيكي الذي يسجّل مستمعاً لـClientRouter نصّه واحد في كل صفحة.
//
// ClientRouter لا يعيد تشغيل سكربت مضمَّن رأى نصّه من قبل (detectScriptExecuted في swap-functions
// من astro) إلا إن حمل data-astro-rerun. والذي يجعل نصّ السكربت المضمَّن الواحد يختلف بين الصفحات
// هو define:vars وحده، إذ يُقدِّم سطر `const NAME = <json>;` لكل متغير. فسكربت define:vars يضيف
// مستمع astro:page-load (أو after-swap / before-swap) يُشغَّل من جديد في كل صفحة أو لغة جديدة:
// تتراكم المستمعات، وفي زيارة لاحقة يتولّى مستمع قديم بقيم صفحة سابقة الصفحةَ الحالية. ثبت على
// الإنتاج 2026-11-28: تقدّم مسار يُحفظ في خانة مسار آخر، ورسائل البحث بغير لغة الصفحة. والنمط
// الصحيح: بيانات الصفحة في كتلة JSON أو سمات data-*، ونصّ السكربت ثابت.
//
// دالة نقية: يُختبر كسرها على نسخ في الذاكرة (tools/test-router-nav.mjs --unit).

const ROUTER_EVENT_RE = /astro:(page-load|after-swap|before-swap|before-preparation|after-preparation)/;
// مخرج define:vars: (function(){const A = …;\nconst B = …;\n<المتن>})();
const PRELUDE_RE = /^\s*\(function\(\)\{((?:const [A-Za-z_$][\w$]* = [^\n]*;\n)+)/;

/** المضمَّن الكلاسيكي وحده: بلا src، وبلا نوع غير JS (كتل JSON والوحدات)، وبلا data-astro-rerun. */
function isClassicInline(attrs) {
  if (/\ssrc\s*=/i.test(attrs)) return false;
  if (/\sdata-astro-rerun\b/i.test(attrs)) return false;
  const type = /\stype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs);
  return !type || /^(text\/javascript|application\/javascript)$/i.test(type[1]);
}

/**
 * سكربتات الصفحة بماسح نصّي لا بتعبير منتظم (تعبير وسوم HTML يُسقط CodeQL js/bad-tag-filter).
 * المدخل HTML مبني من Astro نفسه، فيكفي البحث عن «<script» ثم «>» ثم «</script».
 * @returns {{ attrs: string, text: string }[]}
 */
function inlineScripts(html) {
  const out = [];
  // تصغير ASCII وحده: toLowerCase يحوّل «İ» التركية إلى محرفين فتنزاح المواضع بعدها ويُقصّ كل سكربت
  // في الصفحات التركية من غير موضعه (C85 كان لا يرى فيها سكربتاً)
  const lower = html.replace(/[A-Z]+/g, (s) => s.toLowerCase());
  let i = 0;
  for (;;) {
    const open = lower.indexOf('<script', i);
    if (open === -1) break;
    const after = lower.charAt(open + 7);
    const gt = lower.indexOf('>', open);
    if (gt === -1) break;
    if (after !== '>' && after !== ' ' && after !== '\t' && after !== '\n' && after !== '\r') { i = gt + 1; continue; }
    const close = lower.indexOf('</script', gt);
    if (close === -1) break;
    out.push({ attrs: html.slice(open + 7, gt), text: html.slice(gt + 1, close) });
    i = close + 8;
  }
  return out;
}

/**
 * فاحص تراكمي: تُمرَّر إليه الصفحات واحدةً واحدة ولا يحتفظ إلا بالسكربتات المعنية — حمل HTML الصفحات
 * كلها معاً في الذاكرة أسقط بناء نتلايفي بنفاد الذاكرة (حدّ 2GB، طلب الدمج 377).
 */
export function createRouterScriptCheck() {
  /** المتن (بعد مقدمة define:vars) ← Map(النص الكامل ← أول صفحة ظهر فيها) */
  const families = new Map();
  let scripts = 0, pageCount = 0;
  return {
    /** @param {string} rel @param {string} html */
    add(rel, html) {
      pageCount++;
      for (const { attrs, text } of inlineScripts(html)) {
        if (!isClassicInline(attrs) || !ROUTER_EVENT_RE.test(text)) continue;
        const pre = PRELUDE_RE.exec(text);
        if (!pre) continue; // بلا define:vars: النص مصدر ثابت، واحد في كل صفحة
        scripts++;
        const body = text.slice(pre[0].length);
        if (!families.has(body)) families.set(body, new Map());
        const variants = families.get(body);
        if (!variants.has(text)) variants.set(text, rel);
      }
    },
    result() { return summarize(families, { pages: pageCount, scripts }); },
  };
}

/**
 * @param {{ rel: string, html: string }[]} pages
 * @returns {{ problems: string[], stats: { pages: number, scripts: number, varied: number } }}
 */
export function checkRouterScripts(pages) {
  const c = createRouterScriptCheck();
  for (const { rel, html } of pages) c.add(rel, html);
  return c.result();
}

function summarize(families, { pages, scripts }) {
  const problems = [];
  for (const [body, variants] of families) {
    if (variants.size < 2) continue;
    const where = [...variants.values()].slice(0, 2).join(' / ');
    const names = [...new Set([...variants.keys()].flatMap((t) => [...PRELUDE_RE.exec(t)[1].matchAll(/const ([A-Za-z_$][\w$]*) =/g)].map((x) => x[1])))];
    const hint = body.trim().slice(0, 50).replace(/\s+/g, ' ');
    problems.push(`سكربت define:vars (${names.join(', ')}) يسجّل مستمعاً للتنقّل ونصّه يختلف بين الصفحات (${variants.size} نسخ، منها ${where}) — «${hint}…»`);
  }
  return { problems, stats: { pages, scripts, varied: problems.length } };
}
