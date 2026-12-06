# ui-sections — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/i18n/ui.ts`، `src/components/views/AttractionsView.astro`، `src/lib/distance.ts`، `src/data/seo-benefits.ts`
- **المفاتيح:** 48 · **الكلمات العربية:** 227
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- لكل مفتاح نظير إنجليزي في `context.json`.
- **عناصر نائبة تُحفظ حرفياً:** `{n}` `{op}` `{x1}` `{x2}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: مفاتيح `ui.ts` في كتلة `fr` (مناطق `@fr-apply` كما في apply-phase-2)، وكتلة `fr:`/فرع `fr` في `AttractionsView.astro`.
- `det.hoursNotice` يحمل `{op}` ويُقسَم عنده: `det.hoursNotice.op` هو الجزء الرابط بينهما (C12/C13: السطر يظهر مرة واحدة حين تُعرض مواعيد/رسوم).
- `det.unescoNo` يحمل `{n}` (رقم المكوّن) ويُقسَم عنده.
- `list.countLead`/`list.top` كانا محجوزين في المرحلة 2؛ `AttractionsView@topSep` فاصل «، و» بين آخر بندين في القائمة.
- `distance:*` في `DIST_LABELS` (`src/lib/distance.ts`) بمدخل `fr`؛ `{n}` رقم الكيلومترات.
- `seoBenefits:*` معجم «الفائدة» في عنوان صفحة المعلم (`src/data/seo-benefits.ts`، اليوم ar/en/ru/de): يُضاف حقل `fr` ويُوسَّع `BenefitLang` وشروط الدليل (`label_fr`/`value_fr`) — قرار بنيوي في README-data؛ النص قصير جداً لأنه ذيل العنوان.
- قوالب فيها `{x1}`، `{x2}`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في `context.json → exprs`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (1 مفتاحاً).
- ملاحظات بنيوية لبعض المفاتيح في `context.json → notes` (7).
- `ui:meta.attractions.title`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 52 نقطة ترميز، الإنجليزي 57).
- `ui:meta.attractions.desc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 157 نقطة ترميز، الإنجليزي 153).
- `ui:meta.leisure.title`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 59 نقطة ترميز، الإنجليزي 57).
- `ui:meta.leisure.desc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 124 نقطة ترميز، الإنجليزي 149).
