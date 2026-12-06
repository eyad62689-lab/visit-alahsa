// ثوابت صفحة «دليل التأشيرات» — مصدرٌ واحد للواجهة (VisaGuideView) ولبيانات الصفحة
// (src/data/visa-guide.ts) وللحارس C28 (tools/check-visa-guide.mjs). الملف ‎.mjs لا ‎.ts عمداً:
// يستورده الحارس في Node ضمن postbuild، على سابقة src/lib/ai-referrers.mjs.
//
// 2026-10-16 (قرار إياد): أُعيدت كتابة الصفحة دليلاً مختصراً بلا أي معلومة غير مؤكدة — لا
// رسوم، لا «لم يُتحقَّق»، لا وسوم مصادر داخل النص، لا مدد قرار ولا سياسات استرداد. العربية
// والإنجليزية كُتبتا مباشرةً (كصفحة «عن زوروا الأحساء»)، وzh/de/ru/ur/tr مرّت بخطوط ترجمتها
// 2026-10-17 (93 · 92 · 92 · 90) وtr في 2026-11-04 (91)، وطُبّقت بـtools/translation/apply-visa-guide.mjs.

/** مسارا الصفحة بلغتيها — بشرطة ختامية (تطابق canonical). مصدر hreflang ومبدّل اللغة وsitemap. */
export const VISA_GUIDE_ALT = { ar: '/دليل-التأشيرات/', en: '/en/visa-guide/', zh: '/zh/visa-guide/', ru: '/ru/visa-guide/', de: '/de/visa-guide/', ur: '/ur/visa-guide/', tr: '/tr/visa-guide/', fr: '/fr/visa-guide/' };

/** المسار العربي — يبقى باسمه القديم لمن يستورده (التذييل، «خطّط»، llms.txt، sitemap). */
export const VISA_GUIDE_PATH = VISA_GUIDE_ALT.ar;

/** اللغات المبنية للصفحة — يضيفها سكربت التطبيق بعد اعتماد حاكم خط اللغة. */
export const VISA_LANGS = ['ar', 'en', 'zh', 'ru', 'de', 'ur', 'tr', 'fr'];

/** رابط الصفحة بلغة الطلب — غير المبنيّ يقصد الإنجليزية (لا رابط إلى صفحة غير موجودة). */
export const visaHref = (lang) => String((VISA_LANGS.includes(lang) && VISA_GUIDE_ALT[lang]) || VISA_GUIDE_ALT.en);

/** تاريخ آخر تعديل على المحتوى (ISO لـdateModified) وسطره المرئي بلغتيه — حرفياً، يحرسه C28. */
export const VISA_UPDATED_ISO = '2026-10-17';
export const VISA_UPDATED_LINE = { ar: 'تاريخ آخر تحديث: 17 أكتوبر 2026', en: 'Last updated: 17 October 2026', zh: '最后更新：2026 年 10 月 17 日', ru: 'Последнее обновление: 17 октября 2026 года', de: 'Stand: 17. Oktober 2026', ur: 'آخری ترمیم: 17 اکتوبر 2026', tr: 'Son güncelleme: 17 Ekim 2026', fr: "Dernière mise à jour : 17 octobre 2026" };

/** سطر الرسوم العام — الذكر الوحيد للرسوم في الصفحة، حرفياً بكل لغة، يحرسه C28. */
export const VISA_FEES_LINE = { ar: 'تُعرض الرسوم عند التقديم في المنصة الرسمية.', en: 'Fees are shown when you apply on the official platform.', zh: '签证费用将在官方平台提交申请时显示。', ru: 'Размер визового сбора вы увидите при подаче заявки на официальной платформе.', de: 'Die Gebühren sehen Sie bei der Antragstellung auf der offiziellen Plattform.', ur: 'فیس سرکاری ویب سائٹ پر درخواست دیتے وقت دکھائی جاتی ہے۔', tr: 'Ücretler başvuru sırasında resmî platformda gösterilir.', fr: "Les frais s’affichent lors de la demande sur la plateforme officielle." };

/** ملاحظة التحرير — في معاينة النشر وطلب الدمج فقط، ولا تظهر في الإنتاج (قرار إياد). */
export const VISA_PREVIEW_NOTE = 'يجب فتح كل رابط يدوياً قبل النشر';

/** الروابط الرسمية التسعة — حرفياً كما كانت في الصفحة قبل إعادة الكتابة (2026-10-16)، ولا
 *  رابط خارجي سواها في الصفحة. مفتاح كل مسار يربط البيانات بالحارس. */
export const VISA_OFFICIAL_LINKS = {
  tourist: 'https://visa.visitsaudi.com/Registration/Verify',
  gcc: 'https://ksavisa.sa/visa/tourism/details',
  umrah: 'https://umrah.nusuk.sa/',
  stopover: 'https://www.visitsaudi.com/en/campaigns/saudi-stopover',
  family: 'https://visa.mofa.gov.sa/Home/Index2?service_type=2',
  business: 'https://ksavisa.sa/visa/business-visit/apply',
  package: 'https://www.visitsaudi.com/en/campaigns/package-visa',
  uk: 'https://ksavisa.sa/explore-visa-options/aab79697-b721-4907-b772-62a9bb42c36e',
  causeway: 'https://kfca.sa/en/',
  helpCenter: 'https://www.visitsaudi.com/en/help-center',
};

/** Official links that belong to one language page only: allowed AND required there (C28 (c)), and still
 *  strangers on every other language page. ru: the Russian consular page that sources the visa-free card. */
export const VISA_EXTRA_OFFICIAL_LINKS = {
  ru: { kdmidCountry: 'https://www.kdmid.ru/docs/saudi-arabia/information-about-the-country/' },
  // de: the Auswärtiges Amt, BMEIA and EDA pages that source the three country cards (batch seo-geo-de-2026-12/dach-traveller)
  de: { aaSaudi: 'https://www.auswaertiges-amt.de/de/service/laender/saudiarabien-node/saudiarabiensicherheit-202298', bmeiaSaudi: 'https://www.bmeia.gv.at/reise-services/reiseinformation/land/saudi-arabien', edaSaudi: 'https://www.eda.admin.ch/de/reisehinweise-fuer-saudi-arabien' },
};

/** Traveller-country cards (homeCountries) a language page carries: all of these ids or none (C28). */
export const VISA_HOME_CARD_IDS = { de: ['germany', 'austria', 'switzerland'] };

/** The official link set of one language page: the shared links plus that language's own. */
export const visaOfficialLinks = (lang) => [...Object.values(VISA_OFFICIAL_LINKS), ...Object.values(VISA_EXTRA_OFFICIAL_LINKS[lang] ?? {})];

/** عبارات الشك والتعليم التي لا يجوز أن تُنشر في الصفحة بعد إعادة الكتابة. */
export const VISA_FORBIDDEN_PHRASES = ['لم يُتحقَّق', 'لم يتحقق', 'لم يُتحقق', 'غير مؤكد', 'بانتظار التأكيد', 'unverified', 'not verified', 'not confirmed', 'pending confirmation'];

/** حدود الأسئلة الشائعة والروابط الداخلية والعنوان والوصف (قرار 2026-10-16). */
export const VISA_LIMITS = { faqMin: 5, faqMax: 7, internalLinksMin: 5, titleMax: 60, descMin: 140, descMax: 160 };

/** حدود العنوان والوصف بلغة الصفحة: الحدود العامة مُعايَرة على الحرف اللاتيني، والصينية تُعرض في
 *  نتائج البحث بنحو 30 حرفاً للعنوان و70–80 للوصف (رصد المترجم 2026-10-17)، فحدودها أضيق. */
export const visaLimits = (lang) => (lang === 'zh' ? { ...VISA_LIMITS, titleMax: 30, descMin: 60, descMax: 90 } : VISA_LIMITS);
