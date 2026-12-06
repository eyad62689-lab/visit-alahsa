# attr-02 — ملاحظات المترجم (عربي ← فرنسي)

المعالم: 8 · المفاتيح: 88 (مطابقة لـ`ar.json` عدداً وترتيباً، بلا قيمة فارغة ولا حرف عربي). الطباعة مطبَّعة بـ`normalizeFr` من `tools/fr-typo.mjs`، و`node tools/fr-typo.mjs lint phase-3` صفر خطأ وصفر تنبيه.

**قصر الملك عبدالعزيز بالعقير:** لا يرد في الأصل العربي للدفعة (بحث حرفي عن «قصر الملك»: صفر)، ولا في الفرنسية. مسجد ميناء العقير يذكر «عهد الملك عبدالعزيز» زمناً لإنشاء مرافق الميناء، لا القصرَ المحذوف.

## (أ) مواضع استُشيرت فيها الإنجليزية
1. `muhairis::body.p01` «مواسم الأحساء»: الإنجليزية «festival seasons» ← `les saisons festives d’Al-Ahsa`. إن كان المقصود علامة «موسم الأحساء» الرسمية فتُعدَّل (غير مؤكد).
2. `qasr-ibrahim::body.p02` «وأسقفٌ من جذوع النخل والشندل (…) والحجارة»: هل الحجارة من مواد الأسقف أم البناء عامة؟ الإنجليزية تعطفها على الأسقف أيضاً؛ تُرجمت كما في العربية (`des toits faits de troncs de palmier, de shandal (…) et de pierres`).
3. `baiah::body.p04` «الأول… والثاني»: طابقان؛ لم أحسم «الأرضي/العلوي» (الإنجليزية: ground floor / upper floor) وأبقيت `Le premier… Le second` كما في العربية.

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
1. `muhairis::body.p01`: العربية «الطين واللبن والحجارة»، والإنجليزية أسقطت «الطين» (mud brick and stone). تُرجمت الثلاثة: `terre crue, briques crues et pierres`.
2. `uqair-mosque::body.p01`: الإنجليزية تضيف في الختام «part of the full story the old port tells its visitors» وليست في العربية؛ لم تُنقل.
3. `qasr-ibrahim::body.p01`: الإنجليزية تضيف «Despite its name» وشرح المحراب؛ لم يُنقلا.

## (ج) ما أظنه خطأ أو التباساً في الأصل العربي (سُجّل ولم يُصلح)
1. **`uqair-castle::fm.practical`**: البند «الرسوم» قيمته «لا دخول إلى الداخل» (ليست رسوماً)، والبند «المواعيد» قيمته «متاح للزيارة الخارجية» (ليست مواعيد). تُرجما حرفياً: `Tarifs` / `Pas d’accès à l’intérieur` و`Horaires` / `Visite possible de l’extérieur`. يُقترح على المالك تسمية «الدخول» أو «حالة الزيارة».
2. **`qasr-ibrahim::body.p01`** «ليس قصراً بالمعنى المترف، بل حصن»: نفيٌ مبني على أن «قصر» = palais، والقارئ الفرنسي يرى «Qasr Ibrahim, ou fort Ibrahim» (الگلوس الملزم) فلا يعرف أن qasr تعني palais. تُرجم بأمانة (`Il ne s’agit pas d’un palais au sens fastueux du terme`) بلا إضافة شرح لكلمة qasr؛ يُعرض: هل يُضاف `(qasr signifie « palais »)`؟
3. **مكوّن العقير الحربي بلفظين:** صفحة القلعة «القلعة» (`la forteresse`)، وصفحتا المسجد والعقير «الحصن» (`le fort`) للمبنى نفسه على الأرجح. نُقل كلٌّ كما ورد؛ يُوحَّد إن قرّر المالك.
4. **`baiah::body.p02`** «ومن أهم معالمها»: الضمير يحتمل الأحساء أو الدولة السعودية. أبقيت الالتباس (`l’un de ses sites…` بعد `l’État saoudien moderne`)، وهو ما فهمته الإنجليزية (الدولة).
5. **`khuzam::body.p01`** «واسمه من «الزمام»»: الاسم «خزام» والاشتقاق المذكور «الزمام»؛ نُقل كما ورد (`Son nom vient du « zimam »`) دون حكم.
6. **`baiah::body.p05`** «المصدر:» بالمفرد لمصدرين ← `Sources :` (توطين نحوي لا تغيير واقعة). عنوانا المقالتين بالعربية «بيت البيعة» نُقحرا `« Bayt Al-Bay’ah »` (لا حرف عربي في الصفحة)، والرابطان حُذفا (متن خام، سابقة `body.p10` في جبل القارة).

## (د) طلبات المسرد (glossary-requests)
| العربية | الصيغة المستعملة | الثقة | المصدر/الحجة |
|---|---|---|---|
| هيئة التراث | `la Commission du patrimoine` | غير مؤكد | ترجمة الاسم الإنجليزي الرسمي «Heritage Commission»؛ لا صيغة فرنسية رسمية مفتوحة |
| وكالة الآثار والمتاحف | `l’Agence des antiquités et des musées` | غير مؤكد | ترجمة بالقاعدة من الإنجليزية «Saudi Agency for Antiquities and Museums» (الجهة لم تعد قائمة بهذا الاسم) |
| الهيئة الملكية للجبيل وينبع | `la Commission royale de Jubail et Yanbu` | مرجّح | الاسم الإنجليزي «Royal Commission for Jubail and Yanbu»؛ Jubail وYanbu بلا أداة كما يكتبهما الإعلام الفرنسي |
| برنامج إعمار المساجد التاريخية | `le programme de restauration des mosquées historiques` (والفعل `réhabilitée` تجنباً للتكرار) | غير مؤكد | المسرد فيه «مشروع المساجد التاريخية» (`le projet des mosquées historiques`) فقط؛ هذا «برنامج إعمار» |
| بروتوكول العقير | `le protocole d’Al-Uqair` | مرجّح | الأدبيات الفرنسية «protocole d’Uqair»؛ العلم بصيغة المسرد `Al-Uqair` مع الإدغام |
| نجد | `le Najd` (`du Najd`) | مرجّح | قاعدة النقل (لا «Nejd/Nedjed» القديمة)؛ مذكّر بأداة كما في الفرنسية |
| علي باشا (حملة) | `l’expédition d’Ali Pacha` | مرجّح | «pacha» الصيغة الفرنسية المستقرة للقب (Larousse) |
| الإمام سعود بن عبدالعزيز | `l’imam Saud bin Abdulaziz` | مرجّح | على نسق المسرد (`le roi Abdulaziz`، و`bin` لا `ben`)؛ البديل الفرنسي المستقر «Saoud» مرفوض بقاعدة الأعلام المحلية — للمدير |
| الإمام (لقباً) | `l’imam` بحرف صغير | مؤكد | Larousse |
| الشيخ عبدالرحمن بن عمر بن محمد الملا | `le cheikh Abdulrahman bin Omar bin Muhammad Al-Mulla` | مرجّح | رسم الإنجليزية في `body_en` + `cheikh` من المسرد |
| عبداللطيف بن عبدالرحمن الملا | `Abdullatif bin Abdulrahman Al-Mulla` | مرجّح | رسم `body_en` |
| آل الملا (أسرة) | `la famille Al-Mulla` | مرجّح | `summary_fr` المعتمد |
| فقيه (الأسرة) | `jurisconsulte` | مرجّح | Larousse؛ بلا گلوس |
| جمادى الأولى | `joumada al-oula` (بحرف صغير كـ`ramadan` في العينة) | غير مؤكد | الويكيبيديا الفرنسية تكتب «Joumada al oula»؛ يُثبَّت شكل واحد لأسماء الشهور الهجرية |
| اليوم الوطني | `la fête nationale` | مرجّح | الصيغة الفرنسية العامة؛ البديل `la Journée nationale saoudienne` |
| الشندل | `le shandal` + شرح الأصل نفسه بين قوسين | مرجّح | نقحرة بقاعدة الموقع (`sh` لا `ch`)؛ الإنجليزية «chandal» |
| المحراب | `le mihrab` بلا گلوس | مؤكد | Larousse (لفظ فرنسي قائم) |
| المئذنة | `le minaret` | مؤكد | Larousse |
| الخان | `le khan (caravansérail)` عند أول ورود في متن القلعة؛ `le khan` بعده وفي الإجابة | مرجّح | Larousse «khan»؛ الگلوس بحكم 12 في المتن وحده |
| مبنى الإمارة | `le bâtiment de l’émirat` (المتن)، `siège de l’émirat` (الإجابة) | غير مؤكد | «émirat» وحده يُقرأ إقليماً؛ المقصود مقرّ الإمارة الإدارية |
| الجمارك (مبنى) | `la douane` | مؤكد | — |
| مجلس (قاعة) | `un majlis (salle de réception)` | مرجّح | Larousse لا يدرجه؛ گلوس عند أول ورود |
| البادية (شؤون) | `les affaires des Bédouins` | مرجّح | — |
| الزمام | `« zimam »، la longe avec laquelle on mène les chameaux` | مرجّح | نقحرة + شرح الأصل نفسه |
| حصن مراقبة وحراسة | `un petit fort de guet et de garde` | مرجّح | امتداد لمدخل `watch-fort` (`un fort de guet`) |
| خندق مائي دفاعي | `des douves défensives` | مؤكد | douves = خندق مائي |
| حي المزروعية | `le quartier Al-Mazrouiyah` | مرجّح | المسرد (`mazrouiyah`) + اسم الجنس |
| ميناء الدمام | `le port de Dammam` | مؤكد | المسرد (`dammam`) |
| ساحل الخليج | `la côte du golfe Arabique` | مؤكد | المسرد (`arabian-gulf`)؛ «الخليج» المجرد نُقل `golfe Arabique` أو `la région du golfe Arabique` (معنى الإقليم في عمارة قصر إبراهيم) |

## (هـ) حذف أو تكثيف فرضه الحدّ المقيس (الإجابة 35–45 كلمة بعدّ `\s+`، الوصف 120–158)
| الحقل | القياس | ما سقط أو كُثّف (وهو باقٍ في المتن أو البطاقة) |
|---|---|---|
| `qasr-ibrahim::fm.answer` | 45 كلمة | تعداد بلا أدوات، والجملتان «الجدران/الأسقف» و«اليونسكو» اسميتان؛ «الدخول مجاني» ← `Gratuit` |
| `qasr-ibrahim::fm.description` | 141 | لا حذف (جمل الوصف العربي الثلاث) |
| `khuzam::fm.description` | 121 | = `summary_fr` حرفياً؛ سقطت الجملة الثانية (السور 70×80 والأبراج الستة) لأن الجملتين معاً > 158 |
| `sahood::fm.answer` | 44 | سقطت «حربية» (`forteresse` تكفي)، و«المسجل في قائمة اليونسكو للتراث العالمي عام 2018» ← `(UNESCO, 2018)` |
| `sahood::fm.description` | 157 | لا حذف بعد سقوط «حربية» |
| `muhairis::fm.description` | 158 | سقط «على أطراف المبرز» (في `area` والمتن) |
| `baiah::fm.description` | 142 | سقط «ومنذ ذلك الحين يحتفل الأحسائيون فيه باليوم الوطني» (سابقة `description_en`) |
| `al-uqair::fm.answer` | 45 | «رست عنده المراكب محمّلةً» ← `par bateau`؛ «بزرقة الخليج الصافية» ← `mer d’un bleu limpide`؛ «بقايا المباني الطينية» ← `vestiges en terre crue`؛ صورة «تحرسه» ← `s’y côtoient`؛ «موقع عام مفتوح بلا رسوم» ← `Accès public libre et gratuit` |
| `al-uqair::fm.description` | 147 | سقطت جملة «موقع عام مفتوح بلا رسوم دخول» (في البطاقة)؛ الجملتان معاً > 158 |
| `uqair-castle::fm.answer` | 45 | سقطت «وبوابة نجد إلى البحر قديماً» و«بحري»؛ «قد تكون بعض أجزائه مغلقة» ← `parties pouvant être fermées` |
| `uqair-castle::fm.description` | 155 | سقطت «يشهد الموقع أعمال ترميم» (> 158 معها) |
| `uqair-mosque::fm.description` | 153 | سقط «إلى جانب الحصن والخان ومبنى الإمارة والجمارك» |

## قرارات أخرى
- **گلوس Qasr Ibrahim** (`ou fort Ibrahim`) في صفحته وحدها؛ لم يُكرَّر حين يُذكر عرَضاً في متن بيت البيعة (`à quelques pas du Qasr Ibrahim`) تجنباً لتعداد ملتبس. يُراجَع إن كان الگلوس مطلوباً في كل صفحة.
- **«في قلب الهفوف»** ثلاث مرات في الأصل: `au cœur d’Al-Hofuf` في الإجابة والوصف (الوصف مقتطع منها)، و`Au centre d’Al-Hofuf` في المتن (حدّ العبارة المقيّدة 1).
- **التاريخ الهجري كاملاً** في كل حقل (`1220 de l’hégire (1805)`، `fin du XIIe siècle de l’hégire`).
- **المواعيد** بنظام 24 ساعة: «4:00 م – 11:30 م» ← `16 h – 23 h 30`؛ «الجمعة 1–5 م» ← `vendredi, 13 h – 17 h`. الفاصل ` · ` محفوظ من الأصل (حكم 7).
- **«مجاني» / «الدخول مجاني»** ← `Gratuit` / `Entrée gratuite` بحسب الأصل؛ تسميتا «الوضع الحالي» و«حالة الموقع» ← `Situation actuelle` و`État du site` (لفظان عربيان مختلفان).
- **«معلم تاريخي» / «موقع ديني»** ← `Site historique` / `Site religieux` (حكم 5: «معلم» = site).
