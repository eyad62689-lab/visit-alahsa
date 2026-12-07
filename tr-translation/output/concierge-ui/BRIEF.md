# دفعة `concierge-ui` (tr) — نصوص واجهة المستشار «بلبل» ولوحة الرحلة (42 سلسلة)

REPO = `C:\Users\truyr\node-store\va-wt\concierge` (شجرة العمل الوحيدة؛ لا تعمل في غيرها)
BATCH = `REPO/tr-translation/output/concierge-ui`

كل وكيل على هذه الدفعة يقرأ هذا الملف أولاً، ثم `REPO/.claude/skills/tr-translation-pipeline/SKILL.md` و`REPO/tr-translation/config.json` وملف دوره في `REPO/tr-translation/prompts/`، ويلتزمها حرفياً. من `REPO/tr-translation/PLAN.md` يكفي §١ و§٣ (الملف طويل؛ سطر الحال فيه سجل دفعات). المعجم `REPO/tr-translation/glossary/termbase.json` (644KB) والذاكرة `REPO/tr-translation/memory/tm.json` (834KB) ملزمان: **لا تحمّلهما كاملين**، ابحث فيهما بـGrep عمّا يمسّه نصك. السابقة الأقرب: `REPO/tr-translation/output/advisor-ui/` (الدفعة الأولى لواجهة المستشار، 93/100) — للبنية والأحكام.

## النطاق — `BATCH/pack.json` (42 سلسلة، 264 كلمة إنجليزية)
لكل مفتاح `en` (مصدر الترجمة) و`ar` (الفيصل عند اختلاف واقعة أو نبرة) و`role` (اقرأه: موضع السلسلة وقيودها وجاراتها المنشورة)، وفي رأس الملف `context`. مفاتيح `advisor.*` في لوحة المحادثة (عرضها 400px)، و`trip.*` في «لوحة الرحلة» بجوارها، و`trip.card`/`trip.cardOpen` في صفحة المحفوظات `/tr/plan/`.

## أحكام سابقة ملزمة (من `termbase._meta.batch_rulings` ومن `ui.tr` المنشور)
- **اسم الشخصية `Bulbul`** علامة لاتينية (لاحقته `Bulbul'a · Bulbul'un · Bulbul'dan`)؛ ليس «Bülbül». **`Anthropic`** و**`Google`** و**`PDF`** و**`WhatsApp`** كما هي. خرائط قوقل = **`Google Haritalar`** (مدخل معجم مُثبت: `Google Haritalar'da`).
- **UI1-controls**: الأزرار والروابط الفاعلة وaria-label الأفعال = أمر مهذّب بالجمع (`-in/-ın/-un/-ün`: Paylaşın، Kapatın، Haritada görüntüleyin)؛ العناوين والتسميات = عبارات اسمية؛ **سطور الحالة مبنية للمجهول أو اسم فاعل** (Aranıyor…، Kaydedildi ✓، Bağlantı kopyalandı ✓). `view` على زر = `görüntüleyin` لا `görün`.
- **ADV-1**: تسمية قصيرة مرئية لا تنتهي بأمر هو نفسه اسم أو ظرف شائع (`sorun`، `yazın`). وإشعار `advisor.notice` يسمّي Bulbul فاعلاً لجملته الأولى. المنشور اليوم: «Bulbul yalnızca sitenin içeriğine dayanarak yanıt verir. Sorular Anthropic'in hizmeti üzerinden işlenir ve saklanmaz.» — والمصدر الجديد **غيّر الوقائع** (الموقع أولاً ثم الخارج موسوماً بمصدره؛ المحادثة والخطة تبقيان في المتصفح؛ ملخص بلا بيانات شخصية يُحفظ)، فتُترجم الوقائع الجديدة كما هي ولا تُستبقى «saklanmaz».
- **UI1-gezinmek**: لا صيغة من `gezinmek` في نص مرئي بجوار `gezi`.
- **المحفوظات**: `nav.myTrip` و`plan.title` = «Kayıtlı yerlerim». الحكم H10/M: الاسم المقتبس «Kayıtlı yerlerim» اسماً، وصيغة `kayıtlı yerleriniz-` في الأزرار والجمل المخاطِبة (المنشور: «Listeyi kayıtlı yerlerinize ekleyin»، «Kayıtlı yerlerinizi görüntüleyin»). فـ`trip.save` و`trip.saved` يطابقان هذه الصياغة.
- **جارات منشورة تُعاد حرفياً حيث المعنى واحد**: `plan.route` «Rotayı Google Haritalar'da açın» · `plan.copy` «Paylaşım bağlantısını kopyalayın» · `plan.copied` «Bağlantı kopyalandı ✓» (مصدرنا بلا ✓ فلا تُضاف) · `plan.share` «WhatsApp'ta paylaşın» · `trails.print` «Rotayı yazdırın» · `trails.progressNote` «İlerlemeniz yalnızca bu tarayıcıda saklanır.» · `plan.shared.d` «Bu liste size bir paylaşım bağlantısıyla ulaştı.» · `det.hoursNotice` «Saatler ve ücretler değişebilir — ziyaretten önce {op} ile teyit edin.» · `advisor.thinking` «Bulbul yazıyor…» · «dış bağlantı» (tm) · `durak` للمحطة و`rota` للمسار (أحكام T) · `gezilecek yer(ler)` للمعالم · `gezi` للرحلة.
- **المخاطبة `siz`** بالتصريف المهذّب؛ ولا `sen`. `advisor.chip4` بصوت الزائر نفسه (يُرسَل رسالةً منه إلى Bulbul).
- **النواقل** `{n}` و`{km}` و`{min}` تبقى حرفياً، مرة واحدة لكل ناقل في المصدر. **احذر اللاحقة الثابتة على رقم متحرّك** (فخ «276'den»): لا تُلصق لاحقة انسجام بناقل رقمي؛ صُغ الجملة بحيث لا يحتاج الرقم لاحقة (الرقم بعد نقطتين، أو متبوعاً باسم مفرد: `{n} durak`، `{min} dk`).
- **علامة الحذف** `…` (محرف واحد U+2026) تبقى في آخر السلسلة حيث هي في المصدر، ولا تُضاف حيث ليست فيه.
- أرقام لاتينية 0-9. نص خام بلا ماركداون ولا روابط. اقتباس تركي “ ” إن لزم. علامة الفصل `'` (U+0027) كما في `ui.tr` المنشور.
- **لا واقعة تُضاف ولا تُحذف ولا تُلطَّف.** الأزرار والوسوم قصيرة.
- لا يُحرَّر أي ملف خارج `BATCH/`. لا تعديل لـ`src/` ولا `netlify/` ولا `tools/`، ولا التزام ولا بناء. المعجم والذاكرة وscores.csv يحدّثها المنسّق.
- **لا أسئلة للمالك**: ما يحتاج قراراً يُحسم بالسابقة الموثّقة ويُسجَّل في `notes`؛ وعلل المصدر تُسجَّل في `source_defects`.

## المخرجات — بأداة Write (علامة الفصل التركية تكسر اقتباس الصدفة)
`BATCH/tr-0N.json`: `{ "batch": "concierge-ui", "lang": "tr", "stage": "N", "strings": { "<key>": "<text>", ... }, "termbase_additions": [], "source_defects": [], "notes": ["تراكمية، كلٌّ مسبوق بـ[sN]"], "stage_specific": {} }` — **كل مفاتيح pack.json الـ42 بترتيبها**. بعد الكتابة تحقّق بـnode أن الملف JSON صحيح، وأن مفاتيحه تطابق pack.json عدداً وترتيباً، وأن كل ناقل في `en` موجود في النص التركي مرة واحدة، وأن كل سلسلة ينتهي مصدرها بـ`…` تنتهي به.

التجميع: وكيل للمرحلة 1 ← `tr-01.json`؛ وكيل للمرحلتين 2+3 ← `tr-02.json` و`tr-03.json`؛ وكيل للمرحلتين 4+5 ← `tr-04.json` و`tr-05.json` (المرحلة 4: التحقق من أي اسم علم جديد، وسياج الوقائع؛ المرحلة 5: قائمة التدقيق في `stage_specific.checklist`)؛ ثم القارئ الأعمى (المرحلة 6) على مدخلٍ يعدّه المنسّق ← `blind-reader.md`؛ ثم الحاكم (المرحلة 7) ← `judge.json` بحقول: `score` و`breakdown` و`cycles` و`blind_reader_rulings` و`decision` و`return_to_stage` و`notes` و`source_defects` و`termbase_additions` و`final_strings`. وبعد كل جولة حكم عدّلت النص: تدقيق جديد (`proofread-post.md`) وقارئ طازج (`blind-reader-post.md`).

## قرار المنسّق في مدخل القارئ الأعمى
الدفعة لا تُطبَّق على `src/` ولا يُبنى الموقع (كاتب آخر يطبّق السلاسل)، فمدخل القارئ يُعدّ من نص المرحلة 5 بترتيب ظهوره في الواجهة مع وصف موضع كل سلسلة والنواقل معبّأة بأرقام نموذجية — على سابقة `advisor-ui` (`blind-input.txt`).
