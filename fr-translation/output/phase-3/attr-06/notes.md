# attr-06 — ملاحظات المترجم (عربي ← فرنسي)

15 معلماً · 121 مفتاحاً · `fr.json` بالترتيب نفسه. التحقق: مفاتيح مطابقة عدداً وترتيباً، لا قيمة فارغة ولا حرف عربي، 10 أوصاف بين 125 و154 نقطة ترميز وكل جملها أجزاء حرفية من مصدرها، إجابة جواثا 44 كلمة (عدّ `\s+`)، أرقام FAQ واردة في المتن أو البطاقة، `fr-typo lint phase-3`: 0 خطأ و0 تنبيه.

## (أ) مواضع استشارة الإنجليزية
- لم تُستشر إلا للتسميات العلوية (`kicker`) عبر سوابق `kicker_de/ru` في ملفات المعالم، للتأكد أن «مزرعة ونخيل» تسمية فئة مشتركة: `Ferme et palmiers`.

## (ب) تعارض عربي/إنجليزي أو مع المعتمد
- `zaki-alsalem-farm`: العربية «الأرز الأحسائي» ← `riz Hasawi` بحكم المسرد `hasawi-rice` و`rulings.md` حكم 8 (منتج مستثنى)، مع الگلوس `riz local cultivé à Al-Ahsa` عند أول ورود في المتن.
- `lemon-farm`: المتن العربي «الليمون الأحسائي» (لا «الحساوي») ← `citron vert d’Al-Ahsa` بقاعدة النسبة، مطابقاً `summary_fr` المعتمد وذاكرة الترجمة (`home.route.s5.d`). مدخل المسرد `hasawi-lime` يذكر «اللومي الأحسائي / الليمون الحساوي» ← `citron vert Hasawi`؛ إن أراد المدير توحيد «الليمون الأحسائي» على `Hasawi` فالمدخل يحتاج نصاً صريحاً، والملخص المعتمد يخالفه.
- أسئلة جواثا تقول «منتزه جواثا» مختصراً؛ نُقلت بالعلم الكامل `le parc touristique de Jawatha` (المسرد، واتساق الاسم).

## (ج) حذف فرضه حدّ مقيس (يُوثَّق بالقياس)
- `jawatha-park::fm.answer` (44 كلمة، الحد 45): سقط «يجمع الطبيعة بالتاريخ» (4 كلمات على الأقل) وكلمة «قرية»، وصارت «أول موضع أُقيمت فيه الجمعة» `premier lieu de prière du vendredi`. الصيغة التامة باقية في المتن وفي `faq.2.a` (`premier lieu où fut célébrée la prière du vendredi après la mosquée du Prophète`). لا `second`/`deuxième` في الصفحة (C30).
- الأوصاف (120–158، جمل حرفية من المصدر) أسقطت ما لا يتسع له الحد:
  - `national-park` (134): سقطت المساحة 4500 هكتار والحزام عشرون كيلومتراً (في المتن).
  - `koot-park` (154): سقطت «ممرات للمشي ودورات مياه عامة» من التعداد (في المتن).
  - `musa-park` (152): سقطت جملة «أكثر من اثنتي عشرة لعبة متخصصة في الدمج» (في المتن).
  - `najm-park` (144): الوصف هو `summary_fr` كاملاً؛ سقطت جملة القباب وتاريخ 1115هـ/1703م (في المتن).
  - `hubail-lake` (142): الجملة الثانية بلا «تكوّن بمرور الوقت» (في المتن والسؤال).
  - `zaki-alsalem-farm` (149): سقط «نبع مياه كبريتية وأكواخ تراثية من السعف» (في المتن).
  - `delfoon-lake` (153): «تتجمع المياه في منخفضات الأرض» صارت `l’eau remplit les creux du sol` في الوصف والمتن والسؤال معاً لتبقى الجملة حرفية.

## (د) أخطاء أو التباسات في الأصل العربي (لا تُصلح)
- `hubail-lake::fm.description`: الجملتان العربيتان تكرّران المعنى («بحيرة في شمال الأحساء…» ثم «بحيرة الحبيل مسطح مائي يقع في شمال الأحساء…»). نُقل التكرار كما هو.
- `zaki-alsalem-farm::fm.description`: الجملة الثانية العربية بلا فعل ولا مبتدأ («من أكبر مزارع…»)؛ مقابلها من `summary_fr` جملة اسمية كذلك.
- `zaki-alsalem-farm`: «من أكبر مزارع الأرز الأحسائي في الأحساء» تكرار للنسبة؛ في المتن الفرنسي `de la région` بدل تكرار `Al-Ahsa` بعد الگلوس.
- `koot-park::body.p01`: «ضمن ثماني حدائق في مشروع أنسنة المدن» لا يحدد هل الثماني في الأحساء وحدها أم في المشروع كله؛ نُقل `l’un des huit parcs du projet`.
- `najm-park::body.p01`: «أول موقع سياحي في المملكة يُعنى بالاستشفاء» منسوب بـ«وُصفت» بلا ذكر الواصف؛ أُبقي الإسناد المبني للمجهول `au point d’avoir été décrite comme`.
- `taraf-zoo::body.p01`: «ويُستحسن التحقق محلياً قبل التخطيط للرحلة» بلا ذكر ما يُتحقق منه؛ `vérifier les informations sur place`.
- `king-abdullah-park::fm.practical.0.value`: «من بعد المغرب» ← `à partir du coucher du soleil` (وقت المغرب = الغروب)، لا ذكر للصلاة.
- `sawsan-gardens::fm.kicker` «مزرعة ونخيل» لحديقة طيور: تسمية الفئة كما هي (`Ferme et palmiers`)؛ قد لا تناسب المعلم — للمالك.

## (هـ) glossary-requests (أعلام ومصطلحات ليست في المسرد)
| العربية | الصيغة المستعملة | الثقة | المصدر/القاعدة |
|---|---|---|---|
| وزارة الزراعة (1962) | le ministère de l’Agriculture | مرجّح | ترجمة بالقاعدة (نظير `mewa`)؛ الاسم التاريخي للوزارة |
| المركز الوطني لتنمية الغطاء النباتي ومكافحة التصحر | le Centre national de développement du couvert végétal et de lutte contre la désertification | مرجّح | ترجمة بالقاعدة؛ لم يُفتح مصدر فرنسي رسمي |
| غابة جواثا | la forêt de Jawatha | مرجّح | القاعدة (Jawatha بلا Al- ← de) |
| مصدات الرمال | les écrans contre le sable | مرجّح | وصف حرجي؛ `brise-vent` مرفوضة (رياح لا رمال) |
| المهيدب لخدمة المجتمع | Al-Muhaidib pour le service de la communauté | غير مؤكد | نقحرة من الرسم العربي + ترجمة الوصف؛ قد يكون للجهة اسم لاتيني ذاتي — للمالك |
| مستشفى الموسى التخصصي | l’hôpital spécialisé Al-Moosa | غير مؤكد | النواة من مدخل `musa-park`؛ المستشفى منشأة قد تكتب اسمها لاتينياً بنفسها (لم يُتحقق) — للمالك |
| سعود بن عبدالعزيز (الإمام لاحقاً) | Saud bin Abdulaziz, futur imam | مرجّح | القاعدة: لا `ou` (لا «Saoud»)، و`bin` كما في `abubakr-mosque` |
| البيعة (بايع أهالي الأحساء) | prêter allégeance | مؤكد | نظير `baiah` («la Maison d’Allégeance») |
| حصن هجر | « fort de Hajar » | مرجّح | نقحرة «هجر» من الرسم العربي؛ بين « » لأن العربية تنصّصه |
| أيام العرب | les batailles (des Arabes) | مرجّح | «أيام العرب» = وقائعهم الحربية؛ ترجمة معنى لا نقحرة |
| سوق المشقر | le souk Al-Mushaqar | مرجّح | `souk-generic` + نواة `mushaqar` |
| الجاهلية / الجاهلي | l’époque préislamique / préislamique | مؤكد | `summary_fr` المعتمد لـ`mushaqar` |
| منتزه الشيباني | le parc Al-Shaibani | مرجّح | نقحرة؛ مدخل `mushaqar` يسأل هل يُذكر في المتن: العربية تذكره «سابقاً» فذُكر |
| قصر المشقر (مبنى) | « palais Al-Mushaqar » | مرجّح | `قصر` ← le palais (generic_nouns)؛ بين « » لأن العربية تنصّصه |
| أرياف زكي | « Aryaf Zaki » | غير مؤكد | نقحرة من الرسم العربي (أرياف = campagnes)؛ لا صيغة لاتينية معروفة |
| أرياف الطرف | la campagne d’Al-Taraf | مرجّح | اسم جنس لا علم |
| السعف | les palmes | مؤكد | `summary_fr` المعتمد لـ`zaki-alsalem-farm` |
| الاستاد الرياضي | le stade | مرجّح | `summary_fr` المعتمد لـ`stadium-park` |
| ذوو الإعاقة | les personnes / enfants en situation de handicap | مؤكد | `summary_fr` المعتمد لـ`musa-park` |
| الدمج (ألعاب الدمج) | l’inclusion / jeux conçus pour l’inclusion | مؤكد | `summary_fr` («jeux inclusifs») |
| عيون كبريتية حارة / استشفائية | sources sulfureuses chaudes / thérapeutiques | مرجّح | مدخل `spring` يقبل وصف الحرارة متى نصّ عليه المصدر («الحارة») |
| المواسم الزراعية | les saisons agricoles | مرجّح | ترجمة حرفية |
| الرحلات البرية | les sorties dans le désert | مؤكد | ذاكرة الترجمة (`COMPANION_TIPS.friends`، `delfoon-lake.summary`) |
| «معلومات الزيارة» (عنوان البطاقة، `det.visitInfo`) | « Infos pratiques » | غير مؤكد | لا قيمة فرنسية لـ`det.visitInfo` بعد؛ اختيرت صيغة STYLE §7 للشارة. **يطابَق في التكامل مع القيمة النهائية للمفتاح.** |

## تسميات البطاقة الموحّدة في الدفعة
- المواعيد `Horaires` · الرسوم `Tarifs` · الزيارة `Visite` · مجاني `Gratuit` · «مفتوح على مدار الساعة (24 ساعة)» `Ouvert en permanence (24 h/24)` · «موقع طبيعي عام مفتوح، بلا رسوم» `Site naturel public ouvert, sans frais d’entrée` · «بانتظار التأكيد» `En attente de confirmation` (المسرد `pending-confirmation`) · «12 منتصف الليل» `minuit`.
- التسميات العلوية: منتزه `Parc` · مزرعة ونخيل `Ferme et palmiers` · مزرعة `Ferme` · وجهة عائلية `Destination familiale` · بحيرة `Lac` · بحيرة موسمية `Lac saisonnier`.
- الهجري: أول ورود في الحقل `1382 de l’hégire (1962)`، والثاني في الحقل نفسه `1367 H (1948)` (مدخل `hijra`).

## صور
- لا نص بديل في الدفعة.
