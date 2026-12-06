# مراجعة attr-03 (phase-3): المتاحف، المدرسة الأميرية، دوغة الغراش، أرض الحضارات

المراجَع: `fr.json` (87 مفتاحاً، 10 معالم) مقابل `ar.json`. المخرج: `fr.rev.json` (المفاتيح نفسها بالترتيب نفسه، مطبَّع بـ`normalizeFr`).

## التعديلات

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `ardh-alhadarat::body.p02` | `dans la fiche « Informations de visite » ci-dessous` | `dans la fiche de visite ci-dessous` | terminologie | rulings §1: اسم البطاقة `Fiche de visite` وفي المتن `la fiche de visite`؛ المسرد `visit-card`. سابقة attr-04 (`qaisariyah::body.p04`). `ci-dessous` أُبقيت (انظر الأحكام أدناه). |
| 2 | `ahsa-museum::body.p01` | `pour comprendre la profondeur historique de l’oasis` | `pour comprendre l’oasis en profondeur` | fidélité | «لفهم **عمق الواحة**»: لا «تاريخي» في الأصل، والمتحف للآثار **والتراث الشعبي** معاً فـ`historique` تضيّق المعنى وتضيف. `la profondeur de l’oasis` وحدها تُقرأ عمقاً مادياً، فنُقل العمق إلى الفهم بلا زيادة مجال. |
| 3 | `ardh-alhadarat::body.p01` | `la visite de la montagne et de ses grottes la prolonge` | `… la complète` | fidélité | «**وتتكامل** معها تجربة زيارة الجبل وكهوفه»: تكامل لا امتداد. |
| 4 | `ardh-alhadarat::fm.answer` | `retrace les étapes de la civilisation` | `présente les étapes …` | terminologie | «تستعرض» في الإجابة و`faq.2.a` و`body.p01`؛ المتن والسؤال `présente(nt)`. STYLE §9.8: كلمة عربية واحدة في الصفحة = مقابل واحد. عدد الكلمات باقٍ 45. |
| 5 | `najim-museum::body.p01` | `l’un des musées privés les plus remarquables de la région` | `l’un des principaux musées privés de la région` | terminologie | «أحد أبرز المتاحف الخاصة» ترد في khalifa (`l’un des principaux musées privés`) وnajim بصيغتين؛ وُحّدت داخل الدفعة على الأقل تقويماً (`remarquables` حكم قيمة أقوى من «أبرز» = الأظهر). |
| 6 | `najim-museum::fm.description` | (العبارة نفسها) | (العبارة نفسها) | terminologie | تبعاً لـ5: الوصف جزء حرفي من المتن (130 نقطة ترميز). |
| 7 | `ameeriah::body.p01` | `puis son siège permanent a été construit` | `puis le siège permanent de l’école a été construit` | langue | STYLE §9.9: أقرب سابق مفرد لـ`son` هو `un bâtiment loué` (و`Les cours` جمع)، فيُقرأ «المقر الدائم للمبنى المستأجر». |
| 8 | `khalifa-museum::body.p01` | `l’a commencé dans le jardin de sa maison` | `l’a d’abord installé dans le jardin de sa maison` | naturel | «بدأه … في حديقة منزله»: `commencer un musée` غير متلازمة فرنسية؛ `d’abord installé` تحمل البداية والمكان معاً، ويبقى «حتى اتخذ شكله الحالي» بعدها. |
| 9 | `ahsa-house-museum::body.p01` | `qui gardent la maison ancienne vivante au lieu d’en faire une simple pièce d’exposition` | `qui gardent la maison ancienne vivante, et pas seulement exposée` | fidélité | «حياً **لا معروضاً فحسب**»: الأصل يثبت العرض ويضيف الحياة، و`au lieu d’en faire` تنفي العرض؛ و`pièce` استُعملت قبلها بمعنى الغرفة (`pièce par pièce`) فتلتبس. |
| 10 | `dar-alturath::body.p03` | `Si vous souhaitez approfondir le patrimoine d’Al-Ahsa` | `Si vous souhaitez explorer davantage le patrimoine d’Al-Ahsa` | naturel | «إن أحببت **التوسّع** في تراث الأحساء»: `approfondir le patrimoine` لا تقال (يُعمَّق الفهم لا التراث)، والتوسع = `explorer davantage`. |

## أحكام في مواضع الغموض (notes.md)

- **`ci-dessous` / `ci-dessus`:** في `src/components/views/DetailView.astro` المتن داخل `<article class="prose">` والبطاقة في `<aside class="att-aside">` **بعده** في ترتيب DOM؛ الشبكة `.att-layout` عمودان على الشاشة العريضة (البطاقة بجانب المتن، لاصقة) وعمود واحد تحت 1000px تقريباً (البطاقة **تحت** المتن). فالبطاقة لا تكون فوق المتن أبداً. والأصل هنا «أدناه» ← `ci-dessous` صحيحة للأصل وللقالب، وتطابق attr-04 وattr-06. **للمدير:** عينة جبل القارة (`final.json` `body.p12`) تقول `ci-dessus` تبعاً لأصلها «أعلاه»، وهو موضع يخالف القالب: علّة مصدر في العربية تُرفع للمالك، والتوحيد على `ci-dessous` يلزمه قرار.
- **`la profondeur historique`:** «historique» زيادة؛ حُذفت (التعديل 2).
- **«المناهج» ← `manuels scolaires`:** أُبقيت. المقصود في الأصل أشياء مادية تُجمع وتُعرض وتُرقمن («مجموعة نادرة من أقدم المناهج»، «رُقمن فيه أكثر من 150 منهجاً»)، وهذه كتب المقررات لا المقررات المجردة؛ `programmes scolaires` لا تُجمع في متحف ولا تُرقمن نسخةً نسخة. وتطابق `summary_fr` المعتمد. الالتباس مسجّل أصلاً في `flagged.md`.
- **«قسم للترميم» ← `un service de restauration des collections`:** أُبقيت. `des collections` زيادة لفظية لا واقعة: المقصود بالترميم في متحف ترميم المعروضات، و`service de restauration` وحدها تُقرأ خدمة طعام.
- **`agréé par la Commission des musées` (khalifa):** أُبقي الترخيص صفةً للمتحف. «والمرخصة» نحواً تصف «المتاحف»، لكن «أحد أبرز المتاحف المرخصة» يقتضي أنه مرخص هو أيضاً، فلا واقعة زائدة.
- **«أسسه» (ahsa-house-museum):** `l’a fondé` يحتمل الاحتمالين كالأصل. أُبقيت.
- **`dont certains ont plus de trois cents ans` (dar-alturath):** يبقى الالتباس كالأصل. أُبقيت.
- **`sur appel préalable` وأخواتها في البطاقات:** سليمة ومفهومة؛ أُبقيت.
- **`Idéal pour commencer votre tournée` (ahsa-museum answer):** «مثالية» في الأصل فلا تفضيل مضاف (خلاف النمط المرفوض في flagged)؛ الحذف موثّق في notes.md والإجابة 45 كلمة. أُبقيت.
- **صيغة إجابة ardh (`Ouvert chaque jour, 8 h – 23 h. Billet adulte 50 SAR…`):** نظير العينة المعتمدة حرفياً؛ أُبقيت.
- **`Al-Shu’bah` بـ’:** rulings §5 (العين بـU+2019 دائماً) يعلو على ملاحظة ASCII في مدخل `shubah`. أُبقيت.

## ما أبقيته مع اعتراض خفيف (لا تعديل)

- `abdulrazaq-museum::body.p01` `doit sa renommée à sa spécialité documentée` — حرفية بعض الشيء لـ«تخصصه الموثق»، لكنها أمينة ومفهومة.
- `abdulrazaq-museum::body.p01` `à côté de son espace consacré à l’enseignement` — تحتمل الجوار المكاني كما يحتمله «إلى جانب»؛ وأي إعادة بناء تكسر تطابق جملة الوصف الحرفي.
- `ahsa-museum::fm.answer` `de Dilmun et Gerrha` — بلا `de` قبل Gerrha؛ مقبولة زوجاً، وإضافتها تتجاوز 45 كلمة.
- `ahsa-museum::body.p01` `tournée` لـ«جولة» — مقبولة (`la tournée des sites`).

## علل المصدر وطلبات المسرد (رفع، لا حسم)

- **«أعلاه» في عينة جبل القارة** والبطاقة في القالب بعد المتن أو بجانبه، لا فوقه.
- طلبات المسرد في notes.md (د): **أؤيدها كلها** بصيغها، مع ملاحظتين:
  - `la fiche « Informations de visite »`: **أعترض**؛ الحكم قائم (`la fiche de visite`، rulings §1 والمسرد `visit-card`)، فالطلب يُسقط.
  - `Al-Shu’bah`: يُحدَّث مدخل `shubah` إلى ’ ليوافق rulings §5 وfr-typo (لا ازدواج).
  - `l’âge de pierre` لـ«العصور الحجرية»: أؤيد المفرد (المتلازمة الفرنسية)، وأقترح ملاحظة في المدخل أنه يغطي الجمع العربي.
- اسم الهيئة «هيئة السياحة والتراث الوطني» (abdulrazaq) و«هيئة السياحة والتراث» (najim) نُقل كلٌّ كما ورد (rulings §5).

## الفحوص (بعد المراجعة)

- المفاتيح 87/87 بالترتيب نفسه؛ لا حرف عربي ولا `—` ولا U+202F ولا `*`.
- `fm.answer`: ahsa-museum 45، ardh-alhadarat 45 كلمة.
- `fm.description` (نقاط ترميز): abdulrazaq 153، ahsa-house 138، ahsa-museum 124، dhafar 157، khalifa 155، najim 130، dar-alturath 136، ameeriah 153، duqat 123، ardh 153؛ كل جملة جزء حرفي من الإجابة أو `summary_fr` أو المتن الفرنسي بعد المراجعة.
- لا `fm.seoTitle` في الدفعة.
- C21: أرقام الأسئلة (8، 23، 50، 10) كلها في البطاقة.
- `lintFr` معلماً معلماً ومفتاحاً مفتاحاً: صفر خطأ؛ تنبيه واحد في ahsa-museum (أقواس 4 > 3: التاريخ الهجري المفروض في الإجابة والوصف والمتن و«fermé…» في البطاقة، موزعة على أربعة حقول) — لا يُعالَج. `node tools/fr-typo.mjs lint phase-3`: 0 خطأ 0 تنبيه.

## الحصيلة

- التعديلات: **10** في 10 مفاتيح، منها تغيير مشتق واحد (وصف najim تبعاً لمتنه): fidélité 3 · terminologie 4 (منها المشتق) · naturel 2 · langue 1 · typo 0 · style-IA 0 · localisation 0.
- مواضع غموض محكومة: 11؛ اعتراضات خفيفة بلا تعديل: 4.

## الدرجات (النص بعد التصحيح) /10

| المعيار | الدرجة | ما يمنعه من 9 أو أعلى |
|---|---|---|
| الدقة والأمانة | 9 | — (الالتباسات الباقية من الأصل نفسه) |
| الطبيعية والسلاسة | 8,5 | جمل المتن الطويلة بالتعداد (khalifa، ahsa-house) تتبع بناء الأصل؛ بعض الحرفية (`spécialité documentée`) |
| المصطلحات واتساقها | 9 | — |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 9 | — |
