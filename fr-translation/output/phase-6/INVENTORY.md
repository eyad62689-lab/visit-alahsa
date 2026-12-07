# حصر ما ليس فرنسياً بعد — المرحلة 6 (تثبيت المسار)

**المسح:** 2026-12-07 على الشجرة `C:\Users\truyr\node-store\va-wt\fr-line` (الفرع `i18n/fr-phase-6`، الرأس `fd3e745`). قراءة للمصدر فقط: لا `dist` ولا بناء. لم يُعدَّل أي ملف تحت `src/` أو `tools/` أو `public/`، ولا `coverage.json` ولا المسرد.
**الأداة:** `node tools/check-fr-coverage.mjs --report` ← `1270/1309` وحدة (97 %)، مستثناة بقرار 131، **MISSING 39** (ui 20 · dining 8 · module 11)، STALE 0، UNLOCKED 0، ORPHAN 0.
**التصنيف:** (أ) يظهر لزائر فرنسي بلغة أخرى اليوم · (ب) لا تبلغه أي صفحة `/fr/` · (ج) MISSING كاذب سببه قاعدة الكشف.

## الخلاصة

| الصنف | العدد | الوحدات |
|---|---|---|
| (أ) | **0** | — |
| (ب) | **28** | 20 مفتاح واجهة + 8 `dining/*#description` |
| (ج) | **11** | الوحدات `module:*` كلها |
| المجموع | 39 | |

- **لا شيء من الـ39 يظهر اليوم لزائر فرنسي بلغة أخرى.** النص الذي يحتاج ترجمة فعلاً من قائمة MISSING: **صفر سلسلة**.
- ترجمة اختيارية (قرار منتج لا فجوة): أوصاف SEO للمطاعم الثمانية، 8 سلاسل / **182 كلمة عربية** — تلزمها إضافة حقل `description_fr` للمخطط وفرع في الواجهة (انظر 1.2).
- ما يراه الزائر الفرنسي بغير الفرنسية فعلاً وجدته **خارج** قائمة MISSING (§3): رابط العودة والفتات في 18 صفحة معلم إلى الصفحة الإنجليزية، وسطر الإسناد عند النسخ، وترويسة صفحة 404 وتذييلها.

---

## 1. وحدات MISSING الـ39

### 1.1 مفاتيح الواجهة (20) — كلها (ب)

قاعدة الفحص: كل مفتاح في كتلة `ar` من `src/i18n/ui.ts` بلا نظير في كتلة `fr` (`uiBlocks` في `tools/check-fr-coverage.mjs:40-54`). الفحص لا يسأل هل يُستعمل المفتاح. والتركية (`tr`) تخلو من المفاتيح العشرين كلها، فهي سابقة الخط في معاملتها.

**أ) مفاتيح بلا أي مستهلك في الموقع (12)** — بحثٌ عن اسم المفتاح حرفياً وعن بناء المفاتيح ديناميكياً (`t(\`…${}\`)`، `'cat.' +`) في `src tools netlify scripts` لم يُعِد شيئاً خارج `ui.ts`. لا تظهر في أي لغة.

| المفتاح | العربية | الدليل |
|---|---|---|
| `nav.discover` | اكتشف | آخر مستهلك أُزيل من `src/components` في `b5beeea`؛ الترويسة تستعمل `nav.g.discover` (`Header.astro:66`) |
| `lang.switch` | EN | آخر مستهلك أُزيل في `6b26da8`؛ المبدّل يقرأ `LANG_META` |
| `foot.l.historic` · `foot.l.nature` · `foot.l.taste` · `foot.l.stay` · `foot.l.routes` | المعالم التاريخية · الطبيعة والمزارع · المذاق والتمور · أين تقيم · مسارات مقترحة | التذييل يبني روابط الفئات بـ`catLabel(c, lang)` (`Footer.astro:43`)؛ آخر استعمال أُزيل في `e31298d` |
| `cat.crafts.d` · `cat.taste.t` · `cat.taste.d` · `cat.events.t` · `cat.events.d` | من قطف التمر إلى تطريز البشوت بأيدي أهلها. · المطبخ الأحسائي · مطبخٌ دافئ: الأرز الأحسائي والهريس والمفلق وخبز التمر. · الفعاليات · مهرجاناتٌ تُحيي التراث على مدار العام. | لا استعمال في أي ملف (`HomePaths.astro` يستعمل historic/nature/market وحدها) |

التوصية: استثناء في `coverage.json` بسبب «مفتاح بلا مستهلك في `src` (لا يظهر في أي لغة)»، أو — وهو الأنظف — حذفها من `ui.ts` في كل اللغات بقرار تقني منفصل (يمسّ zh/de/ru/ur، خارج هذا الخط). لا ترجمة.

**ب) مفاتيح يستهلكها مكوّن لا يُصيَّر إلا بالعربية والإنجليزية (5)**

| المفتاح | العربية | الدليل |
|---|---|---|
| `cat.historic.t` · `cat.historic.d` · `cat.nature.d` · `cat.market.t` · `cat.market.d` | المعالم التاريخية · قِلاعٌ وقصورٌ ومساجد تروي قروناً من الحكاية. · جبالٌ وكهوفٌ وبساتين نخيلٍ لا ينتهي خضارها. · الأسواق التراثية · القيصرية وعبق العطر والذهب والنحاس. | مستهلكها الوحيد `src/components/home/HomePaths.astro:14-16`، ويُصيَّر بشرط `isHybrid(lang)` (`HomeChaptersView.astro:104`)، و`isHybrid` = `ar` أو `en` فقط (`src/data/home-copy.ts:39`) |

ملاحظة: `cat.nature.t` («Nature») مترجم في كتلة `fr` مع أنه بالمستهلك نفسه — ترجمة بلا عرض، لا ضرر.
التوصية: استثناء بسبب «مستهلكه `HomePaths` لا يُعرض إلا في الرئيسية الهجينة ar/en (`isHybrid`)». يُعاد فتحه إن قُرّر إدخال الفرنسية في `HYBRID_LANGS`.

**ج) مفاتيح خاصة بلغة واحدة (3)**

| المفتاح | العربية | الدليل |
|---|---|---|
| `det.openAmap` | افتح في خرائط Amap ↗ | `DetailView.astro:316-326` داخل `{zh && a.location && …}` — رابط خرائط 高德 للقارئ في الصين وحده |
| `det.ar` · `det.arNote` | شاهده على طاولتك · مجسّم تقريبي بالواقع المعزز | `DetailView.astro:327-336` داخل `{ar && a.ar && …}` — «موقع مستقل بالعربية، فالزر في الصفحة العربية فقط» (تعليق السطر 327) |

التوصية: استثناء `ui:det.openAmap` بسبب «zh وحدها (`DetailView.astro:318`)»، و`ui:det.ar` و`ui:det.arNote` بسبب «الصفحة العربية وحدها (`DetailView.astro:328`)».

### 1.2 `dining/*#description` (8) — (ب)

الوحدات: `7st` · `ammo` · `bait-alkoot` · `baithana` · `karak-raslan` · `lava` · `sharq-alqaisariah` · `soulaf` — المنشآت الثماني الوحيدة التي تحمل `description` و`description_en` معاً (الفحص يطلب `_fr` لكل حقل له `_en`، `check-fr-coverage.mjs:101-114`).

- المخطط: مجموعة `dining` لا تعرف حقل `description_fr` أصلاً (`src/content.config.ts:456-547`: فيها `description` و`description_en` و`description_de` و`seoTitle_de` فقط).
- العرض: `DiningDetailView.astro:246` — `seoDescription = (ar ? d.description : lang === 'en' ? d.description_en : de ? d.description_de : undefined) ?? (seoLang ? … : blurb)`. للفرنسية يقع على `blurb` = `blurb_fr` (فرنسي). فلا العربية ولا الإنجليزية تظهر لزائر فرنسي، ولا في JSON-LD (لا مستهلك آخر للحقل).
- الحجم لو تُرجمت: 8 سلاسل، **182 كلمة عربية** (21–24 كلمة لكلٍّ، 132–152 نقطة ترميز).
- أثر جانبي يستحق القرار: وصف الصفحة الفرنسية الحالي (`blurb_fr`) بين **58 و95** نقطة ترميز، دون حدّ SEO الأدنى (110 في `src/lib/seo-len.mjs:16`، و120 لحقول المخطط `DESC_MIN`). الألمانية عالجت هذا بحقل `description_de` مكتوب لكل منشأة (`f61b2ab`).
- التوصية: إما استثناء `dining/*#description` بسبب «لا حقل `description_fr` في مخطط dining؛ الصفحة الفرنسية تصف نفسها بـ`blurb_fr` (`DiningDetailView.astro:246`)»، وإما (قرار منتج) حقل `description_fr` على سابقة `description_de` + فرع في السطر 246 + ترجمة الثماني. لا يُقترح استثناء صامت إن قُرّر الثاني.

### 1.3 الوحدات `module:*` (11) — كلها (ج)

**قاعدة الكشف** (`check-fr-coverage.mjs:160-170`): الوحدة حاضرة إن وُجد `frFile`، أو إن طابق سطرٌ من الملف المصدر (أو `frIn`) نمط `frPattern` ولم يكن هو أو السطر الذي قبله وسم تراجع (`FALLBACK_LINE`، السطر 59). الوحدات الإحدى عشرة كلها على النمط العام `(?:\bfr:\s*(?:[{[]|['"`](?!\/))|_FR\b)` (حساس لحالة الأحرف). الخطأ مشترك: هذه الملفات تأخذ فرنسيتها بفروع `lang === 'fr' ?` أو `L === 'fr' ?`، أو بحقول `title_fr`/`body_fr` (صغيرة الأحرف فلا تطابق `_FR\b`)، أو بثوابت اسمها `FR_…` (لا `…_FR`)، أو بملف بيانات آخر — فلا يطابقها النمط. والقيمة `fr: '/fr/…'` مستبعدة عمداً بـ`(?!\/)`.

الإصلاح الصادق لا يُضعف الفحص: يُبدَّل مصدر الدليل إلى ما يحمل الفرنسية فعلاً، بإحدى صيغتين قائمتين في الأداة نفسها:
- `frFile` = الصفحة الفرنسية المبنية، **لواجهة لا نص عربياً مضمّناً فيها للزائر** (نصوصها مفاتيح `ui` أو وحدة بيانات مفحوصة على حدة) — سابقة `view:BlogIndexView` و`cmp:Header`/`cmp:Footer`/`cmp:Advisor` في `coverage.json`، وصيغة `_doc` نفسه.
- `frPattern: "// @fr\\b"` (قائم في `PATTERNS`، السطر 70) **لملف يحمل كتلة `// @fr-apply:begin`** — أي سكربت التطبيق كتب فيه النص الفرنسي نفسه. تحققتُ بـ`frPresentIn` من الأداة نفسها: يطابق `404.astro` و`FarmersMarketsView.astro` و`unesco-components-i18n.ts` (صحيح للثلاثة)، ولا يقع سطره ولا سابقه تحت `FALLBACK_LINE`.

التقادم (STALE) يبقى سليماً في الصيغتين: `arText` يُحسب من الأسطر العربية لملف `source` لا من `frFile` (`check-fr-coverage.mjs:163-165`).

| الوحدة | أين فرنسيتها (الدليل) | سلاسل عربية مضمّنة للزائر (الموضع · الكلمات) | الصفحة الفرنسية | الإصلاح الصادق المقترح |
|---|---|---|---|---|
| `view:DetailView` | فروع `fr`/`frV` و`title_fr`/`body_fr` (`DetailView.astro:92`، 78) ومفاتيح `det.*` (26/29 في `fr`؛ الثلاثة الباقية §1.1-ج) | لا شيء للزائر: `regionName` (128) في JSON-LD وللفرنسية `'Al-Ahsa'` اللاتيني؛ و210 تعبير نمطي على تسميات عربية | `/fr/attractions/<slug>/` (59) | `frFile: src/pages/fr/attractions/[slug].astro` |
| `view:EmergencyView` | `EMERGENCY_FR` من `src/data/emergency.fr.ts` عبر `emergency-i18n.ts:12,23` (الوحدة `module:emergency` حاضرة) | لا سطر عربي خارج التعليقات | `/fr/emergency/` | `frFile: src/pages/fr/emergency/index.astro` |
| `view:FarmersMarketsView` | `L === 'fr'` (23، 33-34، 41-42) وكتلة `// @fr-apply:begin FarmersMarketsView-fr` (28-31: `FR_OPEN`/`FR_SHUT`) و`PAGE.fr` في `farmers-markets.ts` | 3 سلاسل · 23 كلمة (33، 34، 40) — لكلٍّ فرع فرنسي؛ و64 `addressRegion` في JSON-LD (`'Al-Ahsa'` لغير العربية) | `/fr/farmers-markets/` | `frPattern: "// @fr\\b"` |
| `view:HomeChaptersView` | `xl()` بفرع `L === 'fr'` (39)، `HOME_COPY[lang]` (`module:home-copy` حاضرة)، `home-chapters` حاضرة | لا شيء للزائر: 50-66 رسائل خطأ بناء؛ 74 `firstHref` لـ`HomeQuick` الهجين فقط | `/fr/` | `frFile: src/pages/fr/index.astro` |
| `view:StoresDirectoryView` | `storesPage(lang)` ← `stores-directory.fr.json` (`module:stores-directory` حاضرة)، مفاتيح `stores.*` (14/14)، وفرع `lang === 'fr'` (68) | 1 سلسلة · 4 كلمات (68، لاحقة عنوان التبويب) بفرع فرنسي؛ و47 معالجة اسم للعربية | `/fr/online-stores/` | `frFile: src/pages/fr/online-stores/index.astro` |
| `view:TrailView` | `trailText`/`stopText`/`trailAttribution` بـ`TrailLang` الشامل `fr` (`src/data/trails.ts:96،146-147`) ← `trails.fr.json` (`module:trails` حاضرة)، مفاتيح `trails.*` (34/34) | لا شيء للزائر: 55 رسالة خطأ بناء | `/fr/trails/<slug>/` | `frFile: src/pages/fr/trails/[slug].astro` |
| `view:TransportView` | `TRANSPORT_FR` من `transport.fr.ts` عبر `transport-i18n.ts:12,23` (`module:transport` حاضرة) | لا سطر عربي خارج التعليقات | `/fr/getting-around/` | `frFile: src/pages/fr/getting-around/index.astro` |
| `view:UnescoComponentsView` | `UNESCO_I18N.fr` (`src/data/unesco-components-i18n.ts:193-228`، كتلة `// @fr-apply:begin unesco`): الصفحة (15 مفتاحاً) والمكوّنات الاثنا عشر | 15 سلسلة · 201 كلمة (40-56، كتلة العربية) — كلها مقابلة في `UNESCO_I18N.fr.page`؛ 23 رسالة خطأ بناء | `/fr/unesco/` | `frPattern: "// @fr\\b"` + `frIn: src/data/unesco-components-i18n.ts` (صيغة الوحدة `unesco-components` نفسها) |
| `cmp:Search` | مفاتيح `search.*` وحدها (9/9 في `fr`) | لا سطر عربي خارج التعليقات | كل صفحة `/fr/` (الترويسة) | `frFile: src/pages/fr/index.astro` (سابقة `cmp:Header`) |
| `cmp:LangSuggest` | مفاتيح `lang.suggest.*` (3/3) بلغة الهدف (`str(l, …)`، 32-45) | لا سطر عربي خارج التعليقات | كل صفحة معلَنة | `frFile: src/pages/fr/index.astro` (سابقة `cmp:Header`) |
| `page:404` | كتلة `// @fr-apply:begin not-found` (`404.astro:24-26`: `FR_404` بالعنوان والجملتين) وفرع `l === 'fr'` (33-35)، والسكربت يكشف `/fr/` (`404.astro:63`) | 3 سلاسل + وصف الصفحة · 26 كلمة (33-35، 41) — للثلاث فرع فرنسي؛ الوصف عربي لكل اللغات (انظر §3.3) | أي مسار مفقود تحت `/fr/` | `frPattern: "// @fr\\b"` |

**مجموع السلاسل العربية المضمّنة في الوحدات الإحدى عشرة التي يراها زائر:** 22 سلسلة · نحو 254 كلمة، **كلها لها مقابل فرنسي معروض** إلا وصف 404 (§3.3). سلاسل تحتاج ترجمة: **0**.

---

## 2. بقايا المراحل السابقة

### 2.1 «carte des sites» في جبل القارة

- **قائمة:** `src/content/attractions/jabal-al-qarah.md:53` (`body_fr`): «Le Jabal Al-Qarah figure sur la carte des sites.» — أصلها العربي في متن الملف: «وتجد موقعه على [خريطة المعالم](/خريطة/).»
- **الحكم الساري (تصحيح لصيغة الطلب):** المسرد لا يقضي بأن كل معلم سياحي `lieu`. المدخل `attraction-generic` (`termbase.json` نحو السطر 5335): «الأصل `site`؛ و`lieu` في جملة تذكر الصفحة أو الموقع الإلكتروني دفعاً للالتباس». والحكم الخاص بهذه العبارة: `p4b-carte-des-sites` («خريطة المعالم» ← `carte des lieux`، مؤكد)، وحكم المرحلة 5 (`phase-5/RULINGS.md:16` و§12): `Carte des lieux d’Al-Ahsa` و`lieu(x)` في نصوص الخريطة ورحلتي والألعاب والمستشار. وعنوان الصفحة نفسها في `ui.fr` `map.title` = «Carte des lieux d’Al-Ahsa». فالموضع يخالف المسرد وعنوان الصفحة المحال إليها: التصحيح «la carte des lieux».
- **بحث في كل النص الفرنسي** (`*_fr` في المعالم والمطاعم والإقامة، `*-fr.md`، `*.fr.ts`، `*.fr.json`، كتل `fr` في `ui.ts` و`src/data/*.ts` والواجهات): لا موضع آخر لـ`carte des sites`/`plan des sites`. وكل `site` الأخرى المفحوصة (جمل «sur le site / du site / ce site») إما الموقع الإلكتروني صراحةً («la page … du site»، «réservez sur le site ou l’application de SAR») أو مكان بعينه («le site UNESCO»، «le site du port historique»)، وكلاهما مأذون بالحكم.
- **مرشّح واحد للعرض لا للتغيير:** `src/content/blog/48-hours-fr.md`: «la page « Sites à visiter » de ce site présente…» — `site` بمعنيين في جملة واحدة، لكن «Sites à visiter» اسم الصفحة المعتمد (`nav.attractions`، و`p4b-la-page-sites-a-visiter` مؤكد)، فلا يُغيَّر إلا بإعادة صياغة «de ce site» (مثلاً «du site Visit Al-Ahsa») إن رأى المراجع ذلك.

### 2.2 `extract-blog.mjs --check`: عشرة ملفات «ستتغيّر»

شغّلتُ نسخةً من السكربت في مجلد الجلسة المؤقت (المسار `REPO` إلى هذه الشجرة، والكتابة في نسخة من `output/phase-4` و`sample-1`) وقارنتُ:
- **لم يتغيّر أي نص عربي:** ملفات `ar.json` للدفعات الأربع ليست بين العشرة؛ والسكربت نفسه يطبع «sample (worth-visiting): 28 keys, Arabic source unchanged» و«12 articles rebuilt … equal». ووحدات `blog/*` في `check-fr-coverage` بلا STALE (بصمات العربية مطابقة).
- **سبب الانجراف: حال الشجرة لا المصدر.** الملفات العشرة (`blog-{a,b,c,d}/context.json` و`constraints.md`، `blog-ui/ar.json`، `README.md`) تحسب أشياء من الشجرة صارت اليوم غيرها يوم الاستخراج:
  - `context.json`: حقول `fr_exists`/`note` للروابط — `/fr/plan/` و`/fr/map/` و`/fr/plan-your-trip/` (بُنيت في المرحلة 5) و`48-hours-fr.md` وأخواته (بُنيت في 4) صارت `true`.
  - `constraints.md`: سطر «بلا صفحة فرنسية اليوم …» يسقط.
  - `blog-ui/ar.json`: المفاتيح التسعة (`blog.title`…`blog.back`، 73 كلمة) صارت في `ui.fr` فيصير الملف `{}`.
  - `README.md`: جدول الدفعات (`blog-ui` 9 ← 0 مفاتيح، والمجموع 616/12393 ← 607/12320).
- القرار المطلوب (ليس لي): إما تجميد مخرجات المرحلة 4 لقطةً تاريخية وقصر `--check` على `ar.json` والعينة، وإما إعادة التوليد (يغيّر ملفات أرشيف المرحلة). لا أثر على الموقع.

### 2.3 مصطلحات حُكم فيها في المرحلتين 4 و5 ولم تدخل `termbase.json`

المرحلة 4 لها مُدخِل (`update-termbase-blog.mjs`)؛ `--check --verbose` يقول «no change»: كل صفوف طلبات المسرد التي وردت صيغتها في `final.json` دخلت (179 مدخلاً `p4b-*`). **المرحلة 5 لا مُدخِل لها: لا مدخل `p5-*` في المسرد** (949 مدخلاً). المقارنة بسكربت node (تطابق `ar` بعد تطبيع، ثم بحث في `fr`):

**أ) أحكام المرحلة 5 غائبة عن المسرد** (`phase-5/RULINGS.md`، كلها منشورة في المرحلة 5)

| العربية | الفرنسية المعتمدة | الحكم | الثقة |
|---|---|---|---|
| ألوان الأحساء | Couleurs d’Al-Ahsa | RULINGS جدول الأسماء | قرار مدير (لم تُوسم) |
| مستكشف الأحساء الصغير | Le Petit Explorateur d’Al-Ahsa | نفسه | كذلك |
| كتل الواحة | Blocs de l’oasis | نفسه | كذلك |
| رحلة الدمج 2048 | Voyage de fusion 2048 | نفسه | كذلك |
| الخريطة التضاريسية | carte du relief | نفسه | كذلك |
| خريطة معالم الأحساء | Carte des lieux d’Al-Ahsa | نفسه («lieux» لا «sites») | كذلك |
| جواز المستكشف | passeport de l’explorateur | مصطلحات الألعاب | كذلك |
| جواز الرحلة | passeport de voyage | نفسه | كذلك |
| ختم / أختام | tampon / tampons | نفسه | كذلك |
| نمط الرحلة | mode Voyage | نفسه | كذلك |
| الكلاسيكي | mode Classique | نفسه | كذلك |
| صينية القطع | plateau de pièces | نفسه | كذلك |
| (الديرة، مقدمة المستشار) | بالمعنى: `chez nous` أو ما يساويه | §4 | — |
| نخيل الواحة · قنوات الواحة · واحة النخيل · ثمار اللومي · بواكير الرطب | Palmiers de l’oasis · Canaux de l’oasis · Oasis de palmiers · Fruits du lomi · Premières dattes fraîches | §2 | — (واحة النخيل «ثقة عالية» في `p5-play-merge/notes.md`) |
| «LITTLE EXPLORER PASSPORT» | PASSEPORT DU PETIT EXPLORATEUR | §6 | — |
| شمعي · خشبي | craie grasse · Crayon (زر) / crayon de couleur (متن) | §13 (عُدّل 2026-12-07) | — |
| التراجع عن حركة · الإلغاء | Annuler le coup · Annuler | §14 | — |

موجودة أصلاً: «ألعاب الاكتشاف» (`foot-play`)، «بلبل» (`bulbul`)، «محطة» (`p3g-etape`)، «رحلتي/خطّط لرحلتك/معالمي المحفوظة» (`nav-*`)، «الرمان السواري» (`ahsa-pomegranate` بـ`Suwari`، والمنشور `grenade Suwari` يطابقه).

**ب) طلبات مسرد المرحلة 5 في `notes.md` (صيغ مؤقتة)**

| العربية | المستعمل | المصدر | الثقة |
|---|---|---|---|
| مخطّط الرحلة | le planificateur de voyage (العنوان `Planificateur de voyage`) | `p5-plan-trip/notes.md` (د) | متوسطة |
| دليل الوصول والتنقل | Guide de l’accès et des déplacements | نفسه | متوسطة |
| مؤسسة البريد السعودي (سُبل) | la Poste saoudienne (SPL) | نفسه | متوسطة |
| دليل العنوان الوطني | l’annuaire de l’Adresse nationale | نفسه | متوسطة |
| شركة سار (مجردة) | la compagnie SAR | نفسه | — |
| مهرجان التمور | le Festival des dattes | نفسه (المسرد فيه `processed-dates-festival` لمهرجان آخر) | — |
| البلاليط (بلا دبس) | le balaleet | نفسه (المسرد `balaleet` بالدبس وحده) | — |
| بلاطة · لوحة اللعب · حركة · تراجع · مؤقت | tuile · plateau · coup · annulation · minuteur | `p5-play-merge/notes.md` | عالية |
| المرحلة (في لعبة الدمج) | étape | نفسه | متوسطة |

**ج) أحكام المرحلة 4 الصريحة غائبة عن المسرد** (`phase-4/rulings.md`)

| العربية | الفرنسية | الحكم | الثقة / ملاحظة |
|---|---|---|---|
| لماذا الأحساء · خطط وبرامج · ثقافة وحرف · تسوق وهدايا (`fm.topic`) | Pourquoi Al-Ahsa · Itinéraires et programmes · Culture et artisanat · Achats et cadeaux | §8 | منشورة في `topic:` المقالات؛ الاثنتان الأخريان («Sites d’Al-Ahsa»، «Richesses de l’oasis») في المسرد |
| bezoar (في الأصل العربي) | bézoard | §8 | منشورة (`hasawi-lomi-history-fr.md`) |
| الأرز الأحسائي الأحمر | riz Hasawi rouge | §10 (ويُرفع للمالك) | منشورة (`qaisariyah-souq-fr.md`) |
| جريش (وصفاً) | blé concassé (واسم الطبق `le jareesh` في المسرد) | §11 | — |
| الجوهرية (بلا «عين») | Al-Jawhariyah | §11 | المسرد فيه `ain-jawhariyah` وحده |

**د) صفوف لم يُدخلها مُدخِل المرحلة 4 (بتقريره `--verbose`)** — للبتّ لا للنسخ الآلي:
- «كهف المهيوب» ← `la grotte Mahyoub` (مرجّح): منشورة بصيغة «les grottes Naqa, Eid et Mahyoub» (`jabal-qarah-fr.md`) فلم يطابقها المُدخِل.
- «بلاد فارس والشام» ← `la Perse, le Levant` (مؤكد): منشورة في `hasawi-lomi-history-fr.md`. **تعارض:** المسرد فيه `p4b-la-syrie` («الشام» ← `la Syrie`، من `tarafa-ibn-al-abd`). السياقان مختلفان (هجرة نبات مقابل فرار شاعر)، لكن المدخل الواحد يلزم المترجم بـ`la Syrie` — يلزم مدخل مشروط بالسياق.
- «حجر الترياق» ← `la pierre de thériaque` (مرجّح)؛ «الليمون الحامض / اللايم» ← `le citron vert (lime)` (مؤكد): صفّان مركّبان لم يُفكّكا.
- «قيصرية» (اسم جنس) ← `qaisariyah`، ج `qaisariyahs`؛ «ينادم» ← `être le commensal de`؛ «الرواة» ← `les transmetteurs / les rapporteurs`؛ «الأخباريون» ← `les chroniqueurs` (blog-c، مرجّح).
- «المصرف الرئيس D2/D1» ← `le drain (principal)`؛ «الري بالراحة/بالرفع» ← `irrigation par gravité / par élévation`؛ «مصنع القوالب» ← `l’usine d’éléments (préfabriqués) de canaux`؛ «لوريمر» ← `J. G. Lorimer, « Gazetteer » (répertoire géographique)` (blog-d، مرجّح/مؤكد).
- عناوين الكتب العربية المترجمة (`معجم البلدان` ← « Le Dictionnaire des pays » وأخواتها في `blog-c/notes.md` و`blog-d/notes.md`): مرجّح/غير مؤكد.
- «خطّط لرحلتك (page)» ← `Planifiez votre voyage` (blog-b): **متجاوَز** بحكم §11 (`Préparer votre voyage`، مدخل `nav-plan`)، لا يُدخل.
- «خريطة المعالم» ← `carte des sites` (blog-a): **متجاوَز** بـ`p4b-carte-des-sites` (`carte des lieux`)، لا يُدخل.

### 2.4 `scores.csv` بلا صفوف للمرحلة 4

- الملف فيه `sample-1` و`phase-2` و`phase-3-eval` و`phase-5-eval`، ولا صف لـ`phase-4-eval`.
- الردود محفوظة: `fr-translation/output/phase-4-eval/_eval/r1/` (18 ردّاً: ثلاثة مقيّمين × ستة مقالات) و`_eval/r2/` (ثلاثة ردود لمقيّم واحد على `asfar-lake-history` و`hasawi-lomi` و`tarafa-ibn-al-abd`). الأداة تقرؤها بلا خطأ (شُغّلت بلا `--csv`): r1 ← متوسط معتمد 8.92 (8.42 · 9.35 · 9)؛ r2 ← 8.2 لمقيّمها.
- الرقم المعلن في `PLAN.md` (8.93، والمقيّم الأول 8.43) = r1 للمقالات الثلاثة الأخرى + r2 لهذه الثلاثة: (9 + 8.5 + 8.4 + 8.3 + 8.5 + 7.9) ÷ 6 = 8.43، ثم (8.43 + 9.35 + 9) ÷ 3 = 8.93. فالصفان معاً يعيدان الرقم المعلن.
- **الأمران** (لم يُشغَّلا بـ`--csv`):
  ```
  node tools/fr-eval-scores.mjs phase-4-eval r1 --csv
  node tools/fr-eval-scores.mjs phase-4-eval r2 --csv
  ```
- تنبيه: الأداة تكتب تاريخ **يوم التشغيل** في عمود `date` (`tools/fr-eval-scores.mjs`، `today`)، لا تاريخ الجولة (verdicts r2 مؤرخة 2026-12-06). يُصحَّح العمود بعد الإلحاق إن أُريدت الدقة.

---

## 3. نص آخر يراه الزائر الفرنسي بغير الفرنسية (خارج MISSING)

### 3.1 مسارات بلا نظير فرنسي
- `src/pages/en` 38 ملفاً، `src/pages/fr` 36، `src/pages/tr` 28. الغائب عن `fr` وحده: `tour-guides/index.astro` و`tour-guides/[slug].astro`. **قرار مسجّل:** `PLAN.md` §6 («دليل المرشدين خارج الفرنسية مؤقتاً … حتى يقرّر المالك») واستثناءات `coverage.json` (`page:tour-guides/*`، `ui:guides.*`، `module:guides`، `GuideView`/`GuidesView`). ولا رابط إليه من صفحة فرنسية: `showGuides = (ar || lang === 'en') && …` في `Footer.astro:34` و`PlanTripView.astro:28`.
- لا مسار تركي بلا نظير فرنسي.

### 3.2 روابط فرنسية تقود إلى صفحة إنجليزية رغم وجود الفرنسية — **علّة كود، مرئية**
- `src/components/views/DetailView.astro:117`: سلسلة `attractionsHref` لمعالم الأسواق/المنتزهات/المزارع بلا فرع `fr`، فتسقط إلى `'/en/souqs-parks-farms/'`، مع أن `src/pages/fr/souqs-parks-farms/index.astro` مبنية. الأثر: الفتات (السطر 252، `crumb.leisure` = «Souks et parcs») وزر العودة (454، `det.allLeisure` = «Tous les souks et parcs →») وBreadcrumbList في JSON-LD (160) يقودان الزائر الفرنسي إلى الصفحة الإنجليزية، في **18 صفحة**: `/fr/attractions/<slug>/` لـ ardh-alhadarat، craftsmen-souq، duqat-algharash، jawatha-park، king-abdullah-park، koot-park، lemon-farm، musa-park، mushaqar، najm-park، national-park، qaisariyah، sawsan-gardens، stadium-park، strawberry-farm، taraf-zoo، women-souq، zaki-alsalem-farm. (السطر 118 للمعالم الأخرى فيه `fr ? '/fr/attractions/'` سليماً.) لا يمسكه `check-links` لأن الهدف الإنجليزي موجود.
- `src/components/views/AttractionsView.astro:108`: `selfPath` للصفحة نفسها بالنمط ذاته، فعنصر BreadcrumbList الثاني في JSON-LD لصفحة `/fr/souqs-parks-farms/` يشير إلى `/en/souqs-parks-farms/`. غير مرئي (بيانات منظَّمة).
- الإصلاح تقني بحت (فرع `fr ? '/fr/souqs-parks-farms/'` في السطرين)، لا ترجمة.

### 3.3 صفحة 404 لمسار تحت `/fr/`
- الصفحة واحدة لكل اللغات (`src/pages/404.astro:41-43`): `<Base … lang="ar" description="لم نعثر على هذه الصفحة.">` و`<Header lang="ar">` و`<Footer lang="ar">`. فزائر `/fr/<مسار مفقود>` يرى الكتلة الفرنسية (يكشفها السكربت، السطر 63) داخل **ترويسة وتذييل عربيين**، و`<title>` عربي حتى يعمل السكربت (ثم `FR_404.title`)، ووصف الصفحة عربي (noindex، غير معروض). وبلا جافاسكربت تظهر الكتلتان العربية والإنجليزية فقط. سلوك مشترك بين اللغات بتصميم (تعليق 1-10)، لا فجوة ترجمة؛ يُعرض قراراً.

### 3.4 سطر الإسناد عند النسخ
- `src/components/CopyGuard.astro:55-67` (مضمّن في كل صفحة عبر `Base.astro:31`): لكل لغة غير العربية يُلحق بالنص المنسوخ (> حدّ الطول) «Source: Visit Al-Ahsa — <url>». للفرنسية: الكلمة `Source` فرنسية أيضاً، لكن الطباعة إنجليزية (لا مسافة غير منقسمة قبل `:`)، والشرطة الطويلة ممنوعة في النثر الفرنسي (`PLAN.md` §6). سلسلتان قصيرتان («Source: »، والفاصل « — »)؛ «Visit Al-Ahsa» هو الاسم اللاتيني المعتمد. لا يمرّ بأي فحص (نص في سكربت مضمّن).

### 3.5 ما يغيب عن الفرنسية (لا نص أجنبي، بل نقص عرض) — للعلم
- الرئيسية الفرنسية بلا أقسام `HomeQuick` و`HomePaths` و`HomeTaste` (`isHybrid`، `HomeChaptersView.astro:103-109`) وبلا شريط الطقس (`weather={lang === 'ar' || lang === 'en'}`، السطر 100).
- «فعاليات في موسمها الآن» في «Préparer votre voyage» ar/en فقط (`PlanTripView.astro:32`، `HomeEventsNow.astro`).
- أوقات خرائط قوقل الحية غير معروضة بالفرنسية (`src/lib/places-live.ts:69`: ar/zh/en فقط)؛ الشارة «Ouvert/Fermé maintenant» تعمل.

### 3.6 بطاقات المشاركة والتراجع إلى الإنجليزية
- `public/og-default-fr.png` موجودة، و`ogDefault('fr')` = `/og-default-fr.png` (`src/lib/og.ts:8-9`). لا تراجع.
- سلاسل التراجع `?? *_en` في الواجهات (`DetailView`، `DiningView`، `StayView`، `nearby.ts`، `TerrainMapView`…) لا تُفعَّل اليوم: كل وحدات الحقول مغطاة (MISSING لا يحوي حقلاً من attractions/stay، ولا من dining سوى `description` غير المستهلَك)، وكل المعالم الـ59 تحمل `body_fr` فلا بطاقة تقصد `/en/` (`hrefLangOf` في `HomeChaptersView.astro:42`). `Base.astro:77` يحمل وصفاً عربياً افتراضياً، وكل `<Base>` في `src/pages/fr` والواجهات التي تخدمها يمرّر `description` (مقيس بـgrep؛ الاستثناء الوحيد `GuideView` وهي خارج الفرنسية).
- الصور ذات النص العربي المطبوع (ملصق الخريطة، كتاب التلوين PDF وغلافه، ملصقات الفعاليات): خارج الترجمة بحكم `phase-5/RULINGS.md` §11 — **لم أفتحها** في هذا المسح.

---

## 4. ما لم أتحقق منه
- لا `dist`: كل ما سبق استنتاج من المصدر. لم أتحقق بصرياً من صفحة 404 ولا من سلوك النسخ في متصفح.
- لم أشغّل `fr-eval-scores` بـ`--csv` ولا `extract-blog.mjs` بالكتابة على الشجرة (نسخة في مجلد مؤقت فقط).
- بحث «site/lieu» نمطي على عبارات بعينها، لا قراءة لكل ورود لـ`site` في النص الفرنسي.
- المفاتيح «بلا مستهلك»: بحث نصي عن اسم المفتاح وعن أنماط بناء المفاتيح الشائعة؛ مفتاح يُبنى بطريقة غير مألوفة قد يفوته (لم أجد ما يدل على ذلك).
