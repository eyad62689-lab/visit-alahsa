# ملاحظات المترجم — data-markets-tools (المرحلة 3)

308 مفتاحاً، من العربية مباشرة. الإنجليزية في `context.json` استُشيرت في المواضع المذكورة أدناه وحدها. طُبّعت القيم بـ`normalizeFr` (المسافة غير المنقسمة U+00A0، والفاصلة العليا ’)، وأُضيفت المسافة غير المنقسمة يدوياً بين العدد و`V`/`Hz` (الوحدتان خارج قائمة `UNITS` في الأداة). `fr-typo lint phase-3`: صفر مخالفة في هذه الدفعة.

## قرارات
- **سوق ← marché أو souk:** «سوق المزارعين» ← `marché de producteurs` (مدخل `nav-markets`)، وكذلك الأسواق الزراعية الحديثة (`Marché central des légumes`، `Marché des dattes fraîches…`). ما وصفه الأصل «شعبياً» أو «تراثياً» ← `souk` (`Souk populaire`، `Souk du mercredi d’Al-Mubarraz`، `les souks du jeudi…`، `souks traditionnels`). المفتاح نوع السوق في الأصل نفسه، لا التنويع الأسلوبي. يُطلب تثبيته في المسرد (انظر الطلبات).
- **المزارعون ← producteurs** في كل الصفحة، اتساقاً مع `Marchés de producteurs`.
- **الرطب ← `dattes fraîches`** (ملاحظة مدخل `dates`)، و«الرطب والتمور» ← `dattes fraîches et dattes sèches`. لم أضع گلوس `routab` لأن المسرد لم يحسمه.
- **اللومي:** أول ورود في متن الصفحة بترتيب العرض هو بطاقة سوق عين اللويمي (البطاقات تُعرض قبل النصائح في `FarmersMarketsView.astro`)، فحمل الگلوس هناك: `lomi d’Al-Ahsa (citron vert séché)`، ثم `le lomi` وحده في النصائح. لا `citron noir`.
- **«اللومي الأحسائي»** ← `lomi d’Al-Ahsa` بالنسبة («الأحسائي» لا «الحساوي»). الإنجليزية تقول «Hasawi dried lime»، والعربية حاكمة. ومدخل `hasawi-lime` في المسرد يجمع «اللومي الأحسائي» مع «الليمون الحساوي» تحت `citron vert Hasawi`، وهذا يخالف حكم المرحلة 3 §2 (الحكم لرسم الأصل)، فاتّبعت الحكم.
- **«شمال الواحة»** ← `du nord de l’oasis` (وصف جغرافي، لا مكوّن `l’Oasis du Nord`): حكم §5.
- **«سوقٌ شعبي قديم»** ← `Un vieux souk populaire` لا `ancien` قبل الاسم (= «سابق»: STYLE §9.4).
- **القابس والمقبس:** القابس ← `fiche` (plug)، والمقبس ← `prise` (socket)، تفريقاً تقنياً يلزم الفرنسية. «محوّل القابس» ← `adaptateur de fiche`؛ «محوّل جهد» ← `convertisseur de tension`. «أطراف» المقبس ← `contacts` (لا `broches` التي هي أسنان القابس).
- **أزرار الواجهة:** الإجراء بالمصدر (`Ajouter`، `Inverser les devises`، `Télécharger le résumé`، `Effacer le voyage`، `Utiliser mon taux`، `Personnaliser ma liste`)، والدعوة بالأمر (`Commencez par le matin`، `Convertissez en riyals`، `Préparez votre valise pour Al-Ahsa`).
- **صيغ العدد:**
  - `expCount` و`packCount` و`outfit` تحمل رقماً يحرّكه السكربت، فأعدت صياغتها على §7 و§8.13: `Dépenses : {e} · Participants : {p}`، `Articles prêts : {d} sur {t}`، `Tenues de tous les jours : environ {n}`.
  - `hours`/`minutes`: الدالة `count` في `src/scripts/travel-tools.ts` تستعمل [1] للواحد و[0] لما سواه خارج العربية. فـ[0] و[3] `heures`/`minutes`، و[1] `1 heure`/`1 minute`، و[2] `2 heures`/`2 minutes` (لا يُستعمل خارج العربية).
- **الشرطة الطويلة في الأصل** (`rateCached`، `packDone`، `expFile`، `packFile`) أُبدلت: `;` في الأولى، ونقطة في `packDone` (`. Bon voyage !` تُلصق بعد `packCount`)، وفاصلة قبل `Visit Al-Ahsa` في اسمَي الملفين.
- **السهم:** `←` العربي (اتجاه التقدم في RTL) ← `→` في `faqs.1.linkText` (سابقة `FoodView.dineCta`).
- **`exp.h`** «الصحبة عليكم، والحسبة هنا» (سجع): `La compagnie, c’est vous ; les comptes, c’est ici` (المعنى والتقابل، بلا إضافة).
- **`time.first`/`time.second`** ← `La première fois` / `La deuxième fois`. و`time.zoneOf` تسمية حقل تتبعها خياران (`Ma ville` / `Al-Ahsa`): `Horaire exprimé à l’heure de`.
- **`pack.visaNote` + `pack.visaLink`** يُركَّبان في القالب بمسافة: «Avant de partir, vérifiez les conditions d’entrée dans le Guide des visas». سليمة نحواً بشرط بقاء الترتيب.
- **`fetched`:** `Données Google mises à jour le {d}.` تفترض أن `{d}` تاريخ كامل بالفرنسية (`6 décembre 2026`) من `fetchedLabel(lang)`. إن كان شيئاً آخر يُعاد النظر في `le`.
- **`seasonLink`** «متى تزور الأحساء؟» ← `Quand visiter Al-Ahsa ?`. يجب أن يطابق عنوان القسم الفرنسي الذي يحيل إليه (`planHref#practical`) عند التكامل.

## الحذف المفروض بالطول (حكم §7: مأذون في عنوان SEO ووصفه وحدهما)
- `markets:page.seoTitle` (59 نقطة ترميز، الحد 60): `Marchés de producteurs à Al-Ahsa : dattes, légumes et haraj`. سقط «الطازجة» من الرطب (`dattes` بدل `dattes fraîches`) و«الشعبي» من الحراج. المعلومتان باقيتان في المتن (البطاقات، و`kinds.souq`).
- `markets:page.seoDesc` (152، الحد 110–160): سقطت «المركزي» من سوق الخضار، و«الرطب» صارت `dattes de saison` (الموسمي باقٍ، والطزاجة في البطاقة). و«سوقا المزارعين» ← `producteurs d’…`. كل ذلك باقٍ في البطاقات.
- `tools:page.seoTitle` (60): `Outils de voyage pour Al-Ahsa : devise, heure, frais, valise`. «إلى» ← `pour` (`vers Al-Ahsa` ثقيلة مع «outils»).
- `tools:page.seoDesc` (156، الحد 160): سقط «قبل السفر» (+16 محرفاً تتجاوز الحد)، و«بين مدينتك والأحساء» ← `avec Al-Ahsa`، و«مصاريف الرحلة» ← `les frais`. المضمون باقٍ في `tabs.*` و`power.lead`.

## مواضع الاستشارة الإنجليزية والتعارض (العربية حاكمة)
- `FarmersMarketsView@heroLead`: الإنجليزية بأربعة نوائب (`{x4}`)، والعربية بثلاثة. اتّبعت العربية.
  - **للمطبِّق:** `{x1}` = `arCount(...)` يُنتج «ستة أسواق» بالعربية، و`{x2}`/`{x3}` كلمتا عدد عربيتان.
  - الفرنسية يلزمها `{x1}` = «6 marchés» (عدد واسم جمع)، و`{x2}`/`{x3}` عددان. صيغت الجملة لتصحّ بهما: «Al-Ahsa compte {x1} en activité confirmée, dont {x2} à Al-Hofuf et {x3} à Al-Mubarraz…». هذا من القوالب المركّبة (README-data، مسائل للحسم 2).
- `faqs.0.linkText`: الإنجليزية تضيف «(Arabic)». العربية بلا إشارة، فلم أضف. أقترح على المدير `(en arabe)` لأن الرابط يقود إلى مقال عربي (§8.7 «الشرح يسمّي علاقته»). القرار له.
- `markets:page.methodP` «أخبار البلدية» ← `les actualités de la municipalité`. الإنجليزية «municipal news» بالمعنى نفسه.
- `tools:page.cur.manualLabel`: العربية سؤال («كم وحدة…؟») والإنجليزية تسمية. اتّبعت العربية.
- `tools:cities.Asia/Kuwait` «الكويت»: المدينة لا الدولة (منطقة زمنية، والإنجليزية «Kuwait City»): `Koweït` بلا أداة (ملاحظة مدخل `kuwait`).

## أخطاء الأصل أو ملاحظات عليه (سُجّلت ولم تُصلح)
1. `faqs.0.q` يسأل عن أسواق «الخميس والسبت»، والجواب يذكر «الخميس والجمعة والسبت». ليس تناقضاً صريحاً، لكن السؤال أضيق من جوابه. نُقل كما هو.
2. `markets:page.seoDesc`: «سوقا المزارعين بعين اللويمي وأم سبعة» حذف «عين» قبل أم سبعة، واسم السوق في بطاقته «بعين أم سبعة». نُقل كما هو (`d’Umm Sab’ah`).
3. `tools:cities.Asia/Shanghai` = «بكين»، و`Asia/Kolkata` = «نيودلهي»: اسم المدينة يخالف معرّف المنطقة الزمنية. الصحيح أن المنطقتين تغطيان المدينتين، فالأرجح أنه مقصود. نُقلا `Pékin` و`New Delhi`.
4. «مفتوح الآن/مغلق الآن» و«الأوقات والتقييمات من خرائط قوقل» ترد مع `methodP` «لا نكتب مواعيد ثابتة»: لا تعارض (المواعيد من قوقل لا من التحرير)، للعلم فقط.

## مسائل للتكامل (ليست لغة)
- **`À {place}` و`à {city}` مع «Le Caire»:** الفرنسية تدمج الأداة (`au Caire`، `du Caire`)، فالقوالب `inPlace` («À {place}») و`gapNone` («à {city}») تُنتج «À Le Caire» و«à Le Caire».
  - `ahsaAhead`/`ahsaBehind` («sur {city}») و`sameTime` سليمة.
  - الحل المقترح على المطبِّق: إما معامل مصرَّف لكل مدينة، وإما `CITIES.fr` بـ«Caire (Le)». القرار للمدير، وقيمة `Le Caire` في الدفعة هي الاسم الصحيح.
- `listSep` = `", "`، و`and` = `" et "` بمسافتيهما.

## طلبات المسرد (glossary-requests)
| العربي | الصيغة المستعملة | الثقة | المصدر/المسوّغ |
|---|---|---|---|
| عين اللويمي | `Ain Al-Luwaimi` (m) | مرجّح | قاعدة النقل من الرسم العربي، وتطابق `name_en`. المسرد يقدّم «Ain» + گلوس `la source` مرة في المتن، ولم يُوضع هنا لأن الاسم لا يرد إلا في التسميات والوصف |
| سوق المزارعين بعين اللويمي / بعين أم سبعة | `Marché de producteurs d’Ain Al-Luwaimi` / `d’Ain Umm Sab’ah` | مرجّح | `nav-markets` + `ain-umm-sabah`. الباء هنا للموضع، فجاءت بـ`de` (قاعدة النقل 4) |
| المسعودي (حي بالمبرز) | `Al-Mas’oudi` | مرجّح | قاعدة النقل من الرسم. الإنجليزية Al-Mas‘oudi |
| حراج / حراج الأحساء | `haraj` (m) / `Haraj d’Al-Ahsa` | مرجّح | لا مقابل فرنسي دقيق: «marché aux puces» يوحي بالسلع المستعملة وحدها، والحراج يشمل الطيور. البطاقة تشرحه. يُقترح گلوس في المسرد إن ورد في متن جارٍ: `haraj (marché d’occasion)` |
| سوق الأربعاء بالمبرز | `Souk du mercredi d’Al-Mubarraz` | مرجّح | سوق شعبي ← souk. أيام الأسبوع بحرف صغير |
| سوق الخضار المركزي | `Marché central des légumes` | مرجّح | ترجمة بالمعنى |
| سوق الرطب والفواكه والخضار الموسمية | `Marché des dattes fraîches, fruits et légumes de saison` | مرجّح | ترجمة بالمعنى. «الموسمية» صفة للثلاثة |
| النطاق الزراعي | `Ceinture agricole` | غير مؤكد | ترجمة بالمعنى. «zone agricole» بديل ممكن |
| طريق الأمير محمد بن عبدالعزيز | `route du Prince-Mohammed-bin-Abdulaziz` | غير مؤكد | عرف التسمية الفرنسي للشوارع بالشرطات، على سابقة `king-abdullah-park` («Roi-Abdullah»)، و`bin` بحكم §5 |
| شارع خالد بن الوليد | `rue Khalid-bin-Al-Walid` | غير مؤكد | كسابقه. المصادر الفرنسية تكتب الصحابي «Khalid ibn al-Walid»، والحكم §5 يفرض `bin` |
| متحدث بلدية الأحساء | `le porte-parole de la municipalité d’Al-Ahsa` | مرجّح | مدخل `ahsa-municipality` هو «أمانة الأحساء». الأصل هنا «بلدية» فوحّدتها على `municipalité` نفسها. يُحسم: هل «بلدية» و«أمانة» مدخل واحد؟ |
| صحيفة الوطن | `le journal Al-Watan` | مرجّح | سابقة `journal Al-Yaum` (بلا مائل) |
| الهيئة السعودية للمواصفات والمقاييس والجودة | `l’Organisation saoudienne de normalisation, de métrologie et de qualité` | غير مؤكد | ترجمة بالقاعدة. لم أتحقق من اسم فرنسي رسمي. الاختصار الدولي SASO لم يرد في الأصل فلم يُضف. «صفحة الهيئة» ← `Page de l’Organisation` |
| Electrical Safety First | كما هو | مؤكد | اسم جهة لاتيني في الأصل |
| قابس / مقبس | `fiche` / `prise` | مؤكد | المصطلح الكهربائي الفرنسي المعياري |
| الرطب | `dattes fraîches` | مرجّح | ملاحظة مدخل `dates`، والگلوس `routab` معلّق |
| أسماء المدن (exonyms) | Dubaï، Mascate، Le Caire، Beyrouth، Londres، Athènes، Moscou، Tbilissi، Bakou، Mexico، Pékin، Séoul، Singapour، Manille، Dacca | مؤكد (Dacca مرجّح) | الصيغ الفرنسية المستقرة. Dacca صيغة Larousse التقليدية، و«Dhaka» شائعة في الصحافة الحديثة، فهي «مرجّح». الباقي بلا تغيير عن رسمه اللاتيني الدولي (Doha، Manama، Amman، Istanbul…) |
