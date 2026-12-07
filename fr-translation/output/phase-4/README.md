# المرحلة 4 — المدونة (مصدر الترجمة)

أحد عشر مقالاً عربياً في أربع دفعات، ودفعة صغيرة لمفاتيح واجهة المدونة. المقال الثاني عشر `worth-visiting` مترجم في العينة (`output/sample-1/blog-worth-visiting/`).

## التوليد

```
node fr-translation/output/phase-4/extract-blog.mjs           يكتب الدفعات وجدولَي هذا الملف
node fr-translation/output/phase-4/extract-blog.mjs --check   خروج 1 إن تغيّر مصدر عربي بعد الاستخراج
node fr-translation/output/phase-4/extract-blog.mjs --stats   كلمات ومفاتيح وأنواع كتل كل مقال، بلا كتابة
```

السكربت حتمي وقابل للإعادة، يقرأ frontmatter بحزمة `yaml` والمتن من `src/content/blog/*-ar.md`، ولا يقبل مساراً من سطر الأوامر. الجدول ونتيجة مقارنة العينة أدناه يكتبهما السكربت بين العلامات.

**لقطة مجمّدة (2026-12-07):** مجلدات الدفعات هنا لقطة الاستخراج كما كان وقت الترجمة، وقد طُبّقت المقالات ونُشرت. بعد المراحل اللاحقة (صفحات فرنسية جديدة تغيّر `fr_exists` والمسارات في `context.json`، وأحكام تغيّر `constraints.md`، ومفاتيح واجهة دخلت كتلة `fr` فتغيب عن `blog-ui/ar.json`) يُبلغ `--check` بفروق في هذه الملفات، وهي متوقعة لا تعني تغيّر مصدر عربي. تتبّع المصادر العربية بعد النشر في `fr-translation/memory/source-lock.json` (`node tools/check-fr-coverage.mjs --report`، حالة STALE). لا تُعِد التوليد: الكتابة تمحو اللقطة التي تُحال إليها `final.json` وملاحظات الدفعات وجولات التقييم.

لكل دفعة `blog-x/`:
- `ar.json` — كائن مسطّح، مفاتيحه `<اسم الملف بلا -ar>::<مفتاح القالب>` بترتيب ثابت. مفاتيح القالب مفاتيح `sample-1/blog-worth-visiting/ar.json` نفسها: `fm.title` · `fm.seoTitle` · `fm.description` · `fm.seoDescription` · `fm.topic` · `fm.tags.N` · `fm.faq.N.q|a`، ثم المتن `body.NN.<النوع>` (NN ترقيم متصل للمتن، بعرض خانتين أو ثلاث حين تجاوز الكتل 99). القيمة سطر الماركداون كما هو ببادئته وروابطه وتشديده.
- `context.json` — لكل مقال: `key` المشترك، والملف العربي واسم الملف الفرنسي المنتظر `<stem>-fr.md`، و`slug` العربي و`slug_en`/`slug_de`/`slug_tr`، و`slug_fr_proposed`، و`pubDate`/`updatedDate`، و`heroImage`، و`links`: كل هدف داخلي في المتن والأسئلة بمفاتيحه، وصفحته، ومساره الفرنسي، و`fr_exists` (الحال اليوم في `src/pages/fr/**` وحقل `body_fr` للمعالم).
- `constraints.md` — القيود المقيسة للدفعة، وأحكام المالك المحروسة التي يمسّها نصها، وكلماتها العربية.

`blog-ui/ar.json` — مفاتيح `ui::<المفتاح>` التي تقرؤها واجهات المدونة وتغيب عن كتلة `fr` في `src/i18n/ui.ts`، بقيمها العربية.

### أنواع كتل المتن

| اللاحقة | الكتلة | المفتاح | الوجود اليوم |
|---|---|---|---|
| `p` | فقرة (والسطر المائل `*…*` فقرة) | سطر | كل المقالات |
| `h2` · `h3` | عنوان `## ` · `### ` (والسكربت يعرف `h4`–`h6`) | سطر | `h3` في `48-hours` وحده |
| `li` | بند قائمة نقطية `- ` | سطر | 8 مقالات |
| `ol` | بند قائمة مرقّمة `1. ` (الرقم في القيمة) — قوائم «المصادر» | سطر | 5 مقالات |
| `quote` | اقتباس `>`: كل أسطره المتتالية مع فواصلها `>` في قيمة واحدة | مجموعة | `tarafa-ibn-al-abd` (3، أبيات) |
| `table` · `code` · `img` · `fn` | جدول `|` · سياج ``` · صورة `![` · حاشية `[^…]:` | مجموعة/سطر | غائبة؛ معرَّفة كي لا يصير جدول قادم فقرات |

قاعدة إعادة البناء (يتحقق منها السكربت على كل مقال): الكتل بترتيب المفاتيح، يفصلها سطر فارغ، إلا بندين متتاليين من النوع نفسه (`li`/`li`، `ol`/`ol`) فسطر واحد.

## الدفعات

التجميع بالموضوع كي يتّسق المصطلح والروابط المتبادلة، ثم الموازنة بالكلمات:

<!-- batches:begin (extract-blog.mjs) -->
| الدفعة | المقالات | العدد | المفاتيح | الكلمات العربية |
|---|---|---|---|---|
| `blog-a` | `24-hours` (514) `48-hours` (671) `crafts` (400) `souvenirs` (394) | 4 | 109 | 1979 |
| `blog-b` | `jabal-qarah` (572) `hasawi-lomi` (645) `hasawi-lomi-history` (1654) | 3 | 148 | 2871 |
| `blog-c` | `qaisariyah-souq` (1570) `tarafa-ibn-al-abd` (2114) | 2 | 185 | 3684 |
| `blog-d` | `ahsa-irrigation-project` (1768) `asfar-lake-history` (2018) | 2 | 165 | 3786 |
| `blog-ui` | مفاتيح الواجهة: `blog.title` `blog.lead` `meta.blog.title` `meta.blog.desc` `blog.eyebrow` `blog.empty` `blog.published` `blog.faq` `blog.back` | — | 9 | 73 |
| **المجموع** | | **11** | **616** | **12393** |
<!-- batches:end -->

- `blog-a` الأدلة العملية القصيرة (أعلى كثافة روابط وأحكاماً محروسة: C29 عبارة زيارة المسجد في 24/48، C30، C32، C34، C36/C39). الأربعة يربط بعضها بعضاً.
- `blog-b` جبل القارة (C33/C35/C38 تحرسه بكل لغة) وزوج اللومي (التاريخ يربط الدليل).
- `blog-c` و`blog-d` المقالان الموثّقان الطويلان، لكلٍّ قسم «المصادر» بقائمة مرقّمة؛ أطول من `blog-a` بنحو الضعف، لكن ربعها تقريباً بنود مصادر قصيرة وأعلام.

## التحقق من الاستخراج

<!-- sample:begin (extract-blog.mjs) -->
استخراج `worth-visiting-ar.md` بهذا السكربت يطابق `sample-1/blog-worth-visiting/ar.json` مفتاحاً بمفتاح وقيمةً بقيمة وترتيباً (28 مفتاحاً): المصدر العربي لم يتغيّر منذ العينة، و`final.json` صالح للتطبيق. السكربت يعيد المقارنة في كل تشغيل.
<!-- sample:end -->

وفي كل تشغيل يعيد السكربت بناء متن كل مقال من مفاتيحه بقاعدة إعادة البناء ويطابقه بالمصدر (بعد حذف التعليقات والمسافات الختامية)، ويطابق نص المفاتيح بعد حذف كل مسافة بنص المتن بعد حذف كل مسافة: كل سطر عربي في مفتاح واحد بالضبط. أي فرق يوقف السكربت بخطأ.

## ما لا يُستخرج ولماذا

- `lang` · `key` · `slug` · `pubDate` · `updatedDate` · `heroImage` · `draft`: تقنية. الـslug الفرنسي قرار للمدير (`slug_fr_proposed` في `context.json`)، والتواريخ تُنسخ (`pubDate` الأصل؛ و`updatedDate` يُترك إلا لتعديل لاحق للنص الفرنسي نفسه).
- نص بديل للصورة: لا حقل له؛ `Photo`/`DetailHero` يركّبانه من `title`. والصورة المولَّدة في `tarafa-ibn-al-abd` موصوفة بسطر مائل في المتن (`body.03.p`) وهو مستخرج.
- قيمة frontmatter بلا حرف عربي (لا توجد اليوم). أما أسطر المتن بلا حرف عربي (بنود مصادر لاتينية خالصة) فمستخرجة كي تكتمل إعادة البناء، ومسمّاة في `constraints.md` لدفعتها: تُنقل كما هي إلا الطباعة الفرنسية.
- `fm.tags.*` مستخرجة وإن لم يعرضها أي مكوّن اليوم: لتماثل العينة ونظائر en/de/tr.

## للتكامل لاحقاً

1. **المسارات الفرنسية** على نموذج `src/pages/tr/blog/`: `src/pages/fr/blog/index.astro` (`<BlogIndexView lang="fr" alt={…} />`) و`src/pages/fr/blog/[slug].astro` (`lang === 'fr'` و`postAlt`). ثم إضافة `fr: '/fr/blog/'` إلى `alt` في فهارس اللغات السبع (`src/pages/{مدونة,en,zh,de,ru,ur,tr}/blog/index.astro`).
2. **روابط الفهرس المكتوبة يدوياً لكل لغة**: `BLOG_INDEX.fr` في `src/lib/blog.ts` (اليوم `/en/blog/`)؛ رابط المدونة في `src/components/Footer.astro:57` (سلسلة شرطية بلا فرع `fr`)؛ صف فهرس المدونة وقائمة لغات المقالات في `src/lib/page-dates.ts:118-126` (بلا `fr`: lastmod وdateModified وhreflang الخريطة)؛ `page/blog` في `src/pages/data/advisor-kb.json.ts:425` (بلا `fr`، والحلقتان `:106` و`:151`). و`DetailHero.astro:79` يقصر `hyphens: auto` على de/ru/tr.
3. **الملفات** `src/content/blog/<stem>-fr.md` بسكربت لا يدوياً: `lang: fr`، و`key` من `context.json`، و`slug` المعتمد، و`pubDate`/`heroImage` منسوخان، والمتن من القيم بقاعدة إعادة البناء، **والروابط الداخلية محوّلة** من المسار العربي إلى `fr` في جدول `links` (وما لا صفحة فرنسية له يقصد نظيره الإنجليزي أو ينتظر، و`check-links` يُفشل غير ذلك). ترتيب الإدخال بخريطة الروابط: المقالات الأحد عشر يربط بعضها بعضاً (انظر `links` بـ`/مدونة/…`)، فإما تدخل معاً أو الأوراق أولاً.
4. **صفحات بلا نظير فرنسي اليوم** يربطها المتن: `/fr/food/` (`/أكلات/`؛ ترجمتها جاهزة في `sample-1/guide-food/final.json` ولا صفحة لها بعد — `staticHref`/مسار الأكلات بلا `fr`)، و`/fr/map/` (`/خريطة/`؛ `FR_STATIC` بلا `map`)، و`/fr/plan/` (`/رحلتي/`)، و`/fr/plan-your-trip/` (`/خطط/`) — الثلاث الأخيرة من المرحلة 5. والتفصيل لكل مقال في `constraints.md`.
5. **مفاتيح الواجهة**: `blog-ui/ar.json` (تُترجم وتُكتب في كتلة `fr` بين علامات `@fr-apply`). موجود في `fr` من قبل: `nav.blog` · `crumb.blog` · `blog.updated` · `share.btn` · `crumb.home` · `a11y.crumbs` · `det.report` · `site.brand` · `plan.copy` · `plan.copied` · `foot.l.whatsapp`. و`meta.blog.title`/`meta.blog.desc` تُقرأ بـ`Object.hasOwn` (العنوان والوصف لـSEO): إن لم تُترجما يقع الفهرس الفرنسي على `blog.title`/`blog.lead`. لا نصوص مكتوبة لكل لغة داخل `BlogIndexView`/`BlogPostView` غير ما سبق (`partial` في الفهرس يخص zh/ru: الفرنسية فهرس كامل حين تكتمل الإحدى عشرة + العينة)، والتاريخ عبر `formatDate` بـ`fr-FR` القائم.
6. **الحرّاس**: `BLOG_CLAUSE['24-hours-itinerary'|'48-hours-itinerary'].fr` في `tools/check-mosque-card.mjs` (C29) بالعبارة الفرنسية المعتمدة كما تُنشر؛ وأنماط `TARGET` بلا `fr` في `check-qarah-passages.mjs` (C33) و`check-qarah-palms.mjs` (C35، مع `OK.fr`) و`check-qarah-silhouette.mjs` (C38، مع `OK.fr`) و`check-uqair-port.mjs` (C34، مع `OK.fr` = `premier port maritime de l’est du Royaume`)؛ ورفع `MIN_FR_PAGES`/`MIN_FR_LISTED` في `tools/check-fr-text.mjs` (C88)؛ وصفحات المدونة الفرنسية تدخل C26 (hreflang) وC25 (قسم «مقالات تذكر هذا المعلم» في صفحات المعالم الفرنسية) آلياً؛ وC72 لا يفحص `/fr/` بعد (`SKIP_ROOT` في `tools/check-seo-meta.mjs`) — حدود الرأس المقترحة في `constraints.md`. ثم `node tools/check-fr-coverage.mjs record blog/<stem>` لكل مقال مطبَّق (وحدة `blog/<stem>` يحكم حضورها ملف `<stem>-fr.md`).
7. **قرارات للمدير قبل التكامل**: (أ) الـslug: `slug_fr_proposed` بصيغة المسرد الفرنسية، والبديل سابقة كل مسار `/fr/` قائم وكل مقال de/tr: الـslug الإنجليزي نفسه. (ب) أسطر الأبيات العربية في `tarafa-ibn-al-abd` (سابقة en/de/tr: الأصل ثم ترجمة مائلة) يمنعها C88(أ) في `/fr/` ما لم تُوسم `lang="ar"` — وسمٌ بـHTML مضمّن في الماركداون أو حذف الأصل. (ج) عناوين المصادر الإنجليزية المنقولة حرفياً (C88(ب)): `FR_NAMES` أو صياغة فرنسية.
