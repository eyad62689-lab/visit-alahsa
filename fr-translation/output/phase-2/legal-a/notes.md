# ملاحظات المترجم — legal-a (phase-2)

المصادر: كتلة `ar` في `localize` (`src/components/views/LegalView.astro` 19-35) و`SEO_DESC.ar` (147)، والأقسام 0-2 من `LEGAL_SECTIONS_AR` (`src/data/legal.ts` 13-101) **بلا البند الفرعي «4. دليل المرشدين السياحيين»** (نصه `GUIDES_DISCLAIMER.ar`) كما تُسقطه `LEGAL_SECTIONS_TR`. 76 مفتاحاً (11 للعرض + 65 للأقسام). النصف الثاني (الأقسام 3-5) في `../legal-b/`.
`ar.json` مستخرج آلياً من المصدر (تقييم الكتلة نفسها، لا نسخاً يدوياً)، فهو حرفي.

## مخطط المفاتيح (لإعادة بناء `LEGAL_SECTIONS_FR` آلياً)
- `legalview:<حقل>` لكتلة `localize`: `title`، `updated`، `introH`، `intro.<i>` (0-2)، `closingH`، `closing.<i>` (0)، `contactPre`، `copyright`؛ و`legalview:SEO_DESC` لقيمة `SEO_DESC.fr`. (`sections` في الكتلة = `LEGAL_SECTIONS_FR`، ليس سلسلة.)
- `legal:sec-<i>.<مسار>` للأقسام. **لا حقل `id` في `LegalSection`**؛ فالمعرّف `sec-<i>` هو فهرس القسم في المصفوفة، وهو نفسه مرساة الصفحة `id={`sec-${i}`}` (`LegalView.astro:183`). المسارات:
  - `sec-<i>.n`، `sec-<i>.h`، `sec-<i>.lead` (يغيب حيث يغيب في المصدر: القسم 4).
  - `sec-<i>.subs.<j>.h`، و`sec-<i>.subs.<j>.before.<k>` / `.list.<k>` / `.after.<k>` بترتيب المصفوفات.
- الفهارس `<j>` مأخوذة **بعد** إسقاط بند المرشدين، فتطابق `LEGAL_SECTIONS_TR` بنداً ببند (تحقق آلي: عدد البنود الفرعية وطول كل مصفوفة `before/list/after` متطابقان مع التركية في الأقسام الستة). في القسم 2 البنود الفرعية 0-2 فقط.
- لا HTML ولا روابط داخل أي سلسلة. البريد `info@visit-alahsa.com` يُلحقه القالب بعد `contactPre` (رابط `mailto`)، فتنتهي `contactPre` بـ` : ` ثم مسافة ختامية محفوظة عمداً.

## قرارات
- **العنوان** `Politiques et conditions légales` (المسرد `foot-privacy` = `Politiques et conditions` للتذييل؛ زيد «légales» مقابل «القانونية»). لم تُستعمل `Mentions légales` لأنها مفهوم قانوني فرنسي بعينه (LCEN) لا يقابله الأصل. و`seoCore` للغات غير ar/en = `C.title` (32 محرفاً).
- **ترقيم الأقسام `n`**: `Première partie` … `Sixième partie` (نظير «Birinci bölüm» التركية). ويقابلها «القسم الرابع» ← `quatrième partie`، و«بأقسامها الستة» ← `Avec ses six parties`. **تنبيه للتكامل:** القالب يرسم `{s.n}:` بنقطتين ملتصقتين (`LegalView.astro:184`)، والفرنسية تحتاج مسافة غير منقسمة قبلهما. لم أضع مسافة في `n`؛ يُحسم في التكامل (فرع للفرنسية في القالب أو لاحقة U+00A0 في `n` عبر `fr-typo`).
- **اسم الموقع** `Visit Al-Ahsa` بلا « » (المسرد `site-name`: «le site Visit Al-Ahsa»)؛ «زوروا الأحساء» بين «» في العربية ← `le site Visit Al-Ahsa` أو `Visit Al-Ahsa` فاعلاً.
- **«النظام / الأنظمة» السعودية** ← `la loi` (للنظام المسمّى) و`la réglementation (en vigueur)` (للأنظمة المعمول بها). الأسماء: `la loi sur la protection des données personnelles` + `son règlement d’application`؛ `la loi saoudienne sur la protection du droit d’auteur`؛ `la loi sur la lutte contre la cybercriminalité` (نظام مكافحة الجرائم المعلوماتية). ترجمة وصفية بحرف صغير؛ لا صيغة فرنسية رسمية منشورة اطلعت عليها. لا RGPD ولا CNIL.
- **المملكة العربية السعودية** في السياق القانوني ← `le royaume d’Arabie saoudite` (المسرد يجيزها)، و«المملكة» منفردة ← `le royaume` بحرف صغير (المقترح المُقرّ).
- **التاريخ الهجري** «1443/2/9هـ (الموافق 16 سبتمبر 2021م)» ← `du 9/2/1443 de l’hégire (correspondant au 16 septembre 2021)`: قُلب الترتيب إلى يوم/شهر/سنة على العرف الفرنسي (الأرقام نفسها: فحص الأرقام يُظهر الترتيب وحده مختلفاً). «(م/19)» ← `n° M/19` بلا قوسين (عرف الإحالة الفرنسي؛ نظير الألمانية).
- **«مرحبًا بكم»** ← `Bienvenue sur le site…`: العبارة ممنوعة افتتاحاً مضافاً، لكنها في الأصل (حكم 2 في `rulings.md`).
- **«إرشادي»** ← `d’orientation` في الصفحة كلها (حكم §9.8: كلمة واحدة = مقابل واحد): `contenus culturels et d’orientation`، `à titre d’orientation générale`، `Contenu d’orientation et non de conseil`، `contenu général de présentation et d’orientation`. «الاستشاري/استشارة» ← `conseil`.
- **«معلم» في جملة تذكر الموقع الإلكتروني** ← `lieu` (حكم 5): `ses lieux patrimoniaux et naturels`. و«المعالم والمواقع» ← `des sites et des lieux`، و«مشغلي المواقع» ← `exploitants des lieux`، و«إغلاق المعالم» ← `fermeture de sites`.
- **«عبر»** ← `via` (المقترح المُقرّ) في القنوات والخدمات والبروتوكول؛ واستثناء واحد طبيعي: «عبر البريد الإلكتروني أو نماذج الاتصال» ← `par e-mail ou via les formulaires de contact`.
- **«(Cookies)» بعد «ملفات تعريف الارتباط»** يسقط: المصطلح الفرنسي نفسه `cookies` (قرار توطين نظير حكم 3). أما «(Security Headers)» فأُبقي `(security headers)` لأنه مصطلح تقني إضافي لا شرح لغوي.
- **«ولي أمره»** ← `son représentant légal` (يشمل الوالد والوصي دون إضافة).
- **«الآداب العامة»** ← `les bonnes mœurs`؛ «القيم الإسلامية» ← `les valeurs islamiques`.
- **حقوق المستخدم** بالصيغ الفرنسية العامة: `Droit d’être informé`، `Droit d’accès`، `Droit de rectification`، `Droit à l’effacement (destruction)`، `Droit de retirer votre consentement`. «الإتلاف» محفوظة بين قوسين كالأصل.
- **`copyright`**: الأصل «جميع الحقوق محفوظة © 2026 — زوروا الأحساء | visit-alahsa.com» بشرطة طويلة؛ صيغ على العرف الفرنسي `© 2026 Visit Al-Ahsa. Tous droits réservés. | visit-alahsa.com` (المضمون نفسه، وترتيب الإنجليزية والألمانية والتركية).
- **`contactPre`**: «يسعدنا تواصلكم» ← `nous serons heureux de recevoir votre message`؛ «رابط مخالف» ← `un lien non conforme` (ومثلها في القسم 5).
- **«أي مسؤولية»** في حدود المسؤولية ← `n’assument la moindre responsabilité quant à :` بقائمة أسماء.
- **«وكلاء الإجابة والمساعدات الذكية»** ← `les agents de réponse et les assistants intelligents` (من العربية؛ الإنجليزية «answer engines or AI assistants»). «(مثل Bots أو Scrapers)» ← `(tels que des bots ou des scrapers)`: المثالان لفظان تقنيان في الأصل.

### SEO_DESC (154 محرفاً بعد التطبيع، الحد 155)
`Politiques et conditions légales de Visit Al-Ahsa : confidentialité, utilisation, non-responsabilité, cookies, propriété intellectuelle et liens externes.`
**حذف مفروض بالحد:** الصيغة الكاملة (`politique de confidentialité, conditions d’utilisation, …`) 167 محرفاً؛ فاختُصرت عناوين البنود إلى موضوعاتها (`confidentialité`، `utilisation`، `non-responsabilité`). البنود الستة كلها باقية، و«حقوق» في «حقوق الملكية الفكرية» ساقطة كما سقطت في الإنجليزية.

## (أ) استشارة الإنجليزية
- «المجمعة عبر خدمة Google Analytics» (`sec-0.subs.0.list.1`): الإنجليزية «aggregated»، والعربية تحتمل «جُمعت» و«جُمّعت». اتبعت الأقرب إلى السياق (فعل الجمع في الفقرة كلها) `collectées`، والتركية «toplanan» كذلك.
- «وكلاء الإجابة» نظرت فيها؛ أبقيت العربية (`agents de réponse`) لا «answer engines».

## (ب) تعارضات العربية/الإنجليزية/التركية (العربية حاكمة)
- **بند دليل المرشدين** (القسم 2، البند 4): في العربية والإنجليزية، ساقط من التركية ومن هذه الترجمة **بأمر الموجز**. فيبقى في الفرنسية ثلاثة بنود في «إخلاء المسؤولية»، والإحالة «بأقسامها الستة» لا تتأثر (البند فرعي).
- `sec-0.subs.2.h`: العربية «ملفات التتبع» والتركية «izleme çerezleri» (cookies). اتبعت العربية `fichiers de suivi`.
- `sec-0.subs.1.after.0`: التركية تفكّ الجملة إلى ثلاث وتضيف «Bunun dışında» (عدا ذلك)؛ لا فرق مضمون.
- `sec-2.subs.1.before.0`: التركية تضيف «hiçbir şekilde» (بأي شكل)؛ العربية «أي مسؤولية» ← `la moindre responsabilité` بلا تشديد زائد.
- `sec-2.subs.1.list.0`: «تبعية» ← `consécutif`؛ التركية تعيد صياغتها «bunlardan doğan diğer zararlar» (الأضرار الأخرى الناشئة عنها)، والإنجليزية «consequential».
- `sec-2.subs.1.list.3`: «خارجة عن السيطرة المعقولة» تحتمل أن تصف الثلاثة؛ التركية تقصرها على الأعطال والأخطاء. الفرنسية تبقيها في آخر التعداد كالعربية (`échappant à un contrôle raisonnable`) فتحتمل الوجهين.
- `legalview:copyright`: الشرطة الطويلة في العربية حُوّلت (انظر القرارات).
- لا تعارض مضمون آخر بين العربية والتركية في هذا النصف.

## (ج) ما يبدو خطأً أو التباساً في الأصل (لم يُصلح)
- `sec-0.subs.3.list.0` «حق العلم: أن تعرفوا…» بفعل مضارع، وبقية البنود بمصدر («طلب…»). تجانس لغوي فقط؛ الفرنسية بمصادر (`connaître`، `demander`).
- `sec-0.subs.0.list.2` يذكر «نماذج الاتصال» والموقع لا يعرض نموذج اتصال بهذا الاسم (نموذج «أبلغ عن خطأ» وحده). يُترك.
- `legalview:intro.2` يقول إن التعديل «دون إشعار مسبق»، ثم إن التاريخ «سيُشار دائماً» إليه: ليس تعارضاً، يُذكر للمراجع.

## (د) glossary-requests
| العربي | المستعمل | الثقة |
|---|---|---|
| السياسات والشروط القانونية (عنوان الصفحة) | Politiques et conditions légales | مرجّح |
| سياسة الخصوصية | Politique de confidentialité | مؤكد |
| شروط الاستخدام | Conditions d’utilisation | مؤكد |
| إخلاء المسؤولية | Clause de non-responsabilité | مرجّح |
| نظام حماية البيانات الشخصية (السعودي) | la loi sur la protection des données personnelles (+ son règlement d’application) | مرجّح |
| نظام حماية حقوق المؤلف | la loi sur la protection du droit d’auteur | مرجّح |
| نظام مكافحة الجرائم المعلوماتية | la loi sur la lutte contre la cybercriminalité | مرجّح |
| الأنظمة المعمول بها | la réglementation en vigueur | مرجّح |
| مرسوم ملكي رقم (م/19) | décret royal n° M/19 | مرجّح |
| أولًا … سادسًا (ترقيم الأقسام) | Première partie … Sixième partie | مرجّح |
| إرشادي (محتوى) | d’orientation | مرجّح |
| قنوات التواصل/الاتصال الرسمية | les canaux de contact officiels | مرجّح |
| ولي الأمر (للقاصر) | le représentant légal | مرجّح |
| مخالف (رابط/محتوى) | non conforme | مرجّح |

## (هـ) صور
لا صور.
