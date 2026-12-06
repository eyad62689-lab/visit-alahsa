# ملاحظات المترجم ب — guide-food (sample-1)

المصادر: الكتلة `ar` في `src/components/views/FoodView.astro` + `seoCore`/`description` العربيان فيه، و`DISH_GROUPS_AR` في `src/data/dishes.ts`. 45 مفتاحاً.
المفاتيح: `FoodView.<حقل>` بأسماء حقول الكتلة نفسها، و`FoodView.seoTitle`/`FoodView.description` للعنوان والوصف، و`dishes.<id>.<k|name|alt|pre>` حيث `<id>` اسم ملف الصورة بلا `-vN` (حقل الوصف في المصدر اسمه `pre`). عنوان المجموعة فارغ في المصدر فلم يدخل.
`dineHref` (`/مطاعم-ومقاهي/`) مسار لا نص؛ يحدده التكامل.

## قرارات
- **العنوان:** `Cuisine d’Al-Ahsa` (مدخل nav-food / ahsa-cuisine).
- **عنوان SEO (54 محرفاً للنواة):** `Cuisine d’Al-Ahsa : 8 plats, du riz au pain aux dattes`. أسقطت «شعبية» لحدّ 60 (مع «populaires» يصير 65). في اللغات غير العربية والإنجليزية يستعمل الكود `C.title` وحده؛ المفتاح للتكامل إن أراد عنواناً أطول.
- **الوصف 143 محرفاً**، الأطباق الثمانية بترتيب الأصل.
- **الخبز الأحمر:** بطاقة خبز التمر تختم `On l’appelle aussi « pain rouge »` (اقتران الاسمين في البطاقة نفسها، C5b). العربية «الخبز الأحمر» بلا «الحساوي» فلم أضف `Hasawi`.
- **اللومي:** `le lomi (citron vert séché)` عند أول ورود (المقدمة)، ثم `lomi` وحده. لا `citron noir`.
- **الأرز:** الاسم `Riz Hasawi` (المسرد يربط «الأرز الأحسائي» بـ`le riz Hasawi`)، والوصف ينقل «أرزٌ أحسائي محلي» ← `un riz local d’Al-Ahsa`، لا گلوس المسرد «riz rouge» لأن البطاقة تقول إن لونه البني المحمّر يكتسبه بالطهي.
- **الگلوس:** شرحت `tannour` (`four traditionnel enterré dans une fosse`، والأصل يحمل «مدفون في حفرة»)، و`jareesh` بالبدل، و`dallah, cafetière arabe`، و`saj, plaque de cuisson`. لم أضع گلوس المسرد للهريس والمفلق في المقدمة لأن بطاقتيهما تشرحانهما بعد سطور؛ يُراجَع إن عُدّت المقدمة «أول ورود».
- **السهم:** `←` العربي (اتجاه القراءة RTL) ← `→` في الفرنسية.
- الأزرار: `Lire la présentation` / `Masquer la présentation` (إجراء واجهة بالمصدر). «النبذة» ← `présentation`.
- **الأسلوب المجازي في المندي والهريس والعصيدة والساقو:** نُقلت الصور كما هي (الاستيداع كالأسرار، «روحاً واحدة»، «جوهراً شفافاً»)؛ «حتى يصيرا روحاً واحدة» ← `jusqu’à ne plus faire qu’un`. لم تُضف صورة ليست في الأصل.
- «ولائم الأحساء وأفراحها» ← `aux banquets et aux noces` (الأفراح = الأعراس، والإنجليزية weddings).
- `methodP2`: «موائد الضيافة» ← `les tables où l’on reçoit des invités` (وكذا في بطاقة الأرز).

## (أ) استشارة الإنجليزية
- «الأفراح» (weddings) و«تُغرَف» (eaten by the spoonful؛ اخترت `se sert à la louche` أقرب للعربية «تُغرف»).

## (ب) تعارضات عربي/إنجليزي (العربية حاكمة)
- الإنجليزية في الهريس «blend for long hours» — «ساعات طوال» ليست في العربية؛ لم تُنقل.
- الإنجليزية «Also known as “red bread”» توافق العربية؛ الإنجليزية تضيف «Hasawi» في المقدمة والأوصاف حيث العربية «الأحسائي» ← اتبعت العربية (`d’Al-Ahsa`) إلا اسم «الأرز الأحسائي» بحكم المسرد.
- `title_en` «Al-Ahsa Cuisine» وseoCore الإنجليزي «Traditional Dishes» (الفرنسية `8 plats`).

## (ج) ما يبدو خطأً في الأصل
- مدخل المسرد `hasawi-rice` گلوسه «riz rouge cultivé à Al-Ahsa» يخالف dishes.ts (المسرد نفسه ينبّه). أقترح تعديله.
- «فمن أرضٍ هي عاصمة النخيل» دعوى بلا مصدر في الصفحة؛ نُقلت كما هي (`la capitale du palmier`).

## (د) glossary-requests
| العربي | المستعمل مؤقتاً | المصدر | الثقة |
|---|---|---|---|
| التنور | le tannour (four traditionnel enterré) | dishes_en «tannour» | مرجّح |
| الجريش | le jareesh | dishes_en «jareesh» | مرجّح |
| الصاج | le saj (plaque de cuisson) | اجتهاد | مرجّح |
| الدلة | la dallah (cafetière arabe) | ملاحظة مدخل arabic-coffee | مرجّح |
| السمن | le beurre clarifié | Larousse (ghee/smen) | مرجّح |
| حبة البركة (الحبة السوداء) | la nigelle, ou « graine noire » | Larousse | مؤكد |
| الشعيرية | les vermicelles | — | مؤكد |
| العجة | l’omelette | — | مؤكد |
| الأكلات الشعبية | les plats populaires | اجتهاد (لا «street food») | مرجّح |

## (هـ) صور ونصوص بديلة
- صور الأطباق مقصوصة من «لوحة» قدّمها المالك (تعليق المصدر)؛ لم أفحص إن كانت تحمل نصاً عربياً مدموجاً.
- `dishes.date-asida.alt`: «حفرة الدبس في وسطها» ← `avec du sirop de dattes dans un creux au centre`.
