# dining-b — ملاحظات المترجم

16 مفتاحاً (متون صفحات المطاعم المنفردة)، نص خام بلا روابط ولا تشديد، والفقرات بسطر فارغ كما في الأصل (عدد الفقرات مطابق في كل مفتاح). طُبِّعت الطباعة بـ`normalizeFr` من `tools/fr-typo.mjs`، و`lint phase-3` بلا خطأ ولا تنبيه في هذه الدفعة.

## قرارات موحَّدة داخل الدفعة
- فرع ← `succursale`؛ «موقع» (أكثر من موقع) ← `adresse`. حساب/حسابات ← `profil(s)`، والحساب الرسمي ← `profil officiel` (STYLE §8.15)؛ وحده «حساباً على إنستغرام» (Dot) ← `compte Instagram` لأنه وصف للمشروع لا للحساب الرسمي.
- «يعرّف نفسه بـ…» ← `se présente par …` في كل الصفحات. «شعاره» ← `sa devise`.
- «حلى» ← `douceurs`، «حلويات» ← `desserts`.
- «من هذه القائمة» ← `qui figure(nt) dans cette liste`.
- «تراثي» ← `traditionnel` (rulings §5)؛ «التاريخي» ← `historique`. «الهفوف القديمة» ← `la vieille ville d’Al-Hofuf`. تجنّبت `ancien(ne)` قبل الاسم (STYLE §9.4) فكُتب `vieux quartiers`، `vieille maison`، `vieille forteresse`.
- أسماء المنشآت بصيغة `fr_known`/المسرد بلا تنصيص: Soulaf Coffee، Al Hawy، Baithana، Sinyar، 7st. Speciality Coffee، Greasy Fingers، Bait Al-Koot، Lava، Ammo، Dar Huwaija، Al-Sayed Café، Sharq Restaurant (بأداة `le` كما في TM)، Code، Ratio / Ratio Al-Koot، Baking Up، Dot / Dot Bakery & Café، Khunaina، Raslan، Al-Koot Heritage Hotel.
- گلوس أول ورود في كل متن: `Qasr Ibrahim, ou fort Ibrahim` (في baithana بقوسين لأن العلم داخل اقتباس)، `bisht (manteau d’apparat traditionnel)`، `harees (blé et viande longuement mijotés)`، `riz Hasawi (riz local cultivé à Al-Ahsa)`، `majboos Hasawi (riz épicé à la viande)`، `majlis` (گلوسه مدمج: «ces salons où l’on se réunit et où l’on reçoit» يغطي الديوانيات والمجالس معاً لإبقاء الأقواس ≤ 3، فقد نبّه الفاحص على 6).

## الحساوي (rulings §8)
- `sharq-alqaisariah`: «المطبخ الحساوي» ← `la cuisine d’Al-Ahsa` (المسرد `ahsa-cuisine`؛ «الحساوي» هنا ليس علماً مستثنى). **علّة مصدر:** الأصل يكتب «الحساوي» حيث قرار المالك «الأحسائي».
- «الرز الحساوي» ← `riz Hasawi` و«المجبوس الحساوي» ← `majboos Hasawi` بصيغة المسرد (`hasawi-rice`، `majboos`) و`fr_known`. **للمدير:** «المجبوس الحساوي» في المسرد لكنه ليس في قائمة المستثنيات في CLAUDE.md ولا في تعداد rulings §8؛ إن كان المقصود قصر `Hasawi` على قائمة المالك فالصيغة تصير `majboos d’Al-Ahsa`.

## مصطلحات وأعلام خارج المسرد (طلبات)
| العربي | المستعمَل | الثقة | المصدر |
|---|---|---|---|
| طريق الملك عبدالله | `la route Roi-Abdullah` | غير مؤكد | قياساً على `king-abdullah-park` (Roi-Abdullah) |
| جامعة الملك فيصل | `l’université Roi-Faisal` | غير مؤكد | القياس نفسه؛ Faisal بالرسم المحلي لا Fayçal (قاعدة النقل) |
| شارع الأمير نواف | `la rue Prince-Nawaf` | غير مؤكد | القياس نفسه؛ نقحرة من العربية (الإنجليزية Nawwaf) |
| طريق عين نجم | `la route Ain Najm` | مرجّح | نواة `najm-park` |
| حي الغسانية (المبرز) | `le quartier Al-Ghassaniyah` | مرجّح | النظير الإنجليزي ونمط المسرد |
| حي السلام / منطقة الحزام الذهبي | `le quartier Al-Salam` / `le secteur de la Ceinture dorée` | غير مؤكد | ترجمة الاسم الجنسي «الحزام الذهبي» |
| المزروع الثاني | `Al-Mazrou’ 2` | غير مؤكد | العنوان المعلن؛ الأداة `Al-Mazrou'` في المسرد كُتبت بـ’ (rulings §5) |
| السمحانية / الدرعية / أبها / ذا فالي | `Al-Samhaniyah` / `Diriyah` / `Abha` / `The Valley` | مرجّح (Diriyah: صيغة Visit Saudi الشائعة؛ اليونسكو الفرنسية «Ad-Diriyah» للموقع الأثري لا للمدينة) | — |
| برج فخر | `la tour Fakhr` | مرجّح | نقحرة |
| الفوارس، الفريق الشمالي، الحلة | `Al-Fawaris`، `Al-Fareeq Al-Shamali`، `Al-Hillah` | مرجّح | نقحرة؛ النعاثل من المسرد `Al-Na’athil` |
| قلعة الكوت | `la vieille forteresse d’Al-Koot` | مرجّح | قياساً على `uqair-castle` (forteresse) |
| الهيئة العامة للسياحة والآثار | `la Commission générale du tourisme et des antiquités` | غير مؤكد | نقل الصيغة العربية كما وردت (rulings §5) |
| موسم شتاء السعودية | `la saison « Hiver saoudien »` | غير مؤكد | لم أتحقق من صيغة Visit Saudi الفرنسية |
| الشايب للاستشارات الهندسية | `le bureau de conseil en ingénierie […] Al-Shayeb` | غير مؤكد | الاسم منقحر من العربية، والنشاط مترجم |
| شالية بيذانه | `Bethanah Chalet` | مرجّح | الصيغة اللاتينية المستعملة في نظائر en/de/tr |
| لافا شوكليت | `Lava Chocolate` | مرجّح | النظير الإنجليزي (اسم لاتيني للعلامة) |
| ريوق شرق / العيش | `« Rayouq Sharq »` / `« Al-Aish »` | مرجّح / غير مؤكد | نقحرة من العربية |
| دكان الفن | `« Dukkan Al-Fann » (la boutique de l’art)` | غير مؤكد | نقحرة + شرح (rulings §6) |
| ريشيو الثقافي | `« Ratio culturel »` | مرجّح | ترجمة الوصف مع اسم العلامة |
| الكندية / العريش | `« Al-Kindiyah »` / `« Al-Areesh »` | غير مؤكد | الأصل بلا تشكيل؛ التشكيل من الإنجليزية al-kindiyyah |
| أسماء شارع 7 | `« Maqha Shari’ 7 | 7st »`، `« Shari’ 7 Al-Bait »`، `« Shari’ 7 Al-Kinnah »` | غير مؤكد | نقحرة الرسم العربي (الإنجليزية: 7st Al-Bait / 7st Al-Kinnah) |
| أطباق | `balilah`، `bajilla` (pois chiches et fèves bouillis)، `kleija (petits biscuits)`، `zalabia (beignets au sirop)`، `fatteh aux crevettes`، `boulettes de harees`، `jarrets au saleeq`، `gâteau aux dattes`، `balaleet` | مرجّح للنقحرة، غير مؤكد للگلوسات | الگلوسات من المعرفة العامة؛ `fatteh` و`saleeq` بلا گلوس لتجنّب تكاثر الأقواس (يقرّره المراجع) |
| كلمات مشروحة | `sulaf`/`sulafah`، `hawi`/`hawi al-bait`، `zawara`/`ziyara`، `huwaija`/`haja`، `Futoor Al Hawy`/`Mat’am Al Hawy`، `Qrisi Finqirz`/`Jrisi Finjirz`، `Kod`، `Amo` | غير مؤكد (النقحرة) | الرسم العربي؛ شروح المعنى من الأصل نفسه |
| أشخاص | `Al-Sayed Hassan Al-Hussein`، `Ali Al-Haji` | مرجّح | النظير الإنجليزي |
| شعارات مترجمة | « Une saveur matinale raffinée commence ici »، « Un voyage en mer dans chaque plat »، « Des saveurs différentes du monde entier »، « Restaurant Sinyar de produits de la mer »، « Restaurant et café Code »، « Dans le doute, Dot » | — | ترجمة الاقتباس العربي |

## مواضع الغموض
- `alsayed`: «وصاحبه السيد حسن الحسين» — «السيد» لقب (سيّد) أم جزء من الاسم؟ اتبعت الإنجليزية `Al-Sayed Hassan Al-Hussein` واسم المقهى يُرجّح أنه منه.
- `dar-huwaija`: «تصغير كلمة حاجة بالمعنى الدلالي لا اللغوي» نُقلت حرفياً `au sens sémantique et non linguistique`؛ المقصود أن التصغير في المعنى لا في الصيغة الصرفية (مرجّح).
- `greasy-fingers`: «وهو ما اعتمدناه هنا» يعود على الصيغة اللاتينية Greasy Fingers (لا على الرسم العربي بالقاف). الإنجليزية تقول «both forms here follow its own usage».
- `sharq-alqaisariah`: «فرعها الآخر في ذا فالي» — الإنجليزية تجعله «its other Al-Ahsa branch»؛ العربية لا تحدد المدينة، فلم أذكرها.
- `sharq-alqaisariah`: «موزات السليق» ← `jarrets au saleeq` (الموزة = الجارة/الكعب من الضأن عادة؛ لم أضف «agneau» لأن الأصل لا يقوله).
- `ratio-alkoot`: «يحاكي قلعة الكوت» ← `reprend le modèle de`؛ والإنجليزية تنسب التأريخ للعلامة («which the brand dates»)، والعربية تقرّره بلا إسناد، فاتبعت العربية.
- `7st`: «يكتب اسمه بالصيغتين معاً» نُقل الرسم العربي منقحراً لأن الحرف العربي ممنوع في القيم.

## تعارضات عربي/إنجليزي (العربية حاكمة، لم يُنقل الزائد)
- `soulaf`: الإنجليزية تزيد جملة عن رسم sulaf لا sawlaf، غير موجودة في العربية.
- `ammo`: العربية فيها فقرة العنوان (5616 طريق الملك عبدالله بالمزروع الثاني والجوار مع كود) غائبة عن الإنجليزية؛ نُقلت.
- `dar-huwaija`: الإنجليزية تزيد جملة المتجر الإلكتروني؛ غير موجودة في العربية.
- `7st`: الإنجليزية تزيد «within the walking circuit of the old town».
- `greasy-fingers`: الإنجليزية «ordinary modern building»؛ العربية «مبنى عادياً» بلا «حديث».
- `baking-up`: الإنجليزية تختم بشعار «where we can trEAT you butter» غير موجود في العربية؛ والعربية تذكر أن العلامة ليست أحسائية المنشأ وتوسّعها في المناطق، وليس في الإنجليزية.
- `koud`: الإنجليزية «Kod in Arabic»؛ العربية «كود» — نقحرتها `Kod`.
- `bait-alkoot`: الإنجليزية «Al-Shayeb Engineering Consultancy» اسماً؛ العربية «الشايب للاستشارات الهندسية» فنُقل النشاط مترجماً.

## أخطاء الأصل (تُسجَّل ولا تُصلح)
- `sharq-alqaisariah`: «المطبخ الحساوي» بدل «الأحسائي» (انظر أعلاه).
- `lava`: شرطة طويلة في الأصل العربي («لا فرعاً لهذا المطعم — وهو ما يفسّر»)؛ أُبدلت فاصلة في الفرنسية.
- `koud`: «مطعم و مقهى كود» بمسافة بعد الواو في الاقتباس (رسم الحساب كما يبدو؛ لا أثر له في الفرنسية).
- `alsayed`: «2013م» — اللاحقة «م» لا مقابل لها في الفرنسية فسقطت (لا تقويم آخر في الأصل).
