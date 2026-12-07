# مراجعة الدفعة p6-dining-desc — أوصاف الصفحة لثماني منشآت طعام

**المرجع:** `prompts/02-reviseur.md` · `STYLE.md` · `style/markers.json` · `glossary/termbase.json` · `context.json` (الحقول الفرنسية المنشورة لكل منشأة).
**المنهج:** مقابلة كل سلسلة بالعربية جملةً جملة (العربية حاكمة)، ثم قراءة عمياء بوصفها مقتطف نتيجة بحث يُقرأ وحده. الطول مقيس بنقاط الترميز بعد `fr-typo fix` (الحد المعتمد 120–155).

## 1. الحكم في المسائل المرفوعة

### 1.1 «ويعرّف نفسه بـ…» ← `met en avant`
- `se présente par le café de spécialité` تركيب غير فرنسي: `se présenter` يقبل `comme` (صفة أو هوية) أو ظرفاً، لا `par` + ما يقدّمه المحل. القارئ الفرنكوفوني يتعثّر فيه فوراً.
- البدائل المقيسة: `se présente comme un café de spécialité` (تحوّل المضمون من «ما يقدّمه» إلى «ما هو»، ولا يصلح لآمو «مطبخ عالمي» ولا لبيت الكوت «الشاي والحلويات»)؛ `se revendique de` (معنى الانتماء لا التقديم)؛ `selon lui, …` (يكلّف 10 محارف ويقطع الجملة).
- **المعتمد:** `met en avant` + المقدَّم (`le café de spécialité et l’espresso` · `une cuisine internationale variée` · `le café de spécialité, le thé et les desserts`). الفاعل هو المنشأة، والفعل فعلها في عرض نفسها، فيبقى الإسناد إليها ولا يحكم الموقع بجودة. الطول مساوٍ تقريباً (`se présente par` 15 · `met en avant` 12).
- **الاتساق مع المنشور:** `body_fr` المنشور للمنشآت الثلاث (ومعها Sinyar وAl Hawy وBaithana: `se présente d’abord par le petit-déjeuner`) يحمل الصيغة المحاكاة نفسها. لم أنقلها إلى الوصف لأنها علّة لا سابقة (STYLE §8.5: الجار المنشور سند أسلوبي، والسند هنا معيب). **مرفوع:** توحيد `body_fr` على `met en avant` في دفعة المتون (خارج نطاق هذه الدفعة؛ لم يُلمس).

### 1.2 الوقائع الأربع المسقطة
| الواقعة | الحكم | القياس |
|---|---|---|
| 7st: الاسم المزدوج «مقهى شارع 7 \| 7st» | **أُعيدت.** بدّلتُ بها «حي الرفعة الشمالية» (معروض في `area_fr` على الصفحة نفسها). الاسم المزدوج أنفع لمقتطف البحث (يطابق من يبحث بالاسم العربي المنقحر)، و«بجوار قصر إبراهيم» + «الهفوف» يكفيان لتحديد الموضع. | 153 (الصيغة الحاملة للاثنين 183) |
| بيت الكوت: «وسط الهفوف التاريخي» | **تبقى مسقطة.** أقصر صيغة حاملة لها مع الإسناد 163 (`Au centre historique…, ouvert en mai 2024, met en avant café de spécialité, thé et desserts`)، و`au cœur historique` 159. القرب من قصر إبراهيم والقيصرية باقٍ ويدلّ على الموضع، و«centre historique» في `area_fr` و`blurb_fr`. | 150 |
| شرق: «حي الرفعة الشمالية» | **يبقى مسقطاً.** الصيغة بالحي 161 حتى مع أقصر جملة ثانية (`ne nomme que sa succursale`). معروض في `area_fr`. | 151 |
| سُلاف: «السُّلاف والسُّلافة» | **تبقيان مسقطتين.** الصيغة بهما 178. منشورتان في `body_fr`. | 154 |

### 1.3 الأعلام
مطابقة للمسرد وللحقول المنشورة: `Qasr Ibrahim` (بلا گلوس: الگلوس لأول ورود في المتن)، `le souk Al-Qaisariyah`، `le souk Al-Hamidiyah`، `la route du Roi-Abdullah`، `la route Al-Khaleej`، `Al-Mazrou’`، `Al-Olaya`، `Al-Rawdah`، `Al-Hofuf`، `la vieille ville d’Al-Hofuf`، `le Sharq Restaurant`، `la dallah`، `espresso` (كما في `body_fr` لـ7st)، `« Maqha Shari’ 7 | 7st »` (كما في `body_fr` لـ7st حرفاً).

## 2. جدول التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| 7st | `7st. Speciality Coffee se trouve à côté de Qasr Ibrahim, dans le quartier Al-Rifaa Nord à Al-Hofuf. Il se présente par le café de spécialité et l’espresso.` | `7st. Speciality Coffee, qui écrit son nom « Maqha Shari’ 7 \| 7st », jouxte Qasr Ibrahim, à Al-Hofuf. Il met en avant le café de spécialité et l’espresso.` | fidélité · naturel | «ويكتب اسمه بالصيغتين معاً «مقهى شارع 7 \| 7st»» أُعيدت (§1.2)؛ «ويعرّف نفسه بـ» (§1.1). `jouxte` لـ«بجوار» كما في `body_fr` («celle qui jouxte le fort»). |
| ammo | `Ouvert en 2024 route du Roi-Abdullah, à Al-Mazrou’, Al-Hofuf, Ammo se présente par une cuisine internationale variée et sert brunch, déjeuner et dîner.` | `Ammo, ouvert en 2024 route du Roi-Abdullah, à Al-Mazrou’, Al-Hofuf, met en avant une cuisine internationale variée et sert brunch, déjeuner et dîner.` | naturel · localisation | §1.1؛ وتقديم الاسم فاعلاً في أول المقتطف (STYLE §9.15) بدل تأخيره بعد ثلاثة ظروف. «مطعم» تبقى ضمنية في «sert brunch, déjeuner et dîner» (صيغة `Ammo, restaurant ouvert…` 160). |
| bait-alkoot | `… Bait Al-Koot se présente par le café de spécialité, le thé et les desserts.` | `… Bait Al-Koot met en avant le café de spécialité, le thé et les desserts.` | naturel | §1.1. |
| lava | `Le restaurant-café Lava, route Al-Khaleej, quartier Al-Olaya à Al-Hofuf, réunit cuisine, café et desserts. La marque a plusieurs adresses à Al-Ahsa.` | `Sur la route Al-Khaleej, quartier Al-Olaya à Al-Hofuf, le restaurant-café Lava réunit cuisine, café et desserts. La marque a plusieurs adresses à Al-Ahsa.` | naturel | البدل العنواني بين الفاعل وفعله (`Lava, route…, quartier…, réunit`) يقطع الجملة كبطاقة عنوان؛ الظرف المقدَّم يعيد الجملة فرنسية. «في مكان واحد» يحملها `réunit`. |
| sharq-alqaisariah | `… « Al-Qaisariyah » désigne sa succursale, non son nom officiel.` | `… « Al-Qaisariyah » désigne sa succursale, non une partie de son nom.` | fidélité | «و«القيصرية» تسمية فرعه **لا جزء من اسمه**». الصيغة السابقة تنفي أن تكون «القيصرية» الاسم الرسمي كله، وهو ما لم يدّعه أحد؛ الأصل ينفي أن تكون جزءاً منه. والاسم الرسمي «مطعم شرق» محمول بالفاعل `le Sharq Restaurant`. |
| soulaf | `… son nom désigne le premier jus d’une chose, le plus pur.` | `… son nom désigne le premier jus d’une chose, sa quintessence.` | fidélité · langue | «أوّل ما يُعصر من الشيء، **وخالصه وصفوته**»: الأصل معنيان (أول العصير، وخالص الشيء). `le plus pur` الملحق بلا فاصل نحوي يُقرأ صفةً لـ`jus` فيذيب المعنى الثاني؛ `sa quintessence` يعيده مضافاً إلى الشيء نفسه، وهي اللفظة الفرنسية لـ«الخالص والصفوة». |

**بلا تغيير:** baithana (155) وkarak-raslan (155). في baithana `se dit « à côté de Qasr Ibrahim »` تحمل «يعرّف موقعه بنفسه» بأقصر صيغة؛ الأتمّ `se dit situé` (161) لا يتسع. في karak-raslan الگلوس `la cafetière arabe` هو گلوس المسرد `dallah` حرفاً، و«المعروف» مسقط بالحد (167 بها).

**العدّ بحسب الفئة:** fidélité 3 (7st، sharq، soulaf) · naturel 4 (7st، ammo، bait-alkoot، lava) · localisation 1 (ammo) · langue 1 (soulaf) · terminologie 0 · style-IA 0 · typo 0 (طبّعها `fr-typo fix`: 4 حقول). ستة مفاتيح عُدّلت من ثمانية.

## 3. القراءة العمياء (مقتطف بحث وحده)
- كل وصف يسمّي المنشأة ونوعها ومدينتها في جملته الأولى، ما عدا آمو الذي تُفهم فئته من «sert brunch, déjeuner et dîner».
- «« Al-Qaisariyah »» في وصف شرق يظهر بلا تمهيد في المقتطف، لكن عنوان الصفحة يحمل اسم الفرع فيُفهم التصحيح. مقبول.
- «vieille ville» ثم «vieille maison» في baithana تكرار لفظي يحمله الأصل («القديمة»/«قديم») والمنشور؛ `maison ancienne` بديل ممكن لكنه يخالف `body_fr` فتُرك.
- لا علامة من `markers.json`؛ لا شرطة طويلة؛ لا تفضيل ولا صفة جودة من عند الموقع.

## 4. ما رفعته ولم أحسمه
1. **علّة أسلوبية في المنشور:** `se présente par …` في `body_fr` لـ7st وAmmo وBait Al-Koot وSinyar، و`se présente d’abord par le petit-déjeuner` لـBaithana وAl Hawy. يُقترح توحيدها على `met en avant` (أو `mise d’abord sur le petit-déjeuner`) في دفعة المتون، بقرار مدير المشروع.
2. **طلب مسرد:** `met en avant` مقابلاً موحّداً لـ«يعرّف نفسه بـ» حين يكون المفعول ما تقدّمه المنشأة. و`Al-Mazrou’` بالرمز الطباعي (المسرد `mazrou` بـASCII) كما رفعه المترجم.
3. **تعارض ar/en/de** (مسجّل في `notes.md` §4، العربية حاكمة): الجملة الثانية لشرق بثلاثة مضامين في ثلاث لغات؛ والأوصاف الإنجليزية تُسقط وقائع في 7st وبيت الكوت وآمو ولافا وسُلاف.
4. **الأصل العربي (لا يُصلح):** لا خطأ وقائعي ظاهر. ملاحظتان: baithana «في الهفوف القديمة» مع `area` «الرفعة الشمالية» قد يُقرأ تناقضاً من الوصف وحده (المتن يوفّق)؛ وشرق «مبنى سوق الحميدية التاريخي» يحتمل أن «التاريخي» صفة للمبنى أو للسوق، والفرنسية تتبع `body_fr` (`le bâtiment historique du souk`).
5. **النشر:** لا حقل `description_fr` في مخطط dining بعد (`notes.md` §7).

## 5. الدرجات (للنص بعد التصحيح)

| المعيار | الدرجة /10 |
|---|---|
| الدقة والأمانة | 8.5 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9.5 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

**ما يمنع الأمانة من 9:** الحد (155) يفرض إسقاط ثلاث وقائع موثّقة (وسط الهفوف التاريخي لبيت الكوت، حي الرفعة الشمالية لشرق و7st، صيغتا سُلاف) و«المعروف» لرسلان، وكلها معروضة في حقول الصفحة الأخرى. لم تُضف واقعة ليست في العربية.

## 6. الأطوال النهائية (بعد `fr-typo fix`، `lint` = 0 خطأ، 0 تنبيه)

| المفتاح | نقاط الترميز |
|---|---|
| `dining/7st#description` | 153 |
| `dining/ammo#description` | 149 |
| `dining/bait-alkoot#description` | 150 |
| `dining/baithana#description` | 155 |
| `dining/karak-raslan#description` | 155 |
| `dining/lava#description` | 154 |
| `dining/sharq-alqaisariah#description` | 151 |
| `dining/soulaf#description` | 154 |
