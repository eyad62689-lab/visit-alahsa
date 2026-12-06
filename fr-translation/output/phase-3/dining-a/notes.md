# dining-a — ملاحظات المترجم

178 مفتاحاً، بالترتيب نفسه. الفحص: المفاتيح والترتيب مطابقة، لا قيمة فارغة، لا حرف عربي، لا شرطة طويلة، لا ماركداون ولا روابط، النوائب محفوظة، و`node tools/fr-typo.mjs lint phase-3` يعطي 0 خطأ و0 تنبيه.

## (أ) مواضع استشرت فيها الإنجليزية
- `dining:sharq-alqaisariah.alt`: «مطعم شرق القيصرية» يحتمل الاسم أو الموقع («شرق القيصرية»). ترويسة الملف تقول إن «القيصرية» اسم الفرع لا جزء من الاسم، والإنجليزية تكتب «Sharq Al-Qaisariyah». كتبت `la branche Al-Qaisariyah de Sharq Restaurant` لأن الاسم المعلن `Sharq Restaurant` لا يحمل «القيصرية».
- `dining:8oz.blurb` / `.alt`: استشرت الإنجليزية في «القهوة المقطّرة» (pour-over)، فكتبت `le coin du café filtre`.
- `DiningView@townsAr`: أخذت بنية القالب من `townsDe` الألماني في `DiningView.astro` (القائمة بفواصل ثم `und Umgebung`).

## (ب) تعارض العربية والإنجليزية (الحكم للعربية)
- `dining:dar-basma.body`: الإنجليزية تزيد جملة أخيرة عن الجلسات الخارجية بين النخيل، وليست في المتن العربي. لم تُترجم.
- `dining:dar-basma.body`: الإنجليزية تنسب العمر «إلى المطعم» (dated by the restaurant)، والعربية تقرّره بلا إسناد. اتبعت العربية.
- `dining:khudud-bakery.blurb`: «واجهة صفراء» في العربية، و«ochre» في الإنجليزية. كتبت `jaune`.
- `dining:7st.blurb`: «كراسٍ جلدية» (كراسٍ لا أرائك) ← `sièges en cuir`. الإنجليزية في النص البديل تقول armchairs.
- `dining:alkoot-hotel.body`: «الهيئة العامة للسياحة والتراث الوطني» نقلتها كما وردت بالحكم §5، والإنجليزية «Saudi Commission for…».
- `districts:*` و`DiningView.faqs.6.a`: الإنجليزية تحذف «حي» أحياناً وتزيدها أحياناً. اتبعت العربية: `Quartier Al-Koot` و`Quartier Al-Khudud` فيهما «حي»، والبقية بلا «quartier».

## (ج) أخطاء محتملة في الأصل (سُجّلت ولم تُصلح)
- لم أجد في الدفعة خطأً وقائعياً في العربية.
- ملاحظة صياغة: «الأرز الأحسائي» في `DiningView.faqs.0.a` و`dining:dar-basma.body` ترجمته `riz Hasawi`، بمدخل المسرد `hasawi-rice` الذي يجمع الصيغتين، وعلى سابقة `sample-1/guide-food`. فلا علّة «الحساوي» بالحكم §8 هنا.

## (د) طلبات المسرد (glossary-requests)
| العربي | الصيغة المستعملة | الثقة | المصدر والملاحظة |
|---|---|---|---|
| الكرك | `le karak` | مرجّح | دخيل يبقى بلفظه. الگلوس المقترح لأول ذكر في متن: `thé au lait épicé`. لم يرد في متن هذه الدفعة، فلا گلوس هنا (الحكم 12). |
| منزل العفسة | `la maison Al-’Afsah` (بين « ») | غير مؤكد | نقحرة من العربية بالفاصلة العليا للعين (§5). الإنجليزية «Manzil Al-Afsah». الاسم الجنسي «منزل» مترجم (STYLE §5). |
| دلة الرسلان / الرسلان | `la « dallah Al-Raslan »`، `« Al-Raslan »` | مرجّح | نقحرة من العربية. |
| أرسلان (التركية) | `« Arslan »` | مرجّح | الكلمة التركية بالرسم اللاتيني المعتاد. |
| سوق الفوارس | `le souk Al-Fawaris` | مرجّح | على نسق `le souk Al-Qaisariyah`. |
| حي السلام (المبرز) | `le quartier Al-Salam` | مرجّح | «حي السلام» لا «السلام الأول» (ذاكرة المشروع). |
| طريق عين نجم | `la route Ain Najm` | مرجّح | `Ain Najm` من ذاكرة الترجمة (`Parc Ain Najm`). |
| طريق الملك عبدالله | `la route du Roi-Abdullah` | مرجّح | على عرف الشارع الفرنسي ومدخل `king-abdullah-park` (`Roi-Abdullah`). |
| طريق الملك عبدالعزيز | `la route du Roi-Abdulaziz` | مؤكد | نص مدخل `king-abdulaziz` في المسرد. |
| شارع الملك فهد | `la rue du Roi-Fahd` | مرجّح | «شارع» ← rue، و«طريق» ← route. |
| شارع الأمير نواف | `la rue du Prince-Nawwaf` | غير مؤكد | النقحرة بالشدة (نوّاف). |
| طريق الأمير سعود بن جلوي | `la route du Prince-Saud-bin-Jalawi` | غير مؤكد | الشرطات على عرف التسمية الفرنسي، و`bin` و`Saud` بالحكم §5. |
| المعلمين الغربية | `Al-Mu’allimin Al-Gharbiyah` | غير مؤكد | العين بالفاصلة العليا (§5). الإنجليزية «Al-Muallimin Al-Gharbiyyah». |
| جامعة الملك فيصل | `l’université du Roi-Faisal` | غير مؤكد | الصيغة الفرنسية الرسمية للجامعة لم أتحقق منها (`Université du Roi Fayçal` شائعة). |
| حديقة قصر إبراهيم | `le parc du Qasr Ibrahim` | مرجّح | «حديقة» ← parc على نسق `le parc Al-Koot`. لم أدمجها بحديقة الكوت. |
| عبدالعزيز بن محمد العبدالقادر | `Abdulaziz bin Mohammed Al-Abdulqader` | غير مؤكد | الحكم §5 (`bin`). `Mohammed` على المسرد. |
| الأمير سلطان بن سلمان / الأمير سعود بن نايف | `le prince Sultan bin Salman` / `le prince Saud bin Nayef` | مرجّح | الحكم §5. |
| الهيئة العامة للسياحة والتراث الوطني | `la Commission générale du tourisme et du patrimoine national` | غير مؤكد | الحكم §5 (الصيغة العربية تُنقل كما وردت، وهنا فيها «العامة»). |
| جلسات / جلسات خارجية | `coins salon` / `coins salon en plein air` | مرجّح | لفظ واحد في كل البطاقات. استثناء واحد: `aknan.blurb` «طاولات في العراء» ← `des tables en plein air`. |
| مجلس | `le majlis` | من المسرد | بلا گلوس في البطاقات والنص البديل (الحكم 12). |
| منور / فتحة سماوية | `puits de lumière` | مرجّح | في soulaf وaknan ومتن dar-basma. |
| القهوة المقطّرة | `le café filtre` | مرجّح | |
| قهوة مختصة | `café de spécialité` | مرجّح | |
| الأحياء في `districts:*` | `Quartier Al-Koot`، `Centre historique d’Al-Hofuf`، `Al-Rifaa Nord`، `Route Al-Khaleej`، `Quartier Al-Khudud` | مرجّح | تسميات قائمة بحرف كبير وبلا أداة، من صيغ المسرد. `Al-Mazrou’` بالفاصلة الطباعية (§5)، والمسرد يكتبها بـ`'`. |

## (هـ) صور ونصوص بديلة تحيل إلى نص عربي في الصورة
- `dining:sinyar.alt` («شعاره بالخط العربي»)، و`dining:koud.alt` («شعارها المضيء بالخط العربي»)، و`dining:ceremony.alt` (لوحة حجرية باسم المقهى، ولا أعرف لغتها). ترجمتها وصفاً ولم أنقل نصاً من الصورة.

## قرارات أخرى
- **أسماء المنشآت:** بـ`name_en` حرفاً بحرف (المسرد `dining-*`)، واسم الجنس الفرنسي في الجملة لا في الاسم (`le café Baithana`، `le restaurant Sinyar`). في `khudud-bakery.alt` كتبت `Al-Khudud Traditional Bakery` بلا الجزء الثاني من الاسم المعلن («— Khalid Khalil Ajwad»)، لأن العربية في النص البديل تذكر «مخبز الخدود الشعبي» وحده، ولأن الاسم الكامل فيه شرطة طويلة. وفي `abu-fahd-alrabee.alt` كتبت `la boulangerie Abu Fahd Al-Rabee` بنص المسرد.
- **قصر إبراهيم:** `le Qasr Ibrahim, ou fort Ibrahim,` عند أول ذكر في كل صفحة نثرية: `faqs.1.a` في الفهرس، ومتنا dar-basma وalkoot-hotel. وبعده `le Qasr Ibrahim`. «مقابل القصر» في `faqs.1.a` ← `juste en face du fort`.
- **الگلوس عند أول ذكر في المتن:** `riz Hasawi` و`harees` في `faqs.0.a` (أول ذكر في صفحة الفهرس، ولا بطاقة طبق فيها). وفي متن alkoot-hotel: الأطباق الأربعة. گلوس marqooq وmufallaq كُتب بجملة وصفية (`fait de…`، `à base de…`) لا بقوسين، لأن fr-typo نبّه إلى أقواس متكاثرة (5). المضمون هو گلوس المسرد نفسه.
- **«الحساوي»:** `riz Hasawi` و`pain rouge Hasawi` علمان من المسرد. «بطراز أحسائي» ← `de style d’Al-Ahsa`.
- **«تراثي»:** `traditionnel` للمبنى والأطباق والجلسات (الحكم §5). «الفندق التراثي» و«نُزلاً تراثياً» ← `hôtel patrimonial` بمدخل المسرد `heritage-hotel`. «حي الكوت التراثي» ← `le quartier traditionnel Al-Koot`.
- **«شعبي»:** `populaire` (المسرد `women-souq`، `popular-dishes`): `petit-déjeuner populaire`، `cafés populaires`. وفي أسماء المخابز يبقى `Traditional` من `name_en`.
- **«الموقع» قائمةً وعنواناً:** `Emplacement` و`Tous les emplacements`، والسؤالان عن الهفوف والمبرز يحيلان إلى `« Emplacement »` بالحرف نفسه.
- **`DiningDetailView.sightsH`:** `Sites à proximité : {district}` على نسق de/ru، لأن `{district}` قد يكون `Al-Khalidiyah` (بلا أداة) أو `Quartier Al-Koot`، فلا يصلح معه حرف جر ثابت.
- **`DiningView.countPrefix`/`countSuffix`:** `Affichés : ` + العدد + ` sur {x1}`. المسافة الختامية في البادئة والبادئة في اللاحقة محفوظتان.
- **`DiningView@countsAr`:** `{x1}, {x2} et {x3} de pain rouge`. يفترض أن التكامل يملأ `{x3}` بـ«N boulangeries».
- **`DiningView@townsAr` (قالب مركّب):** القالب الفرنسي المقترح في `fr.json`:
  `${['Al-Hofuf', ...(mubarrazEntries.length ? ['Al-Mubarraz'] : []), ...(hasQarah ? ['Al-Qarah'] : [])].join(', ')} et alentours`
  «et alentours» لا تتأثر بعدد الأسماء. لم يمرّ القالب بـnormalizeFr، لأنه شيفرة. في `heroSum` يُسبق بـ`à {x3}`، وفي الوصف بـ`à {x2}`.
- **`DiningView.heroSum`:** «(خبز التمر)» بعد «للخبز الأحمر» ← `(ou pain aux dattes)`، والعلاقة مسمّاة بـ«ou» (STYLE §8.7). «لكلٍّ منها صورته…» صارت جملة مستقلة فاعلها `Chaque adresse`، لأن جنس الاسم في `{x1}` لا يُعرف مسبقاً.
- **الطول — `DiningView@description`:** مقيس بالقيم الحالية (11 مطعماً، 17 مقهى، 3 مخابز، والبلدات الثلاث): **154** نقطة ترميز (الحد 110–160). لم يتسع الحد لترجمة «مطاعم ومقاهي الأحساء في دليل واحد» كاملة، فإبقاؤها يعطي 165. كتبت `Où manger à Al-Ahsa :` (الحكم §7). المحذوف «في دليل واحد» باقٍ في `heroSum` (`Ce guide…`)، والمطاعم والمقاهي معدودة في `{x1}`. الهامش 6 نقاط: إن صار عدد المخابز رقمين بقي الوصف تحت الحد.
- **«أوقات العمل»** ← `Horaires d’ouverture`، و«المواعيد» ← `Les horaires` (الحكم §1). **«التقييم»** ← `note`.
- **سطر المصدر:** `{x1}` (`fetchedLabel`) يتبع `dernière mise à jour :`، لأن صيغة التاريخ التي سيملؤها التكامل غير معروفة.
- **الشرطة في الأصل:** «—» في `hoursNote` و`closedPerm/Temp` و`srcNote` صارت نقطتين أو فاصلة. وسهم الروابط «←» صار `→` على سابقة `FoodView.dineCta`.
