# data-markets-tools — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/i18n/ui.ts`، `src/components/views/FarmersMarketsView.astro`، `src/data/farmers-markets.ts`، `src/data/travel-tools.ts`
- **المفاتيح:** 308 · **الكلمات العربية:** 1302
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- لكل مفتاح نظير إنجليزي في `context.json`.
- **عناصر نائبة تُحفظ حرفياً:** `{x1}` `{x2}` `{x3}` `{d}` `{city}` `{diff}` `{place}` `{x}` `{e}` `{p}` `{from}` `{to}` `{amount}` `{payer}` `{who}` `{r}` `{t}` `{n}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- **الصفحتان عربية/إنجليزية فقط اليوم بقرار** (`ar || lang === 'en'` في Header/Footer، و`MarketsLang`/`ToolsLang` ثنائيا اللغة)؛ الدفعة جاهزة إن قرر المدير فتحهما للفرنسية (README-data).
- التطبيق المقترح: كتلة `fr` في `PAGE`/`RUNTIME`/`MARKETS[].name|area|blurb` بتوسيع النوعين `MarketsLang` و`ToolsLang`، و`CITIES` يحتاج عموداً فرنسياً (أو `Intl.DisplayNames` غير متاح لأسماء المدن).
- `markets:page.fetched` دالة في المصدر: `{d}` تاريخ التحديث يُحفظ حرفياً.
- أسماء العملات تأتي من `Intl.DisplayNames` فلا تُترجم يدوياً.
- قوالب فيها `{x1}`، `{x2}`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في `context.json → exprs`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (1 مفتاحاً).
- ملاحظات بنيوية لبعض المفاتيح في `context.json → notes` (1).
- `markets:page.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 56 نقطة ترميز، الإنجليزي 57).
- `markets:page.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 154 نقطة ترميز، الإنجليزي 158).
- `tools:page.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 59 نقطة ترميز، الإنجليزي 55).
- `tools:page.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 136 نقطة ترميز، الإنجليزي 149).
