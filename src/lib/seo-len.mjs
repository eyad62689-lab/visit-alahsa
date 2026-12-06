// قياس أطوال العنوان والوصف لحارس C72 وبانيَ العنوان: مصدر واحد تستورده الأداة وقالب الصفحة.
//
// العنوان يُقاس بنقاط الترميز بعد حذف التشكيل (U+064B–U+065F وU+0670): علامات التشكيل
// لا تزيد عرض السطر في نتيجة البحث فلا تُحسب. والوصف يُقاس بنقاط الترميز كما هو.

/** يحذف علامات التشكيل العربية (الفتحة…السكون والخنجرية). */
export const stripMarks = (s) => String(s).replace(/[ً-ٰٟ]/g, '');

/** طول العنوان بنقاط الترميز بعد حذف التشكيل. */
export const titleLen = (s) => [...stripMarks(s)].length;

/** طول الوصف بنقاط الترميز. */
export const descLen = (s) => [...String(s)].length;

/** حدود الرأس (العنوان = نواته قبل اسم العلامة). */
export const SEO_LIMITS = { titleMax: 60, titleMin: 30, descMax: 160, descMin: 110 };

/** Word bounds of the Russian answer paragraph (answer_ru): the content schema and C24 read the same pair,
 *  the same 35–45 as ar/en. */
export const ANSWER_WORDS_RU = { min: 35, max: 45 };

/** Word bounds of the German answer paragraph (answer_de), read by the content schema and C24: the same
 *  35–45 as ar/en/ru. Words = whitespace-separated tokens (a hyphenated or closed compound is one word,
 *  as in English); no lower bound is relaxed for German. */
export const ANSWER_WORDS_DE = { min: 35, max: 45 };

/** Word bounds of the French answer paragraph (answer_fr), read by the content schema and C24: the same
 *  35–45 as ar/en/ru/de. Words = whitespace-separated tokens (U+00A0 counts as whitespace). */
export const ANSWER_WORDS_FR = { min: 35, max: 45 };
