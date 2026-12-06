# المرحلة 3 — صفحات المعالم (مصدر الترجمة)

هذا الملف يخصّ دفعات المعالم `attr-*` وسكربتها وحدها. (بيانات المرحلة 3 الأخرى في `README-data.md`.)

## التوليد

```
node fr-translation/output/phase-3/extract-attractions.mjs           يكتب الدفعات وجدول هذا الملف
node fr-translation/output/phase-3/extract-attractions.mjs --check   خروج 1 إن تغيّر مصدر عربي بعد الاستخراج
node fr-translation/output/phase-3/extract-attractions.mjs --stats   كلمات ومفاتيح كل معلم، بلا كتابة
```

السكربت حتمي وقابل للإعادة، يقرأ frontmatter بحزمة `yaml` والمتن من `src/content/attractions/*.md`، ولا يقبل مساراً من سطر الأوامر. جدول الدفعات أدناه يكتبه السكربت بين العلامتين.

لكل دفعة `attr-NN/`:
- `ar.json` — كائن مسطّح، مفاتيحه `<اسم الملف>::<مفتاح القالب>` بترتيب ثابت. مفاتيح القالب هي مفاتيح `output/sample-1/attraction-jabal-al-qarah/ar.json` نفسها: `fm.kicker` · `fm.area` · `fm.bestTime` · `fm.answer` · `fm.description` · `fm.seoTitle` · `fm.offSeasonDescription` · `fm.practical.N.label|value` · `fm.faq.N.q|a` · `fm.galleryTitle` · `fm.cta.label|note` · ثم المتن كتلةً كتلة `body.pNN` (فقرة) و`body.hNN` (عنوان `##`) و`body.lNN` (بند قائمة — المفتاح الوحيد الجديد على القالب، لأن العينة بلا قوائم)، وNN ترقيم متصل للمتن. الأسطر الملفوفة داخل الفقرة تُضمّ بمسافة (معنى السطر في ماركداون).
- `context.json` — لكل معلم: `title_ar`، و`title_fr`/`summary_fr` المعتمدان في المرحلة 2 (لا يُعاد ترجمتهما)، و`title_en` للمرجع، و`slug_en`، و`category`.
- `constraints.md` — القيود المقيسة للدفعة وعدد كلماتها العربية.

**التحقق من الاستخراج:** استخراج جبل القارة بالسكربت نفسه يطابق `sample-1/attraction-jabal-al-qarah/ar.json` مفتاحاً بمفتاح وقيمةً بقيمة (37 مفتاحاً بعد `fm.title`/`fm.summary`)، والسكربت يعيد هذه المقارنة في كل تشغيل. وكل وحدة معالم يعدّها `tools/check-fr-coverage.mjs` مفقودةً (عدا `practical.N.source`، انظر أدناه) لها مفتاح في الدفعات.

**ما لا يُستخرج:** `title`/`summary` (المرحلة 2)، والحقول الداخلية (`source*`، `sourceUrl`، `verified`، `verifiedAt`، `nextReview`)، والمعرّفات والإحداثيات والروابط والوسوم و`sameAs`، و`seo.place` (لا مركِّب عنوان فرنسياً)، وأي قيمة بلا حرف عربي (لا توجد اليوم في المعالم الـ58).

## الدفعات

التجميع بالعائلة كي يتّسق المصطلح، ثم الموازنة بالكلمات (المتوسط 1 412):

<!-- batches:begin (extract-attractions.mjs) -->
| الدفعة | المعالم | العدد | المفاتيح | الكلمات العربية |
|---|---|---|---|---|
| `attr-01` | `abubakr-mosque` `bubakr-ribat` `dibs` `hubaish` `jabri-mosque` `jalaniyah` `jawatha-mosque` `qubba-mosque` `tahimiyah-e` `tahimiyah-s` `umzurainiq` | 11 | 124 | 1690 |
| `attr-02` | `qasr-ibrahim` `khuzam` `sahood` `muhairis` `baiah` `al-uqair` `uqair-castle` `uqair-mosque` | 8 | 88 | 1387 |
| `attr-03` | `abdulrazaq-museum` `ahsa-house-museum` `ahsa-museum` `dhafar-museum` `khalifa-museum` `najim-museum` `dar-alturath` `ameeriah` `duqat-algharash` `ardh-alhadarat` | 10 | 87 | 1328 |
| `attr-04` | `qaisariyah` `hamidiyah-souq` `women-souq` `craftsmen-souq` `palm-village` | 5 | 126 | 1572 |
| `attr-05` | `tuwaither` `arbaa` `shaban` `thulaim` `kanzan` `kanzan-park` `asfar` `salwa-beach` `uqair-beach` | 9 | 105 | 1286 |
| `attr-06` | `king-abdullah-park` `national-park` `jawatha-park` `koot-park` `musa-park` `najm-park` `mushaqar` `stadium-park` `sawsan-gardens` `taraf-zoo` `delfoon-lake` `hubail-lake` `lemon-farm` `strawberry-farm` `zaki-alsalem-farm` | 15 | 121 | 1208 |
| **المجموع** | | **58** | **651** | **8471** |
<!-- batches:end -->

- `attr-01` أثقل الدفعات (+20 %) عمداً: المساجد الأحد عشر التي تحمل صيغة الزيارة الموحّدة (C29، `VISIT_VALUE` في `tools/check-mosque-card.mjs`) في دفعة واحدة كي تُترجم الصيغة حرفاً واحداً. مسجد ميناء العقير (صيغة الترميم) مع مجمّع العقير في `attr-02`.
- **جبل القارة خارج الدفعات:** مترجم كاملاً في `output/sample-1/attraction-jabal-al-qarah/final.json`، ومصدره العربي لم يتغيّر منذ العينة (يتحقق السكربت في كل تشغيل) — **جاهز للتطبيق** مع أول دفعة.

## التطبيق المقترح (بعد الاعتماد، بسكربت على سابقة `phase-2/apply-phase-2.mjs`)

أسماء الحقول على نمط `_tr` الموجود في `src/content.config.ts`:

| مفتاح القالب | الحقل الفرنسي | الموضع |
|---|---|---|
| `fm.kicker` | `kicker_fr` | أعلى الملف، داخل كتلة العلامات `# @fr-apply:begin …` نفسها لـ`title_fr`/`summary_fr` (أو كتلة ثانية) |
| `fm.area` · `fm.bestTime` · `fm.galleryTitle` | `area_fr` · `bestTime_fr` · `galleryTitle_fr` | كذلك |
| `body.*` | `body_fr` (**البوابة**: `attractionPagesBy('body_fr')`) | سلسلة JSON واحدة: الكتل بترتيبها مفصولة بـ`\n\n`، والعنوان `## ` + نصّه، والفقرة وبند القائمة نصّهما |
| `fm.practical.N.label/value` | `label_fr` / `value_fr` في البند N | داخل خريطة البند المضمّنة `{ … }` بعد `value_tr` |
| `fm.faq.N.q/a` | `q_fr` / `a_fr` في البند N | سطران بعد `a_tr`، كل منهما `    q_fr: "<JSON>"` في سطر واحد (C21 يرفض غير هذه الصيغة) |
| `fm.cta.label/note` | `cta.label_fr` / `cta.note_fr` | داخل كائن `cta` |

مع التطبيق (خارج هذه المهمة): `VISIT_VALUE.fr` و`'fr'` في `LANGS` في `tools/check-mosque-card.mjs` (C29)؛ فرع `hasFr` في C21 (`tools/check-consistency.mjs` ~1060، والتركية غائبة عنه أيضاً)؛ `fr` في `tools/check-hours-prose.mjs` (C83) لأن البطاقات ستحمل مواعيد فرنسية؛ رفع `MIN_FR_PAGES` في `tools/check-fr-text.mjs`؛ فرع `fr` في `scripts/fingerprint.mjs`؛ ثم `node tools/check-fr-coverage.mjs record attractions/<slug>` للمعالم المطبّقة.

## يُعرض على المدير

1. **حقول لها نظير لغوي وليس لها `_fr` في المخطط ولا فرع في `DetailView.astro`** — استُخرجت (العينة استخرجت الأوليين، وأداة التغطية تعدّها كلها مفقودة)، لكنها لا تجد موضعاً اليوم:
   | الحقل | النظائر القائمة | في الدفعات | الكلمات |
   |---|---|---|---|
   | `answer` | `answer_en` · `answer_ru` · `answer_de` | 15 معلماً | 624 |
   | `description` | `description_en` · `_ru` · `_de` | 53 | 1 225 |
   | `seoTitle` | `seoTitle_en` · `_ru` · `_de` | 2 | 16 |
   | `offSeasonDescription` | `offSeasonDescription_en` | 1 | 19 |

   المجموع 1 884 كلمة (22 % من الدفعات). الخياران: (أ) إضافة `answer_fr`/`description_fr`/`seoTitle_fr` على سابقة ru/de (حقل في المخطط + `descriptionSourceOkFr` + فرع في `DetailView` + قوائم C24)؛ أو (ب) إسقاطها من الدفعات (سطر في `attractionEntries`) واستثناؤها في `fr-translation/coverage.json`. بلا (أ) يكون وصف الصفحة الفرنسية `summary_fr` (السلوك الحالي).
2. **`kicker` لا يُعرض في أي مكوّن** (لا `kicker` في `DetailView` ولا غيره، ولا `kicker_en` في أي معلم؛ `kicker_tr` في جبل القارة وحده). استُخرج اتّباعاً للعينة وللمخطط (`kicker_fr` موجود) — 58 مفتاحاً، 105 كلمات. أداة التغطية لا تعدّه.
3. **`practical.N.source`**: `tools/check-fr-coverage.mjs` يعدّ 120 بنداً `source` مفقوداً لأن لها `source_en`، وهي بيانات داخلية لا تُعرض (قاعدة المشروع: «حقول `source*` بيانات داخلية»). لم تُستخرج؛ تصحيحها في الأداة (تخطّي `source` في `collectionUnits`) أو استثناء في `coverage.json` — والاستثناء اليوم يقبل بادئة فقط فلا يعبّر عن `attractions/*#practical.*.source`.
4. **قسم «المصادر» في متن `palm-village`** (`body.h21` وبنود الروابط `body.l22`–`l26`): المتن الفرنسي خام لا يحمل روابط، ونظراؤه en/tr/de بلا هذا القسم أصلاً (متونها أقصر من العربية وبلا عناوين). حذفه من الفرنسية أم نقل أسماء المصادر نصاً؟
5. **البند غير الموثّق**: بند `practical` واحد بلا `verified` (مذكور في `constraints.md` لدفعته) لا يُعرض اليوم؛ استُخرج لتكتمل التغطية.
6. **لا حقل `alt`** في مجموعة المعالم: النص البديل لصور المعرض يركّبه `DetailView.astro:372` من العنوان ومفتاح الواجهة `det.photo` ورقم الصورة؛ فلا نصوص بديلة في هذه الدفعات. ملاحظة جانبية: الفاصل فيه لغير العربية `' —'` (شرطة طويلة) فيظهر في `alt` الصفحات الفرنسية — C88(ج) لا يفحص `alt`، لكن STYLE يمنع الشرطة الطويلة.
