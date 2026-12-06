# مراجعة data-emergency (صفحة الطوارئ والمساعدة)

المراجَع: `fr.json` مقابل `ar.json` مفتاحاً مفتاحاً (173 مفتاحاً). المخرج: `fr.rev.json` (المفاتيح نفسها بترتيبها، مطبَّع بـ`normalizeFr`).
المراجع لم يترجم الدفعة. الملزم المطبَّق: STYLE.md (§8 و§9)، المسرد، `phase-3/rulings.md` (§1–§10)، `sample-1/rulings.md`، `memory/flagged.md`.

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|---|
| 1 | `emergency:seoDesc` | que faire après un accident ou une perte de documents | que faire en cas d’accident ou de perte de documents | fidélité | «والتصرف **عند** الحوادث أو فقدان الوثائق»: «عند» ظرف حدوث لا «بعد». و`lead` نفسه يقول `en cas d’accident`، فصار الوصف جزءاً من صياغة مصدره. الطول 147 ← 146 (110–160). |
| 2 | `emergency:alertP.0` | pour chercher dans cette page | pour chercher sur cette page | langue | المتلازمة الفرنسية لصفحة ويب `sur cette page` (STYLE §9.3). |
| 3 | `emergency:sections.3.subs.2.paras.0.text` | Restez sur les chemins ouverts et suivez les consignes des gestionnaires du lieu, et évitez… | Restez sur les chemins ouverts, suivez les consignes des gestionnaires du lieu et évitez… | naturel | `et … , et` محاكاة لواو العطف العربية المتكررة (STYLE §2.4). الأوامر الثلاثة باقية. |
| 4 | `emergency:sections.5.paras.0.text` | Quittez les lieux par une sortie sûre et alertez … sans vous mettre en danger, et appelez le 911… | Quittez les lieux par une sortie sûre, alertez … sans vous mettre en danger et appelez le 911… | naturel | العلة نفسها في 3: «غادر … ونبّه … واتصل». لا واقعة سقطت (911 من مكان آمن، أو 998 مباشرة). |
| 5 | `emergency:hospIntro.0.lead` | En cas grave, appelez une ambulance… | Si la situation est grave, appelez une ambulance… | langue | «في الحالة الخطيرة». `en cas grave` ليست تركيباً فرنسياً (`en cas de` + اسم). `situation` هي مقابل «الحالة» في الجملة التالية نفسها (`le plus adapté à la situation`) وفي `coreHead.0`. |
| 6 | `emergency:hospAfter.0.text` | via la carte officielle, ou le 937 pour les cas… | via la carte officielle ou via le 937 pour les cas… | langue | «عبر الخريطة الرسمية أو 937»: الحذف الفرنسي جعل `le 937` مفعولاً لـ`Vérifiez` («تحقّق من 937»). «عبر» = `via` في الصفحة كلها (STYLE §9.8). |
| 7 | `emergency:services.7.when` | Signalement des infractions commerciales | Signalements d’infractions commerciales | fidélité | «**بلاغات** المخالفات التجارية» جمع، كنظيراتها في العمود (`Signalements concernant les services municipaux`، `Signalements liés à l’eau…`). |
| 8 | `emergency:phrasesNote` | …en plusieurs langues, mais ne supposez pas que chaque langue soit disponible sur tous les canaux. | …en plusieurs langues, mais toutes les langues ne sont pas forcément disponibles sur tous les canaux. | fidélité | حكم الموضع الذي رفعه المترجم (أ). العربية «دون **افتراض** توافر كل لغة في جميع القنوات» مصدرٌ بلا فاعل ولا مخاطَب، وهو تحفّظ الكاتب على الخبر لا نهيٌ للزائر؛ والنهي `ne supposez pas` مخاطبة مخترعة من الإنجليزية (STYLE §9.6، والعربية حاكمة §2.1). `pas forcément` تؤدي «دون افتراض» (لا يُجزم بالتوافر) بلا إثبات عدم التوافر. |
| 9 | `emergency:faqs.2.a` | cela ne signifie pas pour autant qu’il est possible d’appeler sans réseau | …qu’il soit possible d’appeler sans réseau | langue | الذاتية واجبة بعد `ne signifie pas que`. |

**الحصيلة:** 9 تعديلات في 9 مفاتيح من 173: fidélité 3 · terminologie 0 · naturel 2 · style-IA 0 · langue 4 · typo 0 · localisation 0. صفر تعديل في أرقام الهواتف وأسماء الجهات والمستشفيات وفي `phraseGloss.*`.

## 2. ما فُحص ولم يُعدَّل (مطابقة الأرقام والجهات)

- **الأرقام:** كل رقم في العربية موجود في الفرنسية في مفتاحه نفسه (فحص آلي مفتاحاً مفتاحاً): 911، 997، 998، 999، 937، 993، 994، 933، 112، 199033، 920000560، +966، والتاريخ 15 novembre 2026. مطابقة يدوية لكل رقم بجهته: 911 ↔ العمليات الأمنية الموحدة؛ 997 ↔ الهلال الأحمر؛ 998 ↔ الدفاع المدني؛ 999 ↔ الشرطة؛ 993 ↔ المرور؛ 994 ↔ الطوارئ الساحلية والبحرية؛ 933 ↔ الكهرباء؛ 937 ↔ وزارة الصحة؛ 199033 ↔ خدمة عملاء نجم؛ 920000560 ↔ حوادث المركبات المؤمنة؛ 112 ↔ بلا شريحة. لا رقم انتقل إلى جهة أخرى.
- **الجهات:** جدول `core.*.who` و`services.*.who` و`hospitals.*` يطابق العربية جهةً جهة وترتيباً. `Hôpital Roi-Fahd d’Al-Hofuf` على rulings §10 (رسم `Fahd` وشرطة الاسم المركّب). `Province orientale` على المسرد `eastern-province` (كبيرة P ثابتة؛ وحذف الگلوس «Ach-Charqiya» مأذون بنص المسرد «إن لزم»). `le royaume` بحرف صغير (STYLE §9.13). `Najm for Insurance Services` و`Balady` الاسمان اللاتينيان المعلنان (rulings §8).
- **`phraseGloss.0–7`:** ثمانية شروح بترتيب `PHRASES` العربية، كلٌّ يطابق عبارته معنىً. القائمة العربية لم تُمسّ (rulings §8).
- **placeholders:** `{n}` و`{who}` في `callAria` محفوظان؛ `Appeler le {n} ({who})` يصح مع كل قيمة (أرقام مذكّرة `le 911`، والجهة اسم بين قوسين).
- **القيود المقيسة:** `seoTitle` = 56 نقطة ترميز (30–60)؛ `seoDesc` = 146 (110–160). `lintFr` على `fr.rev.json`: صفر خطأ.

## 3. ما أبقيته مع اعتراض أو ملاحظة

| المفتاح | الموضع | لماذا أُبقي |
|---|---|---|
| `emergency:seoTitle` | `… : ambulance et sécurité` (سقطت «numéros») | الحذف مأذون (rulings §7) ومقيس في notes؛ «الأرقام» باقية في `lead` و`seoDesc` و`coreH`. كل بديل يحفظ `numéros` يُسقط «والمساعدة» من النواة أو يتجاوز 60. |
| `emergency:alertP.1` | `l’assistant Bulbul` بلا گلوس المسرد | أوافق المترجم: الگلوس (`le bulbul à oreillons blancs, mascotte du site`) يعرّف الطائر التميمة، والجملة تذكر المساعد قناةَ تواصل ولا تبني على الطائر شيئاً؛ وإضافته في سطر تحذير طوارئ تشويش. **لحكم المدير** (§4). |
| `emergency:coreSrc.1.label` وأخواتها | `Agence de presse saoudienne (SPA) : le centre 911…`، `Ministère de la Santé : l’accident vasculaire cérébral` | «واس عن …»: النقطتان في تسمية مصدر داخل قائمة مصادر عرفٌ في قوائم المصادر لا دعوى إسناد (§8.6)، وموحّدة في الدفعة. |
| `emergency:sections.6.paras.2.text` | `le fournisseur du système d’exploitation` | «مزود النظام»: `d’exploitation` تحديد للمرجع الوحيد الممكن (قفل الجهاز يقدّمه مزوّد نظام التشغيل)، لا واقعة جديدة. |
| `emergency:sections.1.paras.0.text` | `déformation du visage` | «انحراف الوجه» من علامات السكتة؛ الصيغة مفهومة ومستعملة في حملات التوعية الفرنسية. `paralysie faciale` تزيد تشخيصاً. |
| `emergency:phraseGloss.7` | `en anglais` | العبارة العربية المعروضة تطلب الإنجليزية، والشرح يطابقها. سؤال المترجم (هل تُضاف عبارة تطلب الفرنسية) تغيير في `PHRASES` لا في الترجمة ← للمالك. |
| `emergency:sections.2.h` | `Accidents de voiture et pannes` | «وتعطل المركبة»: `panne` بعد `accidents de voiture` لا تحتمل غير المركبة. |

## 4. ما يحتاج حكم المدير (لم يُحسم هنا)

1. **گلوس Bulbul** في `alertP.1`: هل يُلزم شرح المسرد في كل أول ورود للاسم ولو كان المرجع المساعد الآلي لا التميمة؟ أقترح تقييد `first_mention_gloss` بسياق التميمة في ملاحظة المدخل.
2. **`phraseGloss.7` / `PHRASES`**: عبارة تطلب الفرنسية للزائر الفرنكوفوني تغيير مصدر (للمالك).
3. **أسماء الجهات غير المؤكدة** (لا صيغة فرنسية رسمية معثورة): `Opérations de sécurité unifiées`، `Police de la circulation`، `Sécurité des routes`، `Centre unifié du tourisme`، `Compagnie nationale de l’eau`، `Affaires de santé du ministère de la Garde nationale`، `Hôpital Prince-Saud-bin-Jalawi`، `Hôpital de la maternité et des enfants d’Al-Ahsa`.
4. لا علّة مصدر جديدة. تكرار `lead` = `seoDesc` حرفاً في العربية (ملاحظة المترجم) ليس خطأ.

## 5. موقفي من طلبات المسرد (notes §د)

- **أؤيد** كما هي: `Croissant-Rouge saoudien`، `Défense civile` (وأؤيد تعليل رفض `Sécurité civile`/`Protection civile`)، `Gardes-frontières`، `le ministère de la Santé`، `le ministère du Commerce`، `Centre national de météorologie`، `Plateforme nationale des numéros d’urgence`، `Agence de presse saoudienne (SPA)` ثم `SPA` (ويُوحَّد مع data-trails التي تكتب `SPA` وحدها في عناوين المصادر)، `Najm` / `Najm for Insurance Services`، `Balady`، `Hôpital Roi-Fahd d’Al-Hofuf` (يوافق rulings §10)، `Hôpital Roi-Abdulaziz d’Al-Ahsa`، `coup de chaleur` / `épuisement dû à la chaleur`، `certificat d’immatriculation` (بلا `carte grise` الفرنسية المحلية)، `contrat d’assurance` (تعليل الالتباس بـ`police` سليم)، `carte hors ligne`، `l’opérateur des urgences`.
- **أؤيد بتحفّظ:** `la Plateforme nationale unifiée` (الاسم الرسمي للمنصة `my.gov.sa` قد يكون الأولى أن يبقى بالإنجليزية «Unified National Platform» بين قوسين عند أول ورود؛ غير مؤكد).
- **أعترض جزئياً:** `Compagnie nationale de l’eau` (غير مؤكد): الشركة تعلن اسماً لاتينياً «National Water Company»، وقاعدة المنشآت (rulings §8) تقدّم الاسم اللاتيني المعلن؛ أقترح `National Water Company` في `servSrc.2.label`. لم أعدّله لأنه خارج المسرد ويحتاج حكماً.

## 6. الدرجات (النص بعد التصحيح)

| المعيار | الدرجة /10 | ما يمنعه من 9 أو ما فوق |
|---|---|---|
| الدقة والأمانة | 9.5 | — |
| الطبيعية والسلاسة | 9 | سجلّ إرشادي طويل الجمل في مواضع (فقرة نجم) يتبع بناء الأصل. |
| المصطلحات واتساقها | 9 | ثمانية أسماء جهات «غير مؤكد» بلا مصدر فرنسي رسمي. |
| الملاءمة الثقافية والأسلوب | 9.5 | — |
| سلامة اللغة والطباعة | 9.5 | — |
| اكتمال التوطين | 9 | `phraseGloss.7` بالإنجليزية بحكم المصدر (للمالك). |
