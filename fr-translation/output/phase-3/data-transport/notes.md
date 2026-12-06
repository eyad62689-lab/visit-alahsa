# data-transport : notes du traducteur

169 clés, traduites depuis l’arabe. `fr.json` normalisé par `normalizeFr` (U+00A0, ’) ; `fr-typo lint phase-3` : 0 erreur, 0 avertissement. `seoTitle` 53 points de code, `seoDesc` 151. Les cinq `{tel:N}` et le lien `(page:visa)` sont conservés tels quels.

## (أ) مواضع استشارة الإنجليزية
- `groups.0.sections.2.paras.0`: أسماء فئات تذاكر سار الرسمية (Economy Saver, Economy, Business, Business Premium) للتأكد من المقصود بـ«الموفّرة» و«المميّزة». نُقلت وصفاً فرنسياً بحرف صغير: `économique à prix réduit, économique, affaires et affaires premium`. إن كان لسار أسماء فرنسية رسمية فهي المقدَّمة.
- أسماء المنشآت والتطبيقات اللاتينية (rulings §8): flyadeal، SAT (SAPTCO Alsa for Transportation)، Darb Alwatan، SAPTCO، Hafilat Al Ahsa، Jesr، Uber/UberX، Careem، Lumi، Budget Saudi، Mawgif. أُخذت من `context.json → en` لأن الموقع لا يحمل غيرها.

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
- `transport:lead`: الإنجليزية تضيف «as times and fares change» و«intercity bus»؛ العربية بلا هذه الإضافة. تُرجمت العربية.
- `groups.1.sections.5`: العربية تميّز نظام «مواقف» (الأمانة) من تطبيق «موقف» (المحفظة)؛ الإنجليزية تسمّيهما معاً «Mawgif». أبقيت التمييز: النظام `« Mawaqif »` (نقحرة من الرسم العربي، غير مؤكد)، والتطبيق `« Mawgif »` (اسمه اللاتيني، مرجّح). يحسمه المالك.
- `groups.0.sections.0.paras.0`: «تسمّيه شركات الطيران «الهفوف»»؛ الإنجليزية «Hofuf» (العرض الفعلي في محركات الحجز). كتبت صيغة المسرد `« Al-Hofuf »`. والقارئ يبحث في الحجز بـ«Hofuf»، فإن رأى المالك نقل العرض الحرفي فليكن `« Hofuf »`.
- `groups.0.sections.6.paras.0`: العربية «طوال مدة الإدخال»؛ الإنجليزية «for the whole period». تُرجمت العربية (`pendant toute la durée de l’admission`).

## (ج) ما يُظن خطأً أو نقصاً في الأصل (لم يُصلح)
- خلايا الأرقام غير المستخرجة في `ar.json` (أوقات درب الوطن `14:00`… وتعرفة الأجرة `2.1` و`0.9` و`10`): على التكامل أن يكتبها بالصيغة الفرنسية: `14 h`، `22 h 40`، `9 h`، `17 h 30`، `9 h 30`، `13 h 30`، `18 h`، `22 h`؛ و`2,1`، `0,9`، `10`.
- `groups.0.sections.5.src.2/3`: التسمية «الهيئة:» مختصرة بلا سابق في السطر نفسه (القارئ يرى قائمة مصادر). نُقلت `L’Autorité :` أمانةً؛ والأوضح `ZATCA :` كما في الإنجليزية، للمالك.
- «سار» اسماً للشركة و«ريال» برمز SAR في الصفحة نفسها: التباس بصري محتمل (`3,45 SAR` و`le site de SAR`). الإنجليزية تحمل الالتباس نفسه. لم أغيّر شيئاً.
- عنوان القسم «براً من دول الخليج» ومتنه «دول مجلس التعاون»: نُقل العنوان `les pays du golfe Arabique` (قرار الخليج) والمتن بالاسم الرسمي للمجلس.

## (د) glossary-requests
| العربي | الصيغة المستعملة | الثقة | المصدر/القاعدة |
|---|---|---|---|
| الخطوط الحديدية السعودية (سار) | `Saudi Arabia Railways (SAR)`، ثم `SAR` بلا أداة | مرجّح | الاسم اللاتيني المعلن (rulings §8) |
| قطار الشرق / شبكة قطار الشرق | `le train de l’Est` / `le réseau du train de l’Est` | غير مؤكد | ترجمة وصفية؛ لا صيغة فرنسية رسمية معروفة |
| سات (سابتكو ألسا للنقل) | `SAT (SAPTCO Alsa for Transportation)` | مرجّح | الاسم اللاتيني (سابقة Najm for Insurance Services في data-emergency) |
| سابتكو | `SAPTCO` | مؤكد | الاسم اللاتيني للشركة |
| درب الوطن | `Darb Alwatan` | مرجّح | الاسم اللاتيني (context.json) |
| طيران أديل | `flyadeal` (بحرف صغير كما تكتب نفسها) | مؤكد | علامة الشركة |
| تطبيق «حافلات الأحساء» | `l’application « Hafilat Al Ahsa »`؛ والخدمة نفسها `les bus d’Al-Ahsa` | مرجّح | الاسم اللاتيني للتطبيق |
| تطبيق «جسر» | `l’application « Jesr »` | مرجّح | context.json |
| نظام «مواقف» / تطبيق «موقف» | `« Mawaqif »` / `« Mawgif »` | غير مؤكد / مرجّح | انظر (ب) |
| الشركة الوطنية للمواقف | `la Société nationale de stationnement` | غير مؤكد | ترجمة وصفية؛ الإنجليزية «National Parking Company» |
| لومي، بدجت السعودية | `Lumi`، `Budget Saudi` | مرجّح | الاسم اللاتيني |
| أوبر، كريم | `Uber` (`UberX`)، `Careem` | مؤكد | العلامتان |
| مطار الأحساء الدولي | `l’aéroport international d’Al-Ahsa` | مرجّح | قاعدة المسرد |
| مطار الملك فهد الدولي | `l’aéroport international Roi-Fahd` | مرجّح | نمط `Roi-Abdullah` في المسرد (king-abdullah-park) |
| جسر الملك فهد | `la chaussée du Roi-Fahd` | مرجّح | «chaussée» الاسم الفرنسي المتداول للجسر البحري (King Fahd Causeway) |
| مؤسسة جسر الملك فهد | `l’Autorité de la chaussée du Roi-Fahd` | غير مؤكد | الإنجليزية «Authority» |
| طريق الملك عبدالله الدائري الداخلي / طريق دائري خارجي | `la rocade intérieure Roi-Abdullah` / `une rocade extérieure` | مرجّح | نمط Roi-X |
| هيئة الزكاة والضريبة والجمارك | `l’Autorité de la zakat, des impôts et des douanes` | غير مؤكد | ترجمة الاسم؛ لا صيغة فرنسية رسمية معروفة (ZATCA) |
| الهيئة العامة للنقل | `l’Autorité générale des transports` | غير مؤكد | ترجمة الاسم |
| مجلس التعاون (دول) | `les pays du Conseil de coopération des États arabes du Golfe (CCG)` ثم `CCG` | مؤكد | المسرد `gcc` |
| منفذ (بري) | `poste frontière` | مرجّح | المصطلح الفرنسي المعتاد |
| منفذ البطحاء | `le poste frontière d’Al-Batha` | مرجّح | نقحرة من الرسم العربي |
| منفذ الربع الخالي | `le poste frontière du Rub’ al-Khali` | مرجّح | المسرد `rub-al-khali` (رسم العين بـ’ وفق rulings §5) |
| الخفجي | `Khafji` | مرجّح | الاسم الفرنسي المتداول (بلا Al-)؛ البديل بقاعدة المسرد `Al-Khafji` |
| الجبيل | `Jubail` | مرجّح | سابقة rulings §5 (`la Commission royale de Jubail et Yanbu`) |
| سلطنة عُمان | `Sultanat d’Oman` (خلية جدول) | مؤكد | ملاحظة المسرد `oman` |
| المحطة الرئيسية (الحافلات) | `la station principale` | مرجّح | ترجمة وصفية |
| محطة حافلات الأحساء | `la gare routière d’Al-Ahsa` | مرجّح | |
| مدينة الملك عبدالله العسكرية | `la cité militaire Roi-Abdullah` | غير مؤكد | نمط Roi-X |
| الوسيطة 1 | `Al-Wasitah 1` | غير مؤكد | نقحرة من الرسم العربي (الإنجليزية «Alwasitah») |
| حي غرناطة | `le quartier Gharnatah` | غير مؤكد | نقحرة؛ لم يُستعمل `Grenade` لأنه اسم حي محلي |
| مدينة العمران 6 | `la ville d’Al-Omran 6` | مرجّح | المسرد `omran` |
| مجمع الدوائر الحكومية | `le complexe des administrations publiques` | مرجّح | ترجمة وصفية |
| المدينة الصناعية 4 | `la cité industrielle 4` | غير مؤكد | ترجمة وصفية |
| بلدة الشعبة | `la localité d’Al-Shu’bah` | مرجّح | المسرد `town-locality` و`shubah` (’ وفق rulings §5) |
| ذوو الإعاقة | `les personnes en situation de handicap` | مرجّح | العرف الفرنسي المعاصر |
| المرور / أمن الطرق / الإسعاف | `la police de la circulation` / `la sécurité des routes` / `l’ambulance` | مرجّح | سابقة data-emergency |

## (هـ) قرارات صياغة
- `transport:checked` (« — آخر تحقق: ») ← `, dernière vérification :` (الشرطة الطويلة ممنوعة؛ اللاحقة تُلصق بعد اسم المصدر). `srcLabel` مفرد `Source :` كالأصل (data-emergency جمعٌ لأن أصله «المصادر»).
- «تعرض» (flyadeal، Careem، Uber) ← `propose` في كل المواضع (STYLE §9.8).
- الحافلة بين المدن ← `autocar interurbain`؛ وحافلات المدينة ← `bus`.
- العملة: أول ذكر كامل في تعليق جدول الأجرة `riyals saoudiens (SAR)`؛ والخلايا والأسئلة بـ`SAR` وحدها (STYLE §4). الأسماء التجارية بلا علامات تنصيص؛ أسماء التطبيقات والنظام بين « » كما في الأصل.
- لا تنبيه جمعة في المسار 2 (القيصرية): الجدول لا يقترح زيارة صباحية (rulings §4).
- `groups.0.sections.6.paras.0`: «وأن تكون مالك المركبة» صيغت `que le véhicule vous appartienne` لأن `que vous soyez … ou …` عبارة ممنوعة في markers.json.
