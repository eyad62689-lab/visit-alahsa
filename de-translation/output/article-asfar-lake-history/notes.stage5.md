# notes.stage5 — article-asfar-lake-history (de) — المدقق

المدخل `asfar-lake-history.stage4.md`، المخرج `asfar-lake-history.stage5.md`. **لا تصحيح**: البنود العشرة كلها PASS. التفاصيل في `stage5-checklist.md`.

## نتيجة الفحص
- `node check-stage5.mjs`: **36/36**، رمز الخروج 0.
- `node check-stage5.mjs --break`: **16/16** طفرة أُمسكت (حذف عنوان، تبديل رابط خارجي، رابط داخلي بلا `/de/` أو بلا شرطة، سطر مصدر منسوخ من الإنجليزي، `slug`، `lang`، `seoDescription`، U+00A0، رقم هندي-عربي، دمج فقرتين، `Persischer Golf`، عودة `UNESCO-`، `du`، علامة تنصيص مستقيمة، گلوس مكرر). الطفرات في الذاكرة، لا تُكتب على الملف.
- `termbase-additions.stage4.json` يُحلَّل JSON سليماً: 47 مدخلاً بلا حقل ناقص.

## ما قُرئ يدوياً ولم يُغيَّر
- `Sie kommen … an, ringsum Sand, und dann liegt es vor Ihnen:` — `es` متقدّم يحيل إلى ما بعد النقطتين؛ سليم (قرار المرحلة 1، رقم 18).
- `Er schätzt seine Ausdehnung auf drei Meilen` — بنية لا واقعة (AR «يقدّرها»).
- `eine Größe, die er mit den Worten „two miles square“ beschrieb` — العبارة لاتينية بلا تحويل.
- `einige ältere Bewohner von Al-Ahsa nennten ihn` — Konjunktiv II لالتباس الأول بالمضارع.
- `mehr als sechzig Jahre bevor` بلا فاصلة — جائز.

## حدود هذه المرحلة
- لم يُشغَّل `npm run build` ولا الناشر؛ C22 ووجود صفحات الروابط الداخلية الخمس يُؤكَّدان هناك.
- التدقيق قراءة وفحوص نمطية بسكربت، لا مدقق Duden آلي.
- لم يُنفَّذ أمر git، ولم يُكتب خارج مجلد الدفعة سوى سكربتين مؤقتين في مساحة العمل المؤقتة؛ لم تُمسّ ملفات المراحل 1–3 ولا `src/` ولا المعجم الكامل.

## يُرفع (من المرحلة 4، بلا جديد)
للمالك: عنوان دليل لوريمر الوصفي · `Salzebene` مقابل `Sabcha` · نوتة الاستثناء على `der Al-Asfar-See (Gelber See)`. للحاكم: نصوص الروابط الثمانية المطابقة للإنجليزي (C22) · زيادة `also Lagunen von Al-Ahsa` من العربية بحكم القائد.
