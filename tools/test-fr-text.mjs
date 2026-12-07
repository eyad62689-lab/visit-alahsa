// حلقة كسر C88 (tools/check-fr-text.mjs): تُكسر نسخة صفحات /fr/ و404.html في الذاكرة لا dist ولا المصدر،
// وكل حقنة يجب أن تُمسك بالمشكلة المقصودة، وكل ضابط سلبي (نصّ عربي موسوم، سكربت، data-*) يجب أن يمرّ.
//   npm run build && node tools/test-fr-text.mjs
import path from 'node:path';
import { checkFrText, loadFrContext, frTextBlocks, ARABIC_CHAR } from './check-fr-text.mjs';
import { lintFr, normalizeFr } from './fr-typo.mjs';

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
  const goodTag = expect ? 'caught' : 'passes';
  const badTag = expect ? 'MISSED' : 'FALSE POSITIVE';
  const detail = !good && r.problems.length ? ' — ' + r.problems[0] : '';
  console.log(`  ${good ? goodTag : badTag} ${label}${detail}`);
  ok &&= good;
};
const pass = { expect: false };
const page0 = (c, fn) => { c.pages[0].html = fn(c.pages[0].html); };
// صفحة بعينها بمسارها (المعلَنة: /fr/ وفهرس المعالم والسياسات ومن نحن؛ الإبلاغ والشكر noindex)
const pageAt = (c, p, fn) => {
  const pg = c.pages.find((x) => x.path === p);
  if (!pg) throw new Error(`test-fr-text: ${p} not built`);
  pg.html = fn(pg.html);
};
const listedCount = base.stats.listed;
// يضيف كتلة إلى كل نظيرة إنجليزية (في النسخة) كي تُختبر كتلةٌ لا تحملها النظيرة المبنية
const withEn = (c, extra) => {
  const en = c.enHtml;
  c.enHtml = (href) => { const h = en(href); return h ? h.replace('<main id="main"', `<p>${extra}</p><main id="main"`) : h; };
};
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
run('U+2014 in <title>', (c) => page0(c, (h) => h.replace('<title>', '<title>Oasis — ')), DASH);
run('U+2014 in og:title', (c) => page0(c, (h) => h.replace(/(<meta property="og:title" content=")/, '$1Oasis — ')), DASH);
run('U+2014 in copyright line', (c) => page0(c, (h) => h.replace(/(class="container ft-bar"[^>]*>\s*<span[^>]*>©\s*\d{4} Visit Al-Ahsa) \| /, '$1 — ')), DASH);
run('U+202F in visible text', (c) => page0(c, intoMain('Bienvenue !')), { needle: 'U+202F' });
run('U+202F as entity in an attribute', (c) => page0(c, intoMain('<img alt="Bienvenue&#8239;!" src="/x">')), { needle: 'U+202F' });
run('control: U+2014 in body text', (c) => page0(c, intoMain('Oasis — palmeraie')), pass);

// 404
run('404 fr block removed', (c) => { c.notFound = c.notFound.replace('data-lang="fr"', 'data-lang="xx"'); }, { needle: 'كتلة fr مفقودة' });
run('404 fr data-title with U+2014', (c) => { c.notFound = c.notFound.replace(/(data-lang="fr" data-title="[^"|]*)\|/, '$1—'); }, DASH);
run('404 fr block with Arabic', (c) => { c.notFound = c.notFound.replace(/(data-lang="fr"[^>]*>)/, `$1<p>${AR}</p>`); }, ARABIC);

// (ب) والأوصاف: صفحة الإبلاغ (noindex) تصير معلَنة وفيها كتلة من نظيرتها الإنجليزية
const advertise = (c) => {
  withEn(c, 'Spotted an error? Let us know');
  pageAt(c, '/fr/report/', (h) => intoMain('Spotted an error? Let us know')(h.replace(/<meta name="robots" content="noindex[^>]*>/, '')
    .replace('</head>', '<link rel="alternate" hreflang="en" href="https://visit-alahsa.com/en/report/"></head>')));
};
const frenchOnly = (c) => {
  c.unlisted = c.unlisted.filter((u) => u.path !== c.pages[0].path);
  c.sitemapFr = 1;
  c.pages[0].html = '<!DOCTYPE html><html lang="fr"><head><title>Sites | Visit Al-Ahsa</title>'
    + '<meta name="description" content="Les forts, les palais et les sources de la plus grande oasis du monde.">'
    + '<link rel="alternate" hreflang="en" href="https://visit-alahsa.com/en/attractions/"></head>'
    + '<body><main id="main"><h1>Les sites de la plus grande oasis du monde</h1><p>Découvrez les forts et les palais.</p><a href="/fr/">Accueil</a></main>'
    + '<footer><div class="container ft-bar"><span>© 2026 Visit Al-Ahsa | visit-alahsa.com</span></div></footer></body></html>';
};
run('noindex page made listed, carrying English blocks', advertise, { needle: 'كتلة إنجليزية' });
// الصفحات المعلَنة فعلاً: كتلة منسوخة من النظيرة الإنجليزية تُمسك، ورقم الفصل والمقياس الثابت لا يُمسكان
const EN_BLOCK = 'Jabal Al-Qarah from dawn to sunset';
run('listed home carrying a block of its English counterpart', (c) => pageAt(c, '/fr/', intoMain(EN_BLOCK)), { needle: 'كتلة إنجليزية' });
run('listed attractions index carrying an English block', (c) => { withEn(c, 'Pick a category and start exploring'); pageAt(c, '/fr/attractions/', intoMain('Pick a category and start exploring')); }, { needle: 'كتلة إنجليزية' });
run('chapter number followed by English text', (c) => { withEn(c, '03 · Jabal Al-Qarah by day'); pageAt(c, '/fr/', intoMain('03 · Jabal Al-Qarah by day')); }, { needle: 'كتلة إنجليزية' });
run('measure followed by an English word', (c) => { withEn(c, '10 km away'); pageAt(c, '/fr/', intoMain('10 km away')); }, { needle: 'كتلة إنجليزية' });
run('control: chapter number followed by a source name', (c) => { withEn(c, '07 · Qasr Ibrahim'); pageAt(c, '/fr/', intoMain('07 · Qasr Ibrahim')); }, pass);
run('control: invariant measure (10 km)', (c) => { withEn(c, '10 km'); pageAt(c, '/fr/legal/', intoMain('10 km')); }, pass);
run('U+2014 in meta description of a listed page', (c) => { frenchOnly(c); page0(c, (h) => h.replace('content="Les forts', 'content="Les forts — les')); }, DASH);
run('control: listed page, French text only', frenchOnly, pass);
run('control: U+2014 in description of a noindex page', (c) => pageAt(c, '/fr/report/', (h) => h.replace(/(<meta name="description" content=")/, '$1Oasis — ')), pass);
run('U+2014 in description of a listed page', (c) => pageAt(c, '/fr/attractions/', (h) => h.replace(/(<meta name="description" content=")/, '$1Oasis — ')), DASH);

// (d) /en/ links whose /fr/ counterpart is built
const EN_TWIN = { needle: 'رابطاً إلى /en/' };
const LEISURE_PAGE = '/fr/attractions/qaisariyah/';
run('regression: leisure attraction back button and breadcrumb to /en/souqs-parks-farms/',
  (c) => pageAt(c, LEISURE_PAGE, (h) => h.replaceAll('/fr/souqs-parks-farms/', '/en/souqs-parks-farms/')), EN_TWIN);
run('regression: leisure hub JSON-LD breadcrumb to /en/souqs-parks-farms/',
  (c) => pageAt(c, '/fr/souqs-parks-farms/', (h) => h.replace(/("item":"https:\/\/visit-alahsa\.com)\/fr\/souqs-parks-farms\//, '$1/en/souqs-parks-farms/')), EN_TWIN);
run('a[href] to /en/attractions/ in body', (c) => page0(c, intoMain('<a href="/en/attractions/">Sites</a>')), EN_TWIN);
run('absolute a[href] with fragment', (c) => page0(c, intoMain('<a href="https://visit-alahsa.com/en/souqs-parks-farms/#cat-market">Souks</a>')), EN_TWIN);
run('JSON-LD breadcrumb item to /en/', (c) => page0(c, intoMain('<script type="application/ld+json">{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":2,"name":"Souks","item":"https://visit-alahsa.com/en/souqs-parks-farms/"}]}</script>')), EN_TWIN);
run('JSON-LD url with escaped slashes', (c) => page0(c, intoMain(String.raw`<script type="application/ld+json">{"url":"https:\/\/visit-alahsa.com\/en\/attractions\/"}</script>`)), EN_TWIN);
run('a[href] with lang="fr" to /en/', (c) => page0(c, intoMain('<a lang="fr" href="/en/attractions/">Sites</a>')), EN_TWIN);
run('control: /en/ page with no /fr/ counterpart (tour guides)', (c) => page0(c, intoMain('<a href="/en/tour-guides/">Guides</a>')), pass);
run('control: language switcher item (lang="en")', (c) => page0(c, intoMain('<a class="lang-item" href="/en/attractions/" lang="en" dir="ltr">English</a>')), pass);
run('control: language suggestion link (hreflang="en")', (c) => page0(c, intoMain('<a class="ls-cta" href="/en/attractions/" hreflang="en">English</a>')), pass);
run('control: <link rel="alternate"> to /en/', (c) => page0(c, (h) => h.replace('</head>', '<link rel="alternate" hreflang="en" href="https://visit-alahsa.com/en/attractions/"></head>')), pass);
run('control: JSON-LD url to /fr/', (c) => page0(c, intoMain('<script type="application/ld+json">{"url":"https://visit-alahsa.com/fr/attractions/"}</script>')), pass);
run('positive: a /fr/ page without any link', (c) => page0(c, (h) => h.replace(/<a\b[^>]*>/gi, '<span>')), { needle: 'بلا أي رابط' });

// الحرّاس الإيجابية
run('positive: sitemap lists a /fr/ page not checked', (c) => { c.sitemapFr = listedCount + 1; }, { needle: 'sitemap' });
run('positive: every /fr/ page unlisted', (c) => { c.unlisted = c.pages.map((p) => ({ path: p.path, noindex: true })); c.sitemapFr = 0; }, { needle: 'معلَنة فقط' });
run('positive: a dist /fr/ page skipped', (c) => { c.pages = c.pages.slice(1); }, { needle: 'فُحصت' });
run('positive: no /fr/ page at all', (c) => { c.pages = []; c.distFrCount = 0; }, { needle: 'الحدّ الأدنى' });
run('positive: copyright line gone', (c) => page0(c, (h) => h.replace('class="container ft-bar"', 'class="container"')), { needle: 'سطر الحقوق' });

// tools/fr-typo.mjs lintFr skips exactly the elements C88 drops (Arabic-script lang), and nothing else: the same
// fragment must be judged alike by both (Arabic letters flagged by C88 <=> AR error from lintFr)
function lintAlignedWithC88() {
  let aligned = true;
  const AR_WORD = 'بَنْزَهِير';
  const cases = [
    { label: 'lang="ar" span', frag: `Le mot <span lang="ar" dir="rtl">${AR_WORD}</span> vient du persan.`, arabic: false },
    { label: 'lang="ur" span', frag: `Le mot <span lang="ur">${AR_WORD}</span> vient du persan.`, arabic: false },
    { label: 'lang="ar-SA" span', frag: `Le mot <span lang="ar-SA">${AR_WORD}</span> vient du persan.`, arabic: false },
    { label: 'lang="AR" upper case', frag: `Le mot <span lang="AR">${AR_WORD}</span> vient du persan.`, arabic: false },
    { label: 'Arabic outside any tag', frag: `Le mot ${AR_WORD} vient du persan.`, arabic: true },
    { label: 'lang="en" span', frag: `Le mot <span lang="en">${AR_WORD}</span> vient du persan.`, arabic: true },
    { label: 'Arabic after a closed lang="ar" span', frag: `<span lang="ar">${AR_WORD}</span> puis ${AR_WORD}.`, arabic: true },
    { label: 'span without lang', frag: `Le mot <span dir="rtl">${AR_WORD}</span> vient du persan.`, arabic: true },
  ];
  for (const { label, frag, arabic } of cases) {
    const c88 = frTextBlocks(`<p>${frag}</p>`).blocks.some((b) => ARABIC_CHAR.test(b));
    const lint = lintFr(frag, { markers: { banned: [], limited: [] } }).some((p) => p.id === 'AR');
    const typoSafe = normalizeFr(frag).includes(/<span[^>]*>[^<]*<\/span>/.exec(frag)?.[0] ?? '');
    const good = c88 === arabic && lint === arabic && typoSafe;
    console.log(`  ${good ? 'aligned' : 'MISALIGNED'} lintFr/C88: ${label} (C88 ${c88 ? 'flags' : 'passes'}, lintFr ${lint ? 'flags' : 'passes'})`);
    aligned &&= good;
  }
  // the content of a lang="ar" element is left byte for byte by normalizeFr (no French spacing inside the verse)
  const verse = '<span lang="ar" dir="rtl">قال: «نعم»!</span>';
  const kept = normalizeFr(`Il dit : ${verse}`) === `Il dit : ${verse}`;
  console.log(`  ${kept ? 'kept' : 'CHANGED'} normalizeFr leaves a lang="ar" element byte for byte`);
  return aligned && kept;
}
ok &&= lintAlignedWithC88();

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
