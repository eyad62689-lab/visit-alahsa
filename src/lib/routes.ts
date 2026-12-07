// روابط المعالم المركزية — المصدر الوحيد لبناء رابط صفحة معلم.
//
// لماذا: canonical يصدر بشرطة ختامية، وأي href أو hreflang بدونها يُهمَل زوجه
// ويمرّ بـ301 (تدقيق 2026-08-28 — كانت 11 موضعاً متفرقاً تبني الرابط يدوياً
// وكلها بلا شرطة). أُصلحت المواضع بالشرطة في الدفعة الثانية، وهذه الدالة تحسم
// الأمر بنيوياً: من يبني رابط معلم يستدعيها ولا يركّب المسار بنفسه.
import type { Lang } from '../i18n/ui';

type AttractionSlugs = { slug_ar: string; slug_en: string; title_zh?: string; title_de?: string; title_ru?: string; title_ur?: string; title_tr?: string; title_fr?: string; body_fr?: string };

/** لغة المسار لما لم يُبنَ بالأوردو بعد: تحت /ur/ اليوم الرئيسية وفهرس المعالم وصفحات
 *  المعالم الحاملة title_ur وحدها، وكل ما عداها (الصفحات الثابتة، دليل المتاجر، وأقسام
 *  الترويسة والتذييل) يقصد نظيره الإنجليزي — لا رابط إلى صفحة أوردية غير مبنية.
 *  يُحذف استعمالها من كل دالة يوم يُبنى مسارها تحت /ur/. */
export const builtLang = (lang: Lang): Exclude<Lang, 'ur' | 'tr' | 'fr'> => (lang === 'ur' || lang === 'tr' || lang === 'fr' ? 'en' : lang);

/** رابط صفحة المعلم بلغة الطلب — بشرطة ختامية دائماً (تطابق canonical).
 *  zh وde وru وur تشارك الإنجليزية الـslug اللاتيني تحت بادئة لغتها. */
export const attractionHref = (d: AttractionSlugs, lang: Lang): string =>
  lang === 'ar' ? `/معالم/${d.slug_ar}/` : `/${lang}/attractions/${d.slug_en}/`;

/** روابط المعلم بلغاته — لحقول alt (مصدر hreflang ومبدّل اللغة).
 *  zh يُدرج فقط حين يحمل المعلم ترجمة صينية معتمدة (title_zh)، وde حين يحمل
 *  ترجمة ألمانية معتمدة (title_de)، وru حين يحمل title_ru، وur حين يحمل title_ur —
 *  فلا يظهر hreflang أو خيار في المبدّل لصفحة غير موجودة. */
export const attractionAlt = (d: AttractionSlugs): { ar: string; en: string; zh?: string; de?: string; ru?: string; ur?: string; tr?: string; fr?: string } => ({
  ar: attractionHref(d, 'ar'),
  en: attractionHref(d, 'en'),
  ...(d.title_zh ? { zh: attractionHref(d, 'zh') } : {}),
  ...(d.title_de ? { de: attractionHref(d, 'de') } : {}),
  ...(d.title_ru ? { ru: attractionHref(d, 'ru') } : {}),
  ...(d.title_ur ? { ur: attractionHref(d, 'ur') } : {}),
  ...(d.title_tr ? { tr: attractionHref(d, 'tr') } : {}),
  // fr: the page gate is body_fr (attractionPagesBy('body_fr')); title_fr/summary_fr feed the cards only
  ...(d.body_fr ? { fr: attractionHref(d, 'fr') } : {}),
});

type DiningSlugs = { slug_ar: string; slug_en: string; body_zh?: string; body_ru?: string; body_de?: string; body_ur?: string; body_tr?: string; body_fr?: string };

/** رابط صفحة المنشأة (مطعم/مقهى) — بشرطة ختامية دائماً، للسبب نفسه أعلاه. */
export const diningHref = (d: DiningSlugs, lang: Lang): string =>
  lang === 'ar' ? `/مطاعم-ومقاهي/${d.slug_ar}/` : `/${lang}/restaurants-cafes/${d.slug_en}/`;

/** روابط المنشأة بلغاتها — مصدر hreflang ومبدّل اللغة. الصينية والألمانية والروسية
 *  تُدرج كلٌّ منها متى حملت المنشأة body_zh/body_de/body_ru المعتمد (بوابة صفحتها،
 *  على سابقة stayAlt) — فلا يقود المبدّل إلى 404. */
export const diningAlt = (d: DiningSlugs): { ar: string; en: string; zh?: string; de?: string; ru?: string; ur?: string; tr?: string; fr?: string } => ({
  ar: diningHref(d, 'ar'),
  en: diningHref(d, 'en'),
  ...(d.body_zh?.trim() ? { zh: diningHref(d, 'zh') } : {}),
  ...(d.body_de?.trim() ? { de: diningHref(d, 'de') } : {}),
  ...(d.body_ru?.trim() ? { ru: diningHref(d, 'ru') } : {}),
  // بوابة الأوردو body_ur كأخواتها؛ ومسار /ur/restaurants-cafes/<slug>/ يُبنى مع دفعته
  // (متنٌ أوردي قبل المسار يُفشل فاحص الروابط لا يمرّ صامتاً)
  ...(d.body_ur?.trim() ? { ur: diningHref(d, 'ur') } : {}),
  // والتركية body_tr بالبوابة نفسها (مسار /tr/restaurants-cafes/<slug>/ قائم منذ tr-stay-dining-1)
  ...(d.body_tr?.trim() ? { tr: diningHref(d, 'tr') } : {}),
  // fr: same gate; its /fr/restaurants-cafes/<slug>/ route lands with its batch (check-links fails before that)
  ...(d.body_fr?.trim() ? { fr: diningHref(d, 'fr') } : {}),
});

type StaySlugs = { slug_ar: string; slug_en: string; body_zh?: string; body_ru?: string; body_de?: string; body_ur?: string; body_tr?: string; body_fr?: string };

/** رابط صفحة مكان الإقامة — بشرطة ختامية دائماً، للسبب نفسه أعلاه. */
export const stayHref = (d: StaySlugs, lang: Lang): string =>
  lang === 'ar' ? `/إقامة/${d.slug_ar}/` : `/${lang}/stay/${d.slug_en}/`;

/** روابط مكان الإقامة بلغاتها — مصدر hreflang ومبدّل اللغة. الصينية والألمانية
 *  والروسية تُدرج كلٌّ منها متى حمل المكان body_zh/body_de/body_ru المعتمد (بوابة
 *  صفحته، على سابقة title_de/title_ru) — فلا يقود المبدّل إلى 404. */
export const stayAlt = (d: StaySlugs): { ar: string; en: string; zh?: string; de?: string; ru?: string; ur?: string; tr?: string; fr?: string } => ({
  ar: stayHref(d, 'ar'),
  en: stayHref(d, 'en'),
  ...(d.body_zh?.trim() ? { zh: stayHref(d, 'zh') } : {}),
  ...(d.body_de?.trim() ? { de: stayHref(d, 'de') } : {}),
  ...(d.body_ru?.trim() ? { ru: stayHref(d, 'ru') } : {}),
  // بوابة الأوردو body_ur، ومسار /ur/stay/<slug>/ يُبنى مع دفعته (كما في diningAlt)
  ...(d.body_ur?.trim() ? { ur: stayHref(d, 'ur') } : {}),
  ...(d.body_tr?.trim() ? { tr: stayHref(d, 'tr') } : {}),
  ...(d.body_fr?.trim() ? { fr: stayHref(d, 'fr') } : {}),
});

type PostSlugs = { lang: string; slug: string };

/** رابط صفحة المقال بلغة ملفه — بشرطة ختامية دائماً. العربية على الجذر، وسواها
 *  تحت بادئة لغتها (/en/blog/ و/zh/blog/ …) على النمط نفسه. */
export const blogHref = (d: PostSlugs): string =>
  d.lang === 'ar' ? `/مدونة/${d.slug}/` : `/${d.lang}/blog/${d.slug}/`;

/** الصفحات الثابتة الخمس التي صارت بلغاتها الخمس في المرحلة هـ (2026-09-26): السياسات
 *  والتقرير وشكره واليونسكو والخريطة التضاريسية. المسار العربي بمقطعه العربي، وسواه
 *  تحت بادئة لغته بالمقطع اللاتيني نفسه — مصدرٌ واحد للروابط والنظائر (alt) وsitemap. */
const STATIC_AR = {
  legal: '/السياسات/',
  report: '/أبلغ/',
  reportThanks: '/أبلغ/تم/',
  unesco: '/اليونسكو/',
  terrainMap: '/خريطة-تضاريس/',
  map: '/خريطة/',
} as const;
const STATIC_LATIN: Record<keyof typeof STATIC_AR, string> = {
  legal: 'legal/',
  report: 'report/',
  reportThanks: 'report/thanks/',
  unesco: 'unesco/',
  terrainMap: 'terrain-map/',
  map: 'map/',
};
export type StaticPage = keyof typeof STATIC_AR;

/** صفحة «عن زوروا الأحساء» (2026-09-27) — عربي/إنجليزي فقط، فلا تدخل STATIC_AR
 *  (نظائرها الخمس ستعلن zh/de/ru غير مبنية). تُترجم عبر خطوط الترجمة متى قُرّر. */
// fr: built since phase 2 (src/pages/fr/about/); every other language links to English
export const ABOUT_ALT = { ar: '/من-نحن/', en: '/en/about/', fr: '/fr/about/' } as const;
export const aboutHref = (lang: Lang): string => (lang === 'ar' ? ABOUT_ALT.ar : lang === 'fr' ? ABOUT_ALT.fr : ABOUT_ALT.en);

/** دليل المتاجر الإلكترونية (أُعلن 2026-10-09) — النظائر الخمس؛ المبنيّ منها فعلاً
 *  يقرّره وجود ملف الترجمة (src/lib/stores.ts storesLangs)، وهو ما يدخل الخريطة وhreflang. */
export const STORES_ALT = {
  ar: '/متاجر-الأحساء-الإلكترونية/', en: '/en/online-stores/', zh: '/zh/online-stores/', de: '/de/online-stores/', ru: '/ru/online-stores/', ur: '/ur/online-stores/', tr: '/tr/online-stores/', fr: '/fr/online-stores/',
} as const;
export const STORES_AR = STORES_ALT.ar;
export const storesHref = (lang: Lang = 'ar'): string => STORES_ALT[lang];

/** دليل المرشدين السياحيين المرخّصين — عربي/إنجليزي فقط (كصفحة «عن زوروا الأحساء»)،
 *  فلا يدخل STATIC_AR. اللغات الأخرى تقصد الفهرس الإنجليزي حيث يلزم رابط، ولا رابط
 *  إليه أصلاً من صفحاتها. إدراجه في sitemap والتذييل تقرّره src/lib/guides.ts من عدد
 *  المرشدين المنشورين. */
export const GUIDES_ALT = { ar: '/مرشدون-سياحيون/', en: '/en/tour-guides/' } as const;
export const guidesHref = (lang: Lang): string => (lang === 'ar' ? GUIDES_ALT.ar : GUIDES_ALT.en);

/** أدوات السفر (العملة والتوقيت والمصاريف والحقيبة والكهرباء) — عربي/إنجليزي فقط كصفحة «عن زوروا الأحساء»،
 *  فلا تدخل STATIC_AR ولا تُربط من اللغات الأخرى حتى تمرّ نصوصها بخطوط الترجمة. */
// fr: built since phase 3 (src/pages/fr/travel-tools/); every other language links to English
export const TOOLS_ALT = { ar: '/أدوات-السفر/', en: '/en/travel-tools/', fr: '/fr/travel-tools/' } as const;
export const toolsHref = (lang: Lang): string => (lang === 'ar' ? TOOLS_ALT.ar : lang === 'fr' ? TOOLS_ALT.fr : TOOLS_ALT.en);

/** أسواق المزارعين والأسواق اليومية (2026-11-08) — عربي/إنجليزي فقط كأدوات السفر، فلا تدخل STATIC_AR
 *  ولا تُربط من اللغات الأخرى حتى تمرّ نصوصها بخطوط الترجمة. */
// fr: built since phase 3 (src/pages/fr/farmers-markets/); every other language links to English
export const MARKETS_ALT = { ar: '/أسواق-المزارعين/', en: '/en/farmers-markets/', fr: '/fr/farmers-markets/' } as const;
export const marketsHref = (lang: Lang): string => (lang === 'ar' ? MARKETS_ALT.ar : lang === 'fr' ? MARKETS_ALT.fr : MARKETS_ALT.en);

/** Restaurants & cafés index: built in all seven languages (src/pages/<lang>/restaurants-cafes/index.astro). */
export const DINING_INDEX_ALL = { ar: '/مطاعم-ومقاهي/', en: '/en/restaurants-cafes/', zh: '/zh/restaurants-cafes/', de: '/de/restaurants-cafes/', ru: '/ru/restaurants-cafes/', ur: '/ur/restaurants-cafes/', tr: '/tr/restaurants-cafes/', fr: '/fr/restaurants-cafes/' } as const;

/** الوصول والتنقل في الأحساء (2026-11-18) — مسارات كل اللغات؛ المبنيّ منها فعلاً يقرّره
 *  src/data/transport-i18n.ts (TRANSPORT_LANGS) بعد اعتماد خط كل لغة. */
export const TRANSPORT_ALL = { ar: '/النقل-والمواصلات/', en: '/en/getting-around/', zh: '/zh/getting-around/', de: '/de/getting-around/', ru: '/ru/getting-around/', ur: '/ur/getting-around/', tr: '/tr/getting-around/', fr: '/fr/getting-around/' } as const;

/** الطوارئ والمساعدة (2026-11-15) — مسارات كل اللغات؛ المبنيّ منها فعلاً يقرّره
 *  src/data/emergency-i18n.ts (EMERGENCY_LANGS) بعد اعتماد خط كل لغة. */
/** «خطّط لرحلتك» and «رحلتي» (saved places) in every language, with trailing slash. */
export const PLAN_TRIP_ALL = { ar: '/خطط/', en: '/en/plan-your-trip/', zh: '/zh/plan-your-trip/', de: '/de/plan-your-trip/', ru: '/ru/plan-your-trip/', ur: '/ur/plan-your-trip/', tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/' } as const;
export const planTripHref = (lang: Lang): string => PLAN_TRIP_ALL[lang];
export const MY_TRIP_ALL = { ar: '/رحلتي/', en: '/en/plan/', zh: '/zh/plan/', de: '/de/plan/', ru: '/ru/plan/', ur: '/ur/plan/', tr: '/tr/plan/', fr: '/fr/plan/' } as const;
export const myTripHref = (lang: Lang): string => MY_TRIP_ALL[lang];

export const EMERGENCY_ALL = { ar: '/الطوارئ/', en: '/en/emergency/', zh: '/zh/emergency/', de: '/de/emergency/', ru: '/ru/emergency/', ur: '/ur/emergency/', tr: '/tr/emergency/', fr: '/fr/emergency/' } as const;

/** ألعاب الاكتشاف (التلوين والذاكرة و2048) وفهرسها — عربي/إنجليزي فقط كأدوات السفر،
 *  فلا تُربط من اللغات الأخرى حتى تمرّ نصوصها بخطوط الترجمة. French since fr-translation phase 5. */
export const PLAY_ALT = { ar: '/ألعاب/', en: '/en/play/', fr: '/fr/play/' } as const;
export const ALWAN_ALT = { ar: '/ألعاب/ألوان-الأحساء/', en: '/en/play/colours-of-al-ahsa/', fr: '/fr/play/colours-of-al-ahsa/' } as const;
export const EXPLORER_ALT = { ar: '/ألعاب/المستكشف-الصغير/', en: '/en/play/little-explorer/', fr: '/fr/play/little-explorer/' } as const;
export const MERGE_ALT = { ar: '/ألعاب/رحلة-الدمج-2048/', en: '/en/play/2048-oasis-journey/', fr: '/fr/play/2048-oasis-journey/' } as const;
export const BLOCKS_ALT = { ar: '/ألعاب/كتل-الواحة/', en: '/en/play/oasis-blocks/', fr: '/fr/play/oasis-blocks/' } as const;
export const playHref = (lang: Lang): string => (lang === 'ar' ? PLAY_ALT.ar : lang === 'fr' ? PLAY_ALT.fr : PLAY_ALT.en);

type GuideSlugs = { slug_ar: string; slug_en: string };

/** رابط صفحة المرشد — بشرطة ختامية دائماً. غير العربية تقصد الصفحة الإنجليزية. */
export const guideHref = (d: GuideSlugs, lang: Lang): string =>
  lang === 'ar' ? `${GUIDES_ALT.ar}${d.slug_ar}/` : `${GUIDES_ALT.en}${d.slug_en}/`;

/** نظيرا صفحة المرشد — مصدر hreflang ومبدّل اللغة. */
export const guideAlt = (d: GuideSlugs): { ar: string; en: string } => ({
  ar: guideHref(d, 'ar'),
  en: guideHref(d, 'en'),
});

/** الصفحات الثابتة المبنية بالأوردو (خط ur-translation-pipeline، دفعة بدفعة): ما ليس هنا يقصد الإنجليزية. */
const UR_STATIC: ReadonlySet<StaticPage> = new Set<StaticPage>(['map', 'unesco', 'report', 'reportThanks', 'terrainMap', 'legal']);

/** الصفحات الثابتة المبنية بالتركية (خط tr-translation-pipeline): الخريطة منذ tr-map-plan-1، واليونسكو والإبلاغ وشكره
 *  والخريطة التضاريسية منذ tr-static-1، والسياسات منذ tr-legal-1؛ ما ليس هنا يقصد الإنجليزية. */
const TR_STATIC: ReadonlySet<StaticPage> = new Set<StaticPage>(['map', 'unesco', 'report', 'reportThanks', 'terrainMap', 'legal']);

/** Static pages built in French (fr-translation pipeline, batch by batch): the policies, the error report and its
 *  thank-you page since phase 2, the UNESCO components page since phase 3, the two maps since phase 5; any page not
 *  listed here links to English. */
const FR_STATIC: ReadonlySet<StaticPage> = new Set<StaticPage>(['legal', 'report', 'reportThanks', 'unesco', 'map', 'terrainMap']);

/** رابط صفحة ثابتة بلغة — بشرطة ختامية دائماً. الأوردو تقصد نسختها متى بُنيت (UR_STATIC) وإلا الإنجليزية،
 *  والتركية كذلك (TR_STATIC). */
export const staticHref = (page: StaticPage, lang: Lang): string =>
  lang === 'ar' ? STATIC_AR[page]
  : (lang === 'ur' && !UR_STATIC.has(page)) || (lang === 'tr' && !TR_STATIC.has(page)) || (lang === 'fr' && !FR_STATIC.has(page)) ? `/en/${STATIC_LATIN[page]}`
  : `/${lang}/${STATIC_LATIN[page]}`;

/** نظائر الصفحة الثابتة بلغاتها — مصدر hreflang ومبدّل اللغة؛ الأوردو متى بُنيت (UR_STATIC) والتركية متى بُنيت (TR_STATIC). */
export const staticAlt = (page: StaticPage): { ar: string; en: string; zh: string; de: string; ru: string; ur?: string; tr?: string; fr?: string } => ({
  ar: staticHref(page, 'ar'), en: staticHref(page, 'en'), zh: staticHref(page, 'zh'), de: staticHref(page, 'de'), ru: staticHref(page, 'ru'),
  ...(UR_STATIC.has(page) ? { ur: staticHref(page, 'ur') } : {}),
  ...(TR_STATIC.has(page) ? { tr: staticHref(page, 'tr') } : {}),
  ...(FR_STATIC.has(page) ? { fr: staticHref(page, 'fr') } : {}),
});
