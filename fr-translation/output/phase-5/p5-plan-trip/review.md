# p5-plan-trip — مراجعة لغوية (عربي ← فرنسي)

المراجع مستقل عن المترجم. قوبلت المفاتيح الـ92 بالعربية جملةً جملة، ثم قُرئت الفرنسية وحدها. التصحيحات في `fr.rev.json` (18 مفتاحاً)، ثم `fr-typo fix` ← `final.json`، و`lint`: 0 خطأ، 0 تنبيه.

## التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `getThere.0.d` | À défaut, l’aéroport international Roi-Fahd de Dammam se trouve à environ deux heures en voiture et dessert… | Autre option, l’aéroport international Roi-Fahd de Dammam, à environ deux heures en voiture, dessert… | fidélité | «وبديلاً عنه» = خيار بديل؛ «À défaut» تعني «إن تعذّر الأول» فتضيّق المعنى. |
| `practical.1.v` | des chalets, | des chalets (villas de location privées avec piscine), | terminologie | گلوس أول ورود من المسرد (`chalet`). بدونه يفهم القارئ الفرنكوفوني «chalet» بيتاً خشبياً جبلياً. هذا أول ورود في الصفحة، ولا يتكرر في `faq.12.a`. |
| `faq.0.a` | …des sites naturels, comme le Jabal Al-Qarah, ou montagne Al-Qarah, et ses grottes, le lac Al-Asfar et les sources, et le patrimoine bâti d’Al-Hofuf, comme le Qasr Ibrahim, ou fort Ibrahim, le souk…, sans oublier les palmeraies… | …des sites naturels comme le Jabal Al-Qarah (ou montagne Al-Qarah) et ses grottes, le lac Al-Asfar et les sources d’eau, ainsi que le patrimoine bâti d’Al-Hofuf, avec le Qasr Ibrahim (ou fort Ibrahim), le souk Al-Qaisariyah et la mosquée Jawatha. S’y ajoutent les palmeraies, les fruits de l’oasis et ses plats populaires. | naturel | جملة واحدة فيها ثمانية فواصل وگلوسان بـ«ou» عارية تُقرأ عناصر في التعداد (STYLE §9.10). الگلوسان بين قوسين يسمّيان علاقتهما (§8.7). «les sources» المعرّفة بلا مضاف تبقى معلّقة؛ «les sources d’eau» صيغة منشورة (`Les sources d’eau d’Al-Ahsa`). «إضافةً إلى» ← «S’y ajoutent» بلا كليشيه «sans oublier». |
| `faq.2.a` | En anglais, Al-Ahsa s’écrit Al-Ahsa, et c’est sous ce nom que son oasis… On l’écrit aussi parfois Al-Hasa, et l’un des noms courants que lui donnent ses habitants est « Al-Hasa ». | En anglais, on écrit Al-Ahsa, et c’est sous ce nom que l’oasis… On l’écrit aussi parfois Al-Hasa, et « Al-Hasa » est l’un des noms courants que lui donnent ses habitants. | naturel | «Al-Ahsa s’écrit Al-Ahsa» تحصيل حاصل بالفرنسية، لأن الفرنسية تكتبه كذلك. التكرار الباقي في Al-Hasa من الأصل (انظر علل المصدر). |
| `faq.3.a` | vous organise un itinéraire | vous compose un itinéraire | naturel | «يرتّب لك مساراً»: «organiser un itinéraire à quelqu’un» ثقيلة؛ «composer» أطبع وفيها المعنى نفسه. |
| `faq.4.a` | le village patrimonial « Terre des civilisations », | le village patrimonial « Terre des civilisations » (en arabe, Ardh Al-Hadarat), | terminologie | گلوس أول ورود في المسرد (`ardh-alhadarat`) بالصيغة المنشورة في TM («(en arabe, Ardh Al-Hadarat)»). المترجم گلّس جبل القارة وقصر إبراهيم في الإجابات نفسها، فالإجابات تُعامل متناً. |
| `faq.7.a` | Le début de l’année est le moment du Festival des dattes. | C’est en début d’année qu’a lieu le Festival des dattes. | naturel | «ومطلع العام موعد مهرجان التمور»: «est le moment du» حرفية. الاسم باقٍ `le Festival des dattes` بحكم مدير المشروع، ولم يُمدَّد إلى اسم فعالية أخرى. |
| `faq.13.a` | …son riz Hasawi rouge, riz local cultivé à Al-Ahsa, et ses plats populaires comme le harees, blé et viande longuement mijotés, le balaleet… et la grenade Sawari. | …et son riz Hasawi rouge, un riz local cultivé à Al-Ahsa. Elle l’est aussi pour ses plats populaires : le harees, plat de blé et de viande longuement mijotés, le balaleet et le pain aux dattes, ou pain rouge. … et la grenade Suwari. | terminologie · naturel | (1) `Sawari` ← `Suwari`: المسرد `ahsa-pomegranate` والمنشور في صفحة الثمار (`Grenade d’Al-Ahsa (Suwari)`) وحكم المرحلة 5 §3، وحسمه مدير المشروع. (2) الگلوسان العاريان «riz local…» و«blé et viande…» وسط التعداد يُقرآن صنفين مستقلين (§9.10). صارا بدلاً بأداة («un riz…»، «plat de…»)، وفُكّت الجملة اثنتين. لم يُستعمل القوسان لأن الحقل فيه 3 أقواس، وهو حد `markers.json`. (3) `le riz Hasawi rouge` باقٍ كما في TM (مقال القيصرية) لأن العربية تقول «الأحمر» صراحة. |
| `faq.15.a` | ne parle au nom d’aucun ; elle cite les sources officielles et renvoie vers elles par un lien lorsqu’elle s’appuie sur elles. | ne parle au nom d’aucun d’entre eux ; elle cite, avec un lien, les sources officielles sur lesquelles elle s’appuie. | naturel | «elles… elles» ثقيلة. «وتذكر المصادر الرسمية وتربطها حيث تعتمد عليها» تبقى بوقائعها الثلاث: ذكر، ورابط، وما تعتمد عليه. البنية من صفحة «حول» المنشورة. |
| `faq.16.q` | petit-déjeuner populaire | petit-déjeuner traditionnel | naturel | «petit-déjeuner populaire» غير مستعملة بالفرنسية. «الفطور الشعبي» = الفطور التقليدي المحلي. أما «الأكلات الشعبية» فبقيت `plats populaires` في الصفحة كلها. |
| `faq.16.a` | Pour choisir le plus adapté aujourd’hui, | Pour faire le meilleur choix aujourd’hui, | naturel | «le plus adapté» بلا اسم ظاهر معلّقة. «لاختيار الأنسب حالياً» محفوظة. |
| `ctaH` | Vous êtes prêts ? Commencez par réunir vos sites | Vous êtes prêts ? Commencez par rassembler vos lieux | terminologie · naturel | حكم «lieu» حيث تحتمل «site» الموقعَ الإلكتروني: «vos sites» بجوار «Mes lieux enregistrés» تحتمله. «جمع» ← «rassembler» أطبع مع الأماكن. «Vous êtes prêts ?» فُحصت: ليست نمط `Prêt(e)s à… ?` الممنوع (لا «à»، ولا يطابقها تعبير `markers.json`)، وهي سؤال طبيعي في دعوة. الجمع المذكر العام يجنّب الكتابة الشاملة (§4). |
| `ctaD` | Parcourez les sites… un itinéraire tout fait | Parcourez les lieux… un itinéraire tout prêt | terminologie | «lieux» كما سبق. «tout prêt» هي الصيغة المنشورة لـ«مسار جاهز» (صفحة التأشيرات: `un itinéraire tout prêt`). |
| `ctaBrowse` | Parcourir les sites | Parcourir les lieux | terminologie | زر بجوار «Mes lieux enregistrés»، فـ«sites» تحتمل المواقع الإلكترونية. تنبيه: المنشور في صفحة الفعاليات (`EventsView.ctaBrowse`) «Parcourir les sites». انظر «ما رُفع». |
| `seoDesc` | Planifiez en confiance. | Planifiez en toute confiance. | naturel | «en confiance» وحدها مترجَمة الوقع؛ المتلازمة «en toute confiance». الطول 152 ≤ 155. |
| `@ITIN.h` | pour vos jours à Al-Ahsa | pour vos journées à Al-Ahsa | naturel | «vos jours» تُقرأ «أيام عمرك». «journées» متسقة مع `@ITIN.lead`. |
| `tables:practical.nameHead` | Site | Lieu | terminologie | ترويسة عمود في جدول صفحة فيها «ce site» (الموقع) مرتين؛ حكم «lieu». |
| `tables:practical.caption` | fiche de chaque site | fiche de chaque lieu | terminologie | كما سبق. |

## نقاط مدير المشروع: الحسم

- **«الرمان السواري»**: `la grenade Suwari` (المسرد يعلو).
- **«الأرز الأحسائي الأحمر»**: `le riz Hasawi rouge` في `faq.13.a` و`faq.16.a`، كما في TM. التعارض مع ملاحظة المسرد (اللون يُكتسب بالطهي) رُفع أدناه.
- **«مهرجان التمور»**: `le Festival des dattes` حرفياً، بلا توسيع.
- **أسماء الجهات**:
  - «سار»: المنشور في صفحة النقل `Saudi Arabia Railways (SAR)` للاسم الكامل و`SAR` مجردة («le site ou l’application de SAR»، «le réseau du train de l’Est de SAR»). أبقيت `Saudi Arabia Railways (SAR)` في `faq.10.a` و`le train de SAR` في `faq.9.a`. و`compagnie SAR` في `getThere.2.d` و`faq.8.a` ترجمة لكلمة «شركة» الموجودة في العربية، مع العلم المنشور نفسه `SAR`، وليست اسماً جديداً.
  - «مؤسسة البريد السعودي (سُبل)» ← `la Poste saoudienne (SPL)`، و«دليل العنوان الوطني» ← `l’annuaire de l’Adresse nationale`: لا شيء منشور في TM ولا في المسرد. أُبقيت صيغة المترجم، **غير مؤكدة**.
  - «دليل الوصول والتنقل» ← `Guide de l’accès et des déplacements`: المنشور عنوان الصفحة `Accès et déplacements` (المسرد `foot-transport`) و`Guide des visas` موازيها. أُبقيت صيغة المترجم، **غير مؤكدة**. البديل الأقصر `Accès et déplacements` يطابق عنوان الصفحة حرفياً لكنه يُسقط «دليل».
  - «جسر الملك فهد» ← `la chaussée du Roi-Fahd`، و«مطار الملك فهد الدولي» ← `l’aéroport international Roi-Fahd`، و«بقيق» ← `Abqaïq`: مطابقة للمنشور.
- **lieu/site**: غُيّرت المواضع التي تجاور «Mes lieux enregistrés» أو الجدول. وأُبقيت «site» حيث لا تحتمل إلا المكان: «sites naturels»، «principaux sites touristiques»، «sites historiques»، «sites en plein air»، «visiter les sites et les forteresses». وأُبقيت أيضاً في «site inscrit sur la Liste du patrimoine mondial»، وفي «ce site» و«son site sar.com.sa» و«un site officiel» بمعنى الموقع الإلكتروني، وفي عنوان الصفحة المنشور « Sites à visiter ».
- **«العيون» في `faq.0.a`**: **ينابيع** (`les sources d’eau`) لا مدينة العيون. ثلاثة أسباب: (1) وردت في تعداد «المعالم الطبيعية» مع الجبل والبحيرة، والعيون المدينة عمران لا معلم طبيعي. (2) جاءت معرّفة بلا «مدينة» أو «قرية»، والصفحة نفسها تقول في `faq.14.a` «واحةٌ سخيّةٌ بعيونها» بمعنى الينابيع. (3) التراث العمراني في الجملة نفسها محصور في الهفوف، ولا ذكر لمدن أخرى. والإنجليزية تؤيد (freshwater springs).
- **`Vous êtes prêts ?`**: طبيعية، وليست النمط الممنوع (انظر الجدول).
- **SEO**: العنوان 54 محرفاً (≤ 60)، والوصف 152 (≤ 155)، و«FAQ» مقبولة. وكل ما في الوصف وارد في الصفحة.
- **القيصرية والجمعة**: لا مفتاح يقترح زيارتها صباحاً. `faq.6.a` يذكر دوام الجمعة المسائي صراحةً ويرشّح المساء أفضلَ وقت. `faq.0.a` و`faq.4.a` و`faq.13.a` تذكرها بلا توقيت. `@ITIN.d` (جدول 24 ساعة) لا يذكرها. فلا موضع للتنبيه.

## ما فُحص وتُرك

- الأرقام والأوقات: 326 km، 3 h 20، «ساعتين وعشر دقائق» نثراً كما في الأصل، 150 km، ساعة ونصف، 8 h – 23 h، 50 SAR، 8 h – 11 h 30 / 16 h – 23 h، 36، 2018، 2020، 24/48 heures. كلها مطابقة. ومواعيد القيصرية والقارة مطابقة لـTM.
- العملة: الاسم الكامل أول مرة في المتن (`practical.3.v`)، و`SAR` في الإجابات (§4).
- «بعد العصر» ← `en fin d’après-midi` (§8.12).
- القرارات الملزمة: «la plus grande oasis du monde» بلا «palmiers» في `faq.0.a` و`faq.14.a`؛ «الأحسائي» ← `d’Al-Ahsa` والأعلام المستثناة `Hasawi` (bisht، riz)؛ «خبز التمر (الخبز الأحمر)» مقرونان؛ اللومي بلا «noir»؛ لا قيد على مسجد جواثا.
- گلوسات أول ورود: Jabal Al-Qarah وQasr Ibrahim (`faq.0.a`)، Ardh Al-Hadarat (`faq.4.a`)، الهريس والأرز والبشت (`faq.13.a`)، الشاليه (`practical.1.v`)، والكنار واللومي.
- `tips.0.h` اسمٌ مقابل اسم في الأصل، والثلاثة الأخرى أوامر كما في الأصل. أبقيته.
- `faq.13.a` «من سوق القيصرية»: غموض التعلّق محفوظ كما فعل المترجم.
- `ui:plan.tableEvent` «événement» بحرف صغير: شارة داخل خلية جدول. أبقيته (الإنجليزية «event» صغيرة أيضاً).
- `practical.2.v` «authentique» مرة واحدة في الصفحة (حد `markers.json`) ومقابلها في الأصل «أصيلة».
- «toute proche» لـ«القريبة» (بقيق): فيها تشديد خفيف، لكنها التعبير الفرنسي الطبيعي، فتُركت.
- النوائب: لا نوائب في الدفعة. والروابط النصية (`sar.com.sa`، `splonline.com.sa`) والسهم `↗` سليمة.

## ما رُفع ولم يُحسم

1. **`ctaBrowse` و`EventsView.ctaBrowse` المنشور**: هنا `Parcourir les lieux` بحكم «lieu». والمنشور في صفحة الفعاليات للعبارة العربية نفسها `Parcourir les sites`. يُقترح توحيدها على `Parcourir les lieux` في التكامل. لم أمسّ صفحة الفعاليات (خارج الدفعة).
2. **المسرد `hasawi-rice`** يقول: لا «riz rouge» لأن اللون يُكتسب بالطهي، والعربية هنا وفي مقال القيصرية المنشور تقول «الأحمر». يُعرض على المالك.
3. **`ahsa-pomegranate`**: المسرد «مرجّح». `Suwari` مطبّق، والصيغة تُرفع للمالك (حكم المرحلة 5 §3).
4. **صيغ غير مؤكدة بلا سابقة منشورة**: `la Poste saoudienne (SPL)`، `l’annuaire de l’Adresse nationale`، `Guide de l’accès et des déplacements`، `le planificateur de voyage` / `Planificateur de voyage`. تُضاف إلى المسرد بطلب.
5. **`le balaleet`** بلا «au sirop de dattes» لأن الأصل بلا دبس. يلزم مدخل مسرد عام للبلاليط.

## علل مشتبهة في الأصل العربي (تُرفع ولا تُصحَّح)

1. `faq.0.a`: «التراث العمراني في الهفوف كقصر إبراهيم وسوق القيصرية ومسجد جواثا». مسجد جواثا ليس في الهفوف (في الكلابية، شمال شرق الواحة، كما في بطاقة المسجد المنشورة). نُقل كما هو.
2. `faq.2.a`: «وقد تُكتب Al-Hasa، ومن أسمائها الشائعة بين أهلها «الحسا»». الرسم اللاتيني للاسمين واحد، فالجملة تكرر نفسها بأي لغة لاتينية الحرف.
3. `faq.7.a`: «مهرجان التمور» بلا «المصنّعة». إن كان المقصود «مهرجان التمور المصنّعة» (المسرد `processed-dates-festival`، منشور `Festival des produits à base de dattes`)، فالأصل يحتاج توحيد الاسم.
4. `faq.13.a` و`faq.16.a`: «الأرز الأحسائي الأحمر» يخالف وصف `dishes.ts` (اللون بعد الطهي)، انظر المرفوع 2.
5. `faq.13.a`: «… والبخور والعطور من سوق القيصرية». لا يتبين أيعود الجار على الحِرف كلها أم على البخور والعطور وحدها.
6. `faq.3.a`: «وإن كان معك ثلاثة أيام، فمخطّط الرحلة … يرتّب لك مساراً من يوم إلى ثلاثة أيام». الشرط بثلاثة أيام لا يناسب جواباً يغطي يوماً إلى ثلاثة. هذه ملاحظة أسلوبية لا خطأ واقعة، ونُقل كما هو.

## الدرجات (بعد التصحيح)

| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 8.5 |
| المصطلحات واتساقها | 8.5 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9 |

**ما يمنع 9 في معيارين**: في الطبيعية، `faq.2.a` يبقى تكراراً بسبب الأصل، و`faq.13.a` جملة تعداد طويلة. وفي المصطلحات، أربع صيغ مؤسسات وأدلة بلا سابقة منشورة، وتعارض `Parcourir les lieux` مع صفحة الفعاليات المنشورة.
