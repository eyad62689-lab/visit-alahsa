# phase-4 / blog-a — notes du traducteur

Source : `ar.json` (109 clés : 24-hours 27, 48-hours 34, crafts 21, souvenirs 27). `fr.json` = mêmes clés, même ordre, + 7 clés SEO autorisées (rulings §5) : `24-hours`, `48-hours`, `crafts` → `fm.seoTitle` + `fm.seoDescription` ; `souvenirs` → `fm.seoDescription` seule. Total 116.
Typographie : `fr-typo` appliqué via ses fonctions `normalizeFr`/`lintFr` (le CLI ne parcourt que `output/<lot>/<page>/`, ce lot est plat) : 0 erreur, 0 avertissement. Vérifié par script : clés, absence de lettre arabe hors cibles de liens, cibles `](...)` identiques octet par octet, nombre de `**` et préfixes Markdown identiques, aucune U+2014/U+202F, une ligne par clé.

## Longueurs SEO (points de code)
| article | title | seoTitle | description | seoDescription |
|---|---|---|---|---|
| 24-hours | 74 | 46 | 239 | 142 |
| 48-hours | 66 | 53 | 230 | 140 |
| crafts | 80 | 53 | 207 | 144 |
| souvenirs | 56 | — | 198 | 132 |
Les seo* sont des abrègements sans information nouvelle. Supprimé faute de place : 24-hours « dense », « en milieu de matinée », « étapes calées sur le rythme de la journée » ; 48-hours « des liens vers la page de chaque site » ; crafts « aux fils zari », « au pied du Jabal Al-Qarah » ; souvenirs « guide d’achats au cœur de l’oasis ». Tout reste dans le corps.

## (أ) مواضع استشارة الإنجليزية
لم تُستشر الإنجليزية؛ لا غموض في العربية يستدعيها.

## (ب) اختيارات وأحكام مطبّقة
- **C29 (BLOG_CLAUSE.fr):** العبارة الموحّدة كلمةً بكلمة في المقالين: `visite de la mosquée est possible, en tenue décente et dans le respect du caractère sacré du lieu` (24-hours `body.11.li`: «…, et la visite de la mosquée est possible, …»؛ 48-hours `body.15.p`: «La visite de la mosquée est possible, …»). المقترح لـ`BLOG_CLAUSE.24-hours-itinerary.fr` و`BLOG_CLAUSE.48-hours-itinerary.fr` هذه السلسلة نفسها (بلا أداة أولى كي تطابق الموضعين حرفياً).
- **C30:** «أول ما أُقيمت فيه صلاة جمعة بعد المدينة» ← `le premier lieu où une prière du vendredi a été célébrée après Médine` (لا «première prière du vendredi» بإطلاق، ولا «deuxième»، ولا «mosquée du vendredi»).
- **C32:** `en 1203 de l’hégire (1788)` (صيغة STYLE §4 وذاكرة الترجمة في بطاقة بيت البيعة ومتنه). أحكام المرحلة 4 §6 تذكر مثال `1238 H / 1822` للمقال التاريخي الطويل؛ اخترت صيغة STYLE/TM لأن الواقعة نفسها منشورة بها في صفحة المعلم الفرنسية — **للمدير أن يوحّد** إن أراد `1203 H / 1788`.
- **C34:** `premier port maritime de l’est du royaume` (royaume بحرف صغير على العينة وSTYLE §9.13).
- **C35:** `Al-Ahsa, la plus grande oasis du monde, …, qui compte plus de 2,5 millions de palmiers` (عدد الواحة كلها).
- **C36/C39:** `la mosquée, les casernes et les tours` بالجمع.
- **C16:** `fraîches en été et douces en hiver` (TM).
- **C76:** `la côte du golfe Arabique`، `le bleu du golfe Arabique` (لا «Golfe» مجرداً، فتكرّر العلم في `48-hours::body.19.p`).
- الگلوسات عند أول ورود في المتن لكل مقال: `Jabal Al-Qarah, ou montagne Al-Qarah`؛ `Qasr Ibrahim, ou fort Ibrahim`؛ `Bayt Al-Bay’ah, ou Maison d’Allégeance` (في 48-hours وقع أول ورود للقصر وبيت البيعة في `body.03.p` بلا رابط، فوُضع الگلوس هناك)؛ `bishts, manteaux d’apparat traditionnels` (24/48)؛ `tannour (four traditionnel)` (crafts وsouvenirs)؛ `graines de nigelle, dites aussi graines noires`. في crafts وsouvenirs يشرح الأصل البشت بنفسه فلم يُضف گلوس. دوغة الغراش يشرحها الأصل («بيت الفخار») فاكتُفي بشرحه. لا گلوسات في الأسئلة والوصف والعناوين.
- «الضحى» ← `en milieu de matinée` (المسرد `mid-morning`)؛ «آخر العصر» ← `en fin d’après-midi` (STYLE §8.12)؛ «1 م/5 م» ← `13 h`/`17 h`.
- «تاج الواحة» ← `le fleuron de l’oasis` (العنوان والسؤال)؛ «سيّد الأصناف» ← `la reine des variétés`.
- «الموثّقة» (صفحة ثمار الواحة) ← `la page documentée [Fruits de l’oasis]`.
- «الوجهة المثالية» ← `le lieu idéal`.
- «خبز التمر»: الأصل لا يذكر «الخبز الأحمر» في المقال؛ لم أضف الاسم الثاني (STYLE §3 يقرن الاسمين، لكن الإضافة تخرق «لا إضافة»). **للمدير:** هل يُقرن `pain aux dattes, appelé aussi pain rouge Hasawi` هنا؟
- النسبة: «الأحسائي» ← `d’Al-Ahsa` في كل موضع (lomi، citron vert، familles، cuisine)؛ «الحساوي» في الأعلام المستثناة وحدها: `bisht Hasawi`، `couture Hasawi`، `ferme du citron vert Hasawi`، و«موسم الليمون الحساوي» ← `la saison du citron vert Hasawi` (rulings ph-3 §9: رسم الأصل). لا «الحساوي» خارج الأعلام المعتمدة في هذه الدفعة.
- اللومي (souvenirs `body.05.p`): `lomi d’Al-Ahsa (Bin Zuhairi)` (المسرد `hasawi-lime`)؛ الشرح أُدرج في الجملة `ce citron vert se consomme frais … ou séché …` لأن الأصل يجمع الثمرة الطازجة والمجففة (rulings ph-3 §9)؛ لا «noir». في الوصف `lomi d’Al-Ahsa` بلا شرح (حقل مقيّد).
- «الخوص» ← `la vannerie en feuilles de palmier` (المسرد `khoos`، بلا الگلوس الصوتي الاختياري)؛ «السعف» ← `les palmes`؛ «خوصه» (الخوص مادةً لا حرفة، `crafts::body.07.p`) ← `leurs feuilles`.
- «بيت الفخار» ← `atelier de poterie` (المسرد `pottery-houses`)؛ «الدوغة» منفردة ← `l’atelier`.

## (ج) ما أظنه علّة في الأصل (لم يُصحَّح)
- **souvenirs `body.03.p`:** «أصناف محلية عريقة: الشيشي والرزيز والبرحي» — صفحة «ثمار الواحة» نفسها تقول إن البرحي عراقي الأصل دخل الأحساء أواخر القرن التاسع عشر؛ «محلية عريقة» تُرجمت كما هي (`d’anciennes variétés locales`).
- **24-hours/48-hours:** الاسم «الشيخ عبدالرحمن بن عمر الملا» هنا بلا «بن محمد»، وفي صفحة المعلم «عبدالرحمن بن عمر بن محمد الملا»؛ نُقل كما في الأصل.
- **الروابط `/معالم/دوقة-الغراش/`** بالقاف والاسم «دوغة» بالغين (سابقة العينة) — للتكامل.
- **souvenirs `body.17.p`:** نص الرابط «جداول الزيارة» جمعاً والهدف مقال واحد (48 ساعة)؛ نُقل `programmes de visite` جمعاً.
- **crafts `fm.faq.1.a` و`body.03.p`:** «الحياكة الحساوية… بتطريزها اليدوي»: المسرد يعلّق `couture` مقابلاً غير محسوم (couture/broderie) ومعروضاً على المالك؛ استعملت `couture Hasawi` بحسب المسرد.

## (د) تنبيه الجمعة للقيصرية
لا موضع في الدفعة يقترح القيصرية صباحاً بلا تنبيه: 24-hours (`fm.faq.1.a`، `body.09.p`) و48-hours (`body.03.p`، `body.10.p`) تذكر «أنسب أوقاته الصباح أو المساء» ومعها في الأصل «يوم الجمعة لا يفتح إلا مساءً» فنُقل. crafts وsouvenirs تقترحان المساء وحده (`crafts::body.11.p`، `souvenirs::body.13.li`، `body.17.p`) أو لا وقت (`crafts::body.03.p`، `fm.faq.1.a`). لم يُضف شيء.

## (هـ) glossary-requests
| العربي | الصيغة المستعملة | المصدر | الثقة |
|---|---|---|---|
| قرية القارة | `le village d’Al-Qarah` | TM (attr-03 duqat-algharash، attraction-jabal-al-qarah) | مؤكد |
| الشيخ عبدالرحمن بن عمر الملا (بلا «بن محمد») | `le cheikh Abdulrahman bin Omar Al-Mulla` | المسرد `p3-le-cheikh-abdulrahman-bin-omar-bin-muhammad-al-m` مختصراً كالأصل | مرجّح |
| قاضي الأحساء | `le cadi d’Al-Ahsa` | TM (cards-a baiah، attr-02) | مؤكد |
| الدولة السعودية | `l’État saoudien` | TM (cards-a baiah) | مؤكد |
| مدرسة حكومية نظامية | `école publique d’enseignement formel` | TM (ameeriah) | مؤكد |
| بيت للثقافة (نكرة) | `une maison de la culture` | TM (ameeriah) | مؤكد |
| مغلقة مؤقتاً حالياً | `actuellement fermée de façon temporaire` | TM (data-trails) | مؤكد |
| موسم الليمون الحساوي | `la saison du citron vert Hasawi` | rulings ph-3 §9 | مرجّح |
| أكاديمية لتعليم الحرف اليدوية | `académie de formation aux métiers artisanaux` | TM (attr-04 craftsmen-souq) | مؤكد |
| قهوة شعبية | `un café populaire` | TM (attr-04) | مؤكد |
| عجن الطين / الدولاب / الفرن | `pétrissage de l’argile` / `tour` / `four` | TM (attr-03) | مؤكد |
| محطة سياحية | `halte touristique` | TM (attr-03) | مؤكد |
| الرطب / التمر (مرحلتان) | `dattes fraîches` / `dattes mûres` | المسرد `p3g-dattes-fraiches` + TM data-fruits (alt) | مرجّح |
| البهارات | `les épices` | — | مؤكد |
| الأسواق الشعبية | `les souks populaires` | — (اتساق `souk`) | مرجّح |
| عباءة الوجاهة | `le manteau du prestige` | — | مرجّح |
| تاج الواحة | `le fleuron de l’oasis` | — | مرجّح |
| خريطة المعالم | `carte des sites` | TM (العينة، jabal-al-qarah) | مؤكد |
| صفحة المعالم | `la page « Sites à visiter »` | المسرد `nav-attractions` | مؤكد |

## (و) صور بنص عربي مدموج
`heroImage` الأربع (`/img/qasr-ibrahim`، `/img/qaisariyah`، `/img/craftsmen-souq`، `/img/hamidiyah-souq`) لم تُفحص؛ لا نص بديل في الأصل.
