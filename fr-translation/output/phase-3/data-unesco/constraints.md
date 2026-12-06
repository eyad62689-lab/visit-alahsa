# data-unesco — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/components/views/UnescoComponentsView.astro`، `src/data/unesco-components.ts`
- **المفاتيح:** 44 · **الكلمات العربية:** 506
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- لكل مفتاح نظير إنجليزي في `context.json`.
- **عناصر نائبة تُحفظ حرفياً:** `{total}` `{n}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: `UNESCO_I18N.fr` في `src/data/unesco-components-i18n.ts` = `{ page, comps }` على هيئة `tr` تماماً؛ `viaEox` لاتيني ثابت لا يُترجم.
- `{total}` في `lead` و`{n}` في `area` يُحفظان حرفياً؛ الأرقام تُنسَّق بلغة الصفحة وقت البناء.
- أسماء المكوّنات أعلام اليونسكو: تُطابق المسرد وأسماء `title_fr` للمعالم المترجمة (انظر `fr_known`).
- ملاحظات بنيوية لبعض المفاتيح في `context.json → notes` (2).
- `unesco:page.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 43 نقطة ترميز، الإنجليزي 48).
- `unesco:page.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 155 نقطة ترميز، الإنجليزي 147).
