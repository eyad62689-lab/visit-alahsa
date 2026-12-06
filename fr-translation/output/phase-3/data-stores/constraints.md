# data-stores — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/i18n/ui.ts`، `src/components/views/StoresDirectoryView.astro`، `src/data/stores-directory.ar.json`
- **المفاتيح:** 158 · **الكلمات العربية:** 1401
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- **بلا نظير إنجليزي في context.json** (1): `StoresDirectoryView@seoCore`
- **عناصر نائبة تُحفظ حرفياً:** `{n}` `{name}` `{x1}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: `src/data/stores-directory.fr.json` بالمفاتيح `lang/seo{h1,title_tag,meta_description}/sections/stores{id,name,platform,description}/faq` على هيئة `stores-directory.tr.json`، ومفاتيح `stores.*` في `ui.ts`.
- أسماء المتاجر علامات تجارية: تُنقحر من الرسم العربي ما لم يكن للمتجر اسم لاتيني يستعمله بنفسه (سابقة tr: «Eş-Şira Hurma»)؛ «سلة» و«زد» منصتان تُكتبان Salla وZid.
- «الأرز الحساوي» و«البشت الحساوي» علمان مستثنيان من قاعدة «الأحسائي».
- قوالب فيها `{x1}`، `{x2}`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في `context.json → exprs`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (1 مفتاحاً).
- `stores:seo.title_tag`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 27 نقطة ترميز، الإنجليزي 28).
- `stores:seo.meta_description`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 141 نقطة ترميز، الإنجليزي 159).
