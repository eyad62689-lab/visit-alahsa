# attr-06 — مراجعة (réviseur)

المراجَع: `fr.json` (121 مفتاحاً، 15 معلماً) مقابل `ar.json`. المخرج: `fr.rev.json` (المفاتيح نفسها بالترتيب نفسه، مطبَّع بـ`normalizeFr`).

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `jawatha-park::fm.answer` | `…jouxte la mosquée historique Jawatha, premier lieu de prière du vendredi après la mosquée du Prophète, et le site archéologique de Jawatha.…` | `…jouxte la mosquée Jawatha, premier lieu où fut célébrée la prière du vendredi après la mosquée du Prophète, et le site archéologique homonyme.…` | fidélité | العربية «أول موضع **أُقيمت** فيه الجمعة بعد المسجد النبوي» أسبقية زمنية. `premier lieu de prière du vendredi après la mosquée du Prophète` يُقرأ فرنسياً ترتيباً في المكانة («أهم مصلّى جمعة بعد المسجد النبوي») لا أسبقية في الزمن، وأسقط فعل الإقامة: تحريف للمعنى المحروس (STYLE §8.10، C30). أُعيدت الصيغة التامة المعتمدة في المتن و`faq.2.a`. ولتبقى الإجابة في 45 كلمة (عدّ `\s+`، المسافة غير المنقسمة فاصل): `de Jawatha` ← `homonyme` (بلا فقد)، وسقط `historique` (= «الأثري») من الإجابة وحدها، وهو باقٍ في المتن و`faq.2.a`، ودلالته قائمة في جملة الأسبقية (rulings §7). |
| 2 | `jawatha-park::fm.description` | `…jouxte la mosquée historique Jawatha. Chaque jour, 8 h – minuit.` | `…jouxte la mosquée Jawatha. Chaque jour, 8 h – minuit.` | contrainte | الوصف جزء حرفي من الإجابة بعد تعديلها (`descriptionSourceOk`). 125 نقطة ترميز. |
| 3 | `jawatha-park::body.p02` | `dans la fiche « Infos pratiques » ci-dessous` | `dans la fiche de visite ci-dessous` | terminologie | rulings §1: «معلومات الزيارة» في المتن ← `la fiche de visite` (سابقة العينة المعتمدة). يحسم ما رفعه المترجم في جدول (هـ). |
| 4 | `koot-park::body.p01` | `de pelouses, d’une aire de jeux ombragée pour les enfants, d’allées pour la marche et de toilettes publiques, et les besoins…` | `de pelouses et d’une aire de jeux ombragée pour les enfants, ainsi que d’allées pour la marche et de toilettes publiques ; les besoins…` | naturel / contrainte | التعداد نفسه بعناصره الستة، مع إعادة الوصل لكي يقتطع الوصف جملة تامة (انظر 6)؛ وفصل «مع مراعاة احتياجات ذوي الإعاقة» بفاصلة منقوطة بدل `et` ثالثة في الجملة. |
| 5 | `koot-park::body.p01` | `des touches architecturales propres à Al-Ahsa` | `des touches architecturales d’Al-Ahsa` | terminologie | «بلمسات عمرانية **أحسائية**»: rulings §2 «الأحسائي» صفةً ← `d’Al-Ahsa`؛ `propres à` يضيف قيد الاختصاص. |
| 6 | `koot-park::fm.description` | `Le parc dispose de fontaines, d’arbres, de pelouses, d’une aire de jeux ombragée pour les enfants.` | `Le parc dispose de fontaines, d’arbres, de pelouses et d’une aire de jeux ombragée pour les enfants.` | naturel | التعداد المقطوع بلا `et` يُقرأ مبتوراً؛ الجملة الآن جزء حرفي من المتن بعد التعديل 4. 156 نقطة ترميز. |
| 7 | `king-abdullah-park::fm.practical.0.value` | `(spectacles de la fontaine à partir du coucher du soleil)` | `(spectacles de la fontaine après le coucher du soleil)` | fidélité | «من **بعد** المغرب»: البدء بعد المغرب لا عنده. `à partir du coucher du soleil` يثبت البدء لحظة الغروب. أُبقي `coucher du soleil` مقابلاً لـ«المغرب» (وقت المغرب يبدأ بالغروب) بلا ذكر للصلاة، كما فعل المترجم. |
| 8 | `zaki-alsalem-farm::body.p02` | `une source naturelle d’eau sulfureuse qui jaillit des profondeurs du sol` | `une source naturelle d’eau sulfureuse issue des profondeurs du sol` | fidélité | «نبع مياه كبريتية طبيعي **من باطن الأرض**»: لا فوران في الأصل؛ `jaillit` يضيف تدفقاً. |

## 2. ما أبقيته (مع حكم أو اعتراض)

- **`delfoon-lake` (الوصف والمتن و`faq.0.a`): `quand l’eau remplit les creux du sol`** — أُبقي. «تتجمع المياه في منخفضات الأرض»: `creux du sol` مقابل سليم لـ«منخفضات الأرض»، و`remplit` يحمل الصورة نفسها (الماء يشغل المنخفض فيصير بحيرة) بلا واقعة جديدة؛ أقرب منه `s’accumule dans les creux du sol`، لكنه يرفع الوصف إلى 161 نقطة ترميز (الحد 158)، والبديل الوحيد داخل الحد (`s’accumule dans les bas-fonds`، 158) يجرّ دلالة اجتماعية قدحية في `bas-fonds`. الفارق دقة أسلوبية لا تحريف، فلا يُعدَّل على حساب قيد مقيس.
- **`lemon-farm::body.p01` `le célèbre citron vert d’Al-Ahsa`** — صحيح بحرف rulings §2 («الليمون الأحسائي» في المتن ← `citron vert d’Al-Ahsa`؛ والعنوان «الليمون الحساوي» ← `Hasawi`)، ويطابق `summary_fr`. لا گلوس `Hasawi` في الصفحة لأن `Hasawi` لا يرد في متنها (يرد في العنوان وحده).
- **`zaki-alsalem-farm` `riz Hasawi`** لـ«الأرز الأحسائي» — صحيح: sample-1 حكم 8 والمسرد `hasawi-rice` (العربي فيه «الأرز الأحسائي / الرز الحساوي») ينصّان على الاسم، والگلوس `riz local cultivé à Al-Ahsa` مرة في المتن (p01) لا في الوصف (flagged: لا شرح في ملخص أو تسمية). انظر §4 عن التفاوت بين الحكمين.
- **`zaki-alsalem-farm::body.p01` `de la région`** لـ«في الأحساء» بعد الگلوس — مقبول: المرجع نفسه، وتكرار `Al-Ahsa` ثالثاً في الجملة ثقيل.
- **`zaki-alsalem-farm::body.p02` `eau minérale tiède`** لـ«الدافئة» — أُبقي؛ `tièdes` حُسم في جولة سابقة (flagged.md: قلبه مرفوض، STYLE §9.1).
- **`jawatha-park::body.p01` و`faq.2.a`**: `premier lieu où fut célébrée la prière du vendredi après la mosquée du Prophète` — مطابقة للحديث وللصفحة الشقيقة، ولا `second/deuxième` (C30).
- **`mosquée historique Jawatha`** (المسرد: `la mosquée Jawatha`) — الصفة مقابل «الأثري» في الأصل؛ إدراجها قبل العلم لا يغيّر العلم.
- **`mushaqar::body.p01` `reste toutefois débattu entre les chercheurs`** — `parmi les chercheurs` أطلق قليلاً، لكن الصيغة صحيحة فلا تُبدَّل بالذوق.
- **`najm-park::body.p01` `fréquentée depuis très longtemps`** لـ«منذ القدم» — أُبقي؛ `depuis l’Antiquité` يحدد حقبة لم يقلها الأصل.
- **أسئلة جواثا** بالعلم الكامل `le parc touristique de Jawatha` حيث العربية «منتزه جواثا» — مقبول (المسرد واتساق الاسم)، والعلم المختصر ليس اسماً آخر.

## 3. أحكام rulings.md المطبَّقة على الدفعة كلها

- §1: البطاقات كلها على الجدول (`Horaires`، `Tarifs`، `Visite`، `Gratuit`، `Ouvert en permanence (24 h/24)`)، و`la fiche de visite` في المتن (التعديل 3). `Site naturel public ouvert, sans frais d’entrée` لا يخالف الجدول (الجدول يضبط «بلا رسوم دخول» ← `sans droit d’entrée`، والأصل هنا «بلا رسوم» مطلقة)؛ انظر §4.
- §2: «الأحسائي» صفة ← `d’Al-Ahsa` (التعديل 5، والليمون)؛ «الحساوي» في العنوان ← `Hasawi`.
- §5: `Saud bin Abdulaziz` (لا Saoud)؛ `site patrimonial` لـ«معالم الحي التراثية» (`sites patrimoniaux`)؛ `traditionnel` للأكواخ التراثية.
- §7: الحذف في الإجابة والأوصاف وحدها، وكل محذوف باقٍ في المتن أو البطاقة (فُحص لكل معلم).

## 4. مرفوع لم يُحسم (للمدير / المالك)

1. **تفاوت حكمَي النسبة:** «الأرز الأحسائي» ← `riz Hasawi` (sample-1 حكم 8 والمسرد) بينما «الليمون الأحسائي» ← `citron vert d’Al-Ahsa` (phase-3 §2). والمسرد `hasawi-lime` عربيّه «اللومي الأحسائي … / الليمون الحساوي» ← `Hasawi`. التطبيق هنا صحيح لكل حكم، لكن القاعدة غير متماثلة: المقترح أن يُنصّ في المسرد صراحة على أن «الليمون الأحسائي» (لا «اللومي الأحسائي») ← `citron vert d’Al-Ahsa`، وإلا تعارض المدخلُ الحكمَ في الدفعات التالية.
2. **`Site naturel public ouvert, sans frais d’entrée`** (delfoon/hubail): «بلا رسوم» ← `sans frais d’entrée` بينما جدول §1 يثبّت `sans droit d’entrée` لـ«بلا رسوم دخول». أُبقيت لأن الأصل لا يقول «دخول»، لكن المقترح توحيدها على `sans droit d’entrée` إن رأى المدير التسميتين واحدة (قيمة بطاقة مشتركة بين الدفعات).
3. **«من بعد المغرب»**: هل المقصود وقت المغرب (الغروب) أم ما بعد صلاة المغرب؟ الفرق دقائق؛ الصيغة الحالية لا تذكر الصلاة. لا يُضاف شيء بلا حكم.
4. **`sawsan-gardens::fm.kicker` «مزرعة ونخيل»** لحديقة طيور (رفعه المترجم): التسمية تُنقل كما هي؛ ملاءمتها للمالك.
5. أخطاء الأصل التي سجّلها المترجم في (د) قائمة كما هي: تكرار وصف الحبيل، جملة زكي السالم بلا فعل، «ثماني حدائق» المبهمة، «وُصفت» بلا واصف، «التحقق محلياً» بلا موضوع. أوافق على نقلها بلا إصلاح.
6. طلبات المسرد في (هـ): أؤيدها كلها بصيغها، مع تحفّظين: `Al-Muhaidib pour le service de la communauté` و`l’hôpital spécialisé Al-Moosa` (منشآت قد تملك رسماً لاتينياً ذاتياً، قاعدة المنشآت STYLE §3) تبقى «غير مؤكد» حتى التحقق؛ و`« Infos pratiques »` لـ`det.visitInfo` مرفوضة: حسمها rulings §1 بـ`Fiche de visite`.

## 5. الحصيلة

- التعديلات: **8** في **7** مفاتيح (fidélité 3 · terminologie 2 · naturel 2 · contrainte 1). معالم بلا تعديل: 11 من 15.
- المُبقى مع حكم: 10 مواضع (§2). المرفوع: 6 (§4).
- القيود بعد المراجعة (سكربت node): المفاتيح مطابقة عدداً وترتيباً (121)؛ إجابة جواثا 45 كلمة؛ الأوصاف العشرة بين 125 و156 نقطة ترميز وكل جملها أجزاء حرفية (جواثا من الإجابة، والبقية من `summary_fr` أو المتن المراجَع)؛ لا `fm.seoTitle` في الدفعة؛ C21: كل رقم في الأسئلة والأجوبة وارد في المتن أو البطاقة؛ لا حرف عربي ولا شرطة طويلة ولا U+202F؛ `normalizeFr` ثم `lintFr` معلماً معلماً: 0 خطأ و0 تنبيه.

## 6. الدرجات (بعد التصحيح)

| المعيار | /10 | ما يمنع 9 |
|---|---|---|
| الدقة والأمانة | 9 | — (بعد إصلاح جمعة جواثا؛ المرفوع 3 معلّق) |
| الطبيعية والسلاسة | 8,5 | جمل متن طويلة في national-park وnajm-park وmushaqar تحاكي طول الجملة العربية؛ `remplit` في الديلفوون مقيّد بالحد |
| المصطلحات واتساقها | 9 | تفاوت النسبة (المرفوع 1) وتسمية «بلا رسوم» (المرفوع 2) |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9,5 | — |
| اكتمال التوطين | 9 | أعلام المنشآت غير المؤكدة (المهيدب، مستشفى الموسى) |
