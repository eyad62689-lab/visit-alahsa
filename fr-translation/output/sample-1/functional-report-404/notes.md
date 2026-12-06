# ملاحظات المترجم ب — functional-report-404 (sample-1)

المصادر: الكتلة `ar` في `ReportView.astro` و`ReportThanksView.astro`، والسلاسل العربية في `src/pages/404.astro`، ومفاتيح `form.*` `search.*` `a11y.*` `lang.suggest.*` `share.*` من كتلة `ar` في `src/i18n/ui.ts`. 39 مفتاحاً.
المفاتيح: `ReportView.<حقل>`، `ReportThanksView.<حقل>`، `404.title|heading|text|description`، `ui:<المفتاح>`.
أضفت `ui:crumb.home` و`ui:nav.attractions` لأن 404 تعرضهما زرّين (المسرد: `Sites à visiter`).
لا رسائل خطأ/نجاح خاصة في النموذج غير صفحة الشكر (التحقق من المتصفح بـ`required`/`type=email`).

## قرارات
- `lang.suggest.text`/`cta`: المفتاح يُعرض بلغة الزائر ليعلن توفر الصفحة **بلغته**؛ العربية «متاحة بالعربية» ← `Cette page est disponible en français` / `Lire en français` (سابقة de/ru/tr). ليست ترجمة حرفية لكلمة «بالعربية».
- `form.honeypot`: المسافة الختامية محفوظة (الحقل ملتصق بالتسمية).
- `search.escHint`: تُعرض بعد أيقونة Esc؛ النقاط الوسطى ← فواصل (منع الموجّه)، و`Enter` ← `Entrée` (اسم المفتاح في لوحات المفاتيح الفرنسية). إن كانت الأيقونة تحمل «Esc» فلا تعارض.
- «معلم» ← `site` في `search.placeholder` (`un site, une expérience, un lieu…`) و`lieu à visiter` في `ReportView.pagePh` و`search.idle` تجنباً لالتباس `site` بالموقع الإلكتروني في جملة تذكر «الصفحة». يُحسم توحيده في المعايرة.
- 404: «جرّب أحد هذه الأبواب» ← `Essayez l’une de ces rubriques :` (لا `entrées`: تُقرأ أطباقاً). العنوان بـ`On dirait que vous…` لتفادي تذكير/تأنيث `écarté(e)`.
- `ReportView.eyebrow` `Aidez-nous à rester exacts` جمع مذكر عام (لا كتابة شاملة).
- `msgPh`: الشرطة الطويلة ← نقطة وجملة ثانية.
- `emailPh` `name@example.com` كما في المصدر (عنوان مثال محجوز).
- `a11y.skip` `Aller au contenu` (الصيغة الفرنسية الشائعة لرابط التخطي)، `a11y.crumbs` `Fil d’Ariane`.

## (أ) استشارة الإنجليزية
- لا شيء جوهري؛ `search.escHint` نظرت فيه لفهم أن «للإغلاق» يلي أيقونة المفتاح.

## (ب) تعارضات عربي/إنجليزي
- `lang.suggest.close`: العربية «إغلاق» والإنجليزية «Dismiss» ← `Fermer` (العربية).
- `ReportThanksView.title`: الإنجليزية بشرطة طويلة ← فاصلة كالعربية.

## (ج) ما يبدو خطأً في الأصل
- لا شيء. (ملاحظة تقنية: سكربت 404 يكشف البادئات `en|zh|de|ru|ur` فقط، ومصفوفات `HOME`/`LIST` بلا `fr` — للتكامل.)

## (د) glossary-requests
| العربي | المستعمل | الثقة |
|---|---|---|
| أبلغ عن خطأ / البلاغ | Signaler une erreur / le signalement | مرجّح |
| الرئيسية | Accueil | مؤكد |
| مسار الصفحة (aria) | Fil d’Ariane | مؤكد |
| معلم (في سياق البحث والنماذج) | site / lieu à visiter | غير مؤكد — يلزم صيغة واحدة |

## (هـ) صور
لا صور بنص.
