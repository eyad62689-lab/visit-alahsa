# ملاحظات المترجم — data-trails (المسارات السياحية)

المصدر: `ar.json` (133 مفتاحاً، خمسة مسارات و11 محطة و24 مصدراً). المخرج `fr.json` بالمفاتيح نفسها وبترتيبها، مطبَّع بـ`normalizeFr`.
التحقق (سكربت node خارج المستودع): مفاتيح مطابقة عدداً وترتيباً، لا قيمة فارغة ولا حرف عربي ولا ماركداون ولا رابط ولا U+2014/U+202F ولا فاصلة عليا مستقيمة؛ النوائب `{n}` `{total}` `{titles}` محفوظة؛ الأرقام مطابقة (الفروق الوحيدة `4x4` و«15 ألف» ← `15 000`). `node tools/fr-typo.mjs lint phase-3`: صفر خطأ، ولا تنبيه لهذه الدفعة.

## القيود المقيسة
- `ui:meta.trails.title`: `Itinéraires touristiques à Al-Ahsa : des étapes ordonnées` = **57** نقطة ترميز (30–60). «رحلات» سقطت لحدّ 60 (مع `circuits aux étapes ordonnées` يصير 67)؛ المعنى باقٍ في `lead` والوصف.
- `ui:meta.trails.desc` بعد ملء `{n}`=5: **157** (110–160). «في رحلات بموضوع واحد» ← `par thème`، و«اختر ما يناسب وقتك وابدأ التخطيط» ← `Choisissez selon votre temps et planifiez`.
- `trails:seoDesc` يحمل `{n}` و`{titles}` حرفياً؛ `trails:listSep` = `, `.

## قرارات
- **مسار ← `itinéraire`** (المسرد)، **محطة ← `étape`** (ذاكرة الترجمة: `planifiez vos étapes`، `modifiez ses étapes`). عناوين المسارات من المسرد بحرف كبير أول (`Itinéraire historique d’Al-Hofuf`…).
- **«صفحة المعلم/صفحات معالم»** ← `Page du lieu` / `pages de lieu` (حكم sample-1 رقم 5: «معلم» في جملة تذكر الصفحة ← `lieu`، و`Page du site` تلتبس بالموقع الإلكتروني).
- **الأزرار:** دعوة ← أمر (`Commencez la visite` / `Terminez la visite` متجاورتان بصيغة واحدة، §9.12)؛ إجراء واجهة ← مصدر (`Fermer la visite`، `Effacer les marques de visite`، `Imprimer l’itinéraire`). `Précédente`/`Suivante` مؤنثتان لأن المحذوف `étape`.
- **تنبيه الجمعة (القيصرية):** مقدمة مسار الهفوف تقترح الصباح، والأصل يحمل الفعل نفسه «فأخِّر زيارته إلى المساء» ← `Le vendredi, en revanche, … : prévoyez donc sa visite en soirée.` (صيغة أحكام المرحلة §4)، و`vendredi` بحرف صغير (شرط `friday-word` في المسرد). لا إضافة على الأصل هنا.
- **دفء كهوف القارة** للشتاء: `fraîches en été et chaudes en hiver`، بلا `nuit`. لا وصف للجبل بأنه موقع يونسكو (الأصل لم يقله).
- **مسجد جواثا:** لا قيد دخول. «فراعِ المصلّين» في نصيحة المسار ← `respectez les fidèles` (من الأصل، ليست قيداً).
- **الگلوسات عند أول ورود في المتن:** `le Qasr Ibrahim, ou fort Ibrahim,` و`Bayt Al-Bay’ah, ou Maison d’Allégeance,` (مقدمة الهفوف)؛ `« Bayt Al-Bay’ah », ou Maison d’Allégeance` في نص المحطة لأن الأصل يبني عليه «فعُرف بـ«بيت البيعة»»؛ `Le Jabal Al-Qarah, ou montagne Al-Qarah,` (أظهرتُ الفاعل المضمر في نص المحطة ليحمل الگلوس)؛ `riz Hasawi (riz local cultivé à Al-Ahsa)` في مقدمة مسار الواحة؛ `Ain Umm Sab’ah (la source Umm Sab’ah)`؛ `le khan (caravansérail)` (سابقة attr). لا گلوس في الأسماء والتسميات.
- **الواحتان الشرقية والشمالية** في محطة البساتين ← `l’Oasis de l’Est, l’Oasis du Nord` (السياق «قلب المشهد الثقافي المسجل في اليونسكو» = المكوّنان، أحكام §5). أما «القرى الشرقية من الواحة» في مسار القارة فوصف جغرافي ← `les villages de l’est de l’oasis`.
- **التاريخ الهجري:** `1331 de l’hégire (1913)` حيث يقرن الأصل الميلادي؛ و«1331هـ» وحدها في نص بيت البيعة ← `1331 de l’hégire` بلا ميلادي (الإنجليزية تضيف 1913؛ لم أضفه). «القرن العاشر الهجري (السادس عشر الميلادي)» ← `Xe siècle de l’hégire (XVIe siècle)`. «محرم 1360هـ» ← `mouharram 1360 de l’hégire` (على سابقة `joumada al-oula` في attr).
- **«يُغلق عصراً»** ← `ferme dans l’après-midi` (لا وقت محدد في الأصل؛ قاعدة §8.12 تخص «بعد العصر»). «لا يفتح إلا بعد الظهر» ← `n’ouvre que l’après-midi`.
- **«العيون… الدافئ… والبارد… والساخن»** ← `tièdes / froides / chaudes`؛ العربية «البارد» حاكمة على الإنجليزية `cool`.
- **الحديث:** نقلت نص الرواية بين « » ترجمةً، وحذفت «رضي الله عنهما» و«ﷺ» (STYLE §5)، و«روى البخاري» ← `Al-Bukhari rapporte` (لا `Sahih`: الأصل لم يسمّ الكتاب). «البحرين» في الحديث إقليم تاريخي ← `en Al-Bahreïn (la région historique de la côte orientale, et non l’actuel royaume de Bahreïn)` بصيغة المسرد `bahrain`. «في السنة السابعة للهجرة» ← `dans la septième année de l’hégire` (Visit Saudi الفرنسية في المسرد).
- **«مؤتمر العقير»** ← `la conférence d’Al-Uqair` (الأصل «مؤتمر»)؛ دفعات attr قالت `le protocole d’Al-Uqair` لأن أصلها مختلف. لا قصر للملك عبدالعزيز في النص (الأصل يعدّ «الحصن» ← `le fort`).
- **الحساوي:** «الأرز الحساوي» علم مستثنى ← `riz Hasawi` (ومنه `riz Hasawi rouge` حيث يقول الأصل «الأحمر»). «بيت أحسائي» و«العمارة التقليدية الأحسائية» ← `d’Al-Ahsa`.
- **`TrailsIndexView@heroLead` (قالب مركّب):** كتبت قالباً فرنسياً بمعاملين مسمّيين: `Choisissez parmi {n} itinéraires suggérés : {durations}, avec des étapes ordonnées et des sources pour chaque étape.` — `{n}` عدد المسارات (≥ 2 فالجمع ثابت)، و`{durations}` تعداد يركّبه المطبِّق من `{عدد} + DUR` (`trois pour une demi-journée et deux pour une journée entière`) بربط فرنسي `et`. `DUR_AR.*` ← `pour une demi-journée` / `pour une journée entière`. الاسمان `{n}`/`{durations}` اقتراح للمطبِّق (الإنجليزية في context تسميهما `{x1}`/`{x2}`).
- **فاصل المصادر:** الشرطة الطويلة في عناوين المصادر العربية ← نصف شرطة ` – ` (سابقة de؛ STYLE يمنع U+2014).
- **`trails:sources.unesco-decision`:** يُنقل بالتكييف `UNESCO – Décision 42 COM 8B.16` (مدخل لازم في ملف L10n؛ سابقة de/tr).

## glossary-requests (أعلام ومصطلحات غير موجودة في المسرد)
| العربي | الصيغة المستعملة | الثقة | المصدر/العلة |
|---|---|---|---|
| محطة (في المسار) | `étape` (f) | مرجّح | ذاكرة الترجمة (home، blog-worth-visiting) |
| دارة الملك عبدالعزيز / الدارة | `la Fondation du roi Abdulaziz (Darah)`؛ في عنوان مصدر سبق «الدارة» ← `la Darah` | غير مؤكد | ترجمة الاسم الإنجليزي الرسمي King Abdulaziz Foundation for Research and Archives مختصراً؛ لم أجد صيغة فرنسية رسمية |
| بيت الحرفيين (برنامج) | `la Maison des artisans` | مرجّح | ترجمة حرفية؛ بين « » بوصفه اسم برنامج |
| هيئة التراث | `la Commission du patrimoine` | غير مؤكد | أحكام المرحلة §5 (موجودة هناك لا في المسرد) |
| واس | `SPA` | مرجّح | الاختصار الدولي لوكالة الأنباء السعودية (Agence de presse saoudienne)؛ يُقترح الگلوس إن رأى المدير |
| سبق، الوطن، الاقتصادية، اليوم، المدينة، الرياض، الجزيرة، عاجل، جهات الإخبارية | `Sabq`، `Al-Watan`، `Al-Eqtisadiah`، `Al-Yaum`، `Al-Madina`، `Al-Riyadh`، `Al-Jazirah`، `Ajel`، `Jehat News` | مرجّح (Jehat News: غير مؤكد) | الأسماء اللاتينية للصحف كما في context.en (منشآت تسمّي نفسها لاتينياً، أحكام §8)؛ `Al-Yaum` في المسرد |
| روح السعودية | `Visit Saudi` | مؤكد | اسم العلامة نفسه في نسختها الفرنسية |
| الفيصل (في عنوان الوطن) | `Fayçal` | مرجّح | الصيغة الفرنسية المستقرة لاسم الملك فيصل |
| ابن عباس | `Ibn Abbas` | مرجّح | نقحرة بقاعدة المسرد |
| البخاري (راوياً) | `Al-Bukhari` | مرجّح | على مدخل `sahih-bukhari` بلا «Sahih» |
| عين الحارة | `Ain Al-Harrah` | مرجّح | نقحرة من الرسم العربي (= context.en) |
| عين علي | `Ain Ali` | مرجّح | نقحرة من الرسم العربي |
| السيفة (منطقة زراعية) | `la zone agricole d’Al-Seifa` | مرجّح | المسرد `comp-1563-003` يقول «يُعرف محلياً السيفة (Al-Seifa)»؛ الأصل كتب «السيفة» فاتبعت رسمه لا اسم المكوّن `As-Seef`. يحسمه المدير |
| الصرام | `le « siram »` (متن) / `La récolte des dattes (siram)` (عنوان مصدر) | مرجّح | نقحرة؛ الشرح من الجملة العربية نفسها («حين تُجنى التمور وتُفرز») |
| الفرضة (مبنى في ميناء العقير) | `le quai de la forda` | غير مؤكد | فرضة = مرفأ/رصيف تجاري؛ context.en `the wharf`. في عنوان مصدر سبق «فرضة العقير» ← `le port d’Al-Uqair` |
| الجوازات / الإمارة / الحصن | `le poste des passeports` / `le siège de l’émirat` / `le fort` | مرجّح | سوابق attr (`le siège de l’émirat`، `le fort`) |
| مؤتمر العقير | `la conférence d’Al-Uqair` | مرجّح | الأصل «مؤتمر»؛ attr: `le protocole d’Al-Uqair` |
| المسرح الروماني (تسمية محلية) | `« théâtre romain »` | مؤكد | ترجمة التسمية |
| «كحل الصيف وبياض الشتاء» | `« khôl de l’été et blancheur de l’hiver »` | مرجّح | ترجمة القول الشعبي |
| شارة اليونسكو | `le badge UNESCO` | مرجّح | |
| محرم | `mouharram` | مرجّح | الرسم الفرنسي (سابقة `joumada al-oula`) |

## مواضع الغموض
- **«حصنٌ يقع شمال حي الكوت»**: «شمال» قد يعني داخل الحي في شماله أو خارجه شمالاً؛ نقلت `au nord du quartier Al-Koot` (الإنجليزية `on the northern edge`).
- **«بساتين الواحة»**: نقلت `Jardins de l’oasis` بملاحظة المسرد (`palm-grove`: «بستان» = jardin، و«palmeraies» للبساتين مرفوضة). وفي المقدمة «بساتين نخيل متصلة» ← `palmeraies d’un seul tenant` لأن الأصل يذكر النخيل صراحةً (المسرد `بساتين النخيل` ← `palmeraie`).
- **«المنتجات الشعبية»** ← `produits populaires` (بمعنى الشعبي التقليدي). بديل أوضح إن رأى المراجع: `produits du terroir`.
- **«يتعرف الضيف»** في محطة البساتين ← `l’hôte` بمعنى الضيف (تحتمل الفرنسية المضيف أيضاً)؛ يمكن `le visiteur` إن رُئي الالتباس.
- **«افتُتح كاملاً أواخر 2013»** بعد إعادة البناء ← `rouvert dans sa totalité fin 2013`.
- **«التنقّل»** تسمية نمط الحركة ← `Déplacement`.

## أخطاء الأصل أو تعارضاته (تُسجَّل ولا تُصلح)
- **`trails:sources.ajel-jawatha`**: «أول جمعة خارج المدينة» مع أن الحديث المنقول في نص المحطة يقول إنها أول جمعة **بعد** جمعة المسجد النبوي. لا تعارض حقيقي، لكن العنوان قد يُقرأ «أول جمعة في التاريخ خارج المدينة» (STYLE §8.10)؛ نقلته حرفياً لأنه عنوان مصدر.
- **عنوان مسار الهفوف** العربي «التراث العمراني» والإنجليزي «Urban heritage»؛ نقلت `patrimoine bâti` (المعنى المعماري).
- **context.fr_known** يكتب بعض الأعلام بالفاصلة العليا المستقيمة (`Bayt Al-Bay'ah`، `l'école Amiriah`)؛ طُبّعت ’ (أحكام §5).
- **قصر إبراهيم «من المكونات المسجلة»** و«القصر» في الجملة الأخيرة بعد أن سمّاه الأصل «حصناً»؛ أعدت الاسم `le Qasr Ibrahim` تجنباً لـ`palais` (المسرد).
- **بحيرة الأصفر «من أكبر التجمعات المائية في منطقة الخليج»** ← `la région du golfe Arabique` (المسرد).
- لا خطأ واقعي ظاهر في الأصل غير ما سبق.
