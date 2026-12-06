# مراجعة — ui-shell (phase-2)

المراجع المستقل، مقابل `ar.json` مفتاحاً مفتاحاً، ثم قراءة الفرنسية وحدها في سياقها (`Header.astro`، `Footer`، `AttractionsView.astro`، `ChapterWater.astro`، `FruitsView.astro`). 63 مفتاحاً، **تعديل واحد**.

## التعديلات

| المفتاح | قبل | بعد | الفئة | السبب |
|---|---|---|---|---|
| `oasis-facts:OASIS_FACTS.fruitsStatsSrc` | Selon le record du Guinness World Records (octobre 2020) et les statistiques… | Selon le record enregistré par le Guinness World Records (octobre 2020) et les statistiques… | naturel / fidélité | «وفق **تسجيل** موسوعة غينيس»: «le record du Guinness World Records» يكرر record/Records ويُسقط فعل التسجيل؛ «enregistré par» يعيده ويجعل الجهة فاعلاً. |

ما سواه سليم وأمين، ولم يُبدَّل اختيار صحيح بمرادفه. أحكام المدير المطبَّقة: `fav.add` = `Enregistrer ce lieu` و`list.title` = `Sites à visiter à Al-Ahsa` باقيان (لا خطأ)، و`nav.myTrip` بحكم العينة 1.

### `nav.plan` (حكم المدير 4)
- **لا يظهر `nav.plan` في سطر الترويسة.** `Header.astro:291` يخفيه فوق 1180px (`.nav .nav-plan { display: none }`)، ويظهر تحتها زراً ذهبياً عريضاً داخل القائمة المطويّة (`min(100%, 360px)`) فلا ضيق. الذي يقع في السطر هو **الزر الذهبي `nav.planVisit`** (`Header.astro:192`، `white-space: nowrap`)، وC43-ب يُلزمه بمطابقة نص `nav.plan` حرفياً.
- `Préparer votre voyage` (21) هي أقصر صيغة أمينة: «خطّط» + «لرحلتك» = فعل + `votre voyage`. `Préparer le voyage` (18) تُسقط المخاطبة، و`Votre voyage` تُسقط الفعل، و`Planifier` أطول. وهي على المسرد `nav-plan` وتتسق مع اسم الصفحة في العينة (`Préparez votre voyage` في `HYBRID_COPY.gate.plan` و`HOME_COPY.rail.items.ch-plan`؛ المصدر في التسمية والأمر في الدعوة، STYLE §1).
- **الحكم:** تبقى. القياس بـ`tools/measure-header-fit.mjs` بعد التكامل هو الفيصل؛ إن فشل فالبديل `Préparer le voyage` (يُرفع للمدير حينها لأنه يُسقط «ـك»).

## مصطلحات المسرد
- كل تسميات التنقّل والتذييل والفئات مطابقة لمداخلها (`nav-*`، `foot-*`، `cat-*`، `ahsa-cuisine`، `guinness`، `mewa`) بالفاصلة العليا المنحنية.
- طلبات المترجم في notes (د) أؤيدها كما هي: `Comment venir`، `Guide de visite`، `un guide en ligne indépendant`، `organisme gouvernemental / autorité officielle`، `Oasis d’Al-Ahsa` (اسم عقدة JSON-LD)، `vendredi` (مفتاح مطابقة)، و`Enregistrer ce lieu / Enregistré ✓` استثناءً موثَّقاً من حكم 5.

## للمالك
- `mewa` «وزارة البيئة والمياه والزراعة» بصيغة غير مؤكدة (`le ministère de l’Environnement, de l’Eau et de l’Agriculture`)، مرفوعة أصلاً في `flagged.md`.
- `list.lead` و`nav.stores` و`foot.l.unesco`: الفرنسية على المسرد حيث يزيد أو ينقص عن العربية («en ligne»، «واحة الأحساء في اليونسكو» ← `Patrimoine mondial de l’UNESCO`)؛ لا جديد، للعلم.

## أخطاء الأصل العربي
- لا جديد غير ما في notes (ج): تكرار «الأحساء» في `list.lead`، وتطابق `nav.dining`/`nav.dine`.

## تعديلات على sample-1 (حكم المدير 2)
القالب `src/components/home/ChapterWater.astro:16-38`: بطاقة إحصاء من سطرين، `<span class="wf-n">` الرقم ثم `<span class="wf-l">` اللصيقة، تُقرأ جملة واحدة متصلة.

| المفتاح | الحالي | المقترح | السبب |
|---|---|---|---|
| `ui:fact.palms.l` (`output/sample-1/home/final.json`) | palmiers dans la plus grande oasis du monde | de palmiers dans la plus grande oasis du monde | الرقم `Plus de 2,5 millions` (`OASIS_FACTS.palms.plus`): «millions» اسم يلزمه `de` قبل المعدود. بلا `de` تُقرأ «Plus de 2,5 millions palmiers» خطأً نحوياً. |

الأرقام الثلاثة الأخرى في الفصل نفسه سليمة بلا تعديل:
- `Plus de 280` + `HOME_COPY.water.springsL` «sources artésiennes irriguent l’oasis» ← «Plus de 280 sources artésiennes irriguent l’oasis». (ملاحظة: الفصل يأخذ `C.springsL` لا `ui:fact.springs.l`؛ و`fact.springs.l` لا يستهلكه أي قالب في `src`.)
- `2018` + `ui:fact.unesco.l` «inscription au patrimoine mondial de l’UNESCO»: بطاقة «سنة + حدث» كالعربية «2018 / تسجيل اليونسكو للتراث العالمي»، مقبولة في بطاقة إحصاء.
- `{sitesCount}` + `ui:fact.sites.l` «sites et destinations à découvrir»: العدد دائماً جمع (> 1)، فالاتفاق آمن (§8.13).

## ملاحظات للتكامل
1. **`nav.planVisit`** ليس في مفاتيح الحزمة الـ63، وهو نص الزر الذهبي في سطر الترويسة. يأخذ `Préparer votre voyage` حرفاً (C43-ب)، وإلا فشل البناء.
2. **`nav.myTrip` في سطر الترويسة أيضاً**، خلافاً لما في notes («في الدرج وحده»): `Header.astro:169-171` يعرضه في `.plan-text` داخل `.hd-actions` فوق 760px. فالسطر يحمل `Mes lieux enregistrés` (21) و`Préparer votre voyage` (21) وعناوين المجموعات الثلاث و`Carte`. القياس بـ`measure-header-fit.mjs` إلزامي، ويُضاف `fr: '/fr/'` إلى `ALL_PAGES` فيه.
3. فاصل `lang.menu` في `Header.astro:156` يكتب `': '` بمسافة عادية؛ للفرنسية `' : '`.
4. `OASIS_FACTS.palms.short` يُستعمل في `FruitsView.astro` أمام لصيقة؛ لصيقة الفرنسية هناك (مرحلة لاحقة) تبدأ بـ`de` (`2,5 millions de palmiers…`)، و`400 000` بلا `de` (`400 000 arbres fruitiers…`).
5. `FRIDAY_WORD = 'vendredi'` بحرف صغير شرطاً (notes)، ويُنبَّه مترجم مقدمة `trail-historic-hofuf`.
6. `RETIRED_TOOL_NAMES` في `tools/check-nav-titles.mjs`: إضافة `Mon voyage` اختيارية؛ نص أداة المحفوظات الفرنسي لا يحملها.
7. بقية ملاحظات المترجم التقنية (`HOME_LANGS`، `homeHref` بلا فرع `fr`، H1 المطاعم والإقامة والأسواق لـC43-أ) قائمة.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 10 |
| الملاءمة الثقافية والأسلوب | 9 |
| سلامة اللغة والطباعة | 9 |
| اكتمال التوطين | 9 |

ما يمنع 10 في الأمانة: صيغ المسرد تزيد أو تنقص عن العربية في ثلاث تسميات (مقصود وموثَّق). وفي التوطين: `nav.planVisit` وفاصل `lang.menu` خارج الحزمة.
