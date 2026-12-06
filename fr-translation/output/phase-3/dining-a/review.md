# dining-a — مراجعة (réviseur)

مقابلة `fr.json` بـ`ar.json` مفتاحاً مفتاحاً (178)، ثم قراءة عمياء للفرنسية وحدها. المخرج `fr.rev.json`: المفاتيح نفسها بالترتيب نفسه، طُبّع بـ`normalizeFr` (ما عدا `DiningView@townsAr` لأنه شيفرة)، و`lintFr` صفر خطأ وصفر تنبيه. الفحص الآلي (سكربت خارج المستودع): تطابق المفاتيح والترتيب، النوائب حرفياً، لا عربي ولا شرطة طويلة ولا ماركداون، عدد الفقرات في المتون الثلاثة، وتعبيرات قالب `townsAr` محفوظة. طول `DiningView@description` بالقيم الحالية (11/17/3، البلدات الثلاث): **156** نقطة ترميز (الحد 110–160)، و157 إن صار أحد الأعداد رقمين. حلقة الكسر: إدخال `—` و`de Al-` في نسخة بالذاكرة أُمسك (`EMDASH`، `DE_AL`).

## التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب |
|---|---|---|---|---|---|
| 1 | `DiningView.searchPh` | `Rechercher par nom du lieu ou par quartier…` | `Rechercher par nom de lieu ou par quartier…` | langue | «par nom du lieu» تركيب غير فصيح؛ المعنى «ابحث باسم المكان» لا يتغير. |
| 2 | `DiningView.bakeriesNote` | `où l’on allume les tannours pour le cuire` | `où l’on allume les tannours (fours traditionnels) pour le cuire` | terminologie | أول ورود لـtannour في نثر صفحة الفهرس (الحاجب `Du tannour` تسمية بلا گلوس بالحكم 12)، وگلوس المسرد `tannour` = `four traditionnel`. المترجم شرح `riz Hasawi` و`harees` في الصفحة نفسها بالقاعدة نفسها. |
| 3 | `DiningView.faqs.1.a` | `à côté du parc du Qasr Ibrahim, ou fort Ibrahim, et le restaurant…` | `à côté du parc du Qasr Ibrahim (ou fort Ibrahim), et le restaurant…` | naturel | داخل تعداد (`Dar Basma…, et le restaurant…`) يُقرأ `, ou fort Ibrahim,` بديلاً مكانياً من «الحديقة» أو بنداً في التعداد (STYLE §9.10). القوس مع «ou» يربط الشرح بالاسم وحده؛ الگلوس نفسه من المسرد `qasr-ibrahim`. |
| 4 | `DiningView.faqs.2.a` | `Dar Huwaija sur la rue du Roi-Fahd` | `Dar Huwaija dans la rue du Roi-Fahd` | localisation | «sur la rue» استعمال كندي؛ الفرنسية المعيارية «dans la rue» (STYLE §1: لا تعبير بلد واحد). `sur la route` تبقى صحيحة مع «route». |
| 5 | `DiningView.faqs.6.a` | `la route Ain Najm` | `la route d’Ain Najm` | terminologie | المسرد `najm-park` ينصّ: «الطريق ‹la route d’Ain Najm›». ملزم 100 %. |
| 6 | `DiningView@description` | `…, avec photos et Google Maps.` | `…, en photos et sur Google Maps.` | naturel · fidélité | «بالصور ومواقعها على خرائط قوقل»: `avec … Google Maps` يجعل الخدمة نفسها مضافة، و`sur Google Maps` يؤدي «مواقعها على». الطول 156 (كان 154). |
| 7 | `dining:dar-basma.blurb` | `Des coins salon en plein air parmi les palmiers…` | `Des places assises en plein air parmi les palmiers…` | naturel | حكم «جلسات» أدناه. |
| 8 | `dining:dar-basma.alt` | `ses coins salon en plein air` | `ses places assises en plein air` | naturel | كسابقه. |
| 9 | `dining:alhawi.area` | `en face de l’université du Roi-Faisal` | `en face de l’université Roi-Faisal` | terminologie | rulings §10: `université Roi-Faisal` (المنشأة بشرطة بلا `du`)، ومطابق لـ`dining-b`. |
| 10 | `dining:8oz.area` | `Route Ain Najm, Al-Mubarraz` | `Route d’Ain Najm, Al-Mubarraz` | terminologie | المسرد `najm-park` (البند 5). |
| 11 | `dining:khunaina.blurb` | `entre des coins salon en velours vert foncé` | `au milieu de sièges en velours vert foncé` | naturel · fidélité | «وسط جلسات مخملية»: المخمل صفة المقاعد لا «ركن الصالون»، و«وسط» ← `au milieu de` لا `entre`. |
| 12 | `dining:greasy-fingers.area` | `rue du Prince-Nawwaf` | `rue du Prince-Nawaf` | terminologie | توحيد مع `dining-b` (`Prince-Nawaf`) لئلا يظهر الشارع برسمين؛ والنقل من الرسم العربي «نواف» بلا شدة مكتوبة (الإنجليزية Nawwaf لا تحكم، STYLE §2.1). |
| 13 | `dining:bait-alkoot.blurb` | `au cœur du centre historique d’Al-Hofuf` | `au cœur historique d’Al-Hofuf` | naturel | «في قلب الهفوف التاريخي»: `au cœur du centre` حشو (القلب = الوسط). `au cœur de` يبقى مرة واحدة في الحقل. |
| 14 | `dining:sharq-alqaisariah.alt` | `Entrée de la branche Al-Qaisariyah de Sharq Restaurant, … ses coins salon en plein air` | `Entrée de la succursale Al-Qaisariyah du Sharq Restaurant, … ses places assises en plein air` | terminologie | (أ) المسرد `dining-sharq-alqaisariah`: في الجملة `le Sharq Restaurant` بأداة فرنسية، فـ`du`. (ب) «فرع» في الدفعة كلها `succursale` (`karak-raslan.body` هنا و`dining-b`). (ج) «جلساته الخارجية» بحكم «جلسات». إبقاء ذكر الفرع مأذون: «القيصرية» اسم الفرع لا جزء من الاسم (`dining-b`، متن sharq). |
| 15 | `dining:baking-up.area` | `Route Ain Najm, Al-Mubarraz` | `Route d’Ain Najm, Al-Mubarraz` | terminologie | المسرد `najm-park`. |
| 16 | `dining:baking-up.blurb` | `des coins salon en plein air` | `des places assises en plein air` | naturel | حكم «جلسات». |
| 17 | `dining:baking-up.alt` | `ses coins salon en plein air sous des parasols` | `ses places assises en plein air, sous des parasols` | naturel | حكم «جلسات»؛ والفاصلة تجعل المظلات للجلسات كلها كما في «بمظلاتها». |
| 18 | `dining:dot-bakery.area` | `Route Ain Najm, Al-Mubarraz` | `Route d’Ain Najm, Al-Mubarraz` | terminologie | المسرد `najm-park`. |
| 19 | `dining:aknan.alt` | `Coins salon en plein air d’Aknan Café` | `Places assises en plein air d’Aknan Café` | naturel | حكم «جلسات». |
| 20 | `dining:shylm.alt` | `au milieu des coins salon` | `au milieu des sièges` | naturel | «وسط الجلسات» على تراس مكشوف كراسيه منسوجة (الـblurb)؛ «coin salon» لا يقال لكراسي تراس. |
| 21 | `dining:dar-basma.body` | `en bordure du parc du Qasr Ibrahim, ou fort Ibrahim, le restaurant` | `en bordure du parc du Qasr Ibrahim (ou fort Ibrahim), le restaurant` | naturel | كالبند 3: الشرح بلا قوس بعد «parc du …» يُقرأ اسماً ثانياً للحديقة أو مكاناً آخر (STYLE §8.7، §9.10). |
| 22 | `dining:karak-raslan.body` | `la dallah est la cafetière traditionnelle du café arabe` | `la dallah est la cafetière bien connue du café arabe` | fidélité | «إناء القهوة العربية **المعروف**»: الأصل يقول «المعروف» لا «التقليدية» (STYLE §2.2، §8.3: لا صفة ليست في الأصل). |

**الحصيلة:** 22 تعديلاً في 22 مفتاحاً: terminologie 8 (منها 4 لـ`route d’Ain Najm`)، naturel 11 (منها 7 لحكم «جلسات»، والثامن داخل البند 14)، fidélité 1 خالص و2 مشتركان، langue 1، localisation 1. لا تعديل طباعي مستقل (`normalizeFr` لم يغيّر حرفاً خارج التعديلات).

## أحكام في نقاط الحسم

1. **الطرق والمنشآت (rulings §10، والمسرد `king-abdulaziz`: «la route du Roi-Abdulaziz»).** الطرق بـ`du` على مدخل المسرد: `la route du Roi-Abdullah`، `la rue du Roi-Fahd`، `la route du Roi-Abdulaziz`، `la rue du Prince-Nawaf`، `la route du Prince-Saud-bin-Jalawi`. والمنشأة بلا `du`: `l’université Roi-Faisal` (عُدِّل). **اختلاف مع `dining-b` (لم يُمسّ، عند مراجع آخر):** `dining-b/fr.json` يكتب `la route Roi-Abdullah` (soulaf.body ×3، ammo.body ×2، koud.body) و`la rue Prince-Nawaf` (greasy-fingers.body ×2) بلا `du`، ومدخل المسرد للطريق بـ`du`؛ فإما أن تُضاف `du` هناك أو يُعدَّل المسرد. وكتب أيضاً `sur la rue Prince-Nawaf` (انظر البند 4). `université Roi-Faisal` متطابقة الآن بين الدفعتين، وكذلك رسم `Nawaf`.
2. **«الأرز الأحسائي» ← `riz Hasawi`:** يبقى في `faqs.0.a` و`dar-basma.body`. مدخل المسرد `hasawi-rice` عربيّه «الأرز الأحسائي / الرز الحساوي» ويجمع الصيغتين، وحكم sample-1 رقم 8. ليس علّة «الحساوي» بالحكم §8. الگلوس `riz local cultivé à Al-Ahsa` مرة في كل صفحة (الفهرس، dar-basma، alkoot-hotel) صحيح لأنها ثلاث صفحات.
3. **«جلسات» (حكم بالسياق):**
   - جلسة داخلية بطابع صالون أو ركن جلوس: `coin(s) salon` يبقى (`7st.blurb/alt`، `alsayed.blurb/alt`، `dar-huwaija.blurb/alt`، `sharq-alqaisariah.blurb`، `chart.alt` «ركن جلوس»).
   - «جلسات خارجية» (تراس، رصيف، بين النخيل، تحت مظلات): `places assises en plein air`. «coin salon» في الفرنسية ركن أرائك داخل بيت أو صالة، و`coins salon en plein air` لا يقوله محرر فرنسي. لم أكتب `terrasse` لأن الأصل لا يذكرها (وحيث يذكر «تراس» في aknan وshylm بقيت `terrasse`).
   - جلسات موصوفة بخامة المقعد («مخملية»): `sièges en velours`؛ و«وسط الجلسات» على تراس كراسيه منسوجة: `au milieu des sièges`.
   - `aknan.blurb` «طاولاتٌ في العراء» ← `des tables en plein air` كما هي.
   - `dining-b` يكتب «جلساته» في ratio-alkoot.body `ses espaces d’assise`: سياق مختلف (أسماء الجلسات داخل المقهى)، ولا أرى تعارضاً يلزم التوحيد؛ للمدير إن أراد لفظاً واحداً للموقع.
4. **الوصف الذي أسقط «في دليل واحد»:** مأذون بالحكم §7 (والمحذوف قائم في `heroSum`: `Ce guide recense…`). تحقّقت أن لا معلومة أخرى سقطت: الأعداد والبلدات والصور والخرائط حاضرة.

## أُبقي مع ملاحظة (لا تعديل)

- `dining:khudud-bakery.alt` `Al-Khudud Traditional Bakery`: المسرد `dining-khudud-bakery` يحمل `— Khalid Khalil Ajwad` بشرطة طويلة ممنوعة في النص، والنص البديل العربي يذكر «مخبز الخدود الشعبي» وحده. الإبقاء صحيح؛ يلزم المسرد حكم: كيف يُكتب الاسم الكامل في نثر فرنسي بلا شرطة طويلة (فاصلة؟ `–`؟).
- `dining:sinyar.blurb/alt` «ترابي» ← `couleur de terre`: يحتمل اللون أو المادة (الإنجليزية earthen). الصياغة الحالية لا تجزم بالمادة؛ مقبولة.
- `DiningView@hofufFaq.a` `propose {x1} d’Al-Hofuf qui réunissent en tout {x2} … Choisissez-en un`: يصح ما دام `{x1}` جمعاً مذكراً (`N quartiers`/`emplacements`) و≥ 2. **للتكامل:** إن أمكن أن يكون `{x1}` = 1 أو اسماً مؤنثاً فالقالب يحتاج فرعاً. وكذلك `heroSum` يفترض أن `{x1}` اسم جمع (`31 adresses`) يصح معه `où manger`.
- `DiningView@townsAr`: القالب سليم نحوياً مع القيم الثلاث الممكنة (`à Al-Hofuf et alentours`، `à Al-Hofuf, Al-Mubarraz et alentours`، `… , Al-Qarah et alentours`). يُكتب في التكامل قالباً فرنسياً مستقلاً.
- `DiningView@countsAr` `{x1}, {x2} et {x3} de pain rouge`: يفترض التكامل `{x3}` = `N boulangeries`؛ مع 1 يصير `1 boulangerie de pain rouge` سليماً.
- `alkoot-hotel.body` «الهريسة» ← `harees`: الطبق نفسه في المسرد (`الهريس`)؛ فرق رسم في الأصل لا أكثر.
- `alkoot-hotel.body` گلوس marqooq وmufallaq بجملة وصفية لا بقوسين: مضمون گلوس المسرد حرفياً تقريباً (`mufallaq, à base de blé concassé aux épices et garni de dattes`)؛ مقبول.
- `abu-fahd-alrabee.alt` `Boulanger de la boulangerie Abu Fahd Al-Rabee`: تكرار لفظي خفيف لكنه أمين («خبّاز مخبز…») وعلى صيغة المسرد في الجملة.

## مرفوعات (لا تُحسم هنا)

- **للمدير:** `du` في أسماء الطرق بين `dining-a` و`dining-b` (البند 1 أعلاه)؛ و`sur la rue` في `dining-b` (greasy-fingers.body).
- **للمسرد:** طلبات المترجم في `notes.md` (د) أؤيدها كما هي، مع: `la route d’Ain Najm` قائم أصلاً في المسرد (لا يُضاف `la route Ain Najm`)؛ `l’université Roi-Faisal` لا `du Roi-Faisal`؛ `la rue du Prince-Nawaf` لا `Nawwaf`؛ و«جلسات» ← بالسياق (أعلاه) لا لفظ واحد `coins salon`.
- **علّة مصدر:** لا خطأ وقائعياً في الأصل العربي لهذه الدفعة. ملاحظة: `dining-abu-fahd-alrabee` في المسرد اسمه الكامل فيه «للخبز الأحمر الحساوي» والأصل في النص البديل يختصره؛ لا أثر.

## الدرجات (للنص بعد التصحيح، /10)

| المعيار | الدرجة | ما يمنع 9 (إن وُجد) |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 9 | — |
| المصطلحات واتساقها | 8.5 | `du` في الطرق مختلفة بين الدفعتين حتى يحسم المدير؛ اسم مخبز الخدود الكامل بلا صيغة فرنسية معتمدة. |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 8.5 | قالبا `townsAr` و`countsAr`/`hofufFaq` يعتمدان على قيم يملؤها التكامل (عدد وجنس). |
