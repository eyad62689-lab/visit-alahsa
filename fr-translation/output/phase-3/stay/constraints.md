# stay — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/components/views/StayView.astro`، `src/components/views/StayDetailView.astro`، `src/content/stay/alkoot-heritage.md`، `src/content/stay/continent-uqayr.md`، `src/content/stay/amaya-resorts.md`، `src/content/stay/palma-chalets.md`، `src/content/stay/bloom-chalets.md`، `src/content/stay/poinciana-chalet.md`، `src/content/stay/diamante-chalets.md`، `src/content/stay/sunrise-chalets.md`، `src/content/stay/lilas-chalets.md`، `src/content/stay/la-vallee-chalet.md`، `src/content/stay/mulan-chalets.md`، `src/content/stay/cove-chalet-2.md`، `src/content/stay/wahat-alezz-resort.md`
- **المفاتيح:** 82 · **الكلمات العربية:** 763
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- **بلا نظير إنجليزي في context.json** (1): `StayView@stayAnswerAr`
- **عناصر نائبة تُحفظ حرفياً:** `{x1}` `{x2}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: حقول `area_fr`/`blurb_fr`/`alt_fr`/`body_fr` في `src/content/stay/<id>.md`، وكتل `fr:` في `localize` بـ`StayView.astro`/`StayDetailView.astro`، وفروع `fr` في `StayView.astro` (`ACT`، `pageTitle`، `description`).
- `body_fr` نص خام بلا ماركداون؛ اسم المنشأة يبقى `name_en`.
- أسماء الشاليهات للعربية وحدها (قرار المالك 2026-11-08): لا تُنقحر في الفرنسية إن لم يكن لها `name_en`.
- قوالب فيها `{x1}`، `{x2}`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في `context.json → exprs`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (4 مفتاحاً).
- `StayView@pageTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 61 نقطة ترميز، الإنجليزي 64).
- `StayView@description`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 143 نقطة ترميز، الإنجليزي 155).
