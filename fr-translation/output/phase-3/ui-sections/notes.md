# ملاحظات المترجم — ui-sections (المرحلة 3)

48 مفتاحاً، من العربية مباشرة. طُبّعت القيم بـ`normalizeFr` (U+00A0، الفاصلة العليا ’)، وأُضيفت U+00A0 يدوياً في `n° {n}` و`{n} km` (النائب خارج نطاق الأداة). فحص node: المفاتيح والترتيب مطابقان، لا قيمة فارغة ولا حرف عربي ولا شرطة طويلة، والنوائب `{n}` `{op}` `{x1}` `{x2}` محفوظة. `fr-typo lint phase-3`: صفر خطأ وصفر تنبيه.

## قرارات
- **بطاقة الزيارة (أحكام §1):** `det.visitInfo` ← `Fiche de visite`؛ `det.openMaps` ← `Ouvrir dans Google Maps ↗` (صيغة §1). و«المواعيد والرسوم» في `det.hoursNotice` وفي `seoBenefits:hours-fees` ← `horaires et tarifs` (`Horaires`/`Tarifs` من §1).
- **`det.hoursNotice` / `.op`:** `Les horaires et les tarifs peuvent changer ; vérifiez-les auprès de {op} avant votre visite.` و`op` = `l’exploitant`. يُركَّب `auprès de` + `l’exploitant` بلا إدغام مشكل، وتصحّ الكلمة رابطاً وحدها حين يحمل المعلم `operatorUrl`.
- **`det.unesco` / `det.unescoNo`:** «مكوّن» ← `élément constitutif` (المسرد `component-part`)، و«موقع اليونسكو للتراث العالمي» ← `site du patrimoine mondial de l’UNESCO` (المسرد `world-heritage-site`). `n° {n}` بمسافة غير منقسمة؛ القسمة عند `{n}` سليمة.
- **«المعالم» ← `Sites à visiter`** في `crumb.attractions` (المسرد `nav-attractions`)، و«معلم» اسم جنس ← `site` (sample-1 حكم 5): `Articles qui mentionnent ce site`، `Restaurants et cafés près de ce site`، `Tous les sites →`.
- **الأسهم:** `←` العربي في أول التسمية (اتجاه التقدم في RTL) ← `→` في آخرها (`det.allLeisure`، `det.allSights`، `det.allStays`)، على نظيرها الإنجليزي وسابقة dining-a.
- **`det.allStays`** ← `Tous les hébergements →`، مطابق `StayDetailView.backLabel` في دفعة stay.
- **`det.nearDining.k.*`** ← `Restaurant` / `Café` / `Boulangerie` (سابقة `DiningDetailView.kindLabel`).
- **`det.faq`** ← `Questions fréquentes` (سابقة data-events وdata-markets-tools).
- **`list2.eyebrow` / `list2.title`** من fr_known والمسرد (`Guide de visite`، `Souks, parcs et fermes` = `nav-leisure`)؛ و`crumb.leisure` «الأسواق والمنتزهات» ← `Souks et parcs`.
- **«القيصرية العريقة» ← `le souk Al-Qaisariyah, chargé d’histoire`** (اسم المسرد كاملاً؛ الأصل يذكر «القيصرية» وحدها). و«خيرات الأحساء» ← `les richesses d’Al-Ahsa` (سابقة FoodView.heroSum «les richesses de l’oasis»). الأفعال الثلاثة في الأصل باقية ثلاثة.
- **`list.countLead`:** «جبلٍ مأهولٍ بالكهوف» ← `une montagne percée de grottes` (سابقة `home.feat.lead` و`list.lead`). `{n} sites` بالجمع: العدد عدد المعالم (أكثر من مئة)، فلا يقع المفرد (STYLE §8.13).
- **`list.top` + `AttractionsView@topSep`:** `Les principaux :` ثم القائمة؛ والفاصل الأخير `" et "` بمسافتين (الكود يضع `' '` قبل الأول و`', '` بين ما سواه: يلزم فرع `fr` في `topSep` يعيد `' et '` للأخير بلا فاصلة تسلسلية، كالألمانية).
- **`AttractionsView@heroLead`:** `Voici {x1} à Al-Ahsa : {x2}.` الأصل «هنا» بلا فعل؛ لم آخذ «places to shop and stroll» من الإنجليزية.
- **`distance:*`:** `moins de 1 km` («أقل من كيلومتر»؛ لا إدغام قبل رقم) و`environ {n} km`. بحرف صغير كنظائرها (en/de/ru).
- **`seoBenefits:*` بحرف صغير** (بعد النقطتين في الفرنسية، وعلى سابقة ru/de): `horaires et tarifs`، `horaires de visite`، `entrée gratuite`، `élément de l’oasis d’Al-Ahsa (UNESCO)`، `guide de visite`. إن كان القالب يكبّر أول حرف فلا أثر.
- **`det.area` ← `Secteur`** («المنطقة»؛ `Emplacement` محجوزة لـ«الموقع» في dining/stay). **`det.bestTime` ← `Meilleur moment`** (على صيغة أسئلة «ما أفضل وقت» المعتمدة في attr-02/04/05).
- **`det.fromPlace` ← `Sur place`** (عنوان المعرض الافتراضي «من المكان»: صور مأخوذة في الموقع). البديل الحرفي `Depuis le lieu` ركيك. للمراجع.
- **`det.photo` ← `photo`** بحرف صغير (يُركَّب بعد العنوان: `Titre — photo 1`).
- **`det.report`** ← `Vous avez relevé une information inexacte ? Signalez-la-nous` (المخاطبة في «لاحظتَ» باقية؛ «أبلغنا» أمر بـvous). المسرد `report-error` = `Signaler`.
- **`map.locate.err`:** الشرطة الطويلة في الأصل ← ` : `.

## الحذف المفروض بالطول (حكم §7)
- `meta.attractions.title` (57): `Lieux touristiques à Al-Ahsa : histoire, nature et musées`. «معالم تاريخية» ← `histoire` (الصيغة الكاملة `sites historiques, nature et musées` تبلغ 63).
- `meta.attractions.desc` (155 مع `{n}` محرفاً ثلاثياً، الحد 160): سقط «ومساجد» و«وتجارب» من التعداد، و«تفاعلية» من الخريطة، وقُدِّم العدد على «أماكن سياحية». المساجد باقية بالاسم (`la mosquée Jawatha`) وفي فئات الصفحة. الصيغة الكاملة 213.
- `meta.leisure.title` (58): `Souks, parcs et fermes à Al-Ahsa : guide achats et balades` («دليل التسوق والتنزه» مختصراً).
- `meta.leisure.desc` (154): سقط «العريقة» (باقية في `list2.lead`)، و«تسوّق» ← `Achetez`.

## مواضع الاستشارة الإنجليزية والتعارض (العربية حاكمة)
- `list.countLead`: الإنجليزية تُسقط «الأماكن التراثية والمتاحف»؛ اتّبعت العربية.
- `AttractionsView@heroLead`: الإنجليزية تضيف «places to shop and stroll»؛ اتّبعت العربية.
- `det.verifyNote`: «قبل الاعتماد» ملتبسة بين «اعتماد التحرير» و«اعتماد الزائر عليها» (الإنجليزية: «before relying on it»). اخترت `à confirmer avant validation` (أقرب إلى لفظ «الاعتماد»). للمراجع.
- `seoBenefits:unesco`: «ضمن واحة الأحساء في اليونسكو» ← `élément de l’oasis d’Al-Ahsa (UNESCO)`، على مصطلح `élément constitutif` ونظيري de/ru.

## للمطبِّق
- `AttractionsView@heroLead`: `{x1}` = `arPlaces(items.length)` و`{x2}` = قائمة عربية بالفئات وأعدادها. يلزم للفرنسية `{x1}` اسم معدود (`12 lieux`) و`{x2}` قائمة فرنسية (`Souks traditionnels (5), Fermes (4) et …`) بالفاصل `' et '` الأخير.
- `seoBenefits`: يلزم توسيع `BenefitLang` بـ`fr` وشروط الدليل بـ`label_fr`/`value_fr` (قيود الدفعة).

## أخطاء الأصل المحتملة (لم تُصلح)
- لا شيء.

## طلبات المسرد (glossary-requests)
| العربي | الفرنسي المستعمل | الثقة | المصدر |
|---|---|---|---|
| معلومات الزيارة (`det.visitInfo`) | `Fiche de visite` | مؤكد | أحكام phase-3 §1 |
| المشغّل (في سطر المواعيد) | `l’exploitant` | مرجّح | قاعدة |
| المنطقة (تسمية البطاقة) | `Secteur` | مرجّح | قاعدة |
| أفضل وقت (تسمية البطاقة) | `Meilleur moment` | مرجّح | سابقة أسئلة attr-02/04/05 |
| من المكان (عنوان المعرض) | `Sur place` | غير مؤكد | قاعدة |
| أكمل يومك | `Poursuivez votre journée` | مرجّح | قاعدة |
| بخط مستقيم (المسافة) | `à vol d’oiseau` | مؤكد | تعبير فرنسي مستقر |
| الأسواق والمنتزهات (فتات الخبز) | `Souks et parcs` | مرجّح | على `nav-leisure` |
| أسواق المزارعين والأسواق اليومية | `Marchés de producteurs et marchés quotidiens` | مرجّح | `nav-markets` وسابقة data-markets-tools |
