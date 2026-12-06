// معجم «الفوائد» في عنوان صفحة المعلم (ar/en فقط) — المصدر الواحد للنص وشرط دليله.
//
// عنوان صفحة المعلم يُركَّب بنية لا بنصّ حرّ: «[العنوان] في [المكان]: [الفائدة]»، والفائدة تُختار
// من هذا المعجم بمفتاح (`seo.benefit` في ملف المعلم)، وكل مفتاح له شرط دليل يُفحص على بيانات
// الملف نفسه — فلا يعد العنوان بما لا تعرضه الصفحة (مواعيد ورسوم لا بند موثّق لها، ودخول
// «مجاني» بلا fee). المخطط (content.config.ts) يرفض الملف الذي لا يحقق شرط فائدته،
// وC24 يحرس المنشور على dist. لا تُكتب لغة غير ar/en هنا إلا عبر خطوط الترجمة.
//
// الشروط تقرأ البنية نفسها التي تعرضها DetailView (shownPractical/showsHoursFee):
// بند practical موثّق (verified)، ولصفحة الإنجليزية أن يحمل label_en وvalue_en (وإلا لا يظهر البند).
//
// Russian: each entry carries a `ru` string from ru-translation-pipeline. The ru title uses it only when the
// evidence holds for the ru page (practical rows shown in Russian need label_ru and value_ru, as
// DetailView.shownPractical); otherwise attractionTitle falls back (hours-fees to hours, else guide).
//
// German: the same mechanism with a `de` string from de-translation-pipeline (evidence: label_de and value_de).
// The five `de` strings: de-translation/output/seo-geo-de-2026-12/ui-titles/de-final.json.
//
// French: a `fr` string from fr-translation/output/phase-3/ui-sections (evidence: label_fr and value_fr). The French
// attraction title is not composed from it yet: DetailView keeps seoTitle_fr or the page title.

export const SEO_BENEFIT_KEYS = ['hours-fees', 'hours', 'free', 'unesco', 'guide'] as const;
export type SeoBenefitKey = (typeof SEO_BENEFIT_KEYS)[number];

/** الشكل الأدنى من بيانات المعلم الذي تقرأه الشروط (يطابقه مدخل المجموعة). */
export interface BenefitSource {
  openSite?: boolean;
  unesco?: string;
  fee?: { free?: true; amount?: number; min?: number };
  practical: ReadonlyArray<{ label: string; label_en?: string; value_en?: string; label_ru?: string; value_ru?: string; label_de?: string; value_de?: string; label_fr?: string; value_fr?: string; verified?: boolean }>;
}

export type BenefitLang = 'ar' | 'en' | 'ru' | 'de' | 'fr';

// بنود البطاقة الظاهرة بلغة الصفحة: موثّقة، وللإنجليزية بترجمتها (DetailView.shownPractical)
const shown = (a: BenefitSource, lang: BenefitLang) =>
  a.practical.filter((p) => p.verified && (lang === 'ar' || (lang === 'ru' ? p.label_ru && p.value_ru : lang === 'de' ? p.label_de && p.value_de : lang === 'fr' ? p.label_fr && p.value_fr : p.label_en && p.value_en)));

const hasHours = (a: BenefitSource, lang: BenefitLang) => shown(a, lang).some((p) => /المواعيد|ساعات/.test(p.label));
const hasFees = (a: BenefitSource, lang: BenefitLang) => shown(a, lang).some((p) => /الرسوم|الدخول/.test(p.label));

export const SEO_BENEFITS: Record<SeoBenefitKey, { ar: string; en: string; ru?: string; de?: string; fr?: string; requires: (a: BenefitSource, lang: BenefitLang) => boolean }> = {
  // المواعيد والرسوم معاً: بنداهما موثّقان ويظهران في البطاقة، والموقع ليس مفتوحاً (يعرض سطر المواعيد والرسوم)
  'hours-fees': { ar: 'المواعيد والرسوم', en: 'Hours & Fees', ru: 'часы работы и вход', de: 'Öffnungszeiten, Eintritt', fr: "horaires et tarifs", requires: (a, lang) => !a.openSite && hasHours(a, lang) && hasFees(a, lang) },
  hours: { ar: 'مواعيد الزيارة', en: 'Visiting Hours', ru: 'часы работы', de: 'Öffnungszeiten', fr: "horaires de visite", requires: (a, lang) => hasHours(a, lang) },
  // الدخول المجاني: fee مجاني في المصدر (يلزمه المخطط ببند رسوم/دخول موثّق) ويظهر ذلك البند بلغة الصفحة
  free: { ar: 'الدخول مجاني', en: 'Free Entry', ru: 'вход свободный', de: 'Besuch kostenlos', fr: "entrée gratuite", requires: (a, lang) => Boolean(a.fee && 'free' in a.fee) && hasFees(a, lang) },
  unesco: { ar: 'ضمن واحة الأحساء في اليونسكو', en: 'Part of UNESCO’s Al-Ahsa Oasis', ru: 'часть объекта ЮНЕСКО «Оазис Аль-Ахса»', de: 'Teil des UNESCO-Welterbes Oase Al-Ahsa', fr: "élément de l’oasis d’Al-Ahsa (UNESCO)", requires: (a) => Boolean(a.unesco) },
  guide: { ar: 'دليل الزيارة', en: 'Visitor Guide', ru: 'путеводитель', de: 'Infos zum Besuch', fr: "guide de visite", requires: () => true },
};
