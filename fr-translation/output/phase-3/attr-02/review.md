# attr-02: مراجعة (réviseur)

القصور ومجمّع العقير ومسجد الميناء: 8 معالم و88 مفتاحاً. المقابلة مع `ar.json` مفتاحاً مفتاحاً، ثم قراءة عمياء للفرنسية وحدها. المخرج `fr.rev.json`: مطبَّع بـ`normalizeFr`، و`lintFr` يعطي صفر خطأ حقلاً حقلاً (و`node tools/fr-typo.mjs lint phase-3`: 0 خطأ، 0 تنبيه).

## 1. التعديلات (17 تعديلاً في 13 مفتاحاً)

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `qasr-ibrahim::body.p01` | Il ne s’agit pas d’un palais au sens fastueux du terme | Il ne s’agit pas d’un qasr (« palais ») au sens fastueux du terme | fidélité / localisation | «ليس قصراً بالمعنى المترف، بل حصن». الحكم rulings §6 يأذن بشرح معنى الاسم حين يبني عليه الأصل جملة، وهذا مثاله المنصوص. القارئ الفرنسي يقرأ قبلها «Qasr Ibrahim, ou fort Ibrahim» ولا يعرف أن qasr تعني palais، فيصير النفي بلا سابق. الشرح كلمة واحدة، مرة واحدة، بين قوسين (§9.10)، على سابقة attr-05 (« les quatre »، « le rassasié »). ولم تُنقل «Despite its name» من الإنجليزية |
| 2 | `qasr-ibrahim::body.p02` | bâti selon la manière traditionnelle | bâti à la manière traditionnelle | naturel | «على الطريقة التقليدية»: «selon la manière» محاكاة. المتلازمة الفرنسية «à la manière» (§9.3) |
| 3 | `qasr-ibrahim::body.p02` | de shandal (un bois que l’on importait dans cette région) | de bois de chandal (que l’on importait dans cette région) | terminologie | rulings §5: «خشب الشندل ← `bois de chandal` في كل الدفعات». وحُذف «un bois» من القوس لأن «bois de» صار في الاسم. الشرح نفسه من الأصل («خشبٌ كان يُجلب إلى الخليج») |
| 4 | `khuzam::body.p01` | un majlis (salle de réception) | un majlis (salon de réception) | terminologie | المسرد `majlis`: first_mention_gloss = `salon de réception` |
| 5 | `sahood::body.p01` | gardent ses murailles hautes de six mètres | gardent ses murs hauts de six mètres | terminologie (اتساق) | «أسوار» واحدة في الإجابة والمتن. الإجابة `ses murs de six mètres`، والوصف مقتطع منها وهو 157 نقطة ترميز، فلا يتسع لـ`murailles`. فوُحّد المتن على الإجابة (§9.8: كلمة عربية واحدة لها مقابل واحد في الصفحة) |
| 6 | `muhairis::body.p01` | pendant les saisons festives d’Al-Ahsa | pendant les saisons événementielles d’Al-Ahsa | fidélité / localisation | «في مواسم الأحساء». الكلمة جمع بلا تنصيص، فليست علامة «موسم الأحساء» الرسمية، ولذلك لا تُكتب علماً. و`festives` أخذها المترجم من الإنجليزية «festival seasons»، وهي في الفرنسية تُقرأ موسم الأعياد، أي نهاية السنة (وتُقرأ عيد الميلاد في كندا خاصة؛ §1 و§9.4). أما `événementielles` فتنقل «مواسم الفعاليات» بلا زيادة. انظر §3 |
| 7 | `baiah::body.p04` | des vitrines de vêtements et d’effets personnels | une exposition de vêtements et d’effets personnels | fidélité | «معروضات من الملابس والأغراض الشخصية». المعروضات أشياء معروضة، و`vitrines` تثبت خزائن زجاجية لم يذكرها الأصل (§8.2) |
| 8 | `al-uqair::fm.answer` | recevait dattes et marchandises par bateau | voyait transiter dattes et marchandises par bateau | fidélité | «رست عنده المراكب محمّلةً بالتمر والبضائع» لا تحدد الاتجاه. `recevait` تجعل الأحساء، وهي بلد التمر، مستوردةً له. `transiter` محايدة الاتجاه، والمتن (`voyait accoster les bateaux chargés de dattes`) محايد أيضاً. والصياغة البديلة الأقرب (`accueillait les bateaux chargés de…`) تتجاوز 45 كلمة في الإجابة و158 في الوصف |
| 9 | `al-uqair::fm.answer` | Accès public libre et gratuit | Accès libre et gratuit | حدّ مقيس | التعديل 8 زاد كلمة واحدة (46). و«عام» باقية في البطاقة (`Site public ouvert`) والسؤال 0، فالحذف مأذون بـrulings §7. القياس بعده 45 كلمة |
| 10 | `al-uqair::fm.description` | recevait dattes et marchandises par bateau | voyait transiter dattes et marchandises par bateau | fidélité | تبعاً للتعديل 8 (الوصف جزء حرفي من الإجابة). القياس بعده 155 |
| 11 | `al-uqair::fm.practical.0.label` | Horaires et accès | Horaires et entrée | terminologie | rulings §1: «المواعيد والدخول ← `Horaires et entrée`» |
| 12 | `al-uqair::body.p03` | où vous marchez … et vous asseyez sur un sable | où vous marchez … et où vous vous asseyez sur un sable | langue | يجوز نحوياً حذف الفاعل قبل الضمير الانعكاسي، لكن «et vous asseyez» تُقرأ أمراً أو ضميراً ناقصاً. أُعيد الفاعل وأداة الوصل |
| 13 | `uqair-castle::fm.answer` | siège de l’émirat | bâtiment de l’émirat | terminologie (اتساق) / fidélité | «مبنى الإمارة» نُقلت `bâtiment de l’émirat` في متن الصفحة نفسها، وفي متن المسجد أيضاً. و`siège` تأويل. والعدد لا يتغير (45) |
| 14 | `uqair-castle::fm.description` | siège de l’émirat | bâtiment de l’émirat | terminologie | تبعاً للتعديل 13. القياس بعده 158، وهو الحد الأعلى |
| 15 | `uqair-mosque::body.p01` | du khan, du bâtiment | du khan (caravansérail), du bâtiment | terminologie | STYLE §5 وحكم 12: يُشرح المصطلح عند أول ورود في متن **كل** صفحة. وهذا أول ورود لـkhan في متن صفحة المسجد، والصيغة صيغة المترجم في صفحة القلعة. شرح مصطلح لا واقعة، فلا يخالف rulings §7 |
| 16 | `uqair-mosque::body.p01` | La mosquée a été réhabilitée grâce au programme de restauration des mosquées historiques | La mosquée a été restaurée grâce au programme de réhabilitation des mosquées historiques | terminologie / fidélité | rulings §5 يحكم بنقل الكلمة العربية نفسها: «رُمم» ترميم، فهي `restaurée`. و«إعمار» غير «ترميم»، فلا تُنقل `restauration`، وإلا اختلط اسم البرنامج بفعله. `réhabilitation` غير مؤكدة (انظر §4). و`grâce au` على سابقة المسرد `historic-mosques-project` |
| 17 | `uqair-mosque::body.p01` | comme un ensemble d’autres mosquées historiques d’Al-Ahsa | parmi un ensemble de mosquées historiques d’Al-Ahsa | langue / fidélité | «ضمن مجموعة من مساجد الأحساء التاريخية». تركيب `comme un ensemble d’autres` غير سليم، و`autres` ليست في الأصل |

**الحصيلة بالفئة:** fidélité 5 (1، 6، 7، 8، 10) · terminologie 7 (3، 4، 5، 11، 13، 14، 15) · fidélité/terminologie 1 (16) · naturel 1 (2) · langue 2 (12، 17) · حدّ مقيس 1 (9) · style-IA 0 · typo 0. التطبيع الآلي لم يغيّر شيئاً، فالنص كان مطبَّعاً.

## 2. المواضع الثلاثة المطلوب الحكم فيها

1. **«ليس قصراً بل حصن» (قصر إبراهيم):** حُكم بـrulings §6. يُضاف الشرح `qasr (« palais »)` في جملة النفي نفسها، كلمةً واحدة مرة واحدة. ويبقى الگلوس الملزم `ou fort Ibrahim` عند أول ورود. لم أصُغها `qasr signifie « palais »` كما اقترح المترجم، لأنها جملة شرح أطول من كلمتين. ولم أقبل «Malgré son nom»، فهي زيادة من الإنجليزية.
2. **«مواسم الأحساء» (محيرس):** لا تُعامل علامةً رسمية، لأن الأصل جمع بلا تنصيص ولا حرف كبير يقابله. وما دام العلم غير ثابت فلا اسم يُخترع (§8.2). ورُفضت `saisons festives` لدلالتها الفرنسية (التعديل 6). إن أكّد المالك أن المقصود برنامج «موسم الأحساء» باسمه، تُكتب بصيغة المسرد بعد إدخالها فيه.
3. **«القلعة / الحصن» (العقير):** كل صفحة على أصلها، فلا توحيد. صفحة القلعة «القلعة» `la forteresse` في الإجابة والوصف والمتن والعنوان (المسرد `uqair-castle`، وgeneric_nouns: قلعة ← forteresse). صفحة المسجد «الحصن» `le fort`. صفحة العقير «الحصن القديم» `le vieux fort` في الإجابة والسؤال 3 والمتن. لم يُمسّ أي منها. واختلاف اللفظين علّة مصدر تُعرض على المالك (انظر §4).

## 3. ما أبقيته مع اعتراض أو تحفظ

- `qasr-ibrahim::fm.answer`: `Gratuit, visite d’une à deux heures.` تأتي `Gratuit` بلا «Entrée» بعد جملة عن اليونسكو، فقد يتردد القارئ في مرجعها. أُبقيت لأن «Entrée gratuite» تجعل العدد 46. البطاقة والسؤال 1 يحملان `l’entrée est gratuite`.
- `sahood::fm.answer`: `l’un des douze éléments constitutifs de l’oasis d’Al-Ahsa (UNESCO, 2018)`، والأصل «لموقع واحة الأحساء». `du site de l’oasis` تجعل العدد 46. والمتن يحمل الصيغة الكاملة `du site « Oasis d’Al-Ahsa »`.
- `uqair-castle::fm.answer`: `parties pouvant être fermées` بلا «certaines» (الأصل «بعض أجزائه»). العدد 45. والبطاقة والمتن يحملان `certaines parties`.
- `qasr-ibrahim`: `au cœur d’Al-Hofuf` في الإجابة والوصف، وهو تنبيه `MARK` حين تُفحص الصفحة نصاً واحداً (2 والحد 1). الوصف مقتطع حرفياً من الإجابة، فلا تُعدّ في الصفحة المعروضة إلا مرة. والمتن `Au centre d’Al-Hofuf`. لا خطأ.
- `baiah::body.p04`: «الأول… والثاني» ← `Le premier… Le second` (بعد `deux niveaux`). لا يحسم «أرضي/علوي» لأن الأصل لا يحسمه. أؤيد قرار المترجم.
- `baiah::body.p02`: `l’un de ses sites…`. الالتباس من الأصل وأُبقي (ملاحظة المترجم ج-4).
- `uqair-mosque::fm.practical.1`: `Gratuit`. لم أوحّده على صيغة rulings §1 `Mosquée ouverte au culte, sans droit d’entrée`، لأن الأصل «مجاني» وحده، والجدول يقابل «مجاني» بـ`Gratuit`.

## 4. ما يُرفع للمدير أو المالك (لم يُحسم هنا)

**علل مصدر (تُسجَّل في `memory/flagged.md` ولا تُصلح):**
- `uqair-castle::fm.practical`: البند «الرسوم» قيمته «لا دخول إلى الداخل»، والبند «المواعيد» قيمته «متاح للزيارة الخارجية». التسمية لا تطابق القيمة. نُقلتا حرفياً على جدول rulings §1. أؤيد اقتراح المترجم: «الدخول» `Entrée` و«حالة الزيارة».
- مبنى العقير الحربي بلفظين: «القلعة» في صفحتها، و«الحصن» في صفحتي العقير والمسجد. الأرجح أنه مبنى واحد. يوحَّد إن قرّر المالك.
- `qasr-ibrahim::body.p01`: النفي «ليس قصراً» يفترض أن القارئ يعرف معنى «قصر». حُلّ بالشرح المأذون، ويُعرض للعلم.
- `khuzam::body.p01`: الاسم «خزام» والاشتقاق المذكور «الزمام». نُقل كما ورد.
- `muhairis::body.p01`: «مواسم الأحساء»، هل هي علامة رسمية؟

**طلبات المسرد (ملاحظات المترجم (د)) وموقفي منها:**
- **الشندل:** أعترض على `le shandal`. rulings §5 حسمها `bois de chandal`، فطُبّقت.
- **برنامج إعمار المساجد التاريخية:** أعترض على `programme de restauration`، لأنه يخلط «إعمار» بـ«ترميم» خلافاً لـrulings §5. البديل `le programme de réhabilitation des mosquées historiques` (غير مؤكد؛ «إعمار» بمعنى الإصلاح وإعادة التأهيل). ويُتحقق هل الاسم الرسمي «برنامج إعمار» أم «مشروع… لتطوير».
- **مبنى الإمارة:** أعترض على الصيغتين المتعايشتين. المقترح `le bâtiment de l’émirat` صيغة واحدة، فهي الحرفية والواردة في متنين. وإن فضّل المدير `le siège de l’émirat` فلتكن في كل المواضع (يتسع لها وصف القلعة: 155).
- **أؤيد:** `la Commission du patrimoine` (كـrulings §5)، `la Commission royale de Jubail et Yanbu`، `le protocole d’Al-Uqair`، `le Najd`، `l’expédition d’Ali Pacha`، `l’imam Saud bin Abdulaziz` (rulings §5: Saud)، `le cheikh … Al-Mulla`، `jurisconsulte`، `la fête nationale`، `le mihrab`، `le minaret`، `le khan (caravansérail)` (عند أول ورود في متن كل صفحة)، `un fort de guet et de garde`، `des douves défensives`، `le quartier Al-Mazrouiyah`، `la douane`.
- **أؤيد بتحفظ:** `l’Agence des antiquités et des musées` (اسم جهة لم تعد قائمة، غير مؤكد). `joumada al-oula`: يلزم تثبيت شكل واحد لأسماء الشهور الهجرية في المسرد.
- **majlis:** ليس طلباً جديداً، فالمسرد فيه الگلوس `salon de réception`. صُحّح.

## 5. الدرجات بعد التصحيح (/10)

| المعيار | الدرجة | ما يمنعه من 9 (أو من 10) |
|---|---|---|
| الدقة والأمانة | 9 | تكثيف الإجابات المفروض (الحدود الموثّقة)، و«الحصن/القلعة» علّة مصدر |
| الطبيعية والسلاسة | 8,5 | إجابات برقية في العقير والقلعة («Site en restauration, parties pouvant être fermées») يفرضها حد 45 كلمة؛ و`terre crue, briques crues` متقاربة |
| المصطلحات واتساقها | 9 | `bâtiment de l’émirat` و`programme de réhabilitation` غير مؤكدتين |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9,5 | — |
| اكتمال التوطين | 9 | «مواسم الأحساء» معلّقة على المالك |

## 6. القياسات بعد المراجعة

| المعلم | الإجابة (كلمات) | الوصف (نقاط ترميز) | جمل الوصف حرفية من |
|---|---|---|---|
| qasr-ibrahim | 45 | 141 | الإجابة ✓ |
| khuzam | — | 121 | summary_fr ✓ |
| sahood | 44 | 157 | الإجابة ✓ |
| muhairis | — | 158 | summary_fr + المتن ✓ |
| baiah | — | 142 | summary_fr + المتن ✓ |
| al-uqair | 45 | 155 | الإجابة ✓ |
| uqair-castle | 45 | 158 | الإجابة ✓ |
| uqair-mosque | — | 153 | summary_fr + المتن ✓ |

المفاتيح: 88، مطابقة لـ`ar.json` عدداً وترتيباً. لا `fm.seoTitle` في الدفعة. C21: كل رقم في الأسئلة (8، 16، 2018) وارد في المتن أو البطاقة. لا حرف عربي، ولا U+2014، ولا U+202F.
