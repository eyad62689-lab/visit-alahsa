// حلقة كسر C88 (tools/check-fr-text.mjs): تُكسر نسخة صفحات /fr/ و404.html في الذاكرة لا dist ولا المصدر،
// وكل حقنة يجب أن تُمسك بالمشكلة المقصودة، وكل ضابط سلبي (نصّ عربي موسوم، سكربت، data-*) يجب أن يمرّ.
//   npm run build && node tools/test-fr-text.mjs
import path from 'node:path';
import { checkFrText, loadFrContext } from './check-fr-text.mjs';

const ROOT = process.cwd();
const ctx = loadFrContext(ROOT, path.join(ROOT, 'dist'));
const base = checkFrText(ctx);
console.log(`clean: ${base.problems.length} problems (${base.stats.pages} /fr/ pages, ${base.stats.listed} listed, ${base.stats.blocks} blocks, ${base.stats.foreign} lang-tagged elements dropped)`);
for (const p of base.problems) console.log(`  ! ${p}`);
let ok = base.problems.length === 0 && ctx.pages.length > 0 && ctx.notFound !== null;

const clone = () => ({ ...ctx, pages: ctx.pages.map((p) => ({ ...p })), unlisted: [...ctx.unlisted] });
// needle: نصّ يجب أن تحمله إحدى المشكلات (يثبت أن الحقنة أُمسكت بفحصها لا بفحص آخر)
const run = (label, mutate, { expect = true, needle = null } = {}) => {
  const c = clone();
  mutate(c);
  const r = checkFrText(c);
  const caught = needle ? r.problems.some((p) => p.includes(needle)) : r.problems.length > 0;
  const good = caught === expect;
  const tag = good ? (expect ? 'caught' : 'passes') : expect ? 'MISSED' : 'FALSE POSITIVE';
  console.log(`  ${tag} ${label}${!good && r.problems.length ? ` — ${r.problems[0]}` : ''}`);
  ok &&= good;
};
const pass = { expect: false };
const page0 = (c, fn) => { c.pages[0].html = fn(c.pages[0].html); };
const intoMain = (s) => (html) => html.replace('<main id="main"', `<p>${s}</p><main id="main"`);
const AR = 'الأحساء';
const ARABIC = { needle: 'حرف عربي' };
const DASH = { needle: 'U+2014' };

// (أ) العربي
run('Arabic in visible text', (c) => page0(c, intoMain(`Oasis ${AR}`)), ARABIC);
run('Arabic in alt', (c) => page0(c, intoMain(`<img alt="${AR}" src="/x">`)), ARABIC);
run('Arabic in aria-label', (c) => page0(c, intoMain(`<button aria-label="${AR}">x</button>`)), ARABIC);
run('Arabic in title attribute', (c) => page0(c, intoMain(`<abbr title="${AR}">x</abbr>`)), ARABIC);
run('Arabic in placeholder', (c) => page0(c, intoMain(`<input placeholder="${AR}">`)), ARABIC);
run('Arabic in <title>', (c) => page0(c, (h) => h.replace('<title>', `<title>${AR} `)), ARABIC);
run('Arabic in meta content', (c) => page0(c, (h) => h.replace(/(<meta name="description" content=")/, `$1${AR} `)), ARABIC);
run('Arabic as numeric entity', (c) => page0(c, intoMain('Oasis &#1575;')), ARABIC);
run('wordmark line without lang="ar"', (c) => page0(c, (h) => h.replace(/(<span class="wm-ar") lang="ar"/, '$1')), ARABIC);
run('control: Arabic inside lang="ar" element', (c) => page0(c, intoMain(`<span lang="ar">${AR}</span>`)), pass);
run('control: Arabic inside lang="ur" element', (c) => page0(c, intoMain(`<span lang="ur">${AR}</span>`)), pass);
run('control: Arabic in <script>', (c) => page0(c, intoMain(`<script>var a="${AR}"</script>`)), pass);
run('control: Arabic in href and data-*', (c) => page0(c, intoMain(`<a href="/${AR}/" data-x="${AR}">Lien</a>`)), pass);

// (ج) الشرطة الطويلة والمسافة الضيقة
run('U+2014 in <title>', (c) => page0(c, (h) => h.replace(/<title>([^<]*?) \| /, '<title>$1 — ')), DASH);
run('U+2014 in og:title', (c) => page0(c, (h) => h.replace(/(<meta property="og:title" content=")/, '$1Oasis — ')), DASH);
run('U+2014 in copyright line', (c) => page0(c, (h) => h.replace(/(class="container ft-bar"[^>]*>\s*<span[^>]*>©\s*\d{4} Visit Al-Ahsa) \| /, '$1 — ')), DASH);
run('U+202F in visible text', (c) => page0(c, intoMain('Bienvenue !')), { needle: 'U+202F' });
run('U+202F as entity in an attribute', (c) => page0(c, intoMain('<img alt="Bienvenue&#8239;!" src="/x">')), { needle: 'U+202F' });
run('control: U+2014 in body text', (c) => page0(c, intoMain('Oasis — palmeraie')), pass);

// 404
run('404 fr block removed', (c) => { c.notFound = c.notFound.replace('data-lang="fr"', 'data-lang="xx"'); }, { needle: 'كتلة fr مفقودة' });
run('404 fr data-title with U+2014', (c) => { c.notFound = c.notFound.replace(/(data-lang="fr" data-title="[^"|]*)\|/, '$1—'); }, DASH);
run('404 fr block with Arabic', (c) => { c.notFound = c.notFound.replace(/(data-lang="fr"[^>]*>)/, `$1<p>${AR}</p>`); }, ARABIC);

// (ب) والأوصاف: نسخة الصفحة الأولى تصير معلَنة بنظيرة إنجليزية
const advertise = (c) => {
  c.unlisted = c.unlisted.filter((u) => u.path !== c.pages[0].path);
  c.sitemapFr = 1;
  page0(c, (h) => h.replace(/<meta name="robots" content="noindex[^>]*>/, '')
    .replace('</head>', '<link rel="alternate" hreflang="en" href="https://visit-alahsa.com/en/attractions/"></head>'));
};
const frenchOnly = (c) => {
  c.unlisted = c.unlisted.filter((u) => u.path !== c.pages[0].path);
  c.sitemapFr = 1;
  c.pages[0].html = '<!DOCTYPE html><html lang="fr"><head><title>Sites | Visit Al-Ahsa</title>'
    + '<meta name="description" content="Les forts, les palais et les sources de la plus grande oasis du monde.">'
    + '<link rel="alternate" hreflang="en" href="https://visit-alahsa.com/en/attractions/"></head>'
    + '<body><main id="main"><h1>Les sites de la plus grande oasis du monde</h1><p>Découvrez les forts et les palais.</p></main>'
    + '<footer><div class="container ft-bar"><span>© 2026 Visit Al-Ahsa | visit-alahsa.com</span></div></footer></body></html>';
};
run('listed page carrying English blocks', advertise, { needle: 'كتلة إنجليزية' });
run('U+2014 in meta description of a listed page', (c) => { frenchOnly(c); page0(c, (h) => h.replace('content="Les forts', 'content="Les forts — les')); }, DASH);
run('control: listed page, French text only', frenchOnly, pass);
run('control: U+2014 in description of an unlisted page (English fallback)', (c) => page0(c, (h) => h.replace(/(<meta name="description" content=")/, '$1Oasis — ')), pass);

// الحرّاس الإيجابية
run('positive: sitemap lists a /fr/ page not checked', (c) => { c.sitemapFr = 1; }, { needle: 'sitemap' });
run('positive: a dist /fr/ page skipped', (c) => { c.pages = c.pages.slice(1); }, { needle: 'فُحصت' });
run('positive: no /fr/ page at all', (c) => { c.pages = []; c.distFrCount = 0; }, { needle: 'الحدّ الأدنى' });
run('positive: copyright line gone', (c) => page0(c, (h) => h.replace('class="container ft-bar"', 'class="container"')), { needle: 'سطر الحقوق' });

// التحذير لا يُفشل
const w = clone();
frenchOnly(w);
page0(w, (h) => h.replace('Découvrez', "L'oasis. Découvrez"));
const wr = checkFrText(w);
const warned = wr.problems.length === 0 && wr.warnings.some((x) => x.includes("L'oasis"));
console.log(`  ${warned ? 'warns' : 'MISSED'} ASCII apostrophe (warning only)`);
ok &&= warned;

console.log(ok ? 'BREAK-TEST OK' : 'BREAK-TEST FAILED');
process.exit(ok ? 0 : 1);
