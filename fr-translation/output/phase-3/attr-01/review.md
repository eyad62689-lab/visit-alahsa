# مراجعة attr-01 (المساجد الأحد عشر)

المراجَع: `fr.json` مقابل `ar.json` مفتاحاً مفتاحاً (124 مفتاحاً). المخرج: `fr.rev.json` (المفاتيح نفسها بترتيبها، مطبَّع بـ`normalizeFr`).
المراجع لم يترجم الدفعة. الملزم المطبَّق: STYLE.md (§8 و§9)، المسرد، `phase-3/rulings.md`، `sample-1/rulings.md`، `memory/flagged.md`.

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|---|
| 1 | `abubakr-mosque::body.p01` | l’une des plus anciennes mosquées patrimoniales d’Al-Ahsa | l’une des plus anciennes mosquées traditionnelles d’Al-Ahsa | terminologie | «من أقدم مساجد الأحساء **التراثية**»؛ rulings §5: «تراثي» ← `traditionnel` للمبنى، و`patrimonial` لـ«معلم تراثي» وحده. |
| 2 | `bubakr-ribat::fm.practical.1.value` | Sur arrangement préalable avec les responsables | À organiser au préalable avec les responsables | naturel | «بالتنسيق المسبق مع القائمين». `sur arrangement` ليست متلازمة فرنسية؛ المعنى (تنسيق مسبق مع القائمين) باقٍ بلا زيادة. |
| 3 | `dibs::body.p01` | …premières mosquées ottomanes : une grande coupole centrale, entourée de petites coupoles… | …premières mosquées ottomanes ; une grande coupole en occupe le centre, entourée de petites coupoles… | fidélité | «على طراز المساجد العثمانية المبكرة، **تتوسطه** قبة كبيرة»: جملتان متعاطفتان لا تعريف للطراز بالقبة. النقطتان جعلتا القبة هي الطراز (STYLE §8.6)، و«تتوسطه» فعل يُعاد. |
| 4 | `dibs::body.p01` | une école où l’on enseignait… le hadith selon l’école chaféite | …le hadith selon le rite chaféite | naturel | «مدرسة علمية… على **المذهب** الشافعي»: كلمتان عربيتان مختلفتان صارتا `école` مرتين في جملة واحدة بمعنيين. `rite chaféite` المقابل الفرنسي المستقر للمذهب (rite malékite، rite hanafite). مقترح مسرد أدناه. |
| 5 | `jawatha-mosque::fm.seoTitle` | Mosquée Jawatha à Al-Ahsa : parmi les premières de l’islam (58) | Mosquée Jawatha, Al-Ahsa : une des plus anciennes de l’islam (60) | fidélité | «من **أقدم** مساجد الإسلام» قِدَم لا أوّلية. `premières` على صفحة تذكر «أول موضع أُقيمت فيه الجمعة» تخلط الدعويين وتقوّي الادعاء. الطول مقيس: 60 نقطة ترميز (الحد 30–60)؛ `à Al-Ahsa` ← `, Al-Ahsa` و`l’une` ← `une` لتبقى «في الأحساء». |
| 6 | `jawatha-mosque::fm.faq.2.a` | …le premier lieu, après la mosquée du Prophète, où la prière du vendredi a été célébrée, par les Banu Abd al-Qais. | …où les Banu Abd al-Qais célébrèrent la prière du vendredi. | naturel / langue | مبني للمجهول تفصل فاعلَه فاصلة (`a été célébrée, par`) وتوافق أزمنة مختل (`fut… a été`). الصيغة الجديدة هي صيغة `fm.answer` نفسها (اتساق الصفحة). «على يد بني عبد القيس» باقية. |
| 7 | `jawatha-mosque::body.p01` | …où la prière du vendredi a été célébrée, par la tribu des Banu Abd al-Qais, qui habitait cette terre. | …où la tribu des Banu Abd al-Qais, qui habitait cette terre, célébra la prière du vendredi. | naturel / langue | العلة نفسها في 6. شرح أول ورود `la tribu des` (المسرد `banu-abd-al-qais`) و«الذين سكنوا هذه الأرض» باقيان. |
| 8 | `jawatha-mosque::body.p02` | dégage une dignité plus grande que sa taille | dégage une dignité qui dépasse sa taille | naturel | «يحمل وقاراً **يفوق** حجمه». `plus grande que sa taille` مقارنة حجمية محاكاة للتركيب العربي؛ `dépasse` هي «يفوق» بلا تشديد زائد (رُفض `sans commune mesure` لأنه يزيد الدرجة، §8.3). |
| 9 | `qubba-mosque::fm.practical.1.value` | Ouverte aux heures d’ouverture du Qasr Ibrahim historique | Ouverte aux mêmes horaires que le Qasr Ibrahim historique | naturel | «مفتوح **مع** أوقات فتح قصر إبراهيم التاريخي». تكرار `ouverte/ouverture`؛ والمعنى (تبعية المواعيد للقصر) باقٍ، و`historique` باقية. |
| 10 | `tahimiyah-e::body.p01` | …connue sous le nom de mosquée Abu Al-Nu’ush, car la prière funèbre y était célébrée… | …mosquée Abu Al-Nu’ush (« des civières »), car la prière funèbre… | fidélité / localisation | «عُرف قديماً بمسجد أبو النعوش **لأن** صلاة الجنازة كانت تُقام فيه»: التعليل مبني على معنى الاسم فلا يُفهم بالنقحرة وحدها. rulings §6 يأذن بشرح المعنى بين « » في هذه الحال، كلمة أو كلمتين، مرة واحدة. حُكم في ملاحظة المترجم (ج)؛ رُفض مقترحه `« celle des civières funèbres »` لتجاوزه الكلمتين. |
| 11 | `umzurainiq::body.p01` | …de trente mètres carrés seulement à environ 214 mètres carrés, pour… | …de trente mètres carrés seulement à environ 214, pour… | fidélité | «فاتسع من ثلاثين متراً مربعاً فقط إلى نحو 214 متراً»: الأصل لا يكرر «مربعاً». الحذف الفرنسي يحاكي الحذف العربي فيُفهم المربع من السياق كما في العربية، بلا إثبات وحدة لم يكتبها الأصل (§8.2). علّة المصدر تبقى مرفوعة (§4). |

**الحصيلة:** 11 تعديلاً في 9 مفاتيح من 124 (7 معالم من 11): fidélité 4 · terminologie 1 · naturel 6 (منها 2 naturel/langue) · style-IA 0 · typo 0 · localisation (مشترك مع 10). صفر تعديل في البطاقات إلا تسميتين لقيمتين (2، 9)؛ صفر تعديل في المسرد أو الأدوات أو `fr.json`.

## 2. ما أبقيته مع اعتراض أو ملاحظة

| المفتاح | الموضع | لماذا أُبقي |
|---|---|---|
| `abubakr-mosque::fm.description` | `Une mosquée patrimoniale…` | جملة حرفية من `summary_fr` المعتمد في المرحلة 2 (لا يُعاد ترجمته)، فلا تُعدَّل دون تعديل الملخص. يخالف rulings §5 كالمتن قبل التعديل 1 ← **لحكم المدير** (انظر §5). |
| `abubakr-mosque` (الصفحة) | `au cœur de` مرتان (الوصف والمتن)، الحد 1 | العربية تقول «في قلب» في الحقلين، والمعنى مكاني حرفي (§6 يجيزها بهذا المعنى)، والحقلان يُعرضان في سياقين مختلفين (meta والمتن). تنبيه لا خطأ. |
| `dibs` (الصفحة) | أقواس 4 (الحد 3) | كلها تواريخ ميلادية بعد الهجري `962 de l’hégire (1555)`… صيغة المسرد `hijra` الملزمة، لا أقواس تفسيرية. |
| `tahimiyah-s::body.p01` | المتن لا يذكر `mosquée occidentale d’Al-Tahimiyah` | الأصل نفسه لا يسمّيه («يقع هذا المسجد» ثم «هما الشرقي والغربي»)؛ إضافة الاسم زيادة. |
| `jalaniyah::body.p01` | `1430 de l’hégire (2009)` بالصيغة الكاملة بعد `Ve siècle de l’hégire` | أول **سنة** هجرية في الحقل؛ المسرد يحكم السنة. مقبول. |
| `jawatha-mosque::fm.practical.1.value` | `Mosquée : entrée gratuite · parc : 10–15 SAR par personne` | العربية «المسجد مجاناً · دخول المنتزه 10–15 ريالاً»: نقل «الدخول» من المنتزه إلى المسجد لا يغيّر واقعة؛ تبديله ذوق. |
| `jabri-mosque` | `ses voûtes croisées` (وفي الوصف) | «بتقاطع أقبيته» حرفياً أقبية متقاطعة. `voûtes d’arêtes` تثبت نوعاً معمارياً تقنياً لم يقله الأصل. |
| `bubakr-ribat::body.p01` | `avec des galeries en son centre` | نقل حرفي لـ«تتوسطها أروقة»؛ الإنجليزية «lined with» تعارضها. العربية حاكمة، والالتباس علّة مصدر (§4). |
| `tahimiyah-e::body.p01` | `la rivière Al-Zuhairi` | «نهر» ← `rivière`؛ الإنجليزية «stream» لا تُتبع (العربية حاكمة). |
| `jawatha-mosque::body.p05` | `voyage à travers les siècles` | مطابق لـrulings §3 (يحسم سؤال المترجم: `voyage dans le temps` تبقى ممنوعة). و`tient moins de… que de…` يحمل «أكثر منها» بلا نمط `Plus qu’un X,`. |
| بطاقات المساجد | `Possible, en tenue décente et dans le respect du caractère sacré du lieu` | مقيس: 11 بطاقة، صيغة واحدة حرفاً بحرف، ومطابقة لـrulings §1. تعليل المترجم لـ`Possible` (محايد الجنس للرباط والمسجد) سليم. لا قيد على غير المسلمين في أي مفتاح (فُحص آلياً). |

## 3. أحكام rulings.md المطبَّقة والمتحقَّق منها
- §1: `Visite` · `Entrée` · `Tarifs` · `Horaires` · `Gratuit` · `Mosquée ouverte au culte, sans droit d’entrée` (5 بطاقات) · قيمة C29 (11 بطاقة) — كلها مطابقة.
- §3: `voyage à travers les siècles` (جواثا p05).
- §5: `bin` في كل الأعلام؛ `la Commission royale de Jubail et Yanbu`؛ `entretien` لـ«العناية» و`développement` لـ«التطوير» دون توحيد بين البرنامجين؛ `bois de chandal`؛ العين بـ’ (`Bay’ah`، `Nu’ush`)؛ «تراثي» ← `traditionnel` (التعديل 1).
- §6: شرح معنى `Abu Al-Nu’ush` (التعديل 10).
- §7: الحذف في الأوصاف وفقرة الإجابة والعنوان: تحققت أن كل محذوف باقٍ في المتن أو البطاقة أو `fm.area` (قائمة المترجم في notes.md صحيحة بنداً بنداً).
- sample-1 حكم 5 (`site`)، 12 (الگلوس في المتن وحده)، و§9.10 (`, ou montagne Al-Qarah,` · `, ou fort Ibrahim,` · `, ou Maison d’Allégeance,` · `le dibs, ou sirop de dattes`).

## 4. علل المصدر (تُسجَّل ولا تُصلَح)
1. `bubakr-ribat`: «ساحة مكشوفة تتوسطها أروقة» (الأروقة وسط الساحة؟ والإنجليزية «lined with arcades»). للمالك.
2. `umzurainiq`: «إلى نحو 214 متراً» بلا «مربعاً». حُلّت الفرنسية بالحذف المحاكي (التعديل 11)؛ يبقى للمالك تأكيد الوحدة.
3. `tahimiyah-s`: «من مساجد قرية التهيمية الأثرية الطينية»: الصفتان للمساجد أم للقرية؟ (مسجّل في flagged.md). الفرنسية تُسندهما للمساجد (`mosquées anciennes en terre crue`)، وهي قراءة الملخص المعتمد.
4. `hubaish`: «الرفعة الجنوبية» (مسجّل في flagged.md).
5. `abubakr-mosque`: العربية «بيت الشيخ أبي بكر ومدارسه الشرعية» والإنجليزية «the Al-Mulla family»؛ اتُّبعت العربية. صحيح.

## 5. يحتاج حكم المدير
1. **`summary_fr` لـabubakr-mosque** (`Une mosquée patrimoniale…`) يخالف rulings §5 («تراثي» للمبنى ← `traditionnel`)، والوصف يرثه حرفياً. إما يُعدَّل الملخص (ثم الوصف: `Une mosquée traditionnelle vieille d’environ trois siècles, au cœur du quartier Al-Koot.`، 150 نقطة ترميز) أو يُستثنى «مسجد تراثي» من الحكم فيُعاد `patrimoniales` إلى المتن.
2. **`fm.seoTitle` جواثا**: المعتمد هنا `Mosquée Jawatha, Al-Ahsa : une des plus anciennes de l’islam` (60). البديل `Mosquée Jawatha : l’une des plus anciennes de l’islam` (53) يُسقط «في الأحساء» (مأذون بـ§7). اخترت إبقاء الأحساء.
3. **`rite chaféite`** مقابل `école chaféite` (مقترح المترجم): انظر §6.

## 6. رأيي في طلبات المسرد (notes.md §د)
- **أؤيد:** `le projet du prince Mohammed bin Salman pour le développement des mosquées historiques` (الصحافة الفرنسية تكتب `Mohammed ben Salmane`، لكن rulings §5 يفرض `bin`) · `le programme d’entretien des mosquées historiques` (مطابق rulings §5) · `la Commission royale de Jubail et Yanbu` · `le secteur Al-Ruwaidah` · `le ribat Al-Bubakr` · `le cheikh Abdullah bin Abi Bakr Al-Mulla` · `le cheikh Abu Bakr` · `« mosquée orientale »` · `Muhammad Farrukh Pacha` · `la rue Al-Koot` · `le droit musulman` · `le bois de chandal` · `arcs en plein cintre / arcs brisés` · `voûtes croisées` (لا `voûtes d’arêtes`: انظر §2) · `Saif bin Zamil Al-Jabri` · `la princesse Hibah bint Abdullah bin Ali Al-Uyuni` · `l’État uyunide` · `mihrab / mur de qibla` · `la calligraphie thuluth` · `la première mosquée d’Al-Tahimiyah` · `la rivière Al-Zuhairi` · `les villages orientaux` · `waqf` / `fondation pieuse` · `le registre officiel` / `la liste des mosquées historiques officiellement enregistrées` · `Héritage rare`.
- **أؤيد مع إضافة:** `la mosquée Abu Al-Nu’ush` + شرح أول ورود `(« des civières »)` (rulings §6).
- **أعترض:** `l’école chaféite` ← **`le rite chaféite`**. السبب: «المذهب» و«المدرسة» في الصفحة نفسها صارتا `école` بمعنيين في جملة واحدة؛ `rite` هو المصطلح الفرنسي المستقر للمذاهب الفقهية (rite malékite في الكتابة الفرنسية عن المغرب) ولا يلتبس بالمدرسة المبنى. الثقة: مرجّح.

## 7. الدرجات بعد المراجعة (/10)
| المعيار | الدرجة | ما يمنعه من 9 أو أعلى |
|---|---|---|
| الدقة والأمانة | 9,5 | — (علل المصدر مرفوعة لا مرقّعة) |
| الطبيعية والسلاسة | 8,5 | افتتاح المتون الأحد عشر بالقالب نفسه `Dans le quartier…, se dresse la mosquée…` (يحاكي «في… يقوم»)، وبعض الجمل الحرفية (`le plus présent dans l’image patrimoniale d’Al-Ahsa` في القبة). لم أغيّرها: كل صفحة تُقرأ وحدها، والتبديل ذوق. |
| المصطلحات واتساقها | 9 | `patrimoniale` في ملخص abubakr المعتمد (§5.1). |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9,5 | — (`lintFr` صفر خطأ في المفاتيح الـ124) |
| اكتمال التوطين | 9 | — |

## 8. التحقق (سكربت node خارج المستودع، على `fr.rev.json`)
- المفاتيح: 124، مطابقة لـ`fr.json` و`ar.json` عدداً وترتيباً؛ المفاتيح غير المعدَّلة مطابقة بايتاً لـ`fr.json` بعد `normalizeFr`.
- `fm.answer` (جواثا): 45 كلمة (عدّ `\s+`، المسافة غير المنقسمة فاصل). `fm.seoTitle`: 60.
- `fm.description` (11): 128–154 نقطة ترميز؛ كل جملة جزء حرفي من `fm.answer` (جواثا) أو من `summary_fr`/المتن الفرنسي **بعد المراجعة**: abubakr 148 · bubakr-ribat 138 · dibs 136 · hubaish 154 · jabri 149 · jalaniyah 128 · jawatha 148 · qubba 147 · tahimiyah-e 132 · tahimiyah-s 154 · umzurainiq 151.
- C21: كل رقم في `fm.faq.*` (8، 10، 15) وارد في البطاقة.
- قيمة C29 حرف واحد في 11 بطاقة؛ قيمة «مسجد عامل» حرف واحد في 5.
- لا حرف عربي، ولا `*`/رابط/URL، ولا U+2014 ولا U+202F، ولا قيد على غير المسلمين.
- `lintFr` معلماً معلماً: صفر خطأ؛ تنبيهان على مستوى الصفحة مشروحان في §2 (abubakr `au cœur de` ×2، dibs أقواس التواريخ ×4). `node tools/fr-typo.mjs lint phase-3`: 0 خطأ · 0 تنبيه.
