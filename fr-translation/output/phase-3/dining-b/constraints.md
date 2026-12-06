# dining-b — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/content/dining/soulaf.md`، `src/content/dining/alhawi.md`، `src/content/dining/baithana.md`، `src/content/dining/sinyar.md`، `src/content/dining/7st.md`، `src/content/dining/greasy-fingers.md`، `src/content/dining/bait-alkoot.md`، `src/content/dining/lava.md`، `src/content/dining/ammo.md`، `src/content/dining/dar-huwaija.md`، `src/content/dining/alsayed.md`، `src/content/dining/sharq-alqaisariah.md`، `src/content/dining/koud.md`، `src/content/dining/ratio-alkoot.md`، `src/content/dining/baking-up.md`، `src/content/dining/dot-bakery.md`
- **المفاتيح:** 16 · **الكلمات العربية:** 1391
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- لكل مفتاح نظير إنجليزي في `context.json`.
- لا عناصر نائبة.

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: حقول `area_fr`/`blurb_fr`/`alt_fr`/`body_fr` في ترويسة كل ملف `src/content/dining/<id>.md` (موجودة في المخطط)، وكتل `fr:` في `localize` بـ`DiningView.astro`/`DiningDetailView.astro`، و`DISTRICT_NAMES.fr` في `src/data/districts.ts`، وفرع `fr` في سلاسل الاختيار في `DiningView.astro` (`area`/`alt`/`blurb`/`href`).
- `body` متن ماركداون عربي؛ **متن الفرنسية نص خام** يُكتب في `body_fr` بلا روابط ولا تشديد (قاعدة اللغات غير العربية)، وفقراته تُفصل بسطر فارغ.
- اسم المنشأة لا يُترجم (تعرض الصفحات غير العربية `name_en`)؛ إن ورد اسم المنشأة في المتن يُكتب كما في `name_en`.
- «الخبز الأحمر» = خبز التمر (طبق واحد باسمين)؛ «الخبز الأحمر الحساوي» علم مستثنى.
