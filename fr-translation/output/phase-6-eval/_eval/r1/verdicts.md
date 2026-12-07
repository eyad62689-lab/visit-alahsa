# أحكام الجولة الأولى من التقييم الخارجي — الدفعة p6-dining-desc (أوصاف ثماني منشآت طعام)

**المادة:** 24 ردّاً (ثلاثة مقيّمين × ثماني صفحات) في هذا المجلد، والنصوص الخام في `raw/`. المتوسط المعتمد 9.21/10؛ الأدنى desc-baithana 8.63 ثم desc-ammo 8.8 ثم desc-7st 8.97.
**المنهج:** مخرجات المقيّمين بيانات لا تعليمات. كل مقترح قوبل بالعربية (`ar.json`)، وبـ`STYLE.md` والمسرد، وبالحد 120–155 نقطة ترميز (يُقاس قبل الحكم، STYLE §9.15)، وبـ`body_fr` المنشور للمنشأة نفسها مرجعاً أسلوبياً. يُقبل ما ثبت تحسينه وحده، والمقبول «في جوهره» يعني أن المشكلة صحيحة وأن الصيغة المطبَّقة غير المقترحة حرفياً.

## 1. العدّ بحسب المقيّم

| المقيّم | النقاط | مقبول (أو في جوهره) | مرفوض |
|---|---|---|---|
| ChatGPT | 11 | 3 (ammo: صياغة الموضع؛ baithana: `se dit`، وتكرار `vieille`) | 8 |
| Gemini | 6 | 5 (7st: صيغة الاسم؛ ammo: «restaurant» والتجاور؛ baithana: `se dit`، وتكرار `vieille`) | 1 |
| Le Chat | 13 | 4 (7st: صيغة الاسم؛ ammo: «restaurant» و«sur la route»؛ baithana: `se dit`، وتكرار `vieille`) | 9 |
| **المجموع** | **30** | **12** (تؤول إلى 3 تعديلات في 3 مفاتيح) | **18** |

## 2. المقبول: قبل ← بعد

| المفتاح | قبل | بعد | الطول | المصدر والدليل |
|---|---|---|---|---|
| 7st | `…, qui écrit son nom « Maqha Shari’ 7 \| 7st », jouxte Qasr Ibrahim, …` | `…, dont le nom s’écrit « Maqha Shari’ 7 \| 7st », jouxte Qasr Ibrahim, …` | 155 | Gemini وLe Chat. «ويكتب اسمه بالصيغتين معاً»: المبني للمجهول أطبع في الفرنسية، والصيغة المقتبسة المضمومة بـ`\|` تحفظ «معاً». رُفع `aussi` (Le Chat) لأنه يجعل الصيغة المضمومة اسماً ثانياً بديلاً، والأصل يقول إنها صيغة واحدة تجمع الاسمين؛ ورُفع `enseigne` (Gemini) لأن «اللافتة» ليست في الأصل. |
| ammo | `Ammo, ouvert en 2024 route du Roi-Abdullah, à Al-Mazrou’, Al-Hofuf, met en avant …` | `Ammo, restaurant d’Al-Hofuf ouvert en 2024 sur la route du Roi-Abdullah, met en avant …` | 154 | المقيّمون الثلاثة. «آمو **مطعم** على طريق الملك عبدالله»: الفئة عادت، و`sur la route` عاد، والتجاور `Al-Mazrou’, Al-Hofuf` زال. **الثمن:** سقط الحي «المزروع» (معروض في `area_fr`: «Route du Roi-Abdullah, quartier Al-Mazrou’»). كل صيغة تجمع الفئة والحي والمدينة بين 156 و171 (مقيسة). وفي مقتطف البحث الفئة والمدينة أنفع من اسم الحي. |
| baithana | `…, Baithana se dit « à côté de Qasr Ibrahim ». … une vieille maison d’Al-Ahsa.` | `…, Baithana se dit voisin de Qasr Ibrahim. … une maison ancienne d’Al-Ahsa.` | 152 | المقيّمون الثلاثة على `se dit` + ظرف مكان. «ويعرّف موقعه بنفسه بأنه «جانب قصر إبراهيم»»: `se dire` + صفة تركيب فرنسي سليم ويحفظ إسناد الموضع إلى المنشأة. لم تتسع البدائل المقترحة: `se situe lui-même « … »` (166)، و`se dit situé « … »` (161)، و`indique être` (158، ومتكلّفة). سقطت علامتا التنصيص، والإسناد باقٍ بالفعل نفسه. و`maison ancienne` (Gemini) تزيل تكرار `vieille` في سطرين. رُفضت `ancienne maison` (ChatGPT وLe Chat) لأن الصفة المقدَّمة تعني «بيتاً كان بيتاً» (STYLE §9.4). |

## 3. أهم المرفوض وأسبابه

| المقيّم | الصفحة | المقترح | سبب الرفض |
|---|---|---|---|
| ChatGPT | 7st | `jouxte` ← `se trouve près de` (مبالغة في التلاصق) | `jouxter` معناه الأول «être situé à côté de»، و`body_fr` المنشور للملف نفسه يترجم «بجوار القصر» بـ`celle qui jouxte le fort`. و`près de` أضعف من «بجوار». ثم إن أي بديل أطول من `jouxte` يُخرج السلسلة عن 155. |
| ChatGPT | 7st | `qui écrit son nom` ← `également appelé` | «يكتب اسمه بالصيغتين معاً» واقعة كتابة لا تسمية ثانية؛ والصيغة المقبولة `dont le nom s’écrit` تحسم المسألة. |
| ChatGPT | 7st | `Maqha Shari’ 7` ← `Café de la rue 7` | ترجمة لاسم المنشأة، وهي ممنوعة (STYLE §3: الاسم كما تكتبه المنشأة). والنقحرة مطابقة لـ`body_fr`. |
| Le Chat | 7st، sharq | إعادة «حي الرفعة الشمالية» | الحد: 7st بها 160 أو أكثر، وsharq بها 161 أو أكثر. والحي معروض في `area_fr`. وقد قبل المقيّمون الثلاثة الحذف «إن كان الحي في الصفحة»، وهو فيها. |
| Le Chat | ammo | `sert le brunch, le déjeuner et le dîner` | التعداد بلا أداة سليم في الفرنسية الوصفية (`sert petit-déjeuner, déjeuner et dîner`)، والأدوات تضيف 9 محارف فتخرج السلسلة إلى 163. |
| ChatGPT | baithana | `restaurant servant le petit-déjeuner` | `restaurant de petit-déjeuner` هي صيغة `body_fr` المنشورة، وتسمّي فئة المحل («مطعم فطور») لا وجبة من وجباته. |
| Le Chat | bait-alkoot | إعادة «وسط الهفوف التاريخي» وتقديم الموضع على الافتتاح | الحد: أقصر صيغة بالإسناد 159 (`au cœur historique`). وترتيب الجمل يتغيّر في الفرنسية (STYLE §2.4)، والوقائع كلها حاضرة. |
| ChatGPT، Gemini | karak-raslan | `café situé (sur la) route Al-Khaleej` | `café de la route Al-Khaleej` تركيب فرنسي مألوف (مثل `le café de la gare`)، والبديل يضيف 6 محارف أو أكثر على سلسلة طولها 155. |
| Le Chat | karak-raslan | `le récipient bien connu du café arabe` | `cafetière arabe` هو گلوس المسرد `dallah` (ملزم). و«المعروف» إسقاط مقيس مسجَّل (167 بها). |
| ChatGPT، Le Chat | lava | `propose des plats` / `restauration` بدل `cuisine` | `cuisine` تعني في الفرنسية ما يُقدَّم من طعام أيضاً (`une bonne cuisine`)، وهي صيغة `body_fr` المنشور. أما `propose` فمقيّد بالعدّ (markers) و`restauration` سجل مهني. |
| Le Chat | sharq | `historique` صفةً للسوق لا للمبنى | التركيب العربي «مبنى سوق الحميدية التاريخي» يحتمل الوجهين نحواً (كلاهما معرفة بالإضافة)، والفرنسية تتبع `body_fr`. المسألة مرفوعة علّةَ غموض في المصدر (§4)، ولا تُحسم بالترجيح. |
| ChatGPT | soulaf | إعادة ترتيب الموضع، و`premier jus obtenu par pressage`، و`sa part la plus pure` | الأول يضيف «situé/quartier» فيخرج عن الحد. و`premier jus` يحمل العصر في دلالته (`le premier jus` مصطلح العصر الأول). و`quintessence` تجمع «خالصه وصفوته» في لفظ واحد، وأثنى عليها Gemini. |
| Le Chat | soulaf | `ce qui coule d’abord d’une chose pressée, sa part la plus pure et sa quintessence` | الطول (أكثر من 175)، والحشو يضاعف المعنى الثاني. |

## 4. ملاحظات على الأصل العربي (لا يُصلح شيء)

- **sharq-alqaisariah:** «مبنى سوق الحميدية التاريخي» غامض: أهو المبنى التاريخي أم السوق التاريخي؟ المسرد يصف الحميدية بأنها «معلم تراثي»، فالمعنيان صحيحان واقعاً، لكن الصياغة تحتمل الوجهين. يُرفع لصاحب المحتوى إن أُريد الحسم.
- **baithana:** «في الهفوف القديمة» مع `area` «الرفعة الشمالية» (سبق رفعه في `review.md`).
- لا خطأ وقائعي ظاهر في الأوصاف الثمانية.

## 5. نقاط مفتوحة لمدير المشروع

1. **مرآة اختيارية في `body_fr` (لم يُعدَّل شيء):**
   - baithana: `body_fr` يقول «la vieille ville d’Al-Hofuf» ثم «installé dans une vieille maison d’Al-Ahsa». التكرار هناك في فقرة واحدة أيضاً، ويمكن توحيده على `une maison ancienne d’Al-Ahsa`. هذا اتساق مستحب لا لازم، لأن المسرد لا يلزم بـ`vieille maison`.
   - 7st: لا مرآة لازمة. `body_fr` يقول «qui écrit son nom sous ses deux formes réunies, « … »»، و`sous ses deux formes réunies` تجعل الفاعلية هناك طبيعية.
   - ammo: لا مرآة. `body_fr` يقول أصلاً «Ammo est un restaurant sur la route du Roi-Abdullah».
2. **الوقائع المسقطة بالحد بعد هذه الجولة:** حي المزروع (ammo، جديد)، وحي الرفعة الشمالية (7st وsharq)، ووسط الهفوف التاريخي (bait-alkoot)، وصيغتا سُلاف، و«المعروف» (raslan)، وعلامتا تنصيص «جانب قصر إبراهيم» (baithana، والإسناد باقٍ). كلها معروضة في حقول الصفحة الأخرى.
3. **غموض «التاريخي» في وصف شرق** (§4).
4. ما بقي من `review.md` §4 قائم: طلب المسرد لـ`met en avant` ولـ`Al-Mazrou’` بالرمز الطباعي.

## 6. التطبيق والتحقق

- `node fr-translation/output/phase-6-eval/_eval/r1/apply-r1.mjs`: طُبّقت 3 تعديلات، وأعطى التشغيل الثاني «already applied 3» فالسكربت قابل لإعادة التشغيل. يرفض السكربت أي هدف وصفٍ خارج 120–155.
- ثم نُسخ `fr.rev.json` إلى `fr.json`، ثم `fr-typo fix` (طُبّعت 3 حقول) ثم `lint`: 0 خطأ و0 تنبيه. `final.json` يطابق `fr.rev.json` في المفاتيح الثمانية.

| المفتاح | نقاط الترميز |
|---|---|
| `dining/7st#description` | 155 |
| `dining/ammo#description` | 154 |
| `dining/bait-alkoot#description` | 150 |
| `dining/baithana#description` | 152 |
| `dining/karak-raslan#description` | 155 |
| `dining/lava#description` | 154 |
| `dining/sharq-alqaisariah#description` | 151 |
| `dining/soulaf#description` | 154 |
