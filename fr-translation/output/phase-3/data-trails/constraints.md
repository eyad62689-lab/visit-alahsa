# data-trails — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/i18n/ui.ts`، `src/components/views/TrailsIndexView.astro`، `src/data/trails.json`، `src/data/trails.ts`
- **المفاتيح:** 133 · **الكلمات العربية:** 1509
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- **بلا نظير إنجليزي في context.json** (3): `TrailsIndexView@DUR_AR.half-day`، `TrailsIndexView@DUR_AR.full-day`، `TrailsIndexView@heroTitle`
- **عناصر نائبة تُحفظ حرفياً:** `{n}` `{total}` `${arCount(TRAILS.length, AR_NOUNS.trail)}` `${durCounts.map((x) => `${arNumWord(x.n, 'm')}` `${DUR_AR[x.d]}` `{titles}`

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: ملف `src/data/trails.fr.json` بمخطط `L10nSchema` في `src/data/trails.ts` (على هيئة `trails.tr.json`)، وتسجيله في `L10N`، ومفاتيح `trails.*`/`meta.trails.*` في `ui.ts`.
- `trails:seoDesc` يلزمه `{n}` و`{titles}` حرفياً (تحقق regex في المخطط)، و`trails:listSep` فاصل العناوين داخله.
- مفاتيح المصادر والمسارات والمحطات تطابق `trails.json` كلها (يتحقق المخطط من تطابق المفاتيح).
- `seoClause` (ar/en) لا مقابل له في مخطط L10n فلم يُستخرج؛ وصف صفحة المسار الاختياري `trails.<slug>.seoDesc` لم يُكتب لأي لغة سابقة.
- مواعيد الجمعة في مقدمة مسار الهفوف التاريخي (تنبيه القيصرية) تُترجم كاملة بفعلها: قرار 2026-11-05.
- `ui:trails.duration.*` و`TrailsIndexView@DUR_AR.*` تسميات المدة؛ `ui:trails.mode.4x4` نمط التنقل بسيارة دفع رباعي.
- **قوالب مركّبة** (تعبيراتها نفسها تحمل نصاً عربياً، فنُقلت خاماً بـ`${…}`): `TrailsIndexView@heroLead`. لا تُترجم آلياً؛ يُكتب لها في التطبيق قالب فرنسي مستقل يؤدي المعنى نفسه (انظر README-data).
- ملاحظات بنيوية لبعض المفاتيح في `context.json → notes` (2).
- `ui:meta.trails.title`: نواة عنوان: 30–60 نقطة ترميز بلا اسم الموقع (SEO_LIMITS في src/lib/seo-len.mjs) (العربي 45 نقطة ترميز، الإنجليزي 54).
- `ui:meta.trails.desc`: وصف: 110–160 نقطة ترميز (SEO_LIMITS) (العربي 123 نقطة ترميز، الإنجليزي 145).

## قيم تبقى كما هي عمداً (لا تُترجم)

| المفتاح | السبب |
|---|---|
| `trails:sources.unesco-decision` | عنوان المصدر لاتيني في الأصل (لا نظير عربي)؛ ملف L10n يلزمه مدخل لكل مصدر — يُنقل أو يُكيَّف كما فعل tr |
