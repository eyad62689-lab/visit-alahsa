// ملف llms.txt — يُولَّد وقت البناء لا يُكتب يدوياً.
//
// كان ملفاً ثابتاً في public/ فيه عددان مكتوبان بخط اليد (58 معلماً، 20 منشأة)
// يتقادمان بصمت مع أول إضافة. الأعداد هنا تُشتقّ من مجموعة المعالم ومن dining.ts،
// فيستحيل التضارب بنيوياً بين هذا الملف والرئيسية والخريطة (تدقيق 2026-08-30).
//
// قاعدة الموقع: أرقام لاتينية (0-9) دائماً.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

import { EVENTS_AR, EVENTS_RU, EVENTS_DE } from '../data/events';
import { sitemapPairs } from '../lib/page-dates';
import { ruCount as ruNounCount, type RuForms } from '../lib/ru-count';
import { SIGHT_CATEGORIES } from '../data/attraction-scopes';
import { attractionHref, blogHref, STORES_ALT, TOOLS_ALT, MARKETS_ALT } from '../lib/routes';
import { TRANSPORT_ALT } from '../data/transport-i18n';
import { EMERGENCY_ALT } from '../data/emergency-i18n';
import { PAGE as TRANSPORT_PAGE } from '../data/transport';
import { PAGE as EMERGENCY_PAGE } from '../data/emergency';
import { PAGE as MARKETS_PAGE } from '../data/farmers-markets';
import { PAGE as TOOLS_PAGE } from '../data/travel-tools';
import storesAr from '../data/stores-directory.ar.json';
import storesEn from '../data/stores-directory.en.json';
import { isThinAttraction } from '../lib/publish';
import { LANG_META } from '../i18n/langs';
import { isUnlisted } from '../i18n/unlisted';
import { ui } from '../i18n/ui';
import { TRAILS } from '../data/trails';
import { VISA_GUIDE_ALT } from '../lib/visa-guide.mjs';

const SITE = 'https://visit-alahsa.com';

// ── Russian main sections ────────────────────────────────────────────────────
// The hub list is derived from the sitemap pairs (src/lib/page-dates.ts): every listed /ru/<section>/ page
// that is not unlisted, minus the home and attractions index (on the line above the list) and the policies
// page (not a section; the ar/en blocks do not list it either). Each label is an existing approved string
// of the ru dictionary, keyed by the path segment; a new ru hub without a label here fails the build.
const RU_HUB_LABEL: Record<string, string> = {
  'souqs-parks-farms': 'nav.leisure',
  map: 'nav.map',
  'terrain-map': 'map.terrain',
  fruits: 'nav.fruits',
  food: 'nav.food',
  'restaurants-cafes': 'nav.dining',
  stay: 'nav.stay',
  events: 'nav.events',
  'plan-your-trip': 'nav.plan',
  'visa-guide': 'foot.l.visa',
  unesco: 'foot.l.unesco',
  'getting-around': 'foot.l.transport',
  emergency: 'foot.l.emergency',
  'online-stores': 'nav.stores',
  trails: 'trails.title',
  blog: 'blog.title',
};
const RU_HUB_SKIP = new Set(['/ru/', '/ru/attractions/', '/ru/legal/']);
// Russian noun forms [one, few, many] for the counts, keyed like RU_HUB_LABEL (plus 'attractions').
// Empty until approved forms arrive from ru-translation-pipeline; without forms the count is shown
// as a bare number in brackets, which needs no Russian wording.
const RU_COUNT_FORMS: Partial<Record<string, RuForms>> = {};

// ── German main sections ─────────────────────────────────────────────────────
// The same derivation as the Russian block, with labels from the de dictionary (the same keys: every one is
// an existing approved German string). Counts are bare numbers in brackets, so no German wording is added.
const DE_HUB_LABEL: Record<string, string> = { ...RU_HUB_LABEL };
const DE_HUB_SKIP = new Set(['/de/', '/de/attractions/', '/de/legal/']);

export const GET: APIRoute = async () => {
  const attractions = await getCollection('attractions');
  const posts = await getCollection('blog');

  const attractionCount = attractions.length;
  // listed pages only (not thin/noindex, not unlisted), the same rule as the per-language lists below
  const listedIn = (lang: 'zh' | 'de' | 'ru') => attractions.filter((e) => e.data[`title_${lang}`] && !isThinAttraction(e) && !isUnlisted(attractionHref(e.data, lang))).length;
  const zhCount = listedIn('zh');
  const deCount = listedIn('de');
  const ruCount = listedIn('ru');
  const trCount = attractions.filter((e) => e.data.title_tr && !isThinAttraction(e) && !isUnlisted(attractionHref(e.data, 'tr'))).length;
  // الأوردو: العدد مشتقّ من title_ur، ويُحسب المعلَن وحده — صفحةٌ في src/i18n/unlisted.ts لا تُذكر
  // هنا كما لا تُذكر في hreflang ولا sitemap، فيظهر سطر النسخة الأوردية وقسمها يوم تُعلَن أول صفحة.
  const urListed = attractions.filter((e) => e.data.title_ur && !isThinAttraction(e) && !isUnlisted(attractionHref(e.data, 'ur')));
  const urCount = urListed.length;
  const urIndexes = ['/ur/', '/ur/attractions/'].filter((p) => !isUnlisted(p));
  const trIndexes = ['/tr/', '/tr/attractions/'].filter((p) => !isUnlisted(p));
  const idx = (paths: string[]) => paths.map((p) => `[${SITE}${p}](${SITE}${p})`).join(' · ');
  const diningCount = (await getCollection('dining')).length;
  const stayCount = (await getCollection('stay')).length;
  // المواسم المتكرّرة وحدها — النصّ أدناه يصفها بالتكرار، والفعالية المؤقتة ليست منها
  const eventCount = EVENTS_AR.filter((e) => !e.oneOff).length;
  const oneOffCount = EVENTS_AR.filter((e) => e.oneOff).length;
  // Arabic counted noun: 3-10 take the plural, 11 and above the accusative singular
  const arCount = (n: number, plural: string, single: string) => `${n} ${n >= 3 && n <= 10 ? plural : single}`;
  // distinct UNESCO component ids carried by attraction pages
  const unescoCount = new Set(attractions.map((e) => e.data.unesco).filter(Boolean)).size;
  // المقالات تُعدّ بالموضوع لا بالملف (لكل موضوع ملف عربي وآخر إنجليزي)
  const topicCount = new Set(posts.filter((p) => !p.data.draft).map((p) => p.data.key)).size;

  // Russian main sections: links with ru dictionary labels; counts are what each ru page itself lists
  // (the same rule as the ar/en blocks: derived at build time, never typed by hand).
  const ruPaths = (await sitemapPairs()).map((p) => p.ru).filter((p): p is string => Boolean(p) && !isUnlisted(p!));
  const ruLabel = (key: string): string => {
    const v = (ui.ru as Record<string, string>)[key];
    if (!v) throw new Error(`llms.txt: ui.ru has no "${key}"`);
    return v;
  };
  const ruCountOf: Record<string, number> = {
    // what /ru/attractions/ itself lists (its «Здесь N …» lead): the sight categories
    attractions: attractions.filter((e) => (SIGHT_CATEGORIES as readonly string[]).includes(e.data.category)).length,
    events: EVENTS_RU.length,
    'restaurants-cafes': diningCount,
    stay: (await getCollection('stay')).filter((e) => e.data.blurb_ru).length,
    trails: ruPaths.filter((p) => /^\/ru\/trails\/[^/]+\/$/.test(p)).length,
    blog: posts.filter((p) => p.data.lang === 'ru' && !p.data.draft).length,
  };
  const ruNum = (key: string): string => {
    const n = ruCountOf[key];
    if (n === undefined) return '';
    const forms = RU_COUNT_FORMS[key];
    return forms ? ` (${ruNounCount(n, forms)})` : ` (${n})`;
  };
  const ruHubs = ruPaths.filter((p) => /^\/ru\/[^/]+\/$/.test(p) && !RU_HUB_SKIP.has(p)).map((p) => {
    const seg = p.slice(4, -1);
    const key = RU_HUB_LABEL[seg];
    if (!key) throw new Error(`llms.txt: no Russian label mapped for ${p} (add it to RU_HUB_LABEL)`);
    return `- [${ruLabel(key)}${ruNum(seg)}](${SITE}${p})`;
  });
  const ruMain = [`- [${ruLabel('crumb.home')}](${SITE}/ru/) · [${ruLabel('nav.attractions')}${ruNum('attractions')}](${SITE}/ru/attractions/)`, ...ruHubs].join('\n');

  // German main sections: as the Russian block, from the de sitemap paths and de dictionary labels; the
  // description line is the independence line every de page shows in its footer (foot.independence).
  const dePaths = (await sitemapPairs()).map((p) => p.de).filter((p): p is string => Boolean(p) && !isUnlisted(p!));
  const deLabel = (key: string): string => {
    const v = (ui.de as Record<string, string>)[key];
    if (!v) throw new Error(`llms.txt: ui.de has no "${key}"`);
    return v;
  };
  const deCountOf: Record<string, number> = {
    attractions: ruCountOf.attractions,
    events: EVENTS_DE.length,
    'restaurants-cafes': diningCount,
    stay: (await getCollection('stay')).filter((e) => e.data.blurb_de).length,
    trails: dePaths.filter((p) => /^\/de\/trails\/[^/]+\/$/.test(p)).length,
    blog: posts.filter((p) => p.data.lang === 'de' && !p.data.draft).length,
  };
  const deNum = (key: string): string => (deCountOf[key] === undefined ? '' : ` (${deCountOf[key]})`);
  const deHubs = dePaths.filter((p) => /^\/de\/[^/]+\/$/.test(p) && !DE_HUB_SKIP.has(p)).map((p) => {
    const seg = p.slice(4, -1);
    const key = DE_HUB_LABEL[seg];
    if (!key) throw new Error(`llms.txt: no German label mapped for ${p} (add it to DE_HUB_LABEL)`);
    return `- [${deLabel(key)}${deNum(seg)}](${SITE}${p})`;
  });
  const deMain = [deLabel('foot.independence'), '', `- [${deLabel('crumb.home')}](${SITE}/de/) · [${deLabel('nav.attractions')}${deNum('attractions')}](${SITE}/de/attractions/)`, ...deHubs].join('\n');
  // قوائم النسخ الجزئية (الخطوة 8): الصفحات المعلَنة فقط — بعنوان معتمد من خط الترجمة
  // ودون عتبة الصفحة الرقيقة (المحجوبة noindex في C23) — مرتبةً كترتيب الفهرس.
  const listed = attractions.filter((e) => !isThinAttraction(e)).sort((a, b) => a.data.order - b.data.order);
  const titleIn = (e: (typeof listed)[number], lang: 'ar' | 'en' | 'zh' | 'de' | 'ru' | 'ur' | 'tr') =>
    lang === 'ar' ? e.data.title : e.data[`title_${lang}`];
  const langList = (lang: 'ar' | 'en' | 'zh' | 'de' | 'ru' | 'ur' | 'tr') => [
    ...listed.filter((e) => titleIn(e, lang) && (lang === 'ar' || lang === 'en' || !isUnlisted(attractionHref(e.data, lang)))).map((e) => `- [${titleIn(e, lang)}](${SITE}${encodeURI(attractionHref(e.data, lang))})`),
    // مقالات المدونة بتلك اللغة (الخطوة 10) — بعناوينها المعتمدة من خط ترجمتها
    ...posts.filter((p) => p.data.lang === lang && !p.data.draft).map((p) => `- [${p.data.title}](${SITE}${encodeURI(blogHref(p.data))})`),
  ].join('\n');

  const body = `# زوروا الأحساء — Visit Al-Ahsa

> دليل سياحي رقمي مستقل لمحافظة الأحساء في المنطقة الشرقية بالسعودية — أكبر واحة في العالم وموقع تراث عالمي مسجل في اليونسكو منذ 2018. المحتوى موثق: المواعيد والرسوم لا تُنشر إلا بعد التحقق، وما لم يتأكد يوسم «بانتظار التأكيد».

زوروا الأحساء مبادرة مستقلة — ليست جهة حكومية ولا تمثل أي هيئة رسمية. Visit Al-Ahsa is an independent initiative, not a government body. من نحن: ${SITE}/من-نحن/ | About: ${SITE}/en/about/ | البريد: info@visit-alahsa.com

النسخة العربية على الجذر، والإنجليزية تحت \`/en/\`، ونسخة صينية جزئية تحت \`/zh/\` (${zhCount} معلماً حتى الآن)، ونسخة ألمانية جزئية تحت \`/de/\` (${deCount} ${deCount === 1 ? 'معلم' : 'معلماً'} حتى الآن)، ونسخة روسية جزئية تحت \`/ru/\` (${ruCount} ${ruCount === 1 ? 'معلم' : 'معلماً'} حتى الآن)${urCount ? `، ونسخة أوردية جزئية تحت \`/ur/\` (${urCount} ${urCount === 1 ? 'معلم' : 'معلماً'} حتى الآن)` : ''}${trCount ? `، ونسخة تركية جزئية تحت \`/tr/\` (${trCount} ${trCount === 1 ? 'معلم' : 'معلماً'} حتى الآن)` : ''}.

## الأقسام الرئيسية — Main sections

- [المعالم (${attractionCount} معلماً بصفحات مفردة)](${SITE}/معالم/) | [Attractions](${SITE}/en/attractions/): جبل القارة، قصر إبراهيم، مسجد جواثا، العقير، المتاحف، العيون والبحيرات.
- [الأسواق والمنتزهات والمزارع](${SITE}/أسواق-ومنتزهات-ومزارع/) | [Souqs, Parks & Farms](${SITE}/en/souqs-parks-farms/): سوق القيصرية، الحدائق، مزارع النخيل والليمون الحساوي.
- [الفعاليات والمواسم (${arCount(eventCount, 'مواسم متكررة', 'موسماً متكرراً')}${oneOffCount ? ` و${oneOffCount === 1 ? 'فعالية مؤقتة' : oneOffCount === 2 ? 'فعاليتان مؤقتتان' : arCount(oneOffCount, 'فعاليات مؤقتة', 'فعاليةً مؤقتة')}` : ''})](${SITE}/فعاليات/) | [Events](${SITE}/en/events/): مهرجانات الواحة على مدار السنة — مواعيد النسخ تُنشر عند تأكيدها رسمياً فقط.
- [ثمار الواحة](${SITE}/ثمار/) | [Oasis Fruits](${SITE}/en/fruits/): تمور الخلاص، الليمون الأحسائي، ومواسم القطاف.
- [المطبخ الأحسائي](${SITE}/أكلات/) | [Al-Ahsa Cuisine](${SITE}/en/food/): الأرز الأحسائي، المندي، الهريس، خبز التمر وحلويات الواحة.
- [المطاعم والمقاهي (${diningCount} منشأة بمواقع خرائط قوقل)](${SITE}/مطاعم-ومقاهي/) | [Restaurants & Cafés](${SITE}/en/restaurants-cafes/)
- [إقامتك في الأحساء (${arCount(stayCount, 'أماكن', 'مكاناً')} بمواقع خرائط قوقل)](${SITE}/إقامة/) | [Places to Stay](${SITE}/en/stay/): نُزلٌ تراثي في حي الكوت، وفندقٌ على ساحل العقير، وشاليهات بمسابح خاصة في الهفوف — بطاقات وصفية لا ترشيحات.
- [المدونة (${arCount(topicCount, 'مقالات', 'مقالاً')} بالعربية والإنجليزية)](${SITE}/مدونة/) | [Blog](${SITE}/en/blog/): مسارات 24 و48 ساعة، الحرف اليدوية، الهدايا، وهل تستحق الأحساء الزيارة.
- [خطط لرحلتك](${SITE}/خطط/) | [Plan your trip](${SITE}/en/plan-your-trip/): كيفية الوصول ومسارات مقترحة وأسئلة شائعة.
- [دليل التأشيرات: تأشيرة زيارة السعودية لرحلة الأحساء](${SITE}${VISA_GUIDE_ALT.ar}) | [Visa guide](${SITE}${VISA_GUIDE_ALT.en}): 8 مسارات، لمن كل مسار وصلاحيته ورابط التقديم الرسمي — بلا رسوم ولا معلومة غير مؤكدة.
- [${TRANSPORT_PAGE.ar.title}](${SITE}${TRANSPORT_ALT.ar}) | [${TRANSPORT_PAGE.en.title}](${SITE}${TRANSPORT_ALT.en})
- [${EMERGENCY_PAGE.ar.title}](${SITE}${EMERGENCY_ALT.ar}) | [${EMERGENCY_PAGE.en.title}](${SITE}${EMERGENCY_ALT.en})
- [${TOOLS_PAGE.ar.title}](${SITE}${TOOLS_ALT.ar}) | [${TOOLS_PAGE.en.title}](${SITE}${TOOLS_ALT.en})
- [${MARKETS_PAGE.ar.seoTitle}](${SITE}${MARKETS_ALT.ar}) | [${MARKETS_PAGE.en.seoTitle}](${SITE}${MARKETS_ALT.en})
- [${storesAr.seo.h1}](${SITE}${STORES_ALT.ar}) | [${storesEn.seo.h1}](${SITE}${STORES_ALT.en})
- [واحة الأحساء في اليونسكو](${SITE}/اليونسكو/) | [UNESCO World Heritage](${SITE}/en/unesco/): مكوّنات موقع التراث العالمي 1563 الاثنا عشر، منها ${unescoCount} لها صفحات معالم مفردة.
- [مسارات مقترحة (${TRAILS.length} مسارات)](${SITE}/trails/) | [Suggested trails](${SITE}/en/trails/): ${TRAILS.map((t) => t.ar.title).join('، ')}.
- [خريطة المعالم](${SITE}/خريطة/) | [Map](${SITE}/en/map/) — و[الخريطة التضاريسية 3D](${SITE}/خريطة-تضاريس/) | [Terrain map](${SITE}/en/terrain-map/)

## Main sections (English mirror)

- [Attractions](${SITE}/en/attractions/) — ${attractionCount} places with individual pages: Jabal Al-Qarah, Qasr Ibrahim, Jawatha Mosque, Al-Uqair, museums, springs and lakes. Each page carries verified opening hours and fees where confirmed (structured as openingHoursSpecification / isAccessibleForFree).
- [Souqs, Parks & Farms](${SITE}/en/souqs-parks-farms/) — Al-Qaisariyah Souq, gardens, date-palm and Hasawi-lime farms.
- [Events](${SITE}/en/events/) — ${eventCount} recurring seasons${oneOffCount ? ` and ${oneOffCount} one-off ${oneOffCount === 1 ? 'event' : 'events'}` : ''}; dates of an edition are published only once officially confirmed.
- [Oasis Fruits](${SITE}/en/fruits/) — Khalas dates, the Hasawi lime and harvest seasons, with a season table.
- [Al-Ahsa Cuisine](${SITE}/en/food/) — Hasawi rice, mandi, harees, date bread and oasis sweets.
- [Restaurants & Cafés](${SITE}/en/restaurants-cafes/) — ${diningCount} places with Google Maps locations; no prices, no rankings.
- [Places to Stay](${SITE}/en/stay/) — ${stayCount} places with Google Maps locations; descriptive cards, not recommendations.
- [Blog](${SITE}/en/blog/) — ${topicCount} topics in Arabic and English: 24- and 48-hour itineraries, handicrafts, gifts, and whether Al-Ahsa is worth the visit.
- [Plan your trip](${SITE}/en/plan-your-trip/) — getting there, suggested routes, FAQ, and a table of verified hours and fees.
- [${TRANSPORT_PAGE.en.title}](${SITE}${TRANSPORT_ALT.en})
- [${EMERGENCY_PAGE.en.title}](${SITE}${EMERGENCY_ALT.en})
- [${TOOLS_PAGE.en.title}](${SITE}${TOOLS_ALT.en})
- [${MARKETS_PAGE.en.seoTitle}](${SITE}${MARKETS_ALT.en})
- [${storesEn.seo.h1}](${SITE}${STORES_ALT.en})
- [UNESCO World Heritage](${SITE}/en/unesco/) — the twelve components of site 1563 (inscribed 2018); ${unescoCount} of them also have their own attraction pages.
- [Suggested trails](${SITE}/en/trails/) — ${TRAILS.length} suggested itineraries: ${TRAILS.map((t) => t.en.title).join(', ')}.
- [Map](${SITE}/en/map/) and [Terrain map](${SITE}/en/terrain-map/)

## ${LANG_META.ar.native} — ${ui.ar['nav.attractions']}

${langList('ar')}

## ${LANG_META.en.native} — ${ui.en['nav.attractions']}

${langList('en')}

## ${LANG_META.zh.native} — ${ui.zh['nav.attractions']}

- [${SITE}/zh/](${SITE}/zh/) · [${SITE}/zh/attractions/](${SITE}/zh/attractions/)
${langList('zh')}

## ${LANG_META.de.native}

${deMain}

## ${LANG_META.de.native} — ${ui.de['nav.attractions']}

${langList('de')}

## ${LANG_META.ru.native}

${ruMain}

## ${LANG_META.ru.native} — ${ui.ru['nav.attractions']}

${langList('ru')}
${urCount || urIndexes.length ? `
## ${LANG_META.ur.native}

${urIndexes.length ? `- ${urIndexes.map((p) => `[${SITE}${p}](${SITE}${p})`).join(' · ')}\n` : ''}${langList('ur')}
` : ''}${trCount || trIndexes.length ? `
## ${LANG_META.tr.native} — ${ui.tr['nav.attractions']}

${trIndexes.length ? `- ${idx(trIndexes)}
` : ''}${langList('tr')}
` : ''}
## حقائق أساسية — Key facts

- الأحساء: أكثر من 2.5 مليون نخلة، تراث اليونسكو العالمي 2018، مدينتاها الرئيسيتان الهفوف والمبرز.
- Al-Ahsa: 2.5M+ date palms, UNESCO World Heritage (2018), main cities Al-Hofuf and Al-Mubarraz, Eastern Province, Saudi Arabia.

## ملفات — Meta

- [خريطة الموقع](${SITE}/sitemap.xml)
- تصحيح المعلومات: ${SITE}/أبلغ/ — والتواصل: info@visit-alahsa.com
- Corrections: ${SITE}/en/report/ — contact: info@visit-alahsa.com
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
