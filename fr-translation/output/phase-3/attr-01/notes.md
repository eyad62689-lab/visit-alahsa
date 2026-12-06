# ملاحظات المترجم — attr-01 (المساجد الأحد عشر)

المصدر: `ar.json` (124 مفتاحاً، 11 معلماً). المخرج `fr.json` بالمفاتيح نفسها وبترتيبها، مطبَّع بـ`normalizeFr` (U+00A0 قبل : ; ? وداخل « » وبين العدد ووحدته وفي `1 600`).
التحقق: مفاتيح مطابقة عدداً وترتيباً، لا قيمة فارغة ولا حرف عربي ولا ماركداون ولا رابط ولا U+2014/U+202F، وكل حدود `constraints.md` مستوفاة (أدناه)، و`node tools/fr-typo.mjs lint phase-3` بلا أي سطر لـattr-01 (الأخطاء العشرون المطبوعة في دفعات أخرى).

## الصيغ الموحّدة في البطاقات (C29)
| العربي | الفرنسي (حرفاً واحداً في كل المواضع) |
|---|---|
| الزيارة (تسمية) | `Visite` |
| متاحة، مع اللباس المحتشم واحترام حرمة المكان | `Possible, en tenue décente et dans le respect du caractère sacré du lieu` — في البطاقات الإحدى عشرة؛ مرشّح `VISIT_VALUE.fr` |
| الدخول / مسجد عامل، بلا رسوم دخول | `Entrée` / `Mosquée ouverte au culte, sans droit d’entrée` (5 بطاقات) |
| الرسوم / مجاني | `Tarifs` (ذاكرة الترجمة) / `Gratuit` |
| المواعيد | `Horaires` (ذاكرة الترجمة) |
| متاح للزيارة طوال ساعات النهار | `Ouverte à la visite toute la journée` (التهيمية الشرقي والغربي) |
| موقع ديني | `Site religieux` (10 معالم) |

لماذا `Possible`: «متاحة» صفة «الزيارة» المؤنثة، والقيمة نفسها تُعرض في بطاقة الرباط (مذكّر) وبطاقات المساجد (مؤنث)؛ فلا يصلح `Ouverte`/`Ouvert`. `Possible` محايد الجنس ويطابق التركيب الفرنسي المألوف «Visite possible». رُفض `Accessible` (يُقرأ في البطاقات الفرنسية وصولاً لذوي الإعاقة) و`Autorisée` (يوحي بنظام إذن) و`Libre` (يُقرأ «visite libre» بلا مرشد/بلا رسوم). «اللباس المحتشم» ← `tenue décente` (المتلازمة الفرنسية لدور العبادة)، «حرمة المكان» ← `caractère sacré du lieu`. لا قيد على غير المسلمين في أي موضع.

## حذف يفرضه حد مقيس (STYLE §9.15)
كل وصف 120–158 نقطة ترميز وجُمله أجزاء حرفية من `answer` (جواثا) أو من `summary_fr`/المتن الفرنسي؛ والفرنسية أطول من أن تحمل جملتَي الوصف العربي كاملتين:
- abubakr (148): الملخص المعتمد حتى «Al-Koot» + جملة الدروس؛ سقطت المواد («الطين والحصى وجذوع النخيل») و«منارة علمية» — باقيتان في المتن.
- bubakr-ribat (138): مقطع من `summary_fr`؛ سقطت جملة «السكن المجاني والمأكل والمشرب» — في المتن.
- dibs (136): `summary_fr` كاملاً؛ سقطت جملة إزالة المئذنة 1391هـ — في المتن.
- hubaish (154): بلا «حي الرفعة الجنوبية وسط الهفوف» (في `fm.area` والمتن).
- jabri (149): سقط «تعدد أروقته وقبابه، وله مئذنة أسطوانية» — في المتن.
- jalaniyah (128): سقطت المواد والأعمدة والعقود المدببة — في المتن.
- jawatha (148): جملة الجمعة وحدها (بالكلابية وبني عبد القيس)؛ سقطت «من أقدم مساجد الإسلام» (في الإجابة والمتن والعنوان).
- qubba (147): بلا «بحي الكوت في الهفوف» و«القباب الصغيرة في الأركان».
- tahimiyah-e (132): `summary_fr` كاملاً؛ سقطت جملة الإدراج 2017.
- tahimiyah-s (154)، umzurainiq (151): سقطت المواد (الطين والجص وجذوع النخيل).
- **jawatha `fm.answer` (45 كلمة بالضبط، عدّ `\s+` والمسافة غير المنقسمة فاصل):** سقط «شمال شرق الهفوف» (في `fm.area` و`faq.3.a`)، وقُدّمت جملة الجمعة على «من أقدم مساجد الإسلام» ليكون الوصف جملةً حرفية منها تبدأ باسم المسجد. «ويُذكر أنه» ← الشرطي `serait`. الأرقام 8 و10 و15 واردة في البطاقة.
- `fm.seoTitle` (58): «من أقدم مساجد الإسلام» ← `parmi les premières de l’islam`؛ `parmi les plus anciennes de l’islam` تبلغ 63.

## قرارات أخرى
- **`body.p05` جواثا:** «رحلةٌ في الزمن» حرفياً `voyage dans le temps` عبارة ممنوعة في `markers.json` (خطأ يوقف الدفعة)، فصارت `un voyage à travers les siècles` بالمعنى نفسه. والتركيب «أكثر منها زيارةً لمبنى» ← `tient moins de la découverte d’un bâtiment que de…` (تجنباً لنمط `Plus qu’un X,` الممنوع). يُعرض على المراجع: حكم 2 في `rulings.md` يقدّم الأمانة حين يقول الأصل العبارة، لكن الأداة ترفضها آلياً.
- «فتستحضر» و«تتّصل» خطاب للزائر ← `vous` (STYLE §9.6).
- الهجري: أول ذكر في الحقل `962 de l’hégire (1555)`، وما بعده في الحقل نفسه `1391 H (1971)` (ملاحظة مدخل `hijra`). «(نحو 1863م)» ← `(vers 1863)`.
- «الفقه» ← `le droit musulman` (مقابل فرنسي مستقر، بلا دخيل)؛ «التفسير» ← `l’exégèse`؛ «الإفتاء» ← `délivrait des fatwas`.
- «الجص» ← `plâtre` مادةً وزخرفةً (الرباط، أم زرينيق، لوحة القبة) لفظاً واحداً.
- «طين» ← `terre crue` (المسرد)؛ «أثري/القديمة» بعد الاسم `mosquées anciennes` (المسرد `athari`)؛ «المقبرة القديمة» ← `vieux cimetière` (لا `ancien cimetière` = مقبرة سابقة).
- «عامراً» ← `en activité`، و«عامراً بالمصلين» ← `fréquentée par les fidèles` (سابقة `summary_fr` للجبري).
- الگلوس عند أول ورود في المتن: `Qasr Ibrahim, ou fort Ibrahim` (dibs، jabri، qubba)، `Bayt Al-Bay’ah, ou Maison d’Allégeance` (dibs)، `Jabal Al-Qarah, ou montagne Al-Qarah` (التهيمية)، `le dibs, ou sirop de dattes` (dibs: الاسم الشائع مشتق منه فبقي اللفظ)، و«الرباط» شُرح بـ`fondation pieuse vouée au savoir` (صيغة `summary_fr`).
- الروابط: `body.p04` جواثا يحمل رابطاً إلى منتزه جواثا؛ بقي اسمه نصاً (`le parc touristique de Jawatha`، المسرد) بلا رابط. وأُسقط تشديد `**` في كل المتون.
- «الخليج» (خشب الشندل «كان يُجلب إلى الخليج») ← `la région du golfe Arabique` (المسرد `arabian-gulf-region`: الإقليم لا البحر).
- «يحدّه شرقاً قصر إبراهيم» ← `la borde à l’est`؛ «المئذنة الشرقية» ← `minaret oriental` (لا `minaret est` الملتبس بالفعل).

## (أ) مواضع استشارة الإنجليزية
- لا شيء غيّر المعنى؛ رُجع إليها للتأكد من رسم الأعلام فقط (الجدول أدناه) ولمعنى «الحي الغربي» و«ساحة مكشوفة تتوسطها أروقة» (انظر ج).

## (ب) تعارضات عربي/إنجليزي (العربية حاكمة)
- abubakr: العربية «قرب بيت الشيخ أبي بكر ومدارسه الشرعية»، والإنجليزية «the house and religious schools of the Al-Mulla family». اتُّبعت العربية (`la maison du cheikh Abu Bakr`).
- bubakr-ribat: الإنجليزية تختم بـ«a witness to the depth of learning in the oasis»، وqubba بـ«a witness to an entire era…»، وhubaish «a working mosque»، وjawatha «few landmarks can match»: إضافات غير موجودة في العربية، لم تُنقل.
- tahimiyah-e: العربية «نهر الزهيري»، والإنجليزية «the old Zuhairi stream». نُقلت العربية `la rivière Al-Zuhairi`.
- hubaish: الإنجليزية «Arabian Gulf region» توافق ما اخترته.

## (ج) ما يبدو خطأً أو غموضاً في الأصل (لم يُصحَّح)
- bubakr-ribat: «ساحة مكشوفة تتوسطها أروقة» حرفياً: الأروقة في وسط الساحة؛ والإنجليزية «courtyard lined with arcades». نُقل العربي `avec des galeries en son centre`. يُرجَّح أن المقصود الأروقة المحيطة — للمالك.
- umzurainiq: «إلى نحو 214 متراً» بلا «مربعاً» بعد «ثلاثين متراً مربعاً»؛ نُقلت `214 mètres carrés` (السياق مساحة). للمالك.
- tahimiyah-e: «أبو النعوش… لأن صلاة الجنازة كانت تُقام فيه»: التعليل مفهوم للعربي من معنى «النعوش» ولا يصل للقارئ الفرنسي باسم منقحر. لم أُضف شرحاً (لا إضافة)؛ اقتراح للمراجع: `Abu Al-Nu’ush (« celle des civières funèbres »)` گلوساً.
- jawatha: `faq.4.a` و`body.p03` تذكران أربعة مساجد رُممت ضمن المشروع، وأم زرينيق رُمم في مرحلته الثانية (متنه)؛ لا تعارض، تُنقل كما هي.
- jalaniyah: «يعود بناؤه إلى عهد الدولة العيونية في القرن الخامس الهجري (نحو القرن الحادي عشر الميلادي)»: الدولة العيونية قامت أواخر القرن الخامس (نحو 469هـ/1076م)، فالمعادلة سليمة تقريباً. لا خطأ ظاهر.

## (د) glossary-requests (ليست في المسرد)
| العربي | المستعمل | المصدر | الثقة |
|---|---|---|---|
| مشروع الأمير محمد بن سلمان لتطوير المساجد التاريخية | le projet du prince Mohammed bin Salman pour le développement des mosquées historiques | ترجمة الاسم الرسمي؛ المختصر في المسرد `historic-mosques-project` | مرجّح |
| برنامج العناية بالمساجد التاريخية | le programme d’entretien des mosquées historiques | اجتهاد من العربية | غير مؤكد |
| الهيئة الملكية للجبيل وينبع | la Commission royale de Jubail et Yanbu | الصيغة الفرنسية المتداولة (Commission royale) | مرجّح |
| محلة الرويضة | le secteur Al-Ruwaidah | area_en «Al-Ruwaidah quarter»؛ «محلة» ← secteur لئلا يتكرر quartier | مرجّح |
| رباط البوبكر | le ribat Al-Bubakr | body_en «Bubakr Ribat» | مرجّح |
| الشيخ عبدالله بن أبي بكر الملا | le cheikh Abdullah bin Abi Bakr Al-Mulla | نمط `abubakr-mosque` | مؤكد النمط |
| الشيخ أبو بكر (بيت الشيخ أبي بكر) | le cheikh Abu Bakr | الرسم العربي (مرفوع) | مرجّح |
| المسجد الشرقي (اسم مسجد الملا) | « mosquée orientale » | ترجمة الاسم | مرجّح |
| الوالي العثماني محمد فروخ باشا | le gouverneur ottoman Muhammad Farrukh Pacha | body_en «Muhammad Farrukh Pasha»؛ Pacha الصيغة الفرنسية | مرجّح |
| شارع الكوت | la rue Al-Koot | نمط `alkoot` | مرجّح |
| المذهب الشافعي | l’école chaféite | المصطلح الفرنسي المستقر | مؤكد |
| الفقه | le droit musulman | المصطلح الفرنسي المستقر | مرجّح |
| خشب الشندل | le bois de chandal | body_en «chandal wood» | مرجّح |
| عقود دائرية / مدببة | arcs en plein cintre / arcs brisés | مصطلح معماري فرنسي | مؤكد |
| تقاطع الأقبية | voûtes croisées | مصطلح معماري (يحتمل voûtes d’arêtes) | مرجّح |
| سيف بن زامل الجبري | Saif bin Zamil Al-Jabri | body_en | مرجّح |
| الأميرة هبة بنت عبدالله بن علي العيوني | la princesse Hibah bint Abdullah bin Ali Al-Uyuni | body_en | مرجّح |
| الدولة العيونية (ابنة مؤسس الدولة) | l’État uyunide | نمط `uyunids` | مرجّح |
| محراب / القبلة | mihrab / mur de qibla | لفظان في المعجم الفرنسي (Larousse) | مؤكد |
| خط الثلث | la calligraphie thuluth | المصطلح المتداول | مرجّح |
| مسجد أبو النعوش | la mosquée Abu Al-Nu’ush | نقحرة من العربي (العين ’ كمدخل `kanzan-park`) | مرجّح |
| مسجد التهيمية الأول | la première mosquée d’Al-Tahimiyah | ترجمة | مرجّح |
| نهر الزهيري | la rivière Al-Zuhairi | العربي؛ Zuhairi كمدخل `hasawi-lime` | مرجّح |
| القرى الشرقية (الأحساء) | les villages orientaux (d’Al-Ahsa) | ترجمة؛ area_de «die östlichen Dörfer» | مرجّح |
| الوقف / أوقف عليه | waqf (`l’a dotée en waqf`) / fondation pieuse (الرباط) | Larousse «waqf» | مرجّح |
| السجل الرسمي / قائمة المساجد التاريخية المسجلة رسمياً | le registre officiel / la liste des mosquées historiques officiellement enregistrées | ترجمة | مرجّح |
| إرثٌ نادر (kicker جواثا) | Héritage rare | ترجمة | مرجّح |

## (هـ) صور بنص عربي مدموج
لا نص بديل في مفاتيح الدفعة؛ لم تُفحص الصور.
