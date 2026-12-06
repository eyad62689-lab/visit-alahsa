# المرحلة 3: البيانات والأقسام (مصدر الترجمة العربي)

هذا الملف يخصّ دفعات البيانات والأقسام. دفعات المعالم `attr-*` موصوفة في `README.md`.

## التوليد

```
node fr-translation/output/phase-3/_extract/extract-phase-3.mjs
```

- السكربت حتمي ويمكن إعادة تشغيله. لا يأخذ أي وسيط، ولا يكتب إلا داخل `fr-translation/output/phase-3/<الدفعة>/` و`_extract/summary.json`.
- يستورد وحدات البيانات نفسها عبر `_extract/ts-loader.mjs`. هذا الملف خطّافات node تتيح استيراد `.ts` بلا امتداد، واستيراد JSON بلا سمات، واستيراد `astro/zod`.
- يقرأ نصوص الواجهات `.astro` بقارئ حرفي في `_extract/views.mjs`، ويقرأ ترويسات المطاعم والإقامة بحزمة `yaml`.
- يطبع جدول الدفعات وفحص المصدر العربي (lint)، ويكتب في `summary.json` الجدول والاستثناءات ومواضع الفحص.

### صيغ المفاتيح في `ar.json`

| الصيغة | المعنى |
|---|---|
| `ui:<key>` | مفتاح `src/i18n/ui.ts` (الصيغة نفسها في المرحلة 2) |
| `<View>.<path>` | ورقة من كتلة `ar` في `const C = localize(lang, {…})` داخل `src/components/views/<View>.astro` |
| `<View>.<X>.<path>` | ورقة من كتلة `ar` في ثابت `localize` آخر اسمه `X` |
| `<path>.vN` | النص العربي رقم N داخل ورقة هي تعبير برمجي، مثل `kind === 'x' ? 'مقهى' : …`، بترتيب المصدر |
| `<View>@<const>[.<prop>]` | نص عربي مكتوب مباشرة في الواجهة: الثابت الذي يحويه، ثم الخاصية إن وُجدت. اللاحقة `.2` للتكرار |
| `<View>@markup.N` | نص عربي داخل قالب الصفحة |
| `<module>:<path>` | ورقة من وحدة بيانات بمسارها: `events:` `trails:` `unesco:` `visa:` `transport:` `emergency:` `stores:` `markets:` `tools:` `wildlife:` `districts:` `dining:` `stay:` `distance:` `seoBenefits:` `tables:` |
| `fruits.<id>.<f>`، `fruitGroups.N.<f>` | صيغة عيّنة `sample-1/guide-food` نفسها. `id` اسم ملف الصورة بلا `-vN` |

- **النص الغني:** المصفوفة التي تخلط نصاً وروابط تُضمّ في سطر واحد بالصيغة `[نص](href)`، ويُكتب الهاتف `{tel:N}` والرابط الداخلي `[نص](page:visa)`.
  - المصفوفة التي كل عناصرها روابط بلا نص بينها تبقى بنوداً مستقلة (`….links.N.t`).
- **القوالب:** كل `${…}` يصير `{x1}` و`{x2}`…، ونص التعبير في `context.json → exprs`.
  - القالب الذي تحمل تعبيراته نصاً عربياً يُنقل خاماً ويوسم «مركّباً» (انظر «مسائل للحسم»).
- **الدوال:** الدالة في المصدر تُعرض ومعاملاتها نواقل، مثل `fetched(d)` ← `{d}`، ونصها الأصلي في `context.json → notes`.

## الدفعات

| الدفعة | المفاتيح | الكلمات العربية | المصادر |
|---|---|---|---|
| `data-fruits` | 109 | 1127 | `FruitsView.astro`، `data/fruits.ts`، `lib/tables.ts` |
| `data-events` | 239 | 1249 | `EventsView.astro`، `EventDetailView.astro`، `ui.ts` (`ev.*`)، `lib/tables.ts`، `data/events.ts` |
| `data-trails` | 133 | 1509 | `ui.ts` (`trails.*`، `meta.trails.*`)، `TrailsIndexView.astro`، `data/trails.json`، `data/trails.ts` |
| `data-unesco` | 44 | 506 | `UnescoComponentsView.astro`، `data/unesco-components.ts` |
| `data-visa` | 131 | 982 | `data/visa-guide.ts`، `ui.ts` (`foot.l.visa`) |
| `data-transport` | 169 | 1208 | `data/transport.ts`، `ui.ts` (`foot.l.transport`) |
| `data-emergency` | 173 | 1694 | `data/emergency.ts`، `ui.ts` (`foot.l.emergency`) |
| `data-stores` | 158 | 1401 | `ui.ts` (`stores.*`)، `StoresDirectoryView.astro`، `data/stores-directory.ar.json` |
| `data-markets-tools` | 308 | 1302 | `ui.ts` (`nav.markets`، `foot.l.tools`)، `FarmersMarketsView.astro`، `data/farmers-markets.ts`، `data/travel-tools.ts` |
| `data-wildlife` | 97 | 697 | `data/asfar-wildlife.ts` |
| `dining-a` | 178 | 1568 | `DiningView.astro`، `DiningDetailView.astro`، `data/districts.ts`، بطاقات `content/dining/*.md` الـ31 (area/blurb/alt)، وأول ثلاثة متون (dar-basma، karak-raslan، alkoot-hotel) |
| `dining-b` | 16 | 1391 | المتون الستة عشر الباقية من `content/dining/*.md` (من 19 منشأة تعبر عتبة الصفحة المفردة) |
| `stay` | 82 | 763 | `StayView.astro`، `StayDetailView.astro`، بطاقات `content/stay/*.md` ومتونها |
| `ui-sections` | 48 | 227 | `ui.ts` (`det.*`، `crumb.*`، `list.*`، `list2.*`، `meta.attractions|leisure.*`، `map.locate.err`)، `AttractionsView.astro`، `lib/distance.ts`، `data/seo-benefits.ts` |
| **المجموع** | **1885** | **15624** | |

- كل دفعة تحت 2000 كلمة.
  - `dining` وحده تجاوز الحد (2959 كلمة) فانقسم إلى a وb بالتوازن، ولم يُقسم متن منشأة بين جزأين.
  - `data-events` و`data-visa` لم يلزمهما تقسيم: 1249 و982 كلمة. تقدير 2563 كلمة للتأشيرة كان يعدّ الإنجليزية أيضاً.
- **`data-food` لم تُكتب لأنه لم يتبقَّ منها شيء.**
  - مفاتيح `FoodView` و`dishes.*` كلها (45) تطابق `sample-1/guide-food/ar.json` حرفاً بحرف.
  - لا مفتاح تغيّر، ولا جديد، ولا محذوف.
  - إن تغيّر المصدر بعد اليوم، يعيد السكربت كتابة `data-food/` بالفرق وحده.
- **التحقق من الاكتمال:** قورن مجموع كلمات المصدر بما استُخرج.
  - تطابقت أعداد كلمات التأشيرة والنقل و`RUNTIME` الأدوات.
  - الطوارئ زادت بشروح العبارات (`phraseGloss`).
  - الأسواق نقصت رابطاً عربياً واحداً، `faqs.1.linkHref`، وهو مسار لا نص.

## خطة التطبيق لكل دفعة (على نمط التركية)

| الدفعة | الهدف |
|---|---|
| `data-fruits` | `FRUIT_GROUPS_FR` في `src/data/fruits.ts` (على هيئة `FRUIT_GROUPS_TR`)، وفرعها في `fruitGroupsFor`، وكتلة `fr:` في `localize` بـ`FruitsView.astro`، وفروع `fr` لـ`fruitHeads`/`seoCore`/`description`، وحقل `fr` في تعليق `fruitsTable` (`lib/tables.ts`) |
| `data-events` | `TEXT_FR` في `src/data/events.ts` (`TranslatedTexts`: المواسم المتكرّرة العشرة، و`slug` يشارك الإنجليزية)، و`EVENTS_FR`، وكتلة `fr:` في `C` بالواجهتين (لا `O`)، ومفاتيح `ev.*`، وحقل `fr` في تعليق `eventsTable` |
| `data-trails` | `src/data/trails.fr.json` بمخطط `L10nSchema`، وتسجيله في `L10N` و`TrailLang`، ومفاتيح `trails.*`/`meta.trails.*`، وفرع `fr` لـ`DUR_AR`/`heroTitle`/`heroLead` في `TrailsIndexView` |
| `data-unesco` | `UNESCO_I18N.fr = { page, comps }` في `src/data/unesco-components-i18n.ts` |
| `data-visa` | `src/data/visa-guide.fr.ts` (`VISA_FR`) يولّده `tools/translation/apply-visa-guide.mjs` بعد توسيعه للفرنسية (يحوّل `[t](href)` إلى `{t, href}` ويبدّل المسارات إلى `/fr/`)، وإضافة `fr` إلى `VISA_LANGS` في `src/lib/visa-guide.mjs` |
| `data-transport` | `src/data/transport.fr.ts` وتسجيله في `transport-i18n.ts` (فتدخل `fr` في `TRANSPORT_LANGS`). تُعاد `{tel:N}` و`[t](page:visa)` إلى عناصر `Para` |
| `data-emergency` | `src/data/emergency.fr.ts` (`EmergencyPage` + `phraseGloss[]`) وتسجيله في `emergency-i18n.ts` |
| `data-stores` | `src/data/stores-directory.fr.json` (`lang/seo/sections/stores/faq`)، ومفاتيح `stores.*`، وفرع `fr` لـ`seoCore` |
| `data-markets-tools` | **معلّق على قرار** (انظر القائمة التالية). إن فُتحت الصفحتان: كتلة `fr` في `PAGE` و`RUNTIME` و`MARKETS[].name|area|blurb` بتوسيع `MarketsLang`/`ToolsLang`، وعمود فرنسي في `CITIES`، و`nav.markets`/`foot.l.tools`، وتعديل شرطَي `ar \|\| lang === 'en'` في `Header.astro`/`Footer.astro`/`HomeTaste.astro` |
| `data-wildlife` | `src/data/asfar-wildlife.fr.ts` (`Record<key, string>` بمفاتيح `WILDLIFE_STRINGS`) وتسجيله في `asfar-wildlife-i18n.ts` |
| `dining-a` | `area_fr`/`blurb_fr`/`alt_fr` في ترويسة كل منشأة، و`DISTRICT_NAMES.fr`، وكتلة `fr:` في `localize` بـ`DiningView`/`DiningDetailView`، وفرع `fr` في سلاسل الاختيار (`area`/`alt`/`blurb`/`href`). سلاسل الاختيار تحمل فرع `tr ?` مكرّراً، ويُضاف `fr` مرة واحدة |
| `dining-b` | `body_fr` نصاً خاماً بلا ماركداون في ترويسات المنشآت (19 متناً: 3 في `dining-a` و16 هنا) |
| `stay` | `area_fr`/`blurb_fr`/`alt_fr`/`body_fr`، وكتلة `fr:` في `StayView`/`StayDetailView`، وفروع `fr` لـ`ACT`/`pageTitle`/`description` |
| `ui-sections` | مفاتيح `ui.ts` في مناطق `@fr-apply` (على نمط `apply-phase-2.mjs`)، و`DIST_LABELS.fr` في `lib/distance.ts`، وفرع `fr` في `AttractionsView`. أما `seoBenefits` فيحتاج قراراً بنيوياً (انظر «مسائل للحسم») |

**مشترك بين الدفعات:**
- ملفات المسارات `src/pages/fr/<route>/` تُنسخ عن نظائرها في `src/pages/tr/`: events، food، fruits، getting-around، emergency، online-stores، restaurants-cafes، stay، trails، unesco، visa-guide، souqs-parks-farms، لكلٍّ `index.astro`، وللأربعة events وrestaurants-cafes وstay وtrails `[slug].astro` أيضاً.
- وحدات `page:*` في `check-fr-coverage` تُغلق بها.
- كل كتابة تمرّ بـ`normalizeFr` (`tools/fr-typo.mjs`) كما في المرحلة 2.

## صفحات عربية/إنجليزية فقط بقرار، والاقتراح لكل منها

| الصفحة | الوضع | الاقتراح |
|---|---|---|
| أسواق المزارعين `/farmers-markets/` | `MarketsLang = 'ar' \| 'en'`، والرابط في Header/HomeTaste مشروط بـ`ar \|\| en` | دفعتها جاهزة في `data-markets-tools`. أقترح فتحها للفرنسية: محتواها وقائع مؤرخة قصيرة، ومرتبطة بصفحة الأسواق والمنتزهات المترجمة |
| أدوات السفر `/travel-tools/` | `ToolsLang` ثنائي، ورابط التذييل مشروط | دفعتها جاهزة في `data-markets-tools`. أقترح فتحها، وهي مفيدة للزائر الفرنسي (فرق التوقيت، المقابس). `CITIES` يلزمه عمود فرنسي، وأسماء العملات آلية |
| أدلّة الجولات `/tour-guides/` (`guides.*`، 82 مفتاحاً) | ar/en فقط، ولا مسار في tr | تبقى خارج الخط إلى أن يقرر المالك. فيها بيانات أشخاص (لغات المرشدين وأرقامهم) يُراجَع عرضها بلغة جديدة قبل الترجمة |
| الألعاب `/play/*` | ar/en فقط | المرحلة 4–5 بحسب PLAN. لا دفعة هنا |
| «من نحن» `/about/` | موجودة في `src/pages/fr/about` | لا عمل. كانت في قائمة «ar/en فقط» ولم تعد كذلك |
| الفعاليات المؤقتة (`wb-expo-2026`، `asala-alsharq-2026`، `alahsa-esports-2026`) وكتل `O` | ar/en فقط بالبنية (`RECURRING_IDS`) | تبقى كذلك على سابقة zh/de/ru/ur/tr |
| فقرات «الجواب الافتتاحي» (`EventsView@answerAr`، `StayView@stayAnswerAr`، `DiningView@countsAr`/`townsAr`/`hofufFaq`/`mubarrazFaq`، `FarmersMarketsView@heroLead`) | ar/en، وde/ru كتبتا قوالبهما، وtr بلا شيء | نُقلت في الدفعات ليقرر المدير. أقترح قوالب فرنسية بمعاملات مسمّاة على سابقة de/ru. لا تُترجم المركّبة كلمة بكلمة |

## وحدات تقرير التغطية التي لم تدخل دفعة، والسبب

| الوحدة | السبب |
|---|---|
| `ui:plan.*` (33، ومنها `plan.visa` و`plan.transport` و`plan.tools.*`) | لا تظهر إلا في `PlanTripView`/`PlanView`، وهما من المرحلة 4–5 |
| `ui:map.*` (عدا `map.locate.err`)، `ui:tmap.*`، `ui:meta.map.*` | صفحتا الخريطة (المرحلة 4–5). `map.locate.err` دخل `ui-sections` لأن زر «كم يبعد عني» في صفحة المعلم يستعمله |
| `ui:blog.*`، `ui:meta.blog.*`، `ui:crumb.blog` | المدونة (المرحلة 4–5) |
| `ui:guides.*` | أدلة الجولات (ar/en بقرار) |
| `ui:advisor.*` | المستشار (المرحلة 4–5، محجوز منذ المرحلة 2) |
| `ui:cat.*` | لا يُعرض إلا في `HomePaths` داخل الرئيسية الهجينة (`HYBRID_LANGS = ar/en`) |
| `ui:foot.l.play` | الألعاب |
| `ui:foot.l.routes`، `foot.l.historic/nature/taste/stay`، `nav.discover`، `lang.switch` | لا يستعملها أي مكوّن (مفاتيح ميتة). `lang_switch` في `analytics.ts` اسم حدث لا مفتاح |
| `ui:det.openAmap`، `det.ar`، `det.arNote` | `openAmap` للصينية وحدها (خرائط 高德)، ورابط المجسّم يظهر في الصفحة العربية وحدها |
| `dining`/`stay`: `name` و`description` | الصفحات غير العربية تعرض `name_en`، والمخطط بلا `description_fr` (لا يوجد إلا `blurb_fr`/`area_fr`/`alt_fr`/`body_fr`). التقرير يعدّهما لأن لهما `_en` |
| متون 12 مطعماً و12 إقامة تحت العتبة | لا صفحة مفردة خارج العربية (`words(body_en) < 100`)، فالبطاقة تقود إلى خرائط قوقل. القائمة في `summary.json` |
| `events`: البنود المؤرخة لنسخة اللومي 2026 المنتهية (`lomi.sections.1`، `faq.0/2/3`) | لا تُحمل إلى الخطوط المترجمة (سابقة TEXT_DE/RU/UR/TR) |
| `stores`: `meta`، `seo.keywords`، `evidence_internal`، `flags`، `docx_row` | لا تظهر في الصفحة |
| `module:tables`: `practicalTable` (`nameHead`، تعليق المواعيد والرسوم) | لا يُعرض إلا في `PlanTripView` |
| `DetailView@regionName`، `AttractionsView@groupsHint` | الأول `addressRegion` في JSON-LD (الفرنسية تأخذ «Al-Ahsa» اللاتيني)، والثاني تُرجم في المرحلة 2 |
| `module:play*`، `module:view:Play*`، `Blog*`، `MapView`، `TerrainMapView`، `PlanTripView`، `PlanView`، `HomeChaptersView`، `module:cmp:Advisor`/`Search`/`LangSuggest`، `module:page:404` | خارج المرحلة 3 بحسب PLAN §5 |
| `module:view:TransportView`/`EmergencyView`/`TravelToolsView`/`VisaGuideView`/`TrailView` | لا نص عربي فيها؛ كل نصها من وحدات البيانات أعلاه. تُغلق في التقرير حين تُضاف فروع `fr` |
| `module:cmp:Header`/`Footer` | لا نص فيهما خارج `ui.*`. مفاتيح الروابط الجديدة (`foot.l.visa/transport/emergency/tools`، `nav.markets`) وُزّعت على دفعاتها |

## مسائل للحسم

1. **صيغ العدد:** للعربية خمس صيغ في `cd.pre.*`/`cd.left.*` (one/two/few/many/other)، وللفرنسية صيغتان.
   - اقتراحي على سابقة tr: تُترجم one وother، وتُملأ two وfew وmany بنص other.
   - المفاتيح مكرّرة بين `EventsView` و`EventDetailView`، فتُترجم مرة وتُنسخ.
2. **القوالب المركّبة** الثلاثة: `EventsView@answerAr`، `TrailsIndexView@heroLead`، `DiningView@townsAr`.
   - تعبيراتها تحمل عربية (أسماء مدن، صيغ مثنى)، فلا تصلح ترجمتها حرفياً.
   - الاقتراح: قالب فرنسي جديد بمعاملات مسمّاة يكتبه المطبِّق، يراجعه المترجم كنص.
   - فقرات «الجواب الافتتاحي» كلها رهن البند 2 في القائمة السابقة.
3. **مفاتيح تركها خط tr:** `seoTitle`/`seoDesc` لثماني فعاليات، و`lomi.hours` و`faq.4/5`، و`wafrah-winter.hours`/`sections.0`، و`palm-village.after.seo*`.
   - هي في الدفعة وقائمتها في `data-events/constraints.md`.
   - بعضها بلا نظير إنجليزي، مثل `bisht.seoDesc`، فالعنوان الإنجليزي يُركَّب آلياً.
   - هل تكتب الفرنسية عنواناً ووصفاً يدويين أم تتبع التركيب؟ أقترح الكتابة، فالحدود مقيسة في القيود.
4. **`seoBenefits`:** معجم «فائدة العنوان» (ar/en/ru/de) يحتاج `fr` في الحقل، و`BenefitLang`، وشروط الدليل (`label_fr`/`value_fr`).
   - هذا يمسّ عناوين صفحات المعالم التي يتولاها وكيل `attr-*`، فالتطبيق يُنسَّق معه.
5. **`data-markets-tools`:** هل تُفتح الصفحتان للفرنسية؟ (البند 1 في القائمة السابقة.)
6. **الفواصل:** `AttractionsView@topSep` («، و»)، و`trails:listSep` و`transport:listSep` («، »).
   - تُترجم إلى «, » و« et » مع مسافاتها. ذُكرت لأن قيمها بلا كلمات.
7. **المصدر اللاتيني في المسارات:** `trails:sources.unesco-decision` («UNESCO Decision 42 COM 8B.16») بلا نظير عربي.
   - مخطط L10n يلزمه مدخل لكل مصدر، وقد كيّفه tr بلغته.
8. **أسماء المتاجر:** تُنقحر، أم يُستعمل الاسم اللاتيني الذي يعلنه المتجر؟ سابقة tr نقحرت وترجمت الجزء الوصفي («Eş-Şira Hurma»).
9. **وصف المطاعم والإقامة (`description`):** لا حقل فرنسي في المخطط.
   - إن أُريد وصف SEO مكتوب للصفحة الفرنسية (على سابقة `description_de`/`seoTitle_de`)، يلزمه توسيع المخطط ودفعة إضافية من `description`، وعددها: مطاعم 19، إقامة 1.

## أخطاء ومراجعات في المصدر العربي (سُجّلت ولم تُصلح)

**«الحساوي» خارج الأعلام المستثناة** (قاعدة «الأحسائي»؛ المستثنى: البشت والحياكة، والأرز، والخبز الأحمر، و«معرض اللومي الحساوي»، و«مزرعة الليمون الحساوي»):

| الدفعة | المفتاح | الموضع |
|---|---|---|
| data-stores | `stores:stores.store-03.description` | «تمر الرزيز الحساوي»، «والقهوة والحلويات الحساوية» |
| data-stores | `stores:stores.store-04.description` | «وكيكة التمر الحساوية»، «واللومي الحساوي» |
| data-stores | `stores:stores.store-06.description` | «قلة» و«شنة» «ابن زيد الحساويتين» |
| data-stores | `stores:stores.store-11.description` | «والطحينية والسمسم الحساوي» |
| data-stores | `stores:stores.store-19.description` | «يصنع العقال الحساوي» |
| data-stores | `stores:stores.store-23.description` | «والليمون الحساوي» |
| data-stores | `stores:stores.store-24.description` | «والحلوى الحساوية» |
| data-stores | `stores:stores.store-26.description` | «تحوّل اللومي الحساوي» |
| data-stores | `stores:faq.6.q` و`faq.6.a` | «يُستخدم اللومي الحساوي» |
| data-stores | `stores:faq.8.a` | «مثل العقال الحساوي» |
| dining-b | `dining:sharq-alqaisariah.body` | «ويقدّم المطبخ الحساوي»، «السليق والمجبوس الحساوي» |

- **إيجابيات كاذبة على الأرجح، للعلم:**
  - `stores:stores.store-26.name` = «لومي حساوي»: علامة تجارية يسمّي بها المتجر نفسه.
  - `events:lomi.intro` يذكر «معرض الليمون الحساوي» اسماً بديلاً للمعرض.
- **يُقرَّر:** هل أوصاف المتاجر نصوص أكّدها أصحابها (`confirmed_by_owner`) فتُعامَل كاقتباس؟ أم تُصحَّح في العربية؟ وفي الحالين تكتب الفرنسية «d’Al-Ahsa».
- **`stores-directory.ar.json → meta.counts`:** `total: 38` و`other: 16`، والفعلي 39 متجراً منها 17 في «منتجات أخرى». بيانات وصفية لا تُعرض، لكنها تخالف المحتوى.
- **فحوص بلا مخالفة في هذه الدفعات:** «أكبر واحة نخيل/طبيعية»، و«الناقة»، و«اللومي الأسود»، والأرقام غير اللاتينية، و«قصر الملك عبدالعزيز بالعقير».
- **ملاحظة كود لا لغة:** سلاسل الاختيار في `DiningView.astro` (السطور 70–72) تحمل الفرع `tr ? (d.x_tr ?? d.x_en)` مرتين. لا أثر له على المخرج، لكنه يلزم الانتباه عند إدراج فرع `fr`.
