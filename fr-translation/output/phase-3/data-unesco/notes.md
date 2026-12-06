# data-unesco — ملاحظات المترجم

44 مفتاحاً، من العربية مباشرة. الطباعة طُبّعت بـ`normalizeFr` من `tools/fr-typo.mjs` (U+00A0)، و`fr-typo lint phase-3`: 0 خطأ، 0 تنبيه. `seoTitle` = 50 نقطة ترميز (30–60)، و`seoDesc` = 159 (110–160).

## (أ) مواضع استُشيرت فيها الإنجليزية
- `page.area`: العربية «هكتار» كاملة؛ كُتب `{n} ha` (مختصراً كالإنجليزية) لأن المساحات العشرية (0,08 – 1,97 ha) تُوقِع «hectare/hectares» في اتفاق نحوي يحرّكه السكربت (STYLE §8.13). وفي `page.lead` بقيت `{total} hectares` كاملة (المجموع دائماً أكبر من 2)، ووُضعت U+00A0 يدوياً بين النائب والوحدة لأن fr-typo لا يطبّع ما يلي `{…}`.
- `comps.1563-001.desc` و`1563-002.desc` و`1563-012.desc`: «قطاع واسع من الواحة الشرقية» و«قطاع كبير من الواحة الشمالية» و«قناة الصرف الرئيسة للواحة الشرقية» وصفٌ جغرافي لنصفَي الواحة (المكوّن جزء منهما لا هما)؛ فطُبّق حكم rulings §5: `la partie orientale de l’oasis` و`la partie nord de l’oasis`، وبقيت صيغة المسرد `l’Oasis de l’Est`/`l’Oasis du Nord` لاسمَي المكوّنين (`name`) ولذكرهما في `page.src`. الإنجليزية تكتب «Eastern Oasis» بحرف كبير في 012؛ يُراجَع إن أراد المدير صيغة المكوّن هناك.

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
- `page.seoDesc`: العربية «ثلاثة قصور» والإنجليزية «three forts» ← `trois palais` (العربية؛ ويوافق اسمَي `palais Khuzam`/`palais Sahood` في المسرد). وفي `page.lead` العربية «حصونها» ← `ses forts`.
- `page.lead`: «الموقع رقم 1563» ← `bien n° 1563` (اصطلاح اليونسكو الفرنسي «bien» للموقع المسجّل)، وفي `page.src`/`srcSite`: `la page du bien 1563`.

## (ج) ما يُظن خطأ أو علّة في الأصل (لا يُصلح)
- `page.src` يقول «الأسماء الإنجليزية … من جدول المكوّنات»؛ الصفحة الفرنسية لا تعرض الاسم الإنجليزي (القالب يعرضه في العربية وحدها: `{ar && <p class="un-en">}`). تُرجمت الجملة كما هي (`Les noms anglais…`)؛ صياغتها لغير العربية مسألة مصدر للمدير.
- القالب يكتب بعد `page.photo` «`: `» بمسافة عادية (`{C.photo}{lang === 'zh' ? '：' : ': '}`) ← في الفرنسية «Photo: …» بلا U+00A0. للتكامل: فرع `fr` بـ`' : '`.

## (د) حذف فرضه الحدّ (rulings §7)
- `page.seoTitle`: «مكوّنات» ← `éléments` بلا `constitutifs` (بها 63 > 60). المصطلح الكامل في المتن.
- `page.seoDesc`: «قائمة اليونسكو للتراث العالمي» ← `(UNESCO, 2018)`، و«الاثنا عشر» رقماً `12` (الصيغ الأطول 162–186). الواقعة الكاملة في `page.lead`.

## (هـ) glossary-requests (أعلام ومصطلحات خارج المسرد)
| العربي | الفرنسي المستعمل | الثقة | المصدر |
|---|---|---|---|
| جبل بريقا | `le Jabal Burayqa` | غير مؤكد | نقحرة بقاعدة المسرد من الرسم العربي (توافق «Burayqa» في جدول اليونسكو الإنجليزي)؛ «Jabal» على سابقة جبل القارة |
| السيفة (الاسم المحلي للسيف) | `Al-Seifa` | مرجّح | مذكور في ملاحظات مدخل `comp-1563-003` |
| مركز التراث العالمي لليونسكو | `le Centre du patrimoine mondial de l’UNESCO` | مؤكد | الاسم الرسمي الفرنسي (whc.unesco.org/fr) |
| ملف الترشيح | `le dossier de proposition d’inscription` | مؤكد | اصطلاح اليونسكو الفرنسي (Orientations, «proposition d’inscription») |
| الموقع (المسجّل) | `le bien` | مؤكد | اصطلاح اليونسكو الفرنسي («bien du patrimoine mondial») |
| قصر إبراهيم (گلوس أول ورود) | `le Qasr Ibrahim, ou fort Ibrahim,` | — | گلوس المسرد بصيغة «ou» (§9.10) في أول ورود في متن البطاقات |
| طريق الملك عبدالعزيز | `la route du Roi-Abdulaziz` | مؤكد | ملاحظة مدخل `king-abdulaziz` |
| صورة فضائية | `image satellitaire` | مؤكد | مصطلح عام |
| الطريق السريع | `l’autoroute` | مرجّح | مصطلح عام (الإنجليزية highway) |

## (و) اختيارات للمراجع
- أسماء البطاقات (`name`) بصيغة العنوان، حرف كبير للكلمة الأولى، مطابقة لـ`title_fr` المعتمدة: `Palais Khuzam`، `Palais Sahood`، `Mosquée Jawatha`، `Souk Al-Qaisariyah`، `Lac Al-Asfar`، `Qasr Ibrahim`؛ وغير المعالم من المسرد: `Oasis de l’Est`، `Oasis du Nord`، `As-Seef`، `Site archéologique de Jawatha`، `Village d’Al-Oyoun`، `Site archéologique d’Ain Qannas`.
- جبل القارة ذُكر في 001 داخل المكوّن («englobe le Jabal Al-Qarah…») لا مكوّناً بذاته، بگلوس `ou montagne Al-Qarah` في أول ورود.
- «بساتين الواحة» ← `les jardins de l’oasis` (المسرد: بستان = jardin)، و«بساتين نخيل» ← `palmeraies`.
- «العمران الحديث للهفوف» (006) اسم جنس ← `l’agglomération moderne d’Al-Hofuf`؛ لا صلة له بعلم `Al-Omran` في `fr_known`.
- «نظام بيئي طبيعي فريد» ← `un écosystème naturel unique`: الصفة في الأصل، وورودها الوحيد في الصفحة (markers).
- `page.noImg` ← `Pas encore de photo sous licence` (الأقصر الصحيح للتسمية).
