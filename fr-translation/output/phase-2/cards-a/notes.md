# ملاحظات المترجم: phase-2 / cards-a (بطاقات المعالم 1–30)

المصدر: الحقلان `title` و`summary` العربيان من frontmatter في `src/content/attractions/*.md`، أول 30 ملفاً بالترتيب الأبجدي لاسم الملف (`abdulrazaq-museum` … `king-abdullah-park`). 60 مفتاحاً (`<slug>.title` و`<slug>.summary`).

## قرارات عامة
- **العنوان** = مدخل المسرد حرفياً بلا أداة تعريف وبحرف أول كبير (`le musée d'Al-Ahsa` ← `Musée d’Al-Ahsa`)، ولا گلوس فيه (حكم 12). استثناء واحد بأمر الموجز: `jawatha-park` ← `Parc touristique de Jawatha` (المقترح المُقرّ في glossary-proposals، والمسرد ما زال `le parc Jawatha`).
- **الفاصلة العليا:** `’` في كل إدغام فرنسي؛ ورمز العين في الأعلام يبقى ASCII كما يكتبه الموقع والمسرد (`Bayt Al-Bay'ah`، `Al-Shu'bah`، `Al-Na'athil`).
- **الهجري:** كامل في كل ملخص يذكره (`1203 de l’hégire (1788)`، `IXe siècle de l’hégire`) بلا تحويل ليس في الأصل (STYLE §4 و§8.14). `bubakr-ribat` يذكر 1280هـ وحدها فبقيت بلا ميلادي (الألمانية أضافت «um 1863»؛ لم أتبعها).
- **«المملكة»** ← `le royaume` بحرف صغير؛ **«الخليج»** مجرداً ← `le golfe Arabique` (سابقة home في tm).
- **«تراثي»:** سوق ← `traditionnel` (المسرد `cat-market`)؛ قرية ← `patrimonial` (المسرد `ardh-alhadarat`)؛ متحف ← `du patrimoine` (المسرد `khalifa-museum`)؛ مسجد ← `patrimoniale`؛ بيت فخار ← `atelier de poterie traditionnel` (گلوس المسرد).
- **«رحلات برية»** ← `sorties dans le désert` في الموضعين (arbaa، delfoon-lake).
- **«أمانة الأحساء»** ← `la municipalité d’Al-Ahsa` (من مدخل `municipality-fort`).
- `jabal-al-qarah`: العنوان والملخص من الذاكرة tm حرفياً.
- لا قيصرية صباحاً ولا مواعيد في هذه الملخصات، فلا تنبيه جمعة ولا `hoursNotice`.

## الطول مقابل `summary_de`
تجاوزت الألمانية في معظم البطاقات بما بين 2 و15 %، وهو فرق الفرنسية الطبيعي (STYLE §7). اختُصرت البطاقات التي تجاوزت ~20 % ما أمكن بلا إسقاط واقعة. ما بقي فوق ذلك ومبرره:
| slug | fr | de | المبرر |
|---|---|---|---|
| ameeriah | 150 | 119 | الألمانية أسقطت التاريخ الهجري 1356؛ الفرنسية تحمله كاملاً (§8.14) |
| asfar | 125 | 96 | دعوى الحجم بصيغة المسرد الملزمة `l’une des plus grandes étendues d’eau de la région du golfe Arabique` (70 محرفاً وحدها) |
| jabri-mosque | 133 | 104 | الألمانية حوّلت إلى «15. Jahrhundert»؛ الفرنسية تحفظ `IXe siècle de l’hégire` كالأصل |
| jalaniyah | 109 | 97 | أسماء الأعلام (Uyunides، Al-Battaliyah مرتين) |
| king-abdullah-park | 77 | 66 | ملخص قصير؛ لا حشو فيه |
| ardh-alhadarat | 125 | 109 | `village patrimonial` و`exposition` كلاهما في الأصل |

## (أ) مواضع استشارة الإنجليزية
- `abdulrazaq-museum`: «المناهج الدراسية» ← `programmes scolaires` (curricula في الإنجليزية).
- `ameeriah`: «مدرسة حكومية نظامية» ← `école publique régulière` (formal government school؛ والألمانية reguläre).
- `kanzan-park`: «تزلج جبلي» ← `luge de montagne` (الإنجليزية mountain slides؛ اللعبة مزلقة على المنحدر لا تزلج على الثلج). مرجّح.
- `jalaniyah` / `jabri-mosque`: «الدولة العيونية» و«دولة الجبور» ← اسما الأسرتين بالفرنسية (Uyunid / Jabrid في الإنجليزية).

## (ب) تعارضات عربي/إنجليزي (العربية حاكمة)
- `ahsa-house-museum`: الإنجليزية «'Naathel'» والألمانية «„Naathel“»؛ العربية «النعاثل» بالتعريف، والمسرد يكتب الحي `Al-Na'athil` ← استعملت `« Al-Na'athil »`. والإنجليزية «an old Hasawi house» ← الأصل «بيت أحسائي» ← `maison d’Al-Ahsa` (قرار المالك).
- `jabri-mosque`: الإنجليزية «since the fifteenth century» (ميلادي)، والعربية «منذ القرن التاسع الهجري» ← اتبعت العربية.
- `dibs`: الإنجليزية «Al-Fatih Mosque»؛ الملخص العربي لا يذكر «الدبس» إطلاقاً (الألمانية أضافته). لم أُضفه.
- `dhafar-museum`: العنوان العربي «متحف صالح **عبد اللطيف** الظفر»، والمسرد والإنجليزية `Saleh Al-Dhafar` بلا اسم الأب. اتبعت المسرد (ملزم). **يحتاج حكماً:** هل يدخل «Abdullatif» في العنوان الفرنسي؟
- `kanzan-park`: العنوان العربي «منتزه **جبل** كنزان (الشعبة)»، والمسرد `le parc d'aventure Kanzan (Al-Shu'bah)` يُسقط «جبل» ويضيف «aventure» من الإنجليزية (Adventure). اتبعت المسرد. **يحتاج حكماً.**
- `duqat-algharash`: الإنجليزية «Dougha Al-Gharash Pottery»؛ المسرد `Dougha Al-Gharash` بلا حشو. اتبعت المسرد.
- `al-uqair`: الإنجليزية تضيف «Saudi Arabia’s» و«Arabian»؛ العربية «شرق المملكة» و«الخليج» ← `l’est du royaume`، `le golfe Arabique`.
## (ج) ما يبدو خطأً أو التباساً في الأصل العربي (لم يُصحَّح)
- `ameeriah`: «ومبناها التاريخي اليوم **بيت للثقافة**» نكرة، والمسرد يقول إن اسمها الحالي «بيت الثقافة» علماً (`la Maison de la culture`). نقلت النكرة `une maison de la culture`. إن كان علماً فالأصل يحتاج تعريفاً.
- `ahsa-house-museum`: «أسسه سليمان الماجد» ضمير يحتمل البيت أو المتحف؛ ربطته بالمتحف (`Le musée « Al-Na'athil », fondé par…`) كما فهمته الإنجليزية والألمانية.
- `bubakr-ribat`: الملخص يبدأ بتكرار العنوان «رباط آل أبي بكر الملا:»؛ نُقل كما هو.
- `arbaa`: «هضاب مخروطية»: الهضبة في الأصل اللغوي مسطّحة القمة؛ نقلتها `collines coniques` (الإنجليزية hills).
- `hubaish`: «في الرفعة الجنوبية» بلا «حي»، و`women-souq` «حي الرفعة الجنوبية»: نقلت كلاً كما ورد (`à Al-Rifaa Sud` / `le quartier Al-Rifaa Sud`).

## (د) glossary-requests (أعلام ومصطلحات بلا مدخل)
| العربي | المستعمل مؤقتاً | المصدر | الثقة |
|---|---|---|---|
| النعاثل (اسم المتحف) | « Al-Na'athil » | مدخل `naathil` (الحي) | مرجّح |
| سليمان الماجد | Sulaiman Al-Majed | summary_en | مرجّح |
| الرفعة الجنوبية | Al-Rifaa Sud / le quartier Al-Rifaa Sud | قياساً على `rifaa-north` | مرجّح |
| عبدالعزيز العلجي | le cheikh Abdulaziz Al-Alji | summary_en | مرجّح |
| مسجد الفاتح | la mosquée Al-Fatih | summary_en | مرجّح |
| دولة الجبور | les Jabrides | الاسم الفرنسي المستعمل في التأريخ للأسرة | مرجّح |
| الدولة العيونية | les Uyunides | الاسم الفرنسي المستعمل في التأريخ للأسرة | مرجّح |
| معركة كنزان | la bataille de Kanzan | summary_en | مرجّح |
| قاضي (الأحساء) | le cadi | المقابل الفرنسي المعجمي (Larousse) | مؤكد |
| وقف علمي | une fondation pieuse vouée au savoir | گلوس مدخل `bubakr-ribat` | مرجّح |
| طلبة العلم | les étudiants en sciences religieuses | گلوس مدخل `bubakr-ribat` | مرجّح |
| تزلج جبلي | luge de montagne | تفسير؛ انظر (أ) | غير مؤكد |
| مدرسة نظامية | école publique régulière | انظر (أ) | مرجّح |
| بيت للثقافة | une maison de la culture | انظر (ج) | مرجّح |
| الكشفية (مجموعة) | collection consacrée au scoutisme | معجمي | مؤكد |

## (هـ) صور
لا نص بديل في هذه الدفعة.
