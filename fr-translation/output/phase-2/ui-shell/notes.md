# ملاحظات المترجم — ui-shell (phase-2)

المصادر (من العربية مباشرة): كتلة `ar` في `src/i18n/ui.ts` (45 مفتاحاً بالقائمة في الموجز)، و`CATEGORY_LABELS.ar` في `src/lib/categories.ts` (10)، وصيغ العربية في `src/data/oasis-facts.ts` (5)، و`FRIDAY_WORD` في `src/lib/plan-data.ts:15`، و`groupsHint` في `src/components/views/AttractionsView.astro:117`، و`OASIS_NAME` في `src/lib/schema.ts`. **63 مفتاحاً.**
`ar.json` مستخرج آلياً من المصدر (استيراد `ui.ts` و`categories.ts` بـnode، وقصّ نصي لـ`oasis-facts.ts` لأن استيراده يتعثر بمسار `../lib/schema` بلا امتداد).
ملاحظة مسار: `AttractionsView.astro` و`AboutView.astro` في `src/components/views/` لا `src/views/` كما في الموجز وخطة المرحلة 2.

`fr-typo.mjs lint phase-2`: لا مخالفة إلا TYPO (المسافات غير المنقسمة تضعها `fix`)، ولا عبارة من `markers.json`.

## قرارات
- **المسرد حاكم لكل تسميات التنقّل والتذييل والفئات** (`nav-*`، `foot-*`، `cat-*`، `ahsa-cuisine`): نُقلت حرفاً بالفاصلة العليا المنحنية ’ (المسرد يكتب بعضها بـ`'` مستقيمة).
- `nav.stores` «المتاجر» ← `Boutiques en ligne` (المسرد). «en ligne» ليست في العربية لكنها في المدخل الملزم، والقسم متاجر إلكترونية فعلاً.
- `nav.plan` `Préparer votre voyage` (المسرد، مصدر + vous: عرف «Préparer votre séjour» في مواقع الوجهات الفرنسية). الزرّ الذهبي يأخذ النص نفسه (C43-ب يطابقهما)، فلا تعارض.
- `nav.myTrip` `Mes lieux enregistrés` (حكم 1). لا يحمل «Mon voyage»: الاسم المتقاعد محروس في C43-ج (`RETIRED_TOOL_NAMES` بلا مدخل فرنسي بعد؛ للتكامل: إضافة `Mon voyage` إليها إن أُريد حراسته).
- `nav.langChange` «تغيير» ← `Changer` (إجراء واجهة = مصدر).
- `foot.col.plan` «خطّط» ← `Préparer`: «خطّط» نُقلت في الذاكرة `Préparez/Préparer` في كل المواضع (§9.8: كلمة واحدة = مقابل واحد)، وتقابل `Découvrir` في العمود المجاور.
- `foot.col.site` «الموقع» ← `Le site` (الموقع الإلكتروني، والعمود يضم «عن زوروا الأحساء» والسياسات والإبلاغ).
- `foot.l.getThere` «كيف تصل» ← `Comment venir` (الذاكرة: «كيف تصل؟» = `Comment venir ?` في `HYBRID_COPY.quick.arrive.0`). ليست `Accès et déplacements` (ذلك `foot-transport` «الوصول والتنقل»، صفحة أخرى).
- `foot.l.unesco` «واحة الأحساء في اليونسكو» ← `Patrimoine mondial de l’UNESCO` (المسرد `foot-unesco`، ملزم وإن لم يذكر «الواحة»).
- `foot.tagline`: الجملة الثانية «تجوّل بين البساتين والنخيل» من الذاكرة حرفياً (`ui:home.hero.title` = `Flânez entre jardins et palmiers`). «واحةٌ لها حكاية» ← `Une oasis qui a son histoire` (لا «riche d’histoire»: تفخيم؛ ولا «à raconter»: زيادة).
- `foot.independence`: «موقع إرشادي مستقل» ← `un guide en ligne indépendant`؛ «جهة حكومية» ← `organisme gouvernemental`؛ «هيئة رسمية» ← `autorité officielle`. جملة واحدة كالأصل. **هذا النص نفسه يصير `ORG_DESC.fr`** (خطة المرحلة 2 §4-ب، سابقة de/ru)، فالصيغتان متطابقتان في `about:sections.0.ps.0` و`about:lead` («guide»، «organisme gouvernemental»، «autorité officielle»).
- `fav.add` «احفظ المعلم» ← `Enregistrer ce lieu` لا `ce site`: الزر إجراء على بطاقة، و«Enregistrer ce site» تُقرأ في الواجهة حفظاً للموقع الإلكتروني (الالتباس الذي يدفعه حكم 5)، والمحفوظ يظهر في أداة `Mes lieux enregistrés` فتتسق التسمية. `fav.added` `Enregistré ✓` مذكر يطابق `lieu`.
- `list.title` «معالم الأحساء» ← `Sites à visiter à Al-Ahsa`: «المعالم» في التنقل = `Sites à visiter` (المسرد `nav-attractions`)، فالعنوان يطابق اسم القسم في الترويسة. البديل الأقصر `Les sites d’Al-Ahsa` إن رأى المدير «à visiter» زائدة.
- `list.lead`: النصف الثاني من الذاكرة حرفياً (`ui:home.feat.lead`: `D’une montagne percée de grottes à un port sur le golfe Arabique`). «من الأماكن التراثية في الأحساء إلى متاحف الأحساء» ← `Des lieux du patrimoine d’Al-Ahsa à ses musées` (تكرار «الأحساء» الثاني صار ضميراً، بلا إسقاط واقعة). الشرطة الطويلة ← نقطة. «ابدأ الاكتشاف» ← `partez à la découverte`.
- `list.search` `Rechercher un site…` على سابقة الذاكرة (`search.placeholder`)؛ السياق صفحة المعالم فلا التباس. `list.all` `Tous` يصلح للرقاقة `Tous (n)` ولزر الإعادة بعد `list.empty`.
- `CATEGORY_LABELS`: الثمانية من المسرد `cat-*`؛ `taste` = `Cuisine d’Al-Ahsa` (`nav-food`/`ahsa-cuisine`)؛ `events` = `Événements` (`nav-events`).
- `OASIS_FACTS`:
  - `palms.plus` «+2.5 مليون» ← `Plus de 2,5 millions`؛ `springs.plus` ← `Plus de 280` (سابقة de «Über»/ru «Более»؛ §8.13: `plus de` آمنة).
  - `palms.short` ← `2,5 millions`؛ `fruitTrees.short` «400 ألف» ← `400 000` (المسافة عادية هنا، و`fix` يجعلها U+00A0 بقاعدة الآلاف §4).
  - علامات العزل الاتجاهي (LRI/PDI) العربية لا تُنقل.
  - **تنبيه عرض:** في الرئيسية يظهر الرقم فوق لصيقة `fact.palms.l` المعتمدة في الذاكرة (`palmiers dans la plus grande oasis du monde`)، فتُقرأ «Plus de 2,5 millions / palmiers…» بلا `de`. بطاقة إحصاء منفصلة السطرين فتُحتمل، لكن الأسلم نحوياً أحد أمرين يحسمهما المدير: لصيقة `de palmiers dans…` أو إبقاء الحال. (`springs` لا مشكلة فيها: `Plus de 280 / sources artésiennes irriguent l’oasis`.)
  - `fruitsStatsSrc`: «تسجيل موسوعة غينيس» ← `le record du Guinness World Records`؛ «2020م» ← `2020` (علامة التقويم الميلادي لا مقابل لها بالفرنسية)؛ الوزارة بصيغة المسرد `mewa` (غير مؤكدة).
- `FRIDAY_WORD` ← `vendredi` **بحرف صغير**: مفتاح مطابقة لا يُعرض (`plan-data.ts:45`، `includes` حساس للحالة). **شرط على مقدمة `trail-historic-hofuf` الفرنسية (المرحلة 3):** جملة واحدة فقط تحمل `vendredi` بحرف صغير، وإلا يفشل البناء. صيغة STYLE §3 («Le vendredi, prévoyez…») تستوفيه؛ ولا تُكتب «Vendredi» في أول الجملة.
- `groupsHint` ← `Recherchez par nom ou parcourez les groupes ci-dessous.` (دعوة = أمر بـvous).
- `OASIS_NAME` «واحة الأحساء» ← `Oasis d’Al-Ahsa`: اسم عقدة JSON-LD مستقلة، فبلا أداة وبكبيرة أولى، على رسم عنوان اليونسكو الفرنسي (`unesco-property` يبدأ بـ«Oasis d’Al-Ahsa»). المسرد `al-ahsa-oasis` (`l’oasis d’Al-Ahsa`) صيغة الجملة.

## الأطوال المقيسة (محارف، مقابل الألمانية والتركية في `ui.ts`)

| المفتاح | الفرنسية | طول | de | tr | تجاوز الأطول |
|---|---|---|---|---|---|
| `lang.menu` | Langue | 6 | 7 | 3 | ✓ |
| `nav.g.discover` | Découvrir l’oasis | 17 | 18 | 15 | ✓ |
| `nav.g.taste` | Saveurs et achats | 17 | 22 | 19 | ✓ |
| `nav.g.visit` | Organiser votre visite | 22 | 23 | 19 | ✓ |
| `nav.trails` | Itinéraires | 11 | 6 | 7 | **+4** |
| `nav.map` | Carte | 5 | 5 | 6 | ✓ |
| `nav.events` | Événements | 10 | 15 | 11 | ✓ |
| `nav.leisure` | Souks, parcs et fermes | 22 | 23 | 25 | ✓ |
| `nav.food` | Cuisine d’Al-Ahsa | 17 | 17 | 15 | ✓ |
| `nav.dining` | Restaurants et cafés | 20 | 21 | 9 | ✓ |
| `nav.fruits` | Fruits de l’oasis | 17 | 12 | 14 | **+3** |
| `nav.stores` | Boutiques en ligne | 18 | 12 | 20 | ✓ |
| `nav.stayShort` | Où séjourner | 12 | 11 | 9 | **+1** |
| `nav.myTrip` | Mes lieux enregistrés | 21 | 9 | 16 | **+5** |
| `nav.plan` | Préparer votre voyage | 21 | 12 | 18 | **+3** |
| `nav.langChange` | Changer | 7 | 6 | 10 | ✓ |
| `nav.dine` | Restaurants et cafés | 20 | 21 | 22 | ✓ |
| `nav.stay` | Où séjourner | 12 | 11 | 9 | **+1** |
| `nav.blog` | Blog | 4 | 4 | 4 | ✓ |
| `fav.add` | Enregistrer ce lieu | 19 | 17 | 16 | **+2** |
| `fav.added` | Enregistré ✓ | 12 | 9 | 12 | ✓ |

**مبرر التجاوزات:** كلها صيغ المسرد الملزمة (`nav-trails`، `nav-fruits`، `nav-stay`، `nav-mytrip` بحكم 1، `nav-plan`)، ولا مقابل فرنسي أقصر صحيح: `Itinéraires` يذكرها STYLE §7 مثالاً على الأقصر الصحيح؛ «Fruits de l’oasis» لا تُركَّب كالألمانية؛ «Où séjourner» أقصر من «Hébergement» (11) بمحرف واحد زائد ودالّة. بحسب `Header.astro` لا يظهر في الشريط نفسه سطراً واحداً إلا عناوين المجموعات الثلاث (كلها ضمن الحد) و`Carte` و`nav.plan` (رابط + الزر الذهبي)؛ `trails` و`fruits` و`stayShort` داخل القوائم المنسدلة، و`myTrip` في الدرج وحده (`only: 'drawer'`). **الوحيد الذي يمسّ سطر الترويسة `nav.plan` (+3 على التركية)** فيلزم قياسه بـ`tools/measure-header-fit.mjs` على dist بعد التكامل. وإن ضاق: `Préparer le voyage` (18) لا تُسقط معنى.

تسميات التذييل (ليست في الترويسة، فلا حد سطر): `foot.l.unesco` 30 (المسرد)، `foot.l.getThere` 13، `foot.l.report` 19، `foot.l.contact` 14، `list.eyebrow` 15 — أطول من de/tr بلا أثر على سطر واحد.

## (أ) استشارة الإنجليزية
- لا شيء جوهري. نظرت في `nav.stores` (Online Stores) لأفهم أن «المتاجر» إلكترونية، وفي `fruitsStatsSrc` لتأكيد أن «تسجيل» = سجل الرقم القياسي.

## (ب) تعارضات عربي/إنجليزي (العربية حاكمة)
- `list.lead`: العربية تبدأ بـ«من الأماكن التراثية في الأحساء إلى متاحف الأحساء»؛ الإنجليزية والألمانية والتركية تخلو منها. تُرجمت العربية كاملة.
- `foot.l.unesco`: العربية «واحة الأحساء في اليونسكو»، الإنجليزية «UNESCO World Heritage»؛ المسرد حسمها بـ`Patrimoine mondial de l’UNESCO`.
- `nav.stores`: العربية «المتاجر» والإنجليزية «Online Stores»؛ المسرد مع الإنجليزية (`Boutiques en ligne`).
- `nav.stayShort`: العربية «إقامتك في الأحساء» والإنجليزية «Places to Stay»؛ المسرد `Où séjourner` (يُسقط «في الأحساء» كبقية اللغات، والسياق موقع الأحساء).

## (ج) ما يبدو خطأً أو التباساً في الأصل
- `list.lead`: تكرار «الأحساء» مرتين في الشق الأول (صيغة SEO على الأرجح). لم يُصلَح، والضمير الفرنسي يحمل المعنى نفسه.
- `nav.dining` و`nav.dine` متطابقان عربياً بمفتاحين، والتركية فرّقتهما (`Yeme içme` / `Restoranlar ve kafeler`). وحّدتهما بالفرنسية كالعربية والألمانية.
- تقني للتكامل: `CATEGORY_LABELS` تحمل فئتي `taste` و`events` في العربية دون الأوردية؛ و`OASIS_FACTS.springs.plus` نوعه `HomeLang` فلا يقبل `fr` قبل إضافتها إلى `HOME_LANGS`؛ و`homeHref` في `AttractionsView.astro:136` بلا فرع `fr` (يسقط إلى `/en/`)؛ وفاصل `lang.menu` في `Header.astro:156` يكتب `': '` بمسافة عادية قبل النقطتين (يلزم U+00A0 للفرنسية).
- C43-أ: نص الترويسة لـ`nav.dining` و`nav.stayShort` و`nav.leisure` يجب أن يساوي H1 صفحاتها حرفياً. صفحات المطاعم والإقامة الفرنسية غير مبنية في المرحلة 2؛ يوم تُبنى يكون H1 `Restaurants et cafés` و`Où séjourner` و`Souks, parcs et fermes`.

## (د) glossary-requests
| العربي | الفرنسي المستعمل | الثقة | ملاحظة |
|---|---|---|---|
| احفظ المعلم / محفوظ (زر) | Enregistrer ce lieu / Enregistré ✓ | مرجّح | استثناء من حكم 5 (`site`) لأن الزر يلتبس بحفظ الموقع الإلكتروني؛ يتسق مع `Mes lieux enregistrés` |
| كيف تصل (رابط) | Comment venir | مرجّح | من الذاكرة؛ يُميَّز من `foot-transport` |
| دليل الزيارة | Guide de visite | مرجّح | |
| موقع إرشادي مستقل | un guide en ligne indépendant | مرجّح | يُثبَّت لأنه يتكرر في `ORG_DESC` وصفحة من نحن |
| جهة حكومية / هيئة رسمية | organisme gouvernemental / autorité officielle | مرجّح | |
| واحة الأحساء (اسم عقدة مستقل، JSON-LD) | Oasis d’Al-Ahsa | مرجّح | ملحق بمدخل `al-ahsa-oasis` |
| الجمعة (مفتاح مطابقة) | vendredi | مؤكد | حرف صغير شرطاً |

## (هـ) صور
لا صور.
