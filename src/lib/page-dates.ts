// Page list and real last-modified dates, shared by sitemap.xml and the JSON-LD dateModified.
//
// خريطة الموقع ثنائية اللغة — كل صفحة بنسختيها مع روابط hreflang البديلة.
//
// lastmod (2026-08-30): تاريخ حقيقي أو لا تاريخ. مقالات المدونة تعلن تاريخها في
// الترويسة فهو الفيصل؛ وما عداها يُشتقّ من آخر التزام git مسّ ملف مصدره. وحين
// يتعذّر git يسقط الحقل من الخريطة كلها بدل تلفيق تاريخ موحَّد (انظر git-dates.ts).
import { getCollection } from 'astro:content';
import { EVENTS_AR, EVENTS_EN, EVENTS_DE, EVENTS_RU, EVENTS_ZH, eventsFor } from '../data/events';
import { EMERGENCY_ALT } from '../data/emergency-i18n';
import { attractionAlt, blogHref, diningAlt, stayAlt, staticAlt, guideAlt, ABOUT_ALT, STORES_ALT, GUIDES_ALT, TOOLS_ALT, MARKETS_ALT, PLAY_ALT, ALWAN_ALT, EXPLORER_ALT, MERGE_ALT, BLOCKS_ALT } from './routes';
import { TRANSPORT_ALT } from '../data/transport-i18n';
import { publishedGuides } from './guides';
import { storesLangs } from './stores';
import { newestDate } from './git-dates';
import { attractionLangDates, DATED_LANGS } from './attraction-dates';
import { isThinAttraction } from './publish';
import { VISA_GUIDE_ALT } from './visa-guide.mjs';
import { isUnlisted } from '../i18n/unlisted';
import { TRAILS } from '../data/trails';
import { trailAlt, trailsIndexAlt } from './trails';
import type { Lang } from '../i18n/ui';

// image: مسار صورة الهيرو الأساسي بلا امتداد (نمط /img/اسم) — يصير إدخال image:image في كل صفّ لغة للصفحة
// perPage: false = the lastmod is not the page's own content date (one data file or ui.ts feeds several
// pages, or the page shows its own editorial "last reviewed/updated" date): a sitemap hint only, never a
// page's dateModified. dates: each blog file's own date by path. urlDates: each URL's own lastmod, replacing
// the pair's lastmod for every URL of the pair (attraction pages: per-language date, see attraction-dates.ts).
export type Pair = { ar: string; en?: string; zh?: string; de?: string; ru?: string; ur?: string; tr?: string; fr?: string; lastmod?: string; image?: string; perPage?: false; dates?: Record<string, string>; urlDates?: Record<string, string> };

let cached: Promise<Pair[]> | null = null;
/** Every listed page, grouped by language versions, with its lastmod (see git-dates.ts). */
export function sitemapPairs(): Promise<Pair[]> {
  cached ??= buildPairs();
  return cached;
}

async function buildPairs(): Promise<Pair[]> {
  const items = await getCollection('attractions');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const places = await getCollection('dining');
  const stays = await getCollection('stay');
  const guides = await publishedGuides();

  // ملفات مصدر كل صفحة قائمة — تاريخها أحدث ما بين قالبها وبيانات محتواها
  const V = 'src/components/views/';
  const TRAIL_FILES = ['src/data/trails.json', 'src/data/trails.zh.json', 'src/data/trails.de.json', 'src/data/trails.ru.json', 'src/data/trails.ur.json', 'src/data/trails.tr.json', 'src/data/trails.fr.json'];
  const attractionFiles = items.map((e) => e.filePath).filter((p): p is string => Boolean(p));
  const dateOf = (...paths: string[]) => newestDate(paths);

  // صفحة منشأة/إقامة: العربية تُبنى بمتن عربي ≥ 80 كلمة، والإنجليزية بمتن إنجليزي ≥ 100، وكل لغة
  // أخرى (zh/de/ru/ur) تُبنى بعتبة الإنجليزية نفسها مع body_<lang> معتمد (ويحمله alt من routes.ts
  // دالةً واحدة: diningAlt/stayAlt). فالخريطة تُدرج كل صفحة مبنية بلغتها — الأوردية منها (2026-10-22)،
  // وإلا حملت /ur/stay/<slug>/ hreflang="ur" وغابت عن الخريطة (يحرسه C75).
  const facilityPairs = (
    e: { body?: string; filePath?: string; data: { blurb: string; blurb_en: string; body_en: string } },
    a: { ar: string; en: string; zh?: string; de?: string; ru?: string; ur?: string; tr?: string; fr?: string },
  ): Pair[] => {
    const w = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
    const bodyAr = (e.body ?? '').trim();
    const okAr = w(bodyAr) >= 80 && bodyAr !== e.data.blurb;
    const okEn = w(e.data.body_en) >= 100 && e.data.body_en.trim() !== e.data.blurb_en;
    if (!okAr && !okEn) return [];
    const lastmod = e.filePath ? dateOf(e.filePath) : undefined;
    if (okAr && okEn) return [{ ar: a.ar, en: a.en, ...(a.zh ? { zh: a.zh } : {}), ...(a.de ? { de: a.de } : {}), ...(a.ru ? { ru: a.ru } : {}), ...(a.ur ? { ur: a.ur } : {}), ...(a.tr ? { tr: a.tr } : {}), ...(a.fr ? { fr: a.fr } : {}), lastmod }];
    const out: Pair[] = [{ ar: okAr ? a.ar : a.en, lastmod }];
    // لغات zh/de/ru/ur لا تحتاج العتبة العربية: متى عبر الإنجليزي بنيت فتدخل منفردةً (غير المعلَن في unlisted.ts يُستبعد)
    if (okEn) for (const l of ['zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const) if (a[l] && !isUnlisted(a[l]!)) out.push({ ar: a[l]!, lastmod });
    return out;
  };

  // أزواج (عربي/إنجليزي/صيني اختياري) — تُستبعد «رحلتي» الشخصية (noindex).
  // zh/de/ru/ur ترد من attractionAlt حين يحمل المعلم ترجمةً معتمدة بتلك اللغة.
  // التركية: فهرس المعالم وصفحات المعالم الحاملة title_tr وحدها (النواة)؛ ولا رئيسية /tr/ بعد.
  // الأوردو: الرئيسية وفهرسا المعالم والأسواق وصفحات الثمار والمطبخ والخريطة والفعاليات (وصفحاتها المفردة) لها صفّ ur هنا؛ وما عداها بلا صفحة أوردية فلا يُعلَن.
  const pairs: Pair[] = [
    { ar: '/', en: '/en/', zh: '/zh/', de: '/de/', ru: '/ru/', ur: '/ur/', tr: '/tr/', fr: '/fr/', lastmod: dateOf(`${V}HomeChaptersView.astro`, 'src/data/home-copy.ts', 'src/data/home-chapters.ts', 'src/i18n/ui.ts', ...attractionFiles), perPage: false },
    { ar: '/معالم/', en: '/en/attractions/', zh: '/zh/attractions/', de: '/de/attractions/', ru: '/ru/attractions/', ur: '/ur/attractions/', tr: '/tr/attractions/', fr: '/fr/attractions/', lastmod: dateOf(`${V}AttractionsView.astro`, ...attractionFiles) },
    // صفحة الأسواق والمنتزهات تستخدم AttractionsView نفسه بنطاق leisure
    { ar: '/أسواق-ومنتزهات-ومزارع/', en: '/en/souqs-parks-farms/', zh: '/zh/souqs-parks-farms/', de: '/de/souqs-parks-farms/', ru: '/ru/souqs-parks-farms/', ur: '/ur/souqs-parks-farms/', tr: '/tr/souqs-parks-farms/', fr: '/fr/souqs-parks-farms/', lastmod: dateOf(`${V}AttractionsView.astro`, ...attractionFiles) },
    { ar: '/خريطة/', en: '/en/map/', zh: '/zh/map/', de: '/de/map/', ru: '/ru/map/', ur: '/ur/map/', tr: '/tr/map/', fr: '/fr/map/', lastmod: dateOf(`${V}MapView.astro`, ...attractionFiles) },
    { ...staticAlt('terrainMap'), lastmod: dateOf(`${V}TerrainMapView.astro`, ...attractionFiles) },

    // السياسات: مفهرسة وتعلن hreflang بلغاتها الخمس (يحرسه C75)
    { ...staticAlt('legal'), lastmod: dateOf(`${V}LegalView.astro`, 'src/data/legal.ts'), perPage: false },
    { ar: '/ثمار/', en: '/en/fruits/', zh: '/zh/fruits/', de: '/de/fruits/', ru: '/ru/fruits/', ur: '/ur/fruits/', tr: '/tr/fruits/', fr: '/fr/fruits/', lastmod: dateOf(`${V}FruitsView.astro`, 'src/data/fruits.ts') },
    { ar: '/أكلات/', en: '/en/food/', zh: '/zh/food/', de: '/de/food/', ru: '/ru/food/', ur: '/ur/food/', tr: '/tr/food/', fr: '/fr/food/', lastmod: dateOf(`${V}FoodView.astro`, 'src/data/dishes.ts') },
    { ar: '/مطاعم-ومقاهي/', en: '/en/restaurants-cafes/', zh: '/zh/restaurants-cafes/', de: '/de/restaurants-cafes/', ru: '/ru/restaurants-cafes/', ur: '/ur/restaurants-cafes/', tr: '/tr/restaurants-cafes/', fr: '/fr/restaurants-cafes/', lastmod: dateOf(`${V}DiningView.astro`, ...places.map((e) => e.filePath!).filter(Boolean)) },
    { ar: '/إقامة/', en: '/en/stay/', zh: '/zh/stay/', de: '/de/stay/', ru: '/ru/stay/', ur: '/ur/stay/', tr: '/tr/stay/', fr: '/fr/stay/', lastmod: dateOf(`${V}StayView.astro`, ...stays.map((e) => e.filePath!).filter(Boolean)) },
    { ar: '/فعاليات/', en: '/en/events/', zh: '/zh/events/', de: '/de/events/', ru: '/ru/events/', ur: '/ur/events/', tr: '/tr/events/', fr: '/fr/events/', lastmod: dateOf(`${V}EventsView.astro`, 'src/data/events.ts') },
    { ar: '/خطط/', en: '/en/plan-your-trip/', zh: '/zh/plan-your-trip/', de: '/de/plan-your-trip/', ru: '/ru/plan-your-trip/', ur: '/ur/plan-your-trip/', tr: '/tr/plan-your-trip/', fr: '/fr/plan-your-trip/', lastmod: dateOf(`${V}PlanTripView.astro`) },
    // دليل التأشيرات عربي وإنجليزي (2026-10-16) — نصّه في src/data/visa-guide.ts
    { ...VISA_GUIDE_ALT, lastmod: dateOf(`${V}VisaGuideView.astro`, 'src/data/visa-guide.ts'), perPage: false },
    { ...staticAlt('unesco'), lastmod: dateOf(`${V}UnescoComponentsView.astro`, 'src/data/unesco-components.ts', 'src/data/unesco-components-i18n.ts') },
    // «عن زوروا الأحساء» (2026-09-27) — عربي/إنجليزي فقط
    { ...ABOUT_ALT, lastmod: dateOf(`${V}AboutView.astro`) },
    { ...TOOLS_ALT, lastmod: dateOf(`${V}TravelToolsView.astro`, 'src/data/travel-tools.ts') },
    { ...(TRANSPORT_ALT as Pair), lastmod: dateOf(`${V}TransportView.astro`, 'src/data/transport.ts', 'src/data/transport-i18n.ts'), perPage: false },
    { ...(EMERGENCY_ALT as Pair), lastmod: dateOf(`${V}EmergencyView.astro`, 'src/data/emergency.ts', 'src/data/emergency-i18n.ts'), perPage: false },
    { ...MARKETS_ALT, lastmod: dateOf(`${V}FarmersMarketsView.astro`, 'src/data/farmers-markets.ts') },
    // ألعاب الاكتشاف (عربي/إنجليزي): الفهرس والألعاب الأربع
    { ...PLAY_ALT, lastmod: dateOf(`${V}PlayHubView.astro`, 'src/data/play.ts') },
    { ...ALWAN_ALT, lastmod: dateOf(`${V}PlayAlwanView.astro`, 'src/data/play-alwan.ts') },
    { ...EXPLORER_ALT, lastmod: dateOf(`${V}PlayExplorerView.astro`, 'src/data/play-explorer.ts') },
    { ...MERGE_ALT, lastmod: dateOf(`${V}PlayMergeView.astro`, 'src/data/play-merge.ts') },
    { ...BLOCKS_ALT, lastmod: dateOf(`${V}PlayBlocksView.astro`, 'src/data/play-blocks.ts') },
    // دليل المرشدين (عربي/إنجليزي): الفهرس وصفحاته تدخل الخريطة متى وُجد مرشد منشور — بلا مرشد
    // يبقى الفهرس مبنياً لكنه noindex فلا يُعلَن هنا (src/lib/guides.ts)
    ...(guides.length ? [
      { ...GUIDES_ALT, lastmod: dateOf(`${V}GuidesView.astro`, ...guides.map((e) => e.filePath!).filter(Boolean)) },
      ...guides.map((e) => ({ ...guideAlt(e.data), lastmod: e.filePath ? dateOf(e.filePath, `${V}GuideView.astro`) : undefined })),
    ] : []),
    // دليل المتاجر الإلكترونية (أُعلن 2026-10-09) — اللغات المبنية فعلاً من ملفات ترجمته
    { ...Object.fromEntries(storesLangs.filter((l): l is keyof typeof STORES_ALT => l in STORES_ALT).map((l) => [l, STORES_ALT[l]])) as unknown as Pair, lastmod: dateOf(`${V}StoresDirectoryView.astro`, ...storesLangs.map((l) => `src/data/stores-directory.${l}.json`)) },
    // المسارات المقترحة بلغاتها الخمس — التاريخ من ملفات البيانات وقالبها
    { ...trailsIndexAlt(), lastmod: dateOf(`${V}TrailsIndexView.astro`, ...TRAIL_FILES) },
    ...TRAILS.map((tr) => ({ ...trailAlt(tr), lastmod: dateOf(`${V}TrailView.astro`, ...TRAIL_FILES), perPage: false as const })),
    { ar: '/مدونة/', en: '/en/blog/', zh: '/zh/blog/', de: '/de/blog/', ru: '/ru/blog/', ur: '/ur/blog/', tr: '/tr/blog/', fr: '/fr/blog/', lastmod: dateOf(`${V}BlogIndexView.astro`, ...posts.map((p) => p.filePath!).filter(Boolean)) },
    // مقالات المدونة — الاقتران بحقل key المشترك بين لغاته (ar/en/zh/de/ru منذ الخطوة 10).
    // التاريخ من ترويسة المقال نفسه (أحدث نسخة): هو إعلان الكاتب، وأوثق من تاريخ الالتزام.
    ...[...new Set(posts.map((p) => p.data.key))].map((key) => {
      const by = new Map(posts.filter((p) => p.data.key === key).map((p) => [p.data.lang, p]));
      const lastmod = [...by.values()].map((p) => (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10)).sort((a, b) => a.localeCompare(b)).at(-1);
      const href = (l: 'ar' | 'en' | 'zh' | 'de' | 'ru' | 'ur' | 'tr' | 'fr') => { const p = by.get(l); return p ? blogHref(p.data) : undefined; };
      const image = [...by.values()].map((p) => p.data.heroImage).find(Boolean);
      const dates = Object.fromEntries([...by.values()].map((p) => [blogHref(p.data), (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10)]));
      // مقال بلا نسخة عربية يدخل بحقل ar (الحقل الإلزامي للرابط) بنسخته الإنجليزية بلا hreflang
      return by.has('ar')
        ? { ar: href('ar')!, en: href('en'), zh: href('zh'), de: href('de'), ru: href('ru'), ur: href('ur'), tr: href('tr'), fr: href('fr'), lastmod, image, dates }
        : { ar: href('en')!, lastmod, image, dates };
    }),
    // المعالم الرقيقة (lib/publish.ts) noindex فلا تدخل الخريطة بأي لغة
    // Each language page dated by the last commit that changed what that page shows (attraction-dates.ts)
    ...items.filter((e) => !isThinAttraction(e)).map((e) => {
      const alt = attractionAlt(e.data);
      const byLang = (e.filePath && attractionLangDates().get(e.filePath)) || {};
      const urlDates = Object.fromEntries(DATED_LANGS.flatMap((l) => (alt[l] && byLang[l] ? [[alt[l]!, byLang[l]!]] : [])));
      const lastmod = Object.values(urlDates).sort((x, y) => x.localeCompare(y)).at(-1);
      return { ...alt, lastmod, urlDates, image: e.data.heroImage };
    }),
    // صفحات المنشآت المفردة وأماكن الإقامة — تدخل الخريطة فقط متى عبر متنُها العتبة، تطابقاً
    // مع حارس getStaticPaths. وإن عبرت لغةٌ دون الأخرى دخلت وحدها بلا hreflang،
    // فلا يُعلَن زوجٌ لصفحة غير مولَّدة (docs/قرار-بنية-صفحات-المنشآت.md).
    ...places.flatMap((e) => facilityPairs(e, diningAlt(e.data))),
    ...stays.flatMap((e) => facilityPairs(e, stayAlt(e.data))),
    // صفحات الفعاليات المفردة — تُقرن بالمعرّف id لا بالترتيب؛ النسخة الصينية كاملة
    ...EVENTS_AR.map((e) => ({
      ar: '/فعاليات/' + e.slug + '/',
      en: EVENTS_EN.some((x) => x.id === e.id) ? '/en/events/' + EVENTS_EN.find((x) => x.id === e.id)!.slug + '/' : undefined,
      zh: EVENTS_ZH.some((x) => x.id === e.id) ? '/zh/events/' + EVENTS_ZH.find((x) => x.id === e.id)!.slug + '/' : undefined,
      de: EVENTS_DE.some((x) => x.id === e.id) ? '/de/events/' + EVENTS_DE.find((x) => x.id === e.id)!.slug + '/' : undefined,
      ru: EVENTS_RU.some((x) => x.id === e.id) ? '/ru/events/' + EVENTS_RU.find((x) => x.id === e.id)!.slug + '/' : undefined,
      // الأوردو: المواسم المتكرّرة وحدها (لا نصّ أوردي للفعالية المؤقتة، كاللغات الثلاث)
      ur: eventsFor('ur').some((x) => x.id === e.id && !x.oneOff) ? '/ur/events/' + eventsFor('ur').find((x) => x.id === e.id)!.slug + '/' : undefined,
      tr: eventsFor('tr').some((x) => x.id === e.id && !x.oneOff) ? '/tr/events/' + eventsFor('tr').find((x) => x.id === e.id)!.slug + '/' : undefined,
      fr: eventsFor('fr').some((x) => x.id === e.id && !x.oneOff) ? '/fr/events/' + eventsFor('fr').find((x) => x.id === e.id)!.slug + '/' : undefined,
      lastmod: dateOf('src/data/events.ts', `${V}EventDetailView.astro`),
      perPage: false as const,
      image: e.img,
    })),
  ];

  // الصفحات غير المعلَنة (src/i18n/unlisted.ts) تُحذف من أزواجها: لا تدخل الخريطة
  // ولا تُذكر بديلاً لنظيراتها (الخطوة 5 من خطة التفاعل العالمي)
  for (const p of pairs) {
    for (const k of ['zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const) if (p[k] && isUnlisted(p[k]!)) delete p[k];
  }
  return pairs;
}

let byPath: Promise<Map<string, string>> | null = null;
/** dateModified for one page (decoded path with trailing slash): its sitemap lastmod when that
 *  date belongs to the page alone; undefined for pages not listed or whose date is shared. */
export async function pageDateModified(pathname: string): Promise<string | undefined> {
  byPath ??= sitemapPairs().then((pairs) => {
    const m = new Map<string, string>();
    for (const p of pairs) {
      if (p.perPage === false || !p.lastmod) continue;
      for (const k of ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const satisfies readonly Lang[]) {
        const path = p[k];
        const date = path && (p.urlDates ? p.urlDates[path] : (p.dates?.[path] ?? p.lastmod));
        if (path && date) m.set(path, date);
      }
    }
    return m;
  });
  let path = pathname;
  try { path = decodeURI(pathname); } catch { /* keep as is */ }
  return (await byPath).get(path);
}
