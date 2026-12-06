# data-wildlife — قيود الدفعة

> مولَّد بـ`_extract/extract-phase-3.mjs` — لا يُحرَّر يدوياً؛ أعد التشغيل بعد أي تعديل في المصدر.

- **المصادر:** `src/data/asfar-wildlife.ts`
- **المفاتيح:** 97 · **الكلمات العربية:** 697
- **ترتيب المفاتيح:** keys in reading order of the page; values copied verbatim from the Arabic source.
- لكل مفتاح نظير إنجليزي في `context.json`.
- لا عناصر نائبة.

## قيود عامة (كل الدفعات)
- المصدر العربي حاكم؛ الإنجليزية في `context.json` للاستشارة عند الغموض فقط (PLAN §2-1)، والتعارض يُسجَّل في `notes.md`.
- الأرقام لاتينية 0-9، والمسافة غير المنقسمة U+00A0 (لا U+202F)، والفاصلة العليا `’`، ولا شرطة طويلة في النثر (PLAN §6).
- المسرد `fr-translation/glossary/termbase.json` ملزم 100 %؛ كل علم جديد يُطلب في `notes.md` قبل المراجعة.
- «أكبر واحة في العالم» بلا «نخيل»؛ دفء كهوف القارة يُنسب للشتاء؛ «الأحسائي» لا «الحساوي» إلا الأعلام المستثناة (CLAUDE.md).

## قيود هذه الدفعة
- التطبيق: `src/data/asfar-wildlife.fr.ts` = `Record<المفتاح, string>` بمفاتيح `WILDLIFE_STRINGS` على هيئة `asfar-wildlife.tr.ts`، وتسجيله في `asfar-wildlife-i18n.ts`.
- أسماء الطيور الشائعة تُترجم بأسمائها الفرنسية المعتمدة (CINFO/Avibase)، والأسماء العلمية اللاتينية لا تُمسّ.
