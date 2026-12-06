# مراجعة phase-2 / cards-b (بطاقات المعالم 31–59)

المراجع: مراجع لغوي مستقل (عربي ← فرنسي). المرجع: `ar.json`، والمسرد، وSTYLE.md، وrulings.md، وأحكام مدير المشروع على هذه الدفعة.
12 تعديلاً على 58 مفتاحاً. الاتساق مع cards-a فُحص (تراثي، اليونسكو، le royaume، golfe Arabique، municipalité، sorties dans le désert، fort/forteresse).

## التعديلات

| المفتاح | قبل | بعد | الفئة | السبب |
|---|---|---|---|---|
| `mushaqar.title` | Parc Al-Shaibani / Al-Mushaqar | Al-Mushaqar | terminologie / fidélité | حكم مدير المشروع 1: العنوان العربي «المشقر» وحده؛ «Al-Shaibani» و«Parc» من title_en |
| `najm-park.summary` | Un parc autour de la source historique Ain Najm, à l’ouest d’Al-Mubarraz, la plus célèbre des sources… | Un parc autour d’Ain Najm, source historique située à l’ouest d’Al-Mubarraz et la plus célèbre des sources… | terminologie / naturel | `la source … Ain` يجمع الجنس مرتين (Ain = source؛ قاعدة النقل 5 في المسرد). والبدل `la plus célèbre` بعد «Al-Mubarraz» كان معلّقاً |
| `qubba-mosque.summary` | La mosquée à coupole du Qasr Ibrahim, | La mosquée à coupole située à l’intérieur du Qasr Ibrahim, | fidélité | «**داخل** قصر إبراهيم»: `du` تجعلها تابعة للقصر بلا موضع |
| `sahood.summary` | l’un des éléments du site | l’un des éléments constitutifs du site | terminologie | «مكوّن» ← `élément constitutif` (مدخل `component-part`، شاهد اليونسكو الفرنسية، وسابقة tm) |
| `salwa-beach.summary` | Une plage tranquille à Salwa, à l’extrême sud-est d’Al-Ahsa, | Une plage tranquille à Salwa, localité de l’extrême sud-est d’Al-Ahsa, | fidélité | «عند **بلدة** سلوى»: «بلدة» سقطت؛ `localité` كما في `taraf-zoo` (اتساق) |
| `sawsan-gardens.summary` | dans le cadre de l’oasis d’Al-Ahsa | dans l’atmosphère de l’oasis d’Al-Ahsa | style-IA / naturel | `dans le cadre de` ممنوعة (§8.18) ومُلبسة (تُقرأ «ضمن إطار»)؛ «وسط أجواء» ← `atmosphère` |
| `tahimiyah-e.summary` | autrefois connu comme le « village des quarante mosquées » | autrefois connu sous le nom de « village des quarante mosquées » | naturel | المتلازمة الفرنسية للقب |
| `umzurainiq.summary` | restaurée au titre du projet des mosquées historiques | restaurée par le projet des mosquées historiques | naturel | `au titre de` سجل إداري (§8.18) |
| `uqair-beach.summary` | destinations estivales du golfe Arabique | destinations estivales au bord du golfe Arabique | fidélité / terminologie | «على الخليج» = على ساحله. `du golfe Arabique` تُقرأ إقليماً، والمسرد يخص الإقليم بـ`la région du golfe Arabique` |
| `uqair-castle.summary` | et remonte à l’époque de l’ancienne prospérité commerciale d’Al-Uqair. | et remonte à l’époque où Al-Uqair prospérait grâce au commerce. | naturel | سلسلة إضافات اسمية تحاكي «من أيام ازدهار العقير التجاري قديماً»؛ «قديماً» محمولة في `l’époque où` |
| `uqair-mosque.summary` | l’une des installations développées par le roi Abdulaziz | l’une des installations aménagées par le roi Abdulaziz | naturel | `développer des installations` محاكاة لـ«طوّرها»؛ المتلازمة `aménager des installations` |
| `women-souq.summary` | Un souk traditionnel fait d’étals | Un souk traditionnel composé d’étals | langue | `fait de` للمادة لا للمكوّنات |

## مراجعة بلا تعديل (مواضع فُحصت وأُبقيت)
- `lemon-farm`: العنوان `Ferme du citron vert Hasawi` (علم مستثنى)، والملخص «الأحسائي» ← `d’Al-Ahsa`. سليم.
- `zaki-alsalem-farm`: `riz Hasawi` بحكم 8 ومدخل `hasawi-rice`؛ لا گلوس في البطاقة (حكم 12).
- `qaisariyah`: لا اقتراح زيارة صباحية فلا تنبيه جمعة.
- `qasr-ibrahim`: الجملة الاسمية من الأصل نفسه، والتعداد ثلاثة كالأصل.
- `tuwaither`: مغارة ← `grotte` (حكم 4).
- `thulaim`: معالم ← `site` (حكم 5)، والالتباس منقول كالأصل.
- `palm-village`: `destination … organisée` متلازمة ضعيفة لكنها مفهومة وأمينة؛ تُركت.
- `stadium-park`: إسقاط «الرياضي» حشو لا واقعة (`stade`).
- `najim-museum`: `vingt-six` بالحروف كما كتبها الأصل.

## مصطلحات المسرد المقترحة / المصحَّحة

| id | الحالي | المقترح | السبب |
|---|---|---|---|
| `mushaqar` | le parc Al-Shaibani / Al-Mushaqar | Al-Mushaqar (عنواناً)؛ في الجملة `le parc Al-Mushaqar` | العنوان العربي «المشقر» وحده (حكم 1). «الشيباني» اسم آخر من title_en يُعرض على المالك هل يُذكر في المتن |
| جديد: `ain-najm` أو ملاحظة على `najm-park` | — | `Ain Najm` بلا `la source` قبله؛ الوصف `source historique` بدلاً | قاعدة النقل 5: لا يُجمع الجنس مرتين |
| جديدة (من notes.md، صيغها سليمة) | — | `le projet « Humanisation des villes »`، `l’initiative « Jouons ensemble »`، `l’Autorité de développement d’Al-Ahsa`، `le musée du Palmier`، `le fort préislamique Al-Mushaqar`، `la fixation des sables`، `le tamaris`، `« Aba Al-Kabari »`، `la route d’Al-Uqair`، `le quartier Al-Rifaa Sud`، `le projet des mosquées historiques`، `le « village des quarante mosquées »` | بلا مداخل |
| تكملة `salwa`/`taraf` | — | «بلدة» ← `localité` (لا `village` الذي يخص «قرية» في generic_nouns «قرية / بلدة») | generic_nouns تجمع «قرية / بلدة» تحت `le village`، والمترجم فرّق بـ`localité`، وهو أدق؛ يُثبَّت التفريق أو يُردّ |

## للمالك
1. **الأسماء غير المؤكدة (بقيت بصيغة المترجم):** `« Humanisation des villes »` (أنسنة المدن)، `« Jouons ensemble »` (نلعب معاً)، `l’Autorité de développement d’Al-Ahsa` (هيئة تطوير الأحساء)، `le projet des mosquées historiques`؛ لا صيغ فرنسية رسمية لها.
2. `mushaqar`: هل يُذكر الاسم الآخر «الشيباني» (من title_en) في المتن الفرنسي؟ العنوان صار `Al-Mushaqar` وحده بحكم مدير المشروع.
3. `najm-park` (رفع لا تعديل): العنوان العربي «عين **النجم**» بالتعريف، والمسرد `Ain Najm` بلا Al- (من title_en)؛ كحالة `delfoon-lake` في cards-a.
4. `zaki-alsalem-farm`: «من أكبر مزارع الأرز الأحسائي في الأحساء» تكرار في الأصل؛ الفرنسية `riz Hasawi d’Al-Ahsa` تحمله. يُعرض إن أراد المالك تخفيفه في العربية.

## أخطاء أو التباسات الأصل العربي (تُسجَّل ولا تُصلح)
- `tahimiyah-s`: «من مساجد قرية التهيمية الأثرية الطينية»: الصفتان للمساجد أم للقرية؟ نقلها المترجم للمساجد (`anciennes mosquées en terre crue`)، وهو الأرجح لأن العنوان مسجد.
- `thulaim`: «أول معالم الأحساء» أولية مكانية أم زمنية (رفعه المترجم).
- `shaban`: «كان اسمه قديماً يُطلق على جبل القارة» والمسرد يفصل المرجعين (رفعه المترجم).
- `najim-museum`: فاعل «تستعيد» الأركان في العربية، والفرنسية تسنده إلى المجموعات (`dont les collections … restituent`)؛ المعنى واحد.
- `palm-village`: «وسط نخيل الواحة» والموضع في المسرد حي محيرس بالمبرز (رفعه المترجم).

## الدرجات بعد التصحيح (/10)
| المعيار | الدرجة | ما يمنع 9 |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 8.5 | `palm-village` (`destination organisée`) و`women-souq` (`scènes vivantes`) مفهومتان لا مثاليتان |
| المصطلحات واتساقها | 8.5 | أسماء مبادرات ومشاريع بلا صيغة فرنسية رسمية؛ مدخلا `mushaqar` و`najm-park` |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 9 | — |
