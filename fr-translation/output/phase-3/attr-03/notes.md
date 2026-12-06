# ملاحظات المترجم — attr-03 (phase-3)

المصدر: `ar.json` (10 معالم، 87 مفتاحاً). الترجمة من العربية مباشرة؛ `fr.json` مطبَّع بـ`normalizeFr` (U+00A0 قبل : ; ? وداخل « »، و’).
الفحص: المفاتيح 87/87 بالترتيب نفسه، لا قيمة فارغة ولا حرف عربي ولا `—` ولا U+202F ولا ماركداون ولا رابط؛ الإجابتان 45 كلمة (عدّ `\s+`)؛ الأوصاف العشرة 120–158 وكل جملة منها جزء حرفي من الإجابة أو من `summary_fr`/المتن الفرنسي؛ أرقام الأسئلة (8، 23، 50، 10) واردة في البطاقة. `node tools/fr-typo.mjs lint phase-3`: صفر خطأ صفر تنبيه (الأداة تعامل مجلد الدفعة صفحةً واحدة). فحص الصفحة مجمَّعة: تنبيه واحد في ahsa-museum (أقواس 4 > 3، كلها التاريخ الهجري المفروض و«fermé…» في البطاقة، موزعة على أربعة حقول).

## قرارات بنيوية
- **المتن نص خام:** أُسقطت روابط `dar-alturath::body.p03` الثلاثة وبقيت أسماء المتاحف بصيغها في المسرد، وأُسقط `**` في كل المتون.
- **الگلوس عند أول ورود في متن كل صفحة:** majlis (salon de réception)، dallah (cafetière arabe)، Jabal Al-Qarah «ou montagne Al-Qarah» (duqat، ardh)، Dar Al-Turath «ou Maison du patrimoine»، « Terre des civilisations » (en arabe, Ardh Al-Hadarat)، Dougha Al-Gharash «atelier de poterie traditionnel…». خارج العلم «الدوغة» ← `l’atelier` (ملاحظة مدخل dougha).
- **البطاقة:** «الفترة المسائية» ← `En soirée`؛ «بالاتصال المسبق» ← `sur appel préalable`؛ «بالحجز والاتصال المسبق» ← `sur réservation et appel préalable`؛ «بالاتصال والتنسيق المسبق» ← `sur appel et rendez-vous préalables`؛ «مجاني» ← `Gratuit`، «الدخول مجاني» ← `Entrée gratuite`؛ «مغلق مؤقتاً» ← `Fermé temporairement`؛ «للفرد» ← `par personne`. فاصل `|` في مواعيد دوغة الغراش أُبقي كالأصل. «12:00 ظهراً» ← `12 h`. صيغ ardh المكررة من ذاكرة الترجمة حرفياً (`Tous les jours, 8 h – 23 h (horaires pouvant être prolongés…)` و`faq.0.a`).
- **التسميات العلوية (kicker):** متحف خاص ← `Musée privé`؛ معلم تاريخي ← `Site historique`؛ حرفة تراثية ← `Artisanat traditionnel`؛ قرية تراثية ← `Village patrimonial`. صيغة واحدة في كل معالم الدفعة.
- **الهجري:** أول ورود في كل حقل `1356 de l’hégire (1937)`، والثاني في الحقل نفسه `1360 H (1941)` (مدخل hijra).
- **العملة:** البطاقة والإجابة والأسئلة بـ`SAR`؛ لا ذكر للريال في أي متن من الدفعة فلا اسم كامل.
- **القيصرية:** ذُكرت وصفاً (khalifa، ameeriah، dar-alturath) لا اقتراح زيارة صباحية، فلا تنبيه جمعة.
- **«المتحف الحكومي»** ← `musée public` (نظير مدخل ameeriah «école publique»)؛ «ركن/أركان» ← `espace(s)` (نظير summary_fr لمتحف الناجم)؛ «المناهج» ← `manuels scolaires` (نظير summary_fr؛ انظر الغموض).
- **«غرفة العروس»** ← `chambre nuptiale` (نظير summary_fr)، و«بملابسها وحليّها» ← `avec les vêtements et les bijoux de la mariée`.
- **«بقالة قديمة»** ← `une vieille épicerie` (لا `ancienne épicerie` = بقالة سابقة، STYLE §9.4).

## حذف يفرضه حد مقيس (§9.15)
- `ahsa-museum::fm.answer` (45 كلمة): الترجمة الكاملة للإجابة العربية نحو 57 كلمة. أُسقط الاسم الكامل «للآثار والتراث الشعبي» (باقٍ في المتن)، و«قطعاً أثرية وتراثية» ← `Ses collections`، و«حضارات» قبل دلمون والجرهاء، و«في تسلسل زمني» (تحمله `vont de … aux`)، و«على المعالم» (`Idéal pour commencer votre tournée`). سابقة: answer_en أسقط «نقطة الانطلاق» كلها.
- `ardh-alhadarat::fm.answer` (45 كلمة): أُسقط «مدينة» (`à Al-Omran`؛ «la ville d’Al-Omran» في السؤال 3 والمنطقة) و«وتتكامل معها تجربة زيارة الجبل وكهوفه بمسارات ومرافق ومطلّات» (نحو 11 كلمة؛ باقية في `body.p01`). الاسم بين « » (حكم 6) يكلّف 2 كلمة.
- الأوصاف (120–158 نقطة ترميز، جمل حرفية من المصدر):
  - abdulrazaq (153): جملة الملخص + `Le musée expose des objets du patrimoine populaire local` (أُسقطت «aussi» من المتن والوصف معاً لبلوغ الحد؛ «إلى جانب ركن التعليم» باقية في المتن).
  - ahsa-house-museum (138): جملة `summary_fr` كاملة (تضيف المؤسس وتسقط «تتوزع أركانه… طحنها»)؛ الوصف العربي بالفرنسية فوق 200.
  - dhafar (157): جزء المتن ينتهي قبل «نوادر موزعة على أقسام الضيافة والقهوة».
  - khalifa (155): `summary_fr` وحده 176؛ جزؤه الأول + جزء المتن «Au nord d’Al-Mubarraz…»، وأُسقط «بمعروضات تراثية تغطي مهن الأحساء وحياتها القديمة».
  - najim (141): جملة المتن الأولى بعد قسمتها جملتين؛ أُسقط «400 متر مربع» و«ستة وعشرين ركناً» (الجملة الكاملة 225+).
  - dar-alturath (136): `summary_fr` وحده؛ أُسقطت «والمبنى نفسه… جزء من المعرض» (المجموع 238).
  - ameeriah (153): جزء `summary_fr` + جملة المتن؛ أُسقط «ومبناها التاريخي اليوم بيت للثقافة» (`summary_fr` وحده 162).
  - duqat (123): جزء `summary_fr` بدل جملة المتن الأولى (نحو 230 بالفرنسية).
  - ardh (153): الموقع + المواعيد، وأُسقط السعر (سابقة description_en).
  - ahsa-museum (124): الجملة الأولى من الإجابة، تطابق الوصف العربي.

## (أ) مواضع استشارة الإنجليزية
- «قسم للترميم» ← `un service de restauration des collections` («service de restauration» وحدها تُقرأ مطعماً؛ الإنجليزية conservation section).
- «عمق الواحة» ← `la profondeur historique de l’oasis` (الإنجليزية «depth» لم تحسم؛ «historique» زيادة للإفهام — للمراجع حذفها إن رآها إضافة).
- «الصياغة» ← `orfèvre` (الإنجليزية jewellery-making).
- «هضبة» ← `plateau` (الإنجليزية rise).

## (ب) تعارضات عربي/إنجليزي (العربية حاكمة)
- dhafar: المتن العربي «صالح بن عبداللطيف الظفر» والمسرد يلزم `Saleh Abdullatif Al-Dhafar` بلا bin (اتبعت المسرد).
- ahsa-house-museum: «سليمان بن محمد الماجد» ← `Sulaiman bin Mohammed Al-Majed` (العربية والإنجليزية متفقتان؛ summary_fr يختصره).
- ardh: الإنجليزية «visit-information card below» والعربية «بطاقة «معلومات الزيارة» أدناه» ← `ci-dessous` (عينة جبل القارة `ci-dessus`؛ يُتحقق من موضع البطاقة في القالب).

## (ج) ما يبدو خطأً أو التباساً في الأصل (لم يُصحَّح)
- khalifa: «أحد أبرز المتاحف الخاصة في الأحساء والمرخصة من هيئة المتاحف»: «المرخصة» تطابق «المتاحف» نحواً (أي من أبرز المتاحف المرخصة)، والإنجليزية تجعل الترخيص للمتحف نفسه. نُقل `agréé par la Commission des musées` وصفاً للمتحف.
- اسم الهيئة يختلف بين المعلمين: abdulrazaq «هيئة السياحة والتراث الوطني» وnajim «هيئة السياحة والتراث» (جهة واحدة على الأرجح)؛ نُقل كلٌّ كما هو.
- dar-alturath: «يعود بعضها لأكثر من ثلاثمائة عام» لا يُعرف أيعود إلى الأسلحة وحدها أم إلى كل المعروضات؛ نُقل ملتبساً (`dont certains`).
- ameeriah: المواعيد «مغلق مؤقتاً» والرسوم «مجاني» معاً في البطاقة.
- ahsa-museum: kicker «معلم تاريخي» لمتحف (فئته museum) — نُقل `Site historique` كما هو.
- «المناهج» = curricula في الأصل، و`summary_fr` المعتمد اختار `manuels scolaires`؛ رقمنة «150 منهجاً» نُقلت `150 manuels` للاتساق. إن أُريد `programmes scolaires` فيُعدَّل الملخص والمتن معاً.
- dhafar: رسم «عبد اللطيف» في العنوان و«عبداللطيف» في المتن.

## (د) glossary-requests
| العربي | المستعمل | المصدر | الثقة |
|---|---|---|---|
| دلمون | Dilmun | الاسم المستقر في الأدبيات الأثرية الفرنسية | مرجّح |
| الجرهاء | Gerrha | الاسم الكلاسيكي المستقر بالفرنسية | مرجّح |
| العصور الحجرية | l’âge de pierre | المصطلح الفرنسي الشائع (مفرداً) | مرجّح |
| الدولتان السعوديتان الأولى والثانية | les premier et deuxième États saoudiens / les deux États saoudiens | امتداد مدخل first-saudi-state | مرجّح |
| العصور الإسلامية | les époques islamiques | قاعدة | مرجّح |
| هيئة السياحة والتراث الوطني | la Commission du tourisme et du patrimoine national | ترجمة بالقاعدة؛ لم يُفتح اسم فرنسي رسمي | غير مؤكد |
| هيئة المتاحف | la Commission des musées | ترجمة بالقاعدة | مرجّح |
| وزارة الثقافة | le ministère de la Culture | عرف أسماء الوزارات الفرنسي | مرجّح |
| أرامكو | Aramco | الاسم اللاتيني للشركة | مؤكد |
| الديوانية | la diwaniya (salle de réunion) | قاعدة الدخيل + گلوس | مرجّح |
| دلال (جمع دلة) | les dallahs | جمع فرنسي بـs (المسرد لا يذكر الجمع) | مرجّح |
| حي الشروفية | le quartier Al-Shurufiyah | من الرسم العربي بقاعدة Al- (body_en «Shurufiyah») | مرجّح |
| هضبة أم الخبيصي | le plateau d’Umm Al-Khubaisi | من الرسم العربي (body_en «Umm Al-Khubaisi») | مرجّح |
| الهفوف القديمة | la vieille ville d’Al-Hofuf | قاعدة | مرجّح |
| سليمان بن محمد الماجد | Sulaiman bin Mohammed Al-Majed | summary_fr + body_en | مرجّح |
| حسين علي الخليفة | Hussain Ali Al-Khalifa | body_en، يوافق الرسم العربي | مرجّح |
| جعفر الخواهر | Jafar Al-Khawaher | body_en، يوافق الرسم العربي (بلا علامة العين) | مرجّح |
| المتحف الكشفي / الحركة الكشفية | le musée du scoutisme / le mouvement scout | مصطلح فرنسي عام | مؤكد |
| بطاقة «معلومات الزيارة» | la fiche « Informations de visite » | اجتهاد؛ يطابَق مع `det.visitInfo` الفرنسية في التكامل | غير مؤكد |
| التسميات العلوية الأربع | Musée privé / Site historique / Artisanat traditionnel / Village patrimonial | قاعدة | مرجّح |
| الشعبة | Al-Shu’bah (بـ’ لا ASCII) | مدخل shubah يذكر ASCII، وfr-typo يطبّعها ’ | للحسم |

## (هـ) صور بنص عربي مدموج
لا نص بديل في الدفعة.
