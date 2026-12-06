# مراجعة data-trails (المسارات المقترحة)

المراجَع: `fr.json` مقابل `ar.json` مفتاحاً مفتاحاً (133 مفتاحاً: خمسة مسارات، 11 محطة، 24 مصدراً). المخرج: `fr.rev.json` (المفاتيح نفسها بترتيبها، مطبَّع بـ`normalizeFr`).
المراجع لم يترجم الدفعة. الملزم المطبَّق: STYLE.md (§8 و§9)، المسرد، `phase-3/rulings.md` (§1–§10)، `sample-1/rulings.md`، `memory/flagged.md`، و`title_fr` في `src/content/attractions/*.md`.

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|---|
| 1 | `ui:meta.trails.desc` | en étapes ordonnées avec une source pour chacune | …avec des sources pour chacune | fidélité | «ومصادر لكل محطة» جمع (والصفحة تعرض أكثر من مصدر لبعض المحطات). الطول مع `{n}`=5: 157 ← 158 (110–160). |
| 2 | `trails:sources.alwatan-amiriya` | inaugurée par Fayçal | inaugurée par Al-Faisal | terminologie | «افتتحها **الفيصل**»: rulings §10 يثبّت رسم `Faisal` للملوك والأمراء، والنقحرة من الرسم العربي (بأداته) لا من الإكزونيم. لم أضف لقباً (`le roi` / `le prince`): الأصل لم يقله، وصفته وقت الافتتاح لا تُستنتج من العنوان. |
| 3 | `trails:sources.aleqt-craftsmen-house` | Inauguration de la Maison des artisans à l’école Amiriah | Inauguration de la « Maison des artisans » à l’école Amiriah | typo | اتساق العلم طباعياً في الصفحة (STYLE §9.13): البرنامج بين « » في نص محطة المدرسة الأميرية. |
| 4 | `trails:trails.historic-hofuf.intro` | : prévoyez donc sa visite en soirée. | : prévoyez donc la visite du souk en soirée. | fidélité | «فأخِّر **زيارته** إلى المساء» = زيارة السوق. `sa` بعد تعداد ثلاثة معالم (القصر، بيت البيعة، السوق) قد تُقرأ زيارة المسار كله (STYLE §9.9: الضمير البعيد يُستبدل بالاسم). تنبيه الجمعة باقٍ بفعله و`vendredi` بحرف صغير (المسرد `friday-word`، rulings §4). |
| 5 | `trails:trails.historic-hofuf.tip` | Les étapes sont proches les unes des autres à pied. | Les étapes, proches les unes des autres, se rejoignent à pied. | naturel | «المحطات متقاربة سيراً على الأقدام»: `proches … à pied` تعليق ظرفي محاكى للعربية. المعنى (تقارب + المشي) باقٍ بلا زيادة. |
| 6 | `trails:trails.historic-hofuf.stops.qasr-ibrahim.text` | ses tours massives, les casernes des soldats et les écuries des chevaux | ses tours massives, ses casernes et ses écuries | naturel | «ثكنات الجنود وإسطبلات الخيل»: الإضافة لازمة في العربية وحشو في الفرنسية (`caserne` للجنود و`écurie` للخيل بالتعريف). العناصر الثلاثة باقية. |
| 7 | `trails:trails.historic-hofuf.stops.al-amiriya-school.text` | l’école a commencé en 1356 de l’hégire (1937) | l’école a vu le jour en 1356 de l’hégire (1937) | langue | «بدأت عام 1356هـ»: `commencer` بلا مفعول لا يُسند إلى مدرسة في الفرنسية. `voir le jour` = البدء، ولا يُلبس بالافتتاح الرسمي للمبنى المذكور بعده. |
| 8 | `trails:trails.historic-hofuf.stops.souq-al-qaisariya.text` | de produits populaires | de produits du terroir | fidélité / localisation | «المنتجات **الشعبية**» = المحلية التقليدية؛ `populaire` في الفرنسية «رائج» (faux ami، STYLE §9.4). حكمٌ في الموضع الذي رفعه المترجم، ببديله المقترح. |
| 9 | `trails:trails.qarah-and-jawatha.stops.jabal-al-qarah.text` | le visiteur les trouve fraîches en été et chaudes en hiver | le visiteur les trouve frais en été et doux en hiver | langue / terminologie | (أ) `les` يعود على `passages` (م) و`grottes` (ؤ) معاً كالعربية «ممراته … وكهوفه … فيجدها»، فالمطابقة بالمذكر الجمع. (ب) «دافئة شتاءً» ← `doux` على صيغة العينة المعتمدة لجبل القارة (`fraîches en été et douces en hiver`)، و`chaud` في الدفعة نفسها مقابل «الساخن» للعيون (§9.8). الدفء للشتاء لا لليل (قرار المالك) باقٍ. |
| 10 | `trails:trails.qarah-and-jawatha.stops.jabal-al-qarah.text` | « Terre des civilisations », partiellement ouvert en 2016 | « Terre des civilisations » (en arabe, Ardh Al-Hadarat), partiellement ouvert en 2016 | terminologie | أول ورود في متن الصفحة: المسرد `ardh-alhadarat` يُلزم الگلوس `Ardh Al-Hadarat`، بصيغة attr-03 المعتمدة `(en arabe, Ardh Al-Hadarat)` (STYLE §8.7). |
| 11 | `trails:trails.qarah-and-jawatha.stops.jawatha-mosque.text` | construite par les Banu Abd al-Qais | construite par la tribu des Banu Abd al-Qais | terminologie | المسرد `banu-abd-al-qais`: «la tribu des Banu Abd al-Qais» عند أول ورود (سابقة attr-01). |
| 12 | `trails:trails.oasis-and-springs.tip` | visitez celles qui accueillent les visiteurs, …. Et vérifiez l’état de la source… | visitez celles qui accueillent du public, …. Vérifiez aussi l’état de la source… | naturel | (أ) `visitez … les visiteurs` تكرار جذر. «ما يستقبل الزوار» = `accueillir du public`. (ب) `Et` في رأس جملة محاكاة للواو الاستئنافية (STYLE §2.4)؛ `aussi` تحفظ العطف. |
| 13 | `trails:trails.oasis-and-springs.stops.oasis-farms.text` | la zone agricole d’Al-Seifa | la zone agricole d’As-Seef | terminologie | rulings §10: «السيفة» (مكوّن اليونسكو) ← صيغة المسرد `As-Seef` (`comp-1563-003`). السياق مكوّن لا وصف: «تمثل الواحتان … ومنطقة السيفة الزراعية قلب المشهد الثقافي المسجل في اليونسكو». يحسم سؤال المترجم. |
| 14 | `trails:trails.oasis-and-springs.stops.oasis-farms.text` | l’hôte découvre les soins apportés au palmier dattier et assiste | ceux-ci découvrent … et assistent | fidélité | «يتعرف **الضيف**»: `hôte` تحتمل المضيف (صاحب المزرعة) فتقلب الفاعل، وقد رفعه المترجم. `ceux-ci` يعود على `les visiteurs` قبله مباشرة بلا تكرار الاسم. |
| 15 | `trails:trails.oasis-and-springs.stops.natural-springs.text` | il est conseillé de vérifier son état avant la visite | …de vérifier l’état de la source avant la visite | langue | «التحقق من **حالتها**»: `son` بعد `Le débit variant d’une source à l’autre` يعود نحوياً على `débit` (STYLE §9.9). |
| 16 | `trails:trails.al-asfar-and-national-park.tip` | Les itinéraires de Google Maps ne garantissent pas | Le guidage de Google Maps ne garantit pas | terminologie | «اتجاهات خرائط قوقل»: `itinéraire` في هذه الصفحة هو «المسار» (المسرد `trail-*`)؛ استعماله لاتجاهات الخرائط يُلبس المصطلح (STYLE §5 اتساق الصيغة). |
| 17 | `trails:trails.al-asfar-and-national-park.stops.al-ahsa-national-park.text` | un bon point de départ pour l’itinéraire, avant de s’enfoncer dans les sables. | …avant que celui-ci ne s’enfonce dans les sables. | langue | مصدر معلّق: فاعل `s’enfoncer` نحوياً `il` (المنتزه). «قبل التوغل في الرمال» بلا فاعل؛ المسار هو الذي يتوغل. لا مخاطبة مخترعة. |
| 18 | `trails:trails.al-asfar-and-national-park.stops.al-asfar-lake.text` | lors de leurs deux voyages entre le nord et le sud | lors de leur migration aller et retour entre le nord et le sud | naturel | «في **رحلتيها** بين الشمال والجنوب» = الهجرة ذهاباً وإياباً. `deux voyages` مثنّى محاكى يوحي برحلتين اثنتين فقط. |
| 19 | `trails:trails.al-uqair-coast.stops.al-uqair-historic-port.text` | Sa zone compte des bâtiments… | Le secteur du port compte des bâtiments… | naturel | «تضم **منطقته**»: `sa zone` غير مستعملة لمرفق، والضمير يأتي بعد `le port de Dammam` مباشرة فيلتبس بميناء الدمام (STYLE §9.9). |
| 20 | `trails:trails.al-uqair-coast.stops.al-uqair-beach.teaser` | Un final paisible face à la mer, pour une sortie sur la côte… | …, au terme d’une sortie sur la côte… | fidélité | «ختام بحري هادئ **لجولة** على ساحل الخليج العربي»: اللام للإضافة (ختام الجولة) لا للغاية؛ `pour une sortie` تجعل الشاطئ غايةَ خروج مستقل. |

**الحصيلة:** 20 تعديلاً في 18 مفتاحاً من 133: fidélité 6 · terminologie 6 · naturel 5 · style-IA 0 · langue 4 · typo 1 · localisation (مشترك مع 8). (المجموع يزيد على 20 لأن 8 و9 مزدوجتا الفئة.)

## 2. ما فُحص ولم يُعدَّل

- **أسماء المعالم مقابل `title_fr` المعتمدة:** `Qasr Ibrahim` ✓، `Bayt Al-Bay’ah` (+ `(maison Al-Mulla)` من الأصل «(بيت الملا)») ✓، `École Amiriah` (+ `(Maison de la culture)`) ✓، `Souk Al-Qaisariyah` ✓، `Jabal Al-Qarah` ✓، `Dougha Al-Gharash` (+ `, atelier de poterie` لـ«للفخار»، صيغة يذكرها مدخل المسرد `duqat-algharash`) ✓، `Mosquée Jawatha` ✓، `Parc national d’Al-Ahsa` ✓، `Lac Al-Asfar` ✓، `Plage d’Al-Uqair` ✓. `Port historique d’Al-Uqair` لا صفحة معلم له؛ يطابق المسرد `uqair-port` + «التاريخي». وفي المتون: `le Qasr Ibrahim, ou fort Ibrahim`، `Bayt Al-Bay’ah, ou Maison d’Allégeance`، `le Jabal Al-Qarah, ou montagne Al-Qarah`، `la mosquée Al-Qubba`، `la datte Khalas`، `Ain Umm Sab’ah (la source Umm Sab’ah)`، `Ain Al-Jawhariyah`، `Al-Kilabiyah`، `la ville d’Al-Omran`، `le quartier Al-Koot`: كلها على المسرد.
- **عناوين المسارات:** الخمسة على مداخل `trail-*` (بكبيرة أولى في العنوان).
- **تنبيه الجمعة (rulings §4):** باقٍ في مقدمة مسار الهفوف بفعله (`prévoyez donc la visite du souk en soirée`)، والأصل نفسه يحمل الفعل فلا إضافة. لا نص آخر في الدفعة يقترح القيصرية صباحاً (المحطة نفسها لا تذكر وقتاً).
- **قرارات المالك:** «أكبر واحة» غير واردة؛ دفء الكهوف للشتاء؛ جواثا بلا قيد دخول (`respectez les fidèles` من «فراعِ المصلّين»)؛ الجمعة على لفظ الحديث (`la deuxième mosquée de l’islam où fut célébrée la prière du vendredi`، §8.10)؛ لا قصر للملك عبدالعزيز في العقير (`le fort` من «الحصن»)؛ `le golfe Arabique` في كل موضع؛ «الحساوي» ← `riz Hasawi` (علم مستثنى) و«الأحسائي/أحسائي» ← `d’Al-Ahsa`.
- **التواريخ:** كل سنة هجرية بصيغة `de l’hégire` مع الميلادي حيث يقرنه الأصل وحده (`1331 de l’hégire` بلا 1913 في نص بيت البيعة: صحيح، الأصل لم يقرنه هناك). `Xe siècle de l’hégire (XVIe siècle)` ✓.
- **القالب المركّب `TrailsIndexView@heroLead`:** `Choisissez parmi {n} itinéraires suggérés : {durations}, avec des étapes ordonnées et des sources pour chaque étape.` سليم نحوياً مع كل قيمة ممكنة: `{n}` ≥ 2 فالجمع ثابت؛ `{durations}` يركّبه المطبِّق من عدد بالحروف (مذكّر: `un`/`deux`/`trois`، المحذوف `itinéraire`) + `DUR_AR.*` (`pour une demi-journée` / `pour une journée entière`) بربط `et` (ومع ثلاث قيم فأكثر: فاصلة ثم `et` للأخيرة). يُرفع للتكامل: الربط لا يُنقل من `join(' و')` العربي حرفياً.
- **القيود المقيسة:** `ui:meta.trails.title` = 57 (30–60)؛ `ui:meta.trails.desc` بعد ملء `{n}`=5 = 158 (110–160)؛ `trails:seoDesc` يحمل `{n}` و`{titles}`؛ `listSep` = `, `. النوائب `{n}` `{total}` محفوظة في `tour.of` و`progress`. صفر حرف عربي، صفر U+2014/U+202F، صفر ماركداون. `lintFr`: صفر خطأ.

## 3. ما أبقيته مع اعتراض أو ملاحظة

| المفتاح | الموضع | لماذا أُبقي |
|---|---|---|
| `ui:meta.trails.title` | `… : des étapes ordonnées` (سقطت «رحلات») | حذف مأذون (rulings §7) ومقيس في notes؛ كل بديل يحفظ `circuits` يتجاوز 60 أو يُسقط «سياحية». الصيغة سليمة وإن كانت أقل سلاسة من النثر. |
| `ui:meta.trails.desc` | `Choisissez selon votre temps et planifiez.` | «اختر ما يناسب وقتك وابدأ التخطيط»: `et commencez à planifier` يتجاوز 160 (171). سليمة نحوياً (`planifier` لازم مقبول). |
| `trails:trails.historic-hofuf.intro` | `ferme dans l’après-midi` لـ«يُغلق عصراً» | لا وقت في الأصل؛ §8.12 تخص «بعد العصر». `en fin d’après-midi` تحدّد ما لم يحدده الأصل. |
| `trails:trails.historic-hofuf.stops.bayt-al-bayah.text` | گلوس `ou Maison d’Allégeance` ثانٍ في الصفحة (بعد المقدمة) | الأصل يبني على معنى الاسم جملة («فعُرف منذ ذلك الحين بـ«بيت البيعة»») فالشرح مأذون (rulings §6). |
| `trails:trails.al-uqair-coast.stops.al-uqair-historic-port.text` | `le quai de la forda` | «الفرضة» مبنى بعينه في منطقة الميناء؛ `forda` نقحرة غير مفهومة للقارئ و`quai` شرحها. لا صيغة أفضل بلا مصدر ← لحكم المدير (§4). |
| `trails:sources.sabq-uqair-buildings` | `Le port d’Al-Uqair` لـ«فرضة العقير» | في العنوان «فرضة العقير» اسمٌ للميناء كله (المرفأ التجاري)، وفي المتن «الفرضة» مبنى بين المباني: مرجعان مختلفان، فلا يُلزم مقابل واحد (§9.8 «ما لم يفرض السياق غيره»). |
| `trails:sources.spa-jawatha` | `deuxième mosquée où se tient la prière du vendredi` | عنوان مصدر منقول حرفاً («تقام» مضارع). القراءة الزمنية تُحسم بنص المحطة (`où fut célébrée`). |
| `trails:sources.ajel-jawatha` | `la première prière du vendredi célébrée hors de Médine` | العنوان مقيّد بـ«خارج المدينة» فلا يقع في §8.10؛ والمترجم رفع الالتباس علّةَ مصدر. أوافق. |
| `trails:trails.oasis-and-springs.intro` | `des palmeraies d’un seul tenant` | «بساتين **نخيل** متصلة»: الأصل يذكر النخيل صراحةً فـ`palmeraie` على المسرد `palm-grove`؛ و`Jardins de l’oasis` حيث «البساتين» وحدها. صحيح. |
| `trails:trails.historic-hofuf.stops.qasr-ibrahim.text` | تعاقب `firent / a été construit / reprit` | مزج الماضي البسيط بالمركّب في فقرة وصفية واحدة مقبول؛ توحيده ذوق. |
| `trails:sources.alwatan-amiriya` | `le Fondateur` بكبيرة | «المؤسس» لقباً للملك عبدالعزيز في عنوان صحفي؛ الكبيرة عرف فرنسي للّقب المستعمل علماً. |

## 4. ما يحتاج حكم المدير (لم يُحسم هنا)

1. **`la Fondation du roi Abdulaziz (Darah)`** (غير مؤكد): الاسم الرسمي الكامل بالإنجليزية «King Abdulaziz Foundation for Research and Archives»؛ هل يدخل المسرد بهذه الصيغة المختصرة؟ أؤيدها مؤقتاً.
2. **`le quai de la forda`**: أقترح `l’entrepôt de la forda` أو `la forda (le quai de commerce)` بعد التحقق من طبيعة المبنى من مصدر الدارة/سبق؛ لا أعدّله بلا سند.
3. **`produits du terroir`** (التعديل 8): إن رأى المدير أن «الشعبية» أوسع من المنتَج المحلي (حِرف، أدوات)، فالبديل `articles traditionnels locaux`.
4. **`Al-Faisal`** (التعديل 2): هل يلزم `le prince Faisal` / `le roi Faisal`؟ يحتاج مصدر الوطن لتحديد صفته عام 1360هـ؛ تركته بلا لقب كالأصل.
5. **`SPA`** بلا گلوس في عناوين المصادر هنا، و`Agence de presse saoudienne (SPA)` في data-emergency: يُوحَّد بقرار (أقترح الگلوس عند أول ورود في الصفحة، والمصادر كلها في صفحة المسار الواحدة).
6. **القالب `heroLead`** للتكامل: معاملان مسمّيان `{n}` و`{durations}` وربط فرنسي (انظر §2).

## 5. موقفي من طلبات المسرد (notes)

- **أؤيد:** `étape` (f)، `la Maison des artisans` (بين « » اسمَ برنامج)، `la Commission du patrimoine` (rulings §5)، الصحف بأسمائها اللاتينية (`Sabq`، `Al-Watan`، `Al-Eqtisadiah`، `Al-Yaum`، `Al-Madina`، `Al-Riyadh`، `Al-Jazirah`، `Ajel`، `Jehat News`)، `Visit Saudi`، `Ibn Abbas`، `Al-Bukhari` (بلا Sahih لأن الأصل لم يسمّ الكتاب)، `Ain Al-Harrah`، `Ain Ali`، `le « siram »`، `« théâtre romain »`، `« khôl de l’été et blancheur de l’hiver »`، `le badge UNESCO`، `mouharram`، `le poste des passeports` / `le siège de l’émirat` / `le fort`، `la conférence d’Al-Uqair` (يتبع الأصل، rulings §10).
- **أعترض:** `Fayçal` ← `Al-Faisal` (rulings §10 والنقحرة من الرسم العربي؛ التعديل 2). `la zone agricole d’Al-Seifa` ← `d’As-Seef` (rulings §10؛ التعديل 13). `produits populaires` ← `produits du terroir` (التعديل 8).
- **مفتوح:** `le quai de la forda` (§4.2)، `la Fondation du roi Abdulaziz (Darah)` (§4.1).

## 6. الدرجات (النص بعد التصحيح)

| المعيار | الدرجة /10 | ما يمنعه من 9 أو ما فوق |
|---|---|---|
| الدقة والأمانة | 9.5 | — |
| الطبيعية والسلاسة | 9 | عنوان SEO مقتضب بحكم الحد (`: des étapes ordonnées`). |
| المصطلحات واتساقها | 9 | `forda` و`Darah` غير مؤكدين. |
| الملاءمة الثقافية والأسلوب | 9.5 | — |
| سلامة اللغة والطباعة | 9.5 | — |
| اكتمال التوطين | 9 | قالب `heroLead` يحتاج تنفيذاً في الكود (التكامل). |
