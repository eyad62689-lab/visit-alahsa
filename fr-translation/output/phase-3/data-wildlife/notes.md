# data-wildlife — ملاحظات المترجم

97 مفتاحاً، من العربية مباشرة. الطباعة طُبّعت بـ`normalizeFr` (U+00A0)، و`fr-typo lint phase-3`: 0 خطأ، 0 تنبيه. الأسماء العلمية اللاتينية لا تمرّ بالترجمة (حقل `sci` في الكود)؛ الوحيد الوارد في النص (`Aphanius dispar`) بقي حرفياً.

## (أ) بنية الأحزمة (للتكامل والمراجع)
- القالب يركّب `{before} <i>{sci}</i>{after}`. فصيغ `before` جملةً تنتهي بفاصلة يليها الاسم العلمي بدلاً: `Elle est dominée par le roseau, Phragmites australis, et une étude…`. الضمير `Elle` يعود إلى عنوان الحزام (`La ceinture …`).
- `belts.1.after` و`belts.2.after` (قيمتهما «.») غائبتان عن `ar.json` فلم تدخلا `fr.json`؛ ملف `asfar-wildlife.fr.ts` يلزمه `"belts.1.after": "."` و`"belts.2.after": "."` كما في `de`.
- `photoBy` و`source` تسميتان بلا نقطتين (القالب يضيف `P.colon`)؛ التحقق أن `P.colon` للفرنسية `' : '`.

## (ب) مواضع استُشيرت فيها الإنجليزية / تعارض (العربية حاكمة)
- `belts.0.before`: العربية «القصب» ← `le roseau` (الإنجليزية «common reed»: الصفة لم تُنقل).
- `belts.3.before`: العربية «الرمث» بلا وصف ← `le rimth` (الإنجليزية تضيف «the desert shrub»: لم يُنقل؛ الاسم العلمي بعده يعرّفه).
- `birds.0`: «الطيور أشهر ما في البحيرة» ← `Les oiseaux font la renommée du lac`.
- `text.listNote`: «درسة الشعير» بين «» ← `le « dirsat al-sha’ir », un bruant,`. البدل `un bruant` من الإنجليزية («a bunting») ليُفهم أنه طائر؛ يُحذف إن رآه المراجع زيادة. المرجّح أن الاسم العربي لـ«Bruant proyer» (*Emberiza calandra*، Corn Bunting)، ولم يُكتب لأن الأصل لا يحدّد النوع (غير مؤكد).
- `birds.common-pochard.name` و`greater-flamingo.name`: الشرح العربي بين قوسين («البط الغطّاس الشائع»، «الفلامنجو») شرح لقارئ العربية لاسم محلي؛ الفرنسية بالاسم المعتمد وحده (`Fuligule milouin`، `Flamant rose`) على سابقة الإنجليزية.
- `refs.0.note` و`refs.8.note` و`refs.9.note`: العنوان العربي للمقال تُرجم بين « » وأُضيف `(en arabe)` على سابقة en/de (المصدر عربي اللغة، والعنوان المترجم وحده يوهم بمقال فرنسي). قرار توطين يُراجَع.
- `refs.8.note`: عنوان «البيئة تخصص…» (كناية بالوزارة) ← `Le ministère de l’Environnement affecte…`.
- `birds.barn-swallow.note`: «يرد باسم «خطّاف المخازن»» ← `Citée sous le nom arabe « khattaf al-makhazin »` (نقحرة؛ الترجمة الحرفية «hirondelle des granges» اسم فرنسي قديم للنوع نفسه فتلتبس بالاسم المعتمد).

## (ج) ما يُظن علّة في الأصل (لا يُصلح)
- `text.birds.1`: «مرزات البطائح» جمعاً و«العقاب المنقّط الكبير» مفرداً جنساً؛ نُقلا كما هما (`Les busards des roseaux` / `l’aigle criard`).
- `sources.field.label` «رصد ميداني 2024» و`refs.2.note` «سجلات رصد ميداني»: نُقلا `Observation de terrain, 2024` و`Observations de terrain :`.

## (د) أسماء الأنواع (المصدر والثقة)
المرجع: الأسماء الفرنسية المعتمدة من CINFO (Commission internationale des noms français des oiseaux) كما في Avibase، مطابَقة بالاسم العلمي في `asfar-wildlife.ts`.

| العربي | العلمي | الفرنسي | الثقة |
|---|---|---|---|
| الغطّاس الصغير | Tachybaptus ruficollis | Grèbe castagneux | مؤكد |
| بط أبو فروة | Tadorna ferruginea | Tadorne casarca | مؤكد |
| الحمراوي | Aythya ferina | Fuligule milouin | مؤكد |
| النحام الكبير | Phoenicopterus roseus | Flamant rose | مؤكد |
| النكّات الأبقع | Recurvirostra avosetta | Avocette élégante | مؤكد |
| الزقزاق الشمالي | Vanellus vanellus | Vanneau huppé | مؤكد |
| الطيطوي أحمر الساق | Tringa totanus | Chevalier gambette | مؤكد |
| البقويقة مخطّطة الذيل | Limosa lapponica | Barge rousse | مؤكد |
| أبو اليسر المطوّق | Glareola pratincola | Glaréole à collier | مؤكد |
| مرزة البطائح | Circus aeruginosus | Busard des roseaux | مؤكد |
| العقاب المنقّط الكبير | Clanga clanga | Aigle criard | مؤكد |
| عقاب بونلي | Aquila fasciata | Aigle de Bonelli | مؤكد |
| الرفراف الأبقع | Ceryle rudis | Martin-pêcheur pie | مؤكد |
| القمري الأوروبي | Streptopelia turtur | Tourterelle des bois | مؤكد |
| سنونو المخازن | Hirundo rustica | Hirondelle rustique | مؤكد |
| دجاجة الماء (birds.1، بلا اسم علمي في الكود) | Gallinula chloropus | gallinule poule-d’eau | مرجّح (الاسم العربي الشائع للنوع؛ الإنجليزية «Moorhen») |
| درسة الشعير | — | un bruant (« dirsat al-sha’ir ») | غير مؤكد (انظر ب) |

أسماء الأنواع حرف كبير أول في البطاقات (عرف CINFO للقوائم)، وصغير في النثر (`le grèbe castagneux`). «النحام» و«القمري» في اقتباس واس ← `« flamant »` و`« tourterelle »` (الجنس كما ورد في الأصل، بلا صفة النوع).

نباتات (المصدر: الاسم العلمي في الكود + المعاجم النباتية الفرنسية العامة):
| العربي | العلمي | الفرنسي | الثقة |
|---|---|---|---|
| القصب | Phragmites australis | le roseau | مؤكد |
| نبات ملحي | Halocnemum strobilaceum | une plante halophile | مؤكد (اسم جنس) |
| نوع من الهرم | Zygophyllum mandavillei | une espèce de zygophylle | مرجّح (zygophylle = جنس Zygophyllum؛ «fabagelle» خاصة بـZ. fabago فلم تُستعمل) |
| الرمث | Haloxylon salicornicum | le rimth | مرجّح (نقحرة من العربية؛ لا اسم فرنسي شائع) |
| الأرطى | — | l’arta | مرجّح (نقحرة؛ Calligonum، يرد «arta» في أدبيات الصحراء الفرنسية) |
| الطرفاء | — | le tamaris | مؤكد |
| الشنان | — | le shinan | غير مؤكد (نقحرة بقاعدة المسرد: sh لا ch) |
| البلطي | — | le tilapia | مؤكد |

## (هـ) glossary-requests (غير الأنواع)
| العربي | الفرنسي المستعمل | الثقة | المصدر |
|---|---|---|---|
| وكالة الأنباء السعودية (واس) | `l’Agence de presse saoudienne (SPA)` ثم `l’Agence de presse saoudienne`؛ التسمية القصيرة `SPA, 2021` | مرجّح | سابقة data-emergency/data-events الفرنسية |
| صحيفة عاجل | `le journal Ajel` | مرجّح | سابقة `journal Al-Yaum` (بلا مائل) و«Ajel» في مصادر المسارات |
| سعوديبيديا | `l’encyclopédie Saudipedia` أول ورود (belts.3.after) ثم `Saudipedia` | — | المسرد |
| السبخة / السبخات | `la sebkha` / `les sebkhas` | مؤكد | مصطلح جغرافي فرنسي مستقر |
| أرض رطبة | `la zone humide` | مؤكد | مصطلح بيئي (اتفاقية رامسار الفرنسية) |
| خوّاض / الخوّاضات | `limicole` / `Limicoles` | مؤكد | المصطلح الطيوري الفرنسي |
| الجوارح | `Rapaces` | مؤكد | |
| مراجعة علمية | `une synthèse scientifique` | مرجّح | «revue» تُقرأ مجلةً |
| الحزام (النباتي) | `la ceinture (végétale)` | مؤكد | مصطلح علم البيئة النباتية |
| مسح نباتي | `un inventaire botanique` | مؤكد | |
| سيارات الدفع الرباعي | `4x4` | مؤكد | |
