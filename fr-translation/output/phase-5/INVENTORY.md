# حصر المرحلة 5 — الخريطتان، الألعاب ومركزها، المخطِّط، المستشار

> الفرع `i18n/fr-phase-5` · 2026-12-07 · قراءة واستخراج فقط، بلا تعديل تحت `src/`.
> الأعداد في الجدولين المولَّدين أدناه يكتبها `extract-phase-5.mjs` (لا تُحرَّر يدوياً). `node fr-translation/output/phase-5/extract-phase-5.mjs --check` يخرج 1 إن تغيّر المصدر أو المخرجات.

## 0. الأرقام

<!-- surfaces:begin -->
| السطح | السلاسل | الكلمات العربية |
|---|---|---|
| الخريطة التفاعلية (`map`) | 15 | 105 |
| خريطة التضاريس (`terrain`) | 15 | 78 |
| رحلتي (`mytrip`) | 24 | 108 |
| خطّط لرحلتك (`plantrip`) | 92 | 1136 |
| ألوان الأحساء (`alwan`) | 158 | 523 |
| مستكشف الأحساء الصغير (`explorer`) | 80 | 377 |
| رحلة الدمج 2048 (`merge`) | 124 | 629 |
| كتل الواحة (`blocks`) | 53 | 206 |
| مركز الألعاب (`hub`) | 15 | 122 |
| المستشار (الواجهة) (`advisor`) | 14 | 96 |
| **المجموع** | **590** | **3380** |
<!-- surfaces:end -->

- «الكلمات» = عدد الكلمات العربية في السلاسل المستخرجة (`arWords` من أدوات المرحلة 3). «سلسلة» = مفتاح واحد في `ar.json`.
- خارج العدّ عمداً: موجّه النظام للمستشار (إنجليزي بلا أصل عربي)، و`TOPIC_WORDS` (كلمات تحليلات تُؤلَّف لا تُترجم)، وعناوين المعالم وملخّصاتها التي تقرؤها الواجهات (لها `title_fr`/`summary_fr` منذ المرحلة 2)، والعلامة المائية `explorer:runtime.wmAr` «الأحساء» (تبقى عربية، انظر §4).

## 1. مخطط المفاتيح (ثابت، قابل للعكس)

| الصيغة | المعنى | مثال |
|---|---|---|
| `ui:<key>` | مفتاح `src/i18n/ui.ts` (كتلة `ar`) | `ui:map.title` |
| `<View>.<path>` | ورقة في كتلة `ar` من `const C = localize(lang, {…})` | `PlanTripView.faq.5.a` |
| `<View>@<const>[.<prop>][.N]` | حرفية عربية مضمّنة خارج `localize`؛ `.2` `.3` للتكرار بالاسم نفسه | `PlanTripView@ITIN.h.2` |
| `<View>@markup.N` | حرفية عربية في قالب الصفحة | `TerrainMapView@markup.0` |
| `HomeEventsNow@C.<prop>` | فرع `ar` من `const C = ar ? {…} : {…}` | `HomeEventsNow@C.lead` |
| `tables:practical.<nameHead\|caption>` | قاموسا `practicalTable` في `src/lib/tables.ts` | `tables:practical.caption` |
| `play:page.<path>` | `PLAY_PAGE.ar` في `src/data/play.ts` | `play:page.games.merge.1` |
| `alwan:art.<id>` · `alwan:page.<path>` · `alwan:runtime.<path>` | `ALWAN_ART[].ar` بمعرّفه · `ALWAN_PAGE.ar` · `ALWAN_RUNTIME.ar` | `alwan:runtime.colorNames.3` |
| `explorer:places.<id>.<title\|fact>` · `explorer:page.*` · `explorer:runtime.*` | `EXPLORER_PLACES` · `EXPLORER_PAGE.ar` · `EXPLORER_RUNTIME.ar` | `explorer:places.asfar.fact` |
| `merge:stages.<target>.<name\|note\|tip>` · `merge:page.*` · `merge:runtime.*` | `MERGE_STAGES` بالهدف (64…2048) · `MERGE_PAGE.ar` · `MERGE_RUNTIME.ar` | `merge:stages.512.tip` |
| `blocks:copy.<path>` | `BLOCKS_COPY.ar` | `blocks:copy.shapes.tee` |
| `blocks:copy.piece.0` · `.1` · `.tpl` | مصفوفة `piece` العربية: حرفيتان + قالب يُولَّد للأحجام 3..10؛ في `.tpl` يحلّ `{x1}` محلّ `${index + 3}` | `blocks:copy.piece.tpl` |
| `blocksManifest:<name\|short_name\|description>` | `public/oasis-blocks/manifest.ar.webmanifest` | `blocksManifest:description` |

- المسار بعد البادئة هو المسار الحرفي في الكائن (المصفوفات بفهرسها من 0)، فالعكس عند الدمج = كتابة القيمة في كتلة `fr` بالمسار نفسه.
- العناصر النائبة تُحفظ حرفياً: `{n} {m} {t} {s} {x} {r} {c} {v} {a} {b} {shape}` من المصدر، و`{x1}` لتعبير مضمَّن (أدوات المرحلة 3).
- لكل دفعة `context.json` فيه `en` (المقابل الإنجليزي للمفتاح نفسه، مرجع لا مصدر) و`fr_known` (صيغ المسرد وعناوين البطاقات المعتمدة لأعلام ترد في الدفعة).
- مفاتيح بلا مقابل إنجليزي التقطه القارئ (`summary.json` → `no_english_counterpart`): `TerrainMapView@markup.0`، `PlanTripView.faq.16.q/a` (الإنجليزية فيها سؤال الفطور نفسه لكن عنصرها يحمل `more` فلم يلتقطه القارئ؛ لم أتحقق من تطابق الترتيب يدوياً لكل البنود)، `PlanTripView@MORE.label`.

## 2. الأسطح

### 2.1 الخريطة التفاعلية `/fr/map/`
- **المصدر:** `src/components/views/MapView.astro` + صفحة `src/pages/en/map.astro` (نمط `/tr/map.astro`). النصوص: مفاتيح `map.*` (11) و`meta.map.title|desc` في `ui.ts`، وكائن `loc` المضمَّن (ar/en/ru/de) ومنه `MapView@loc.pre` و`MapView@loc.link`.
- **التركية (`5f31294`):** صفحة `src/pages/tr/map.astro`، فرع `tr` في `MapView` لعنوان المعلم وملخّصه وحقل البحث `q` ومحلّية الفرز، ومقدمة `map.lead.a` بـ`{n}`، و`'map'` في `TR_STATIC`.
- **ما يُنشأ للفرنسية:** `src/pages/fr/map.astro`؛ فروع `fr` في `MapView` (العنوان `title_fr`، الملخّص `summary_fr`، `q`، `localeCompare('fr')`، فتات الخبز `/fr/`)؛ كتلة `loc.fr` أو مقدمة `map.lead.a`؛ `'map'` في `FR_STATIC` (`routes.ts:185`)؛ صف `fr` للخريطة في `page-dates.ts:81`. `DIST_LABELS.fr` موجود.
- **قيود:** `map.count` و`map.empty` و`map.locate` أزرار وشارات قصيرة؛ `meta.map.title` عنوان SEO (≤ ~60 حرفاً) و`meta.map.desc` (≤ ~155). `hasMeta` يقرأ المفتاحين بـ`Object.hasOwn`، فغيابهما في `ui.fr` يُسقط الوصف المخصَّص.
- **نص مخبوز:** `public/img/map-poster*` لقطة خريطة أساس بتسميات أماكن عربية (شفافية 0.55 خلف الخريطة قبل تحميلها). لا بديل فرنسي.

### 2.2 خريطة التضاريس `/fr/terrain-map/`
- **المصدر:** `src/components/views/TerrainMapView.astro`، `src/scripts/terrain-map/shared.ts` و`core.ts`، `src/pages/data/landmarks.geojson.ts`. النصوص: `tmap.*` (13) + `map.pop.view` + `TerrainMapView@seoCore` (فقرة SEO مضمّنة ar/en/ru/de) + `TerrainMapView@markup.0` (H1 مضمَّن «خريطة تضاريس الأحساء»؛ الفرع غير العربي يستعمل `t('tmap.title')`).
- **التركية (`d31e927`):** الصفحة + `'terrainMap'` في `TR_STATIC`. ثغرتان قائمتان في التركية: لا `name_tr` في `landmarks.geojson.ts`، ولا فرع `tr` لعناوين النقاط في الواجهة (تتراجع للإنجليزية).
- **ما يُنشأ للفرنسية:** الصفحة؛ `'terrainMap'` في `FR_STATIC`؛ فرع `fr` لعناوين النقاط وفقرة SEO؛ **`name_fr`/`url_fr` في `landmarks.geojson.ts`** (تسميات اللوحة وبطاقة المعلم في `nameOf`/`urlOf` تتراجع للإنجليزية بغيرها). تسميات الخريطة الأساس تُقرأ `name:${cfg.lang}` (`core.ts:69`) من OpenFreeMap — تغطية `name:fr` للأماكن المحلية غير مقيسة.
- **قيود:** `tmap.3d.on/off` و`tmap.locate` أزرار؛ `tmap.gest.*` تلميحات إيماءات قصيرة فوق اللوحة.
- **نص مخبوز:** تسميات اللوحة نصّ WebGL يُرسم من `name_*` (لا صورة)، فلا نص مخبوز سوى الخريطة الأساس.

### 2.3 «رحلتي» `/fr/plan/`
- **المصدر:** `src/components/views/PlanView.astro`. كل نصوصها مفاتيح `plan.*` (24 في الدفعة) و`fav.*` (موجودة بالفرنسية).
- **التركية:** صفحة `src/pages/tr/plan.astro` + فروع `tr` لـ`browseHref`/`mapHref`.
- **ما يُنشأ:** الصفحة (`noindex` كسائر اللغات)؛ فرعا `fr` في `PlanView.astro:53-54` (اليوم `/en/attractions/` و`/en/map/`).
- **قيود:** `plan.savedOne|savedTwo|savedFew|savedSuffix` صيغ العدد العربية (مفرد/مثنى/جمع قلة/تمييز)؛ الفرنسية تحتاج مفرداً وجمعاً فقط — المترجم يملأ الأربعة بحيث يصح كل منها في موضعه (انظر السؤال 9). `plan.waText` نص رسالة واتساب.

### 2.4 «خطّط لرحلتك» `/fr/plan-your-trip/`
- **المصدر:** `src/components/views/PlanTripView.astro` (697 سطراً): كتلة `C` العربية (السطور 101-152: المقدمة، الوصول 3، المعلومات العملية 4، النصائح 4، الأسئلة 17 سؤالاً وجواباً، الدعوة، SEO)، و`ITIN` مضمَّن (8)، و`MORE` (وسما سعوديبيديا)، ومفاتيح `plan.transport|visa|tools.*|tableEvent`، وقاموسا `practicalTable` في `src/lib/tables.ts`، ونص `HomeEventsNow.astro` (4).
- **التركية:** كتلة `tr` في `C` وفي `ITIN`، وصف `nameHead.tr` في `tables.ts`.
- **ما يُنشأ:** كتلة `fr` في `C` و`ITIN` و`MORE`؛ إدراج `fr` في قيدَي `posts`/`itinItems` (المقالان الفرنسيان 24 و48 ساعة منشوران)؛ فرعا `browseHref`/`tripHref` وفتات الخبز؛ `nameHead.fr` و`caption.fr` في `tables.ts` (بغير `nameHead` يعيد `practicalTable` قيمة `null` فيختفي الجدول) وتسمية الساعات الفرنسية في تعبير `hoursHead`؛ إظهار جانب الأدوات للفرنسية (`/fr/travel-tools/` قائمة والجانب اليوم ar/en فقط)؛ `planLang` في `PlanTripView` و`trailLang` في `src/lib/plan-data.ts` يُجبران fr→en بتعليق قديم («لا نصوص مسارات فرنسية») مع أن `HOME_COPY.fr.plan` و`trails.fr.json` موجودان — تعديل كود لا ترجمة؛ صف `fr` في `page-dates.ts:91`.
- **قيود ومحتوى حساس:** الأسئلة تحمل مواعيد جبل القارة («8:00 ص – 11:00 م»، 50 ريالاً) ومواعيد القيصرية (الجمعة مساءً وحده) — تُنقل حرفياً بنظام 24 ساعة الفرنسي كما يحرسه `check-hours-prose.mjs` (`CLOCK_24` يضم `fr`). `faq.2` سؤال «ما اسم الأحساء بالإنجليزية؟» (انظر السؤال 7). `seoTitle`/`seoDesc` بحدود SEO.
- **دليل المرشدين** (`guides.plan.*`) خارج النطاق بقرار قائم (ar/en فقط).

### 2.5 الألعاب الأربع ومركزها `/fr/play/…`
| اللعبة | البيانات | الواجهة | السكربت |
|---|---|---|---|
| المركز | `src/data/play.ts` (`PLAY_PAGE`) + `ui:foot.l.play` | `PlayHubView.astro` | — |
| ألوان الأحساء | `src/data/play-alwan.ts` (`ALWAN_ART` 30، `ALWAN_PAGE`، `ALWAN_RUNTIME`) | `PlayAlwanView.astro` | `src/scripts/play-alwan.js` |
| مستكشف الأحساء الصغير | `src/data/play-explorer.ts` (`EXPLORER_PLACES` 6، `EXPLORER_PAGE`، `EXPLORER_RUNTIME`) | `PlayExplorerView.astro` | `play-explorer.js` |
| رحلة الدمج 2048 | `src/data/play-merge.ts` (`MERGE_STAGES` 6، `MERGE_PAGE`، `MERGE_RUNTIME`) | `PlayMergeView.astro` | `play-merge.js` |
| كتل الواحة | `src/data/play-blocks.ts` (`BLOCKS_COPY`) + `manifest.ar.webmanifest` | `PlayBlocksView.astro` | `play-blocks.js` + `src/pages/oasis-blocks-sw.js.ts` |
- **التركية:** لا ألعاب تركية ولا لغة ثالثة أصلاً — كل الألعاب ar/en. الفرنسية ستكون أول لغة ثالثة.
- **ما يُنشأ:** كتلة `fr` في كل `*_PAGE`/`*_RUNTIME`/`BLOCKS_COPY` وحقل `fr` في `ALWAN_ART`/`EXPLORER_PLACES`/`MERGE_STAGES`؛ توسيع الأنواع `PlayLang`/`AlwanLang`/`ExplorerLang`/`MergeLang` و`Props lang` في `PlayBlocksView`؛ استبدال `L = lang === 'ar' ? 'ar' : 'en'` في أربع واجهات؛ `fr` في `PLAY_ALT`/`ALWAN_ALT`/`EXPLORER_ALT`/`MERGE_ALT`/`BLOCKS_ALT` (`routes.ts:157-162`) و`playHref` (يعيد `en` لكل غير العربية)؛ صفحات `src/pages/fr/play/…` الخمس؛ `manifest.fr.webmanifest` وإضافة `fr` لقائمة التخزين المسبق في `oasis-blocks-sw.js.ts`؛ فتات الخبز (`/` أو `/en/`) ومرجع الثمار (`/ثمار/` أو `/en/fruits/`) في `PlayAlwanView:33`/`PlayExplorerView:30`؛ رابط التذييل (`Footer.astro:79` يظهره لـar/en فقط). أسماء المستويات تُقرأ من `title_fr`/`summary_fr` للمعالم (موجودة).
- **قيود ونص مخبوز:**
  - تصدير لوحة «ألوان الأحساء» يرسم على canvas (`play-alwan.js:432-451`): «الأحساء» 42px و«VISIT AL-AHSA» ثابتان، و`exportTitle` بخط 24px عريض، واسم الرسمة `fillText` بعرض أقصى 550px (يُضغط لا يُلفّ)، واسم الطفل يصغر من 22px. أسماء الرسوم الفرنسية الطويلة تُضغط أفقياً — لم يُقس.
  - `explorer:runtime.wmAr` علامة مائية عربية مقصودة (keep).
  - `PlayExplorerView.astro:119` «LITTLE EXPLORER PASSPORT» نص إنجليزي ثابت (`lang=en`، `aria-hidden`) بلا أصل عربي — غير مستخرج.
  - `public/img/play/alwan/book-cover.webp` غلاف عربي بعنوان فرعي إنجليزي، و`public/downloads/colours-of-al-ahsa-colouring-book.pdf` الطبعة العربية؛ `alwan:page.bookP` الإنجليزية تزيد جملة «Arabic edition with English titles.» لا مقابل لها في العربية.
  - `merge:runtime.*` و`blocks:copy.piece.*` قوالب بعناصر نائبة؛ `blocks:copy.piece` مصفوفة عربية من 10 والإنجليزية قالب `{size}` واحد، و`play-blocks.js:250` يقبل الشكلين.
  - أزرار اللوحات (`blocks:copy.mode/journey/classic/sound/help`، `merge:page.dirs.*`، أدوات الرسم `alwan:page.tools.*`) قصيرة في شرائط ضيقة على الهاتف — لم يُقس.

### 2.6 المستشار «بلبل»
- **الواجهة:** `src/components/Advisor.astro`؛ نصوصها 16 مفتاح `advisor.*` منها `send`/`close` بالفرنسية، والـ14 الباقية في الدفعة. السطر 77 `data-lang={lang === 'fr' ? 'en' : lang}`، و`translated = Boolean(own('advisor.title'))`، والرقاقات من `own()`.
- **الخادم:** `netlify/functions/advisor/core.mjs`: `LANGS` و`LANG_NAME` (السطران 11-12) بلا `fr`، وقائمة اللغات في RULES (السطر 180)، و`buildSystem`. **موجّه النظام إنجليزي بلا أصل عربي** — لا يُترجم؛ يُضاف سطر اللغة الفرنسية كما أُضيفت التركية. `TOPIC_WORDS` كلمات مفتاحية لكل لغة للتحليلات: الفرنسية تُؤلَّف لا تُترجم.
- **قاعدة المعرفة:** `src/pages/data/advisor-kb.json.ts`: `L_ALL = LANGS.filter(l => l !== 'fr')` (السطر 65)؛ حلقتا المعالم (105) والمطاعم (150) `['zh','de','ru','ur','tr']`؛ `postEntries` تتخطى `fr` (188) مع أن 12 مقالاً فرنسياً منشورة؛ `DINE_INDEX`/`STAY_INDEX`/`FOOD_INDEX`/`FRUITS_INDEX` تعيد `/en/…` للفرنسية (142-147، 246-247) والصفحات الفرنسية قائمة؛ `SECTION` fr→`/en/` (410)؛ `page/my-trip` (425) وقائمة المسارات (428) بلا `fr`.
- **التركية (`16568ed`):** `tr` في LANGS/LANG_NAME/RULES، `data-lang` يمرّر اللغة، `L_ALL = LANGS`، `tr` في الحلقات، `SECTION` tr→`/tr/`، صفحات page/home وmy-trip والمدونة، وتأكيدات في `tools/test-advisor.mjs`.
- **اختبارات تتأثر:** `tools/test-advisor.mjs:30` يستعمل `fr` مثالاً للغة غير مدعومة، و`tools/test-lang-suggest.mjs:115` — يجب تبديل المثال عند الدمج.
- **قيود:** `advisor.intro` بلهجة خليجية وفيه 🐦🌴 (انظر السؤال 10)؛ `advisor.chip1-3` رقاقات بسطر واحد؛ `advisor.notice` يسمّي مزوّد الخدمة.

## 3. الصفحات الفرنسية التي تربط اليوم بأهداف إنجليزية من النطاق

| الملف | السطر | الهدف |
|---|---|---|
| `src/content/blog/worth-visiting-fr.md` | 41 · 48 | `/en/plan/`، `/en/map/` · `/en/plan-your-trip/` |
| `src/content/blog/souvenirs-fr.md` | 46 | `/en/plan/` |
| `src/content/blog/qaisariyah-souq-fr.md` | 106 | `/en/map/` |
| `src/content/blog/jabal-qarah-fr.md` | 50 | `/en/plan/`، `/en/map/` |
| `src/content/blog/hasawi-lomi-history-fr.md` | 106 | `/en/plan-your-trip/` |
| `src/content/blog/hasawi-lomi-fr.md` | 57 | `/en/plan-your-trip/` |
| `src/content/blog/crafts-fr.md` | 40 | `/en/plan/` |
| `src/content/blog/48-hours-fr.md` | 60 · 62 · 63 | `/en/plan/` · `/en/map/` · `/en/plan-your-trip/` |
| `src/content/blog/24-hours-fr.md` | 46 · 48 | `/en/plan/`، `/en/map/` · `/en/plan-your-trip/` |
| `src/data/visa-guide.fr.ts` | 37 · 235 · 248 · 268 · 288 · 299 | `/en/plan-your-trip/` بمراسٍ (×4) · `/en/map/` · `/en/plan/` |
| `src/data/events.ts` (`TEXT_FR`) | 1569 | `/en/plan-your-trip/` |
| `src/data/home-copy.ts` (مسارات `fr`) | 599 | map `/en/map/`، plan `/en/plan-your-trip/`، myTrip `/en/plan/` |

مكوّنات تقع في التراجع الأخير `'/en/…'` للفرنسية (تُصلَح بفروع `fr` أو بـ`staticHref` بعد إضافة المفاتيح إلى `FR_STATIC`): `Header.astro:45,52,53`، `Footer.astro:38,80,81`، `AttractionsView.astro:53`، `EventsView.astro:451`، `TravelToolsView.astro:23,42`، `PlanTripView.astro:464-465`، `PlanView.astro:53-54`، و`MapView`/`TerrainMapView` عبر `staticHref`. ولا قسم فرنسياً لهذه الصفحات في `src/pages/llms.txt.ts`.

**علّة كامنة:** `VisaGuideView.astro:44` يبني `planPath = /${lang}/plan-your-trip/` فيضع `/fr/plan-your-trip/` (غير مبنية اليوم) في مسار فتات JSON-LD لـ`/fr/visa-guide/`. `check-links` يفحص `href` فقط على ما أعلم — لم أتحقق هل يقرأ JSON-LD. تزول العلّة حين تُبنى الصفحة.

## 4. ما يبقى بلا ترجمة (keep) أو خارج الاستخراج

| العنصر | السبب |
|---|---|
| `explorer:runtime.wmAr` = «الأحساء» | علامة مائية عربية بـ`lang=ar` في كل اللغات |
| «الأحساء» و«VISIT AL-AHSA» و«visit-alahsa.com» في `play-alwan.js:444-451` | هوية مرسومة على canvas، ثابتة |
| «LITTLE EXPLORER PASSPORT» في `PlayExplorerView.astro:119` | إنجليزي زخرفي `aria-hidden` بلا أصل عربي |
| `PlanTripView@SAUDIPEDIA_AR` | رابط لا نص |
| `HomeEventsNow@C.arrow` | سهم اتجاه لا نص |
| موجّه النظام و`TOPIC_WORDS` في `core.mjs` | إنجليزي بلا أصل عربي / كلمات بحث تُؤلَّف |

## 5. الدفعات المقترحة

<!-- batches:begin -->
| # | الدفعة | الأسطح | السلاسل | الكلمات |
|---|---|---|---|---|
| 1 | `p5-maps-mytrip` | الخريطة التفاعلية، خريطة التضاريس، رحلتي | 54 | 291 |
| 2 | `p5-plan-trip` | خطّط لرحلتك | 92 | 1136 |
| 3 | `p5-play-alwan-1` | ألوان الأحساء | 79 | 224 |
| 4 | `p5-play-alwan-2` | ألوان الأحساء | 79 | 299 |
| 5 | `p5-play-explorer` | مستكشف الأحساء الصغير | 80 | 377 |
| 6 | `p5-play-merge` | رحلة الدمج 2048 | 124 | 629 |
| 7 | `p5-play-blocks` | كتل الواحة | 53 | 206 |
| 8 | `p5-play-hub` | مركز الألعاب | 15 | 122 |
| 9 | `p5-advisor` | المستشار (الواجهة) | 14 | 96 |
<!-- batches:end -->

**الترتيب بخريطة الروابط:**
1. `p5-maps-mytrip` أولاً: الخريطة والتضاريس و«رحلتي» يربط بعضها ببعض (`map.terrain`، `tmap.classic`، `plan.empty.map`)، وأهدافها الأخرى (المعالم) قائمة. تُدمج الثلاث معاً.
2. `p5-plan-trip`: يربط بـ«رحلتي» والخريطة والأدوات والتأشيرات والنقل والمقالين — كلها قائمة بعد الدفعة 1.
3. الألعاب `p5-play-alwan-1`/`-2`، `p5-play-explorer`، `p5-play-merge`، `p5-play-blocks`، ثم `p5-play-hub`: المركز يربط بالأربع وكل لعبة تعود إليه بفتات الخبز، فتُدمج الخمس معاً بعد ترجمتها كلها (و`ألوان الأحساء` قُسمت دفعتين لأنها 158 سلسلة > 150).
4. `p5-advisor` أخيراً: قاعدة معرفته تربط بكل الصفحات.

بعد الدمج يُرفع `MIN_FR_PAGES`/`MIN_FR_LISTED` في `tools/check-fr-text.mjs` (اليوم 127/120)، وتُراجَع روابط §3 إلى `/fr/…`.

## 6. المخاطر

1. **فحص التغطية يكذب على الواجهات المبنية على مفاتيح `ui` وحدها:** `frPattern` في `tools/check-fr-coverage.mjs` = `(?:\bfr:\s*(?:[{[]|['"\`](?!\/))|_FR\b)`؛ `MapView` و`PlanView` و`TerrainMapView` لا تحمل كتلة `fr:` بعد الدمج فستبقى MISSING. يلزم استثناء في `coverage.json` أو تعديل نمط — قرار للمكامل.
2. **أول لغة ثالثة في الألعاب:** الأنواع والـ`L` الثنائي وعامل الخدمة والمانيفست كلها مبنية على ar/en؛ خطر انكسار صامت إلى الإنجليزية.
3. **`landmarks.geojson.ts` بلا `name_fr`:** بغيره تظهر لوحة التضاريس بالإنجليزية داخل صفحة فرنسية (C22 قد لا يلتقطه لأنه نص WebGL).
4. **`plan.saved*`:** أربع صيغ عددية عربية ↔ صيغتان فرنسيتان؛ ترجمة حرفية قد تنتج صيغة غير صحيحة لعدد ما.
5. **مواعيد ورسوم في أسئلة «خطّط لرحلتك»:** تُنقل كما هي، وحرّاس `check-hours-prose` تقرأ الفرنسية بنظام 24 ساعة.
6. **تعليقات قديمة تجبر fr→en** (`planLang`، `trailLang`، `Advisor.astro:77`، `advisor-kb` السطر 65): إن لم تُعدَّل تبقى الأقسام إنجليزية بعد ترجمة النصوص.
7. **اختبارات المستشار** تستعمل `fr` مثالاً للغة غير مدعومة؛ ستفشل بعد إضافة الفرنسية حتى يُبدَّل المثال.
8. **ضغط أسماء الرسوم على canvas** (عرض 550px) — أسماء فرنسية أطول قد تُضغط بوضوح؛ يُقاس بعد الترجمة.

## 7. أسئلة مفتوحة (لا تُحسم هنا)

1. فتح الألعاب للفرنسية: السابقة `/fr/travel-tools/` فُتحت مع أن التركية لم تفتحها، والتركية لا ألعاب لها. هل تدخل الألعاب الفرنسية في المرحلة 5 كما في `PLAN.md` §5؟ (الحصر يفترض نعم.)
2. `HomeEventsNow` في «خطّط لرحلتك» ar/en فقط: هل يُعرض للفرنسية؟ (استُخرجت سلاسله الأربع في `p5-plan-trip` احتياطاً.)
3. `public/img/map-poster*` بتسميات عربية: يبقى للفرنسية أم تُولَّد نسخة؟
4. كتاب التلوين PDF وغلافه عربيان: هل يُعرض للفرنسية كما هو مع جملة توضيح، وما نص `bookP` الفرنسي (الإنجليزية تضيف «Arabic edition with English titles.» بلا أصل عربي)؟
5. «LITTLE EXPLORER PASSPORT» الإنجليزي الثابت: يبقى أم يُفرنس؟
6. وسما سعوديبيديا (`PlanTripView@MORE.label` «سعوديبيديا: محافظة الأحساء ↗» و`@MORE` «سعوديبيديا بالإنجليزية ↗»): أي الرابطين يظهر للفرنسية وبأي وسم؟ (لا نسخة فرنسية لسعوديبيديا على ما أعلم — لم يُتحقق.)
7. `faq.2` «ما اسم الأحساء بالإنجليزية؟»: يُترجم كما هو، أم يُكيَّف للقارئ الفرنسي (الاسم بالفرنسية `Al-Ahsa` كما في المسرد)؟
8. `ui:advisor.notice` يسمّي مزوّد الخدمة: يُنقل كما هو.
9. `plan.savedTwo`/`savedFew`: يملؤهما المترجم بجمع فرنسي، أم يُبسَّط منطق `L` في `PlanView` للفرنسية (تعديل كود)؟
10. `advisor.intro` بلهجة خليجية وفيه 🐦🌴: تُنقل النبرة الودودة بفرنسية عادية مع الرمزين؟ وكلمة «الديرة» لا مدخل لها.
11. `TOPIC_WORDS` الفرنسية تُؤلَّف (لا أصل عربي): من يعتمدها؟
12. أسماء الألعاب الأربع و«جواز المستكشف» و«جواز الرحلة» و«ختم» و«النمط الكلاسيكي» و«بلبل» لا مدخل لها في المسرد (`glossary-candidates.md`): تُبتّ قبل المراجعة (`PLAN.md` §3 الخطوة 3). المسرد فيه `bulbul` «بلبل (التميمة)» و`ask-bulbul` لكن بلا تطابق تام للصيغة «بلبل» مفردة.
13. علّة فتات JSON-LD في `/fr/visa-guide/` (§3): تُصلح الآن على حدة أم تنتظر بناء الصفحة؟

## 8. الملفات

- `extract-phase-5.mjs` — المستخرِج (قابل للإعادة، `--check`، لا يقرأ مساراً من سطر الأوامر، القيم بـ`JSON.stringify`). يعيد استعمال `../phase-3/_extract/` (`ts-loader.mjs`، `lib.mjs`، `views.mjs`).
- `<batch>/ar.json` · `<batch>/context.json` — الدفعات.
- `summary.json` — الأعداد، العناصر النائبة، keep، المفاتيح بلا مقابل إنجليزي، فحص المصدر العربي (صفر ملاحظات: لا «الحساوي» خارج المستثنى، لا أرقام هندية، لا «أكبر واحة» موصوفة).
- `glossary-candidates.md` — مقابلة الأعلام والمصطلحات بالمسرد.
