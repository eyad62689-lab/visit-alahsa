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

/** Word bounds of the Russian answer paragraph (answer_ru): the content schema and C24 read the same pair.
 *  ar/en keep 35–45. Russian has no articles, so a faithful translation of a 35-word English answer runs
 *  shorter; the floor is 30 and the ceiling stays 45. */
export const ANSWER_WORDS_RU = { min: 30, max: 45 };
