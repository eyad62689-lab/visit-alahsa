# ملاحظات المترجم — stay (المرحلة 3)

82 مفتاحاً، من العربية مباشرة. طُبّعت القيم بـ`normalizeFr` من `tools/fr-typo.mjs` (U+00A0، الفاصلة العليا ’). فحص node: المفاتيح والترتيب مطابقان لـ`ar.json`، لا قيمة فارغة ولا حرف عربي ولا شرطة طويلة ولا ماركداون، والنوائب `{x1}`/`{x2}` محفوظة. `fr-typo lint phase-3`: صفر خطأ وصفر تنبيه.

## قرارات
- **أسماء المنشآت** كما في المسرد (`stay-*`) و`context.json`، بايتاً بايتاً: `Al-Koot Heritage Hotel`، `Continent Hotel Al Uqayr`، `Amaya Resorts`، `Palma Chalets`، `Bloom Chalets`، `Poinciana Chalet`، `Diamanté Chalets`، `Sunrise Chalets`، `Lilas Chalets`، `La Vallée Chalet`، `Mulan Chalets`، `Cove Chalet 2`، `Wahat Al-Ezz Resort`. بأداة فرنسية في الجملة حيث يلزم (`l’Al-Koot Heritage Hotel`، `le Continent Hotel Al Uqayr`) على سابقة dining-a.
- **نُزل تراثي ← `hôtel patrimonial`** (المسرد `heritage-hotel`)، في التسميات والوصف والمتن. **«نُزل» وحده ← `auberge`** (faqs.0.a، stayAnswerAr، pageTitle، «من باب النُزل» في المتن): كلمة عربية واحدة بمقابل واحد (STYLE §9.8)، ولم أُلحق بها «patrimonial» حيث لم يقلها الأصل. يُطلب تثبيته (انظر الطلبات).
- **سوابق dining-a منقولة حرفياً:** `(s’ouvre dans Google Maps, nouvelle fenêtre)`، `Détails du lieu`، `Note sur Google Maps`، `Fermé définitivement, selon Google Maps` (الشرطة الطويلة في الأصل ← فاصلة)، `À propos de cette page`، `Emplacement` («الموقع»)، `Quartier Al-Koot, en face du Qasr Ibrahim`، و«التقييمات… آخر تحديث {x1}» ← `…, dernière mise à jour : {x1}`. ومتن فندق الكوت على صياغة `dining:alkoot-hotel.body` المعتمدة في الوقائع المشتركة (963 mètres carrés، 1439 de l’hégire (2018)، le prince Sultan bin Salman، la Commission générale du tourisme et du patrimoine national، environ un demi-kilomètre).
- **الگلوس عند أول ورود في المتن:** `Qasr Ibrahim, ou fort Ibrahim` في `faqs.0.a` (صفحة القائمة) وفي `alkoot-heritage.body` (صفحة التفاصيل)؛ و`tissage sadu (tissage bédouin traditionnel)` في المتن (لا في النص البديل)؛ و`majlis (salon de réception)` في نبذة La Vallée بين قوسين (موضعه الوحيد في الصفحتين، والنبذة نص وصفي لا زر).
- **گلوس «شاليه» مقتطَع:** المسرد `villa de location privée avec piscine`. وضعته عند أول ورود في المتن (`faqs.2.a`) بصيغة `(villas de location privées)` دون «avec piscine»، لأن الجملة نفسها تقول «أغلبها بمسبح خاص»، ونبذة Lilas Chalets بلا مسبح: الگلوس الكامل يثبت لكل الشاليهات مسبحاً لم يقله الأصل. يُعرض على المدير: تعديل گلوس المسرد إلى `villa de location privée` أو قبول الاقتطاع.
- **«الحساب الرسمي» ← `profil officiel`** (STYLE §8.15: `compte officiel` يُقرأ مصرفياً)، في `ACT.site` و`faqs.2.a` و`methodP1`. و«حساب إنستقرام» ← `Compte Instagram` (السياق يرفع الالتباس، وهو العرف الفرنسي).
- **الأزرار:** إجراء ← مصدر: `Appeler`، `Appeler {x1}` (`{x1}` = اسم المنشأة).
- **«جلسات خارجية/داخلية» ← `coins salon en plein air` / `coin salon intérieur`** (سابقة dining-a)، بلفظ واحد في كل النبذات.
- **«شُرفات مسنّنة» ← `parapets crénelés`**، و«مسطّح أخضر» ← `pelouse`، و«كوى مقوّسة» ← `niches cintrées`، و«جذوع النخل وجريده» ← `troncs de palmier et palmes`، و«موقد نار» ← `foyer extérieur`، و«أرجوحة بوسائد» ← `balancelle garnie de coussins`، و«أضواء معلّقة» ← `lumières suspendues` (لا `guirlandes` من الإنجليزية).
- **«بطراز «بوهو»» ← `de style « bohème »`** بالتنصيص كما في الأصل.
- **`8–10` ← `de 8 à 10 personnes`** (نثر، STYLE §4).
- **`StayDetailView.indexName`** ← `Où séjourner` (fr_known، مطابق `nav.stay`)، و`backLabel` «كل أماكن الإقامة» ← `Tous les hébergements` (ومثله `ui:det.allStays` في دفعة ui-sections).
- **`faqs.1.linkText`** ← `Les détails sur la page « Plage d’Al-Uqair » →`؛ السهم `←` العربي ← `→` (سابقة dining-a). يُطابَق العنوان مع العنوان الفرنسي النهائي لصفحة الشاطئ عند التكامل (STYLE §9.13).

## الحذف المفروض بالطول (حكم §7)
- `StayView@pageTitle` (60 نقطة ترميز بلا `{x1} {x2}`، الحد 60): `Où séjourner à Al-Ahsa : hôtels, auberges, chalets à piscine`. سقطت «خاصة» من «مسابح خاصة» وواو العطف الأخيرة. «المسبح الخاص» باقٍ في `faqs.2.q/a` والنبذات.
- `StayView@description` (159، الحد 110–160): «في حي الكوت» ← `à Al-Koot` (سقط `le quartier`، باقٍ في `area` والمتن)، و«أزرار التواصل» ← `contacts`، و«مواقع خرائط قوقل» ← `Google Maps`.

## للمطبِّق (النوائب)
- `StayView@stayAnswerAr`: `{x1}` = `arPlaces(PLACES.length)` و`{x2}` = قائمة عربية بالأعداد والأنواع. الفرنسية تحتاج نظيرين فرنسيين: `{x1}` اسم معدود (مثل `13 adresses` أو `13 lieux`) و`{x2}` قائمة مثل `1 hôtel patrimonial, 1 hôtel et 11 chalets`. صيغت الجملة بحيث لا تتوقف مطابقة نحوية على `{x1}` (`avec pour chaque adresse…` بدل `chacun`). واسم المفتاح نفسه (`…Ar`) يدل على أن الفرع عربي اليوم؛ إن لم يُفتح للفرنسية فالترجمة جاهزة له.
- `StayView@pageTitle`: `{x1} {x2}` = فاصل العنوان واسم الموقع، باقيان في آخره كما في الأصل.

## مواضع الاستشارة الإنجليزية والتعارض (العربية حاكمة)
- `faqs.0.a` والمتن: الإنجليزية «Saudi Commission for Tourism and National Heritage»، والعربية «الهيئة العامة للسياحة والتراث الوطني» ← `la Commission générale du tourisme et du patrimoine national` (سابقة dining-a، وحكم §5: تُنقل الصيغة العربية كما وردت).
- `StayView@pageTitle`: الإنجليزية «Hotels in Hofuf and Al-Uqair» بمضمون آخر؛ اتّبعت العربية.
- `StayView@description`: الإنجليزية تُسقط الهفوف من الشاليهات وأزرار التواصل؛ اتّبعت العربية.
- `StayView.faqH`: الإنجليزية «Al Ahsa» بلا شرطة — لا أثر له في الفرنسية.
- `alkoot-heritage.body`: الإنجليزية «Hasawi architectural style»؛ العربية «النمط العمراني الأحسائي» ← `style architectural d’Al-Ahsa` (النسبة «الأحسائي»).

## أخطاء الأصل المحتملة (لم تُصلح)
- لا خطأ واقعياً ظاهراً. ملاحظة اتساق فقط: `pageTitle` العربي يقول «شاليهات بمسابح خاصة» بإطلاق، و`faqs.2.a` يقول «أغلبها»، ونبذة شاليهات ليلاس بلا مسبح.

## طلبات المسرد (glossary-requests)
| العربي | الفرنسي المستعمل | الثقة | المصدر |
|---|---|---|---|
| نُزل (وحده) | `auberge` | مرجّح | قاعدة (STYLE §9.8)؛ «نُزل تراثي» يبقى `hôtel patrimonial` |
| منتجع | `complexe touristique` | مرجّح | قاعدة؛ اسم المنشأة `Wahat Al-Ezz Resort` لا يُترجم |
| سوق الفوارس | `le souk Al-Fawaris` | مرجّح | سابقة dining-a، ونواة name_en/المتن الإنجليزي |
| الهيئة العامة للسياحة والتراث الوطني | `la Commission générale du tourisme et du patrimoine national` | غير مؤكد | سابقة dining-a وحكم §5 |
| عبدالعزيز بن محمد العبدالقادر | `Abdulaziz bin Mohammed Al-Abdulqader` | مرجّح | سابقة dining-a، حكم §5 (bin) |
| الأمير سلطان بن سلمان / الأمير سعود بن نايف | `le prince Sultan bin Salman` / `le prince Saud bin Nayef` | مرجّح | سابقة dining-a وattr-04، حكم §5 |
| بني معن / طريق بني معن | `Bani Ma’an` / `route de Bani Ma’an` | غير مؤكد | نقحرة من الرسم العربي (تطابق area_en) |
| حي القدس | `le quartier Al-Quds` | مرجّح | قاعدة (اسم الحي لا يُترجم) |
| الشراع الجنوبي | `Al-Shira’ Sud` | غير مؤكد | نقحرة من الرسم العربي؛ «Sud» على سابقة `Al-Rifaa Nord`. الإنجليزية «South Al-Shira’» |
| صويدرة | `Suwaidrah` | غير مؤكد | نقحرة من الرسم العربي (تطابق area_en) |
| طريق الجفر القديم | `l’ancienne route d’Al-Jafr` | مرجّح | `Al-Jafr` من المسرد؛ «القديم» صفة الطريق |
| طريق الأمير سلطان | `la route du Prince-Sultan` | مرجّح | عرف التسمية الفرنسي (سابقة `rue du Roi-Fahd`، `route du Roi-Abdulaziz`) |
| طريق قطر | `la route du Qatar` | مؤكد | ملاحظة مدخل `qatar` في المسرد |
| حساب رسمي (منشأة) | `profil officiel` | مرجّح | STYLE §8.15 |
| جلسة خارجية | `coin salon en plein air` | مرجّح | سابقة dining-a |
