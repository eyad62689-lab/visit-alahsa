# data-events — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/components/views/EventsView.astro`، `src/components/views/EventDetailView.astro`، `src/i18n/ui.ts`، `src/lib/tables.ts`، `src/data/events.ts`
- **المفاتيح:** 239 · **الكلمات العربية:** 1249
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- **بلا نظير إنجليزي في context.json** (19): `EventsView.cd.pre.two`، `EventsView.cd.pre.few`، `EventsView.cd.pre.many`، `EventsView.cd.left.two`، `EventsView.cd.left.few`، `EventsView.cd.left.many`، `EventsView@answerAr`، `EventDetailView.cd.pre.two`، `EventDetailView.cd.pre.few`، `EventDetailView.cd.pre.many`، `EventDetailView.cd.left.two`، `EventDetailView.cd.left.few`…
- **عناصر نائبة تُحفظ حرفياً:** `{n}` `{x1}` `${evAr(nRecurring, 'سنوية', 'سنويتان')}` `${exAr.length ? `، منها ${exAr.join(' و')}` `${hasOneOff ? '، إلى جانب ما يُعلَن من فعاليات مؤقتة' : ''}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: `TEXT_FR` في `src/data/events.ts` (على هيئة `TEXT_TR`: المواسم المتكرّرة وحدها، و`slug` يشارك الإنجليزية)، وكتلة `fr:` في `localize` الثابتة `C` بـ`EventsView.astro` و`EventDetailView.astro`، ومفاتيح `ev.*` في `ui.ts`.
- صيغ العدد العربية الخمس (one/two/few/many/other) تُقابلها في الفرنسية صيغتان (one/other عبر Intl.PluralRules)؛ تُترجم one وother، وتُملأ two/few/many بصيغة other نفسها (سابقة tr).
- `cd.live.*` وحدات العدّاد الحي (يوم/ساعة/دقيقة/ثانية) تُعرض بجانب رقم.
- مفاتيح أسقطها خط tr ولم يترجمها (تبقى في الدفعة؛ تطبيقها للفرنسية بقرار المدير — انظر README-data): `events:bisht.seoDesc`، `events:bisht.seoTitle`، `events:qaisariyah-nights.seoDesc`، `events:qaisariyah-nights.seoTitle`، `events:kafu-nights.seoDesc`، `events:kafu-nights.seoTitle`، `events:dates-festival.seoTitle`، `events:palm-village.seoDesc`، `events:palm-village.after.seoTitle`، `events:palm-village.after.seoDesc`، `events:lomi.hours`، `events:lomi.seoTitle`، `events:lomi.seoDesc`، `events:lomi.faq.4.q`، `events:lomi.faq.4.a`، `events:lomi.faq.5.q`، `events:lomi.faq.5.a`، `events:uqair-winter.seoDesc`، `events:uqair-winter.seoTitle`، `events:wafrah-winter.seoTitle`، `events:wafrah-winter.hours`، `events:wafrah-winter.sections.0.h`، `events:wafrah-winter.sections.0.ps.0`، `events:horse-racing.seoDesc`، `events:horse-racing.seoTitle`، `events:creative-ahsa.seoDesc`، `events:creative-ahsa.seoTitle`.
- «البشت الحساوي» في اسم المهرجان علمٌ مستثنى من قاعدة «الأحسائي».
- قوالب فيها `{x1}`، `{x2}`…: كل واحد منها تعبيرٌ برمجي يُحسب وقت البناء (عدد أو قائمة أو اسم)، ونصه في `context.json → exprs`؛ يُحفظ في الترجمة حرفياً ويُرتَّب حيث تقتضي الفرنسية (1 مفتاحاً).
- **قوالب مركّبة** (تعبيراتها نفسها تحمل نصاً عربياً، فنُقلت خاماً بـ`${…}`): `EventsView@answerAr`. لا تُترجم آلياً؛ يُكتب لها في التطبيق قالب فرنسي مستقل يؤدي المعنى نفسه (انظر README-data).
- ملاحظات بنيوية لبعض المفاتيح في `context.json → notes` (1).
- `EventsView.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 56 نقطة ترميز، الإنجليزي 59).
- `EventsView.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 154 نقطة ترميز، الإنجليزي 150).
- `events:bisht.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 47 نقطة ترميز، الإنجليزي 51).
- `events:qaisariyah-nights.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 41 نقطة ترميز، الإنجليزي 47).
- `events:kafu-nights.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 36 نقطة ترميز، الإنجليزي 41).
- `events:dates-festival.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 49 نقطة ترميز، الإنجليزي 54).
- `events:palm-village.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 56 نقطة ترميز، الإنجليزي 56).
- `events:palm-village.after.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 43 نقطة ترميز، الإنجليزي 48).
- `events:lomi.after.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 44 نقطة ترميز، الإنجليزي 53).
- `events:lomi.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 51 نقطة ترميز، الإنجليزي 54).
- `events:uqair-winter.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 38 نقطة ترميز، الإنجليزي 45).
- `events:wafrah-winter.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 38 نقطة ترميز، الإنجليزي 46).
- `events:horse-racing.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 44 نقطة ترميز، الإنجليزي 49).
- `events:creative-ahsa.seoTitle`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 47 نقطة ترميز، الإنجليزي 56).
- `events:bisht.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 127 نقطة ترميز).
- `events:qaisariyah-nights.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 121 نقطة ترميز).
- `events:kafu-nights.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 126 نقطة ترميز).
- `events:palm-village.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 150 نقطة ترميز، الإنجليزي 147).
- `events:palm-village.after.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 123 نقطة ترميز، الإنجليزي 132).
- `events:lomi.after.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 130 نقطة ترميز، الإنجليزي 157).
- `events:lomi.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 142 نقطة ترميز، الإنجليزي 149).
- `events:uqair-winter.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 117 نقطة ترميز).
- `events:horse-racing.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 130 نقطة ترميز).
- `events:creative-ahsa.seoDesc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 136 نقطة ترميز).
