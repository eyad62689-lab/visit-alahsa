# أحكام المراجع على ملاحظات المقيّمين — phase-4-eval / r1 (2026-12-06)

المقيّمون: ChatGPT (CG) على المقالات الستة، وGemini (GE) وLe Chat (LC) على `24-hours` وحده. أرقام [n] = ترتيب المقطع في حزمة `_eval/blog-<article>.txt` (= ترتيب مفاتيح `ar.json`).
المرجع: العربية حاكمة؛ STYLE.md (§2 الأمانة، §5 الشرح، §9 دروس التقييم)، المسرد `glossary/termbase.json`، `phase-3/rulings.md` و`phase-4/rulings.md` (§n)، و«Consignes de la commande» في `prompts/eval-externe.md`.
التعديلات المقبولة في `edits.json` (87 مدخلاً، منها 6 للاتساق: 4 في `48-hours` غير المقيَّم، و2 مسافتان في `asfar`). كل `old` مطابق حرفياً للقيمة في `phase-4/<batch>/fr.rev.json` و`final.json`، وكل `new` مرّ بـ`normalizeFr`، و`lintFr` على المفاتيح المعدّلة صفر خطأ صفر تنبيه، والروابط والوسوم والأرقام والتواريخ والأسماء لم تُمسّ.
`apply-r1.mjs` يطبّق على `fr.rev.json` و`final.json` معاً (لأن `apply-blog.mjs` يعيد بناء `final.json` من `fr.rev.json`)، ثم ينسخ القيمة إلى `phase-4-eval/blog-<article>/final.json`. حلقة الكسر: نسخة من الشجرة في مجلد مؤقت عُبث فيها بقيمة مطبَّقة ← أُمسكت («old text found 0x»، خروج 1، لا كتابة)، وإعادتها إلى الصيغة القديمة ← `--check` يبلغ «pending 1».

## الحصيلة

| المقال | المقيّم | قُبل (أو قُبل معدَّلاً) | رُفض | مدخلات edits.json |
|---|---|---|---|---|
| 24-hours | CG | 10 | 16 | 9 (+4 اتساق في 48-hours) |
| 24-hours | GE | 4 (منها 1 جزئي) | 1 | (ضمن ما سبق) |
| 24-hours | LC | 1 (جزئي) | 4 | (ضمن ما سبق) |
| hasawi-lomi | CG | 7 | 22 | 8 |
| qaisariyah-souq | CG | 19 | 29 | 20 |
| tarafa-ibn-al-abd | CG | 13 (منها 1 جزئي) | 64 | 13 |
| ahsa-irrigation-project | CG | 10 | 40 | 11 |
| asfar-lake-history | CG | 18 | 42 | 22 (منها 2 اتساق) |
| **المجموع** | | **82** | **218** | **87** |

بحسب المقيّم: CG قُبل 77 ورُفض 213 (290 ملاحظة)؛ GE قُبل 4 ورُفض 1؛ LC قُبل 1 ورُفض 4.

أنماط المرفوض: نحو الثلث محسوم بالمسرد أو الأحكام (`carte des sites`، `la ferme du citron vert Hasawi`، `la Chambre d’Al-Ahsa`، `familles productrices`، `plats populaires`، `souks populaires`، `prix du Patrimoine architectural`، `Province orientale`، صيغة C29، `riz Hasawi rouge`، `la Syrie`، «Gazetteer»، `Sites d’Al-Ahsa`، طيب الله ثراه، گلوسات أول ورود، نص الرابط = عنوان المقال الهدف). ونحو العُشر حدود طول متوهَّمة على `fm.description` التي يقابلها `fm.seoDescription` (الإيجاز فيه مأذون). والباقي ذوق يبدّل صحيحاً بمرادفه، أو مقترح يُضعف الأصل أو يزيد عليه (`ne manquez pas` الممنوعة، «occupe une place de choix»، «pourrait croire» لـ«فيظن»، «portrait authentique»، «une ode»، «plus au sud» لـ«أسفل»)، أو تبديل داخل استشهاد يغيّر حرفيته. والمقبول أغلبه لغة (فاصلة بين مستقلتين، `qu’il` شاذة، علامة استفهام، تذكير/تأنيث، ضمير بلا سابق) وأمانة دقيقة («environ» على أول المدة وحده، «dès 1978» لـ«بحلول»، «nyctalope» عكس «الأعشى»، «Malikite» تُقرأ مذهباً فقهياً، دعوة وجّهت لواكوتي وحدها).

## 24-hours (blog-a)

| [n] | المقيّم | الملاحظة | الحكم | السبب |
|---|---|---|---|---|
| 1 | CG | «programme de 24 heures» ← «itinéraire» | رُفض | «جدول» = programme؛ الموضوع `Itinéraires et programmes` والرابط من المقالات الأخرى «programme d’une journée». ذوق. |
| 2 | CG | «programme dense» ← «bien rempli» | رُفض | «مكثف» = dense؛ «programme dense» متلازمة فرنسية. |
| 2 | CG | «calées sur le rythme» ← «organisées au rythme» | رُفض | «calé sur» ليست عامية؛ مستعملة في 48-hours أيضاً. |
| 8 | CG | «sans hâte (son eau, sa côte…)» ← «à votre rythme (ses eaux, son littoral…)» | رُفض | ذوق؛ «ماؤها وساحلها» مفرد. |
| 10 | CG | «le mieux est de placer la montagne le matin» | قُبل معدَّلاً | محاكاة؛ «الترتيب الأنسب» ← «l’ordre idéal est la montagne le matin et le souk le soir». |
| 11 | CG | «Ce programme concentre pour vous» ← «vous permet de découvrir» | رُفض | «يعصر لك» صورة وخطاب يحفظهما الأصل؛ المقترح يسقطهما. |
| 8, 11 | CG | «quartier traditionnel» ← «historique» | رُفض | phase-3 §5: «تراثي» ← `traditionnel`. |
| 12 | CG | «les canaux officiels font foi» ← «il convient de les confirmer…» | رُفض | «font foi» تؤدي «التأكيد النهائي من القنوات الرسمية»؛ «il convient» ممنوعة (STYLE §8.18). |
| 14 | CG | «douces en hiver» ← «une douce chaleur en hiver» | رُفض | الصيغة المنشورة في الموقع كله (صفحة الجبل، 48-hours، jabal-qarah) والدفء منسوب للشتاء (C16). |
| 14 | CG | تراكم البدلات في جملة دوغة الغراش | قُبل معدَّلاً | «l’un des lieux» كان يُقرأ وصفاً للأسرة ← «l’atelier de poterie que la famille Al-Gharash s’est transmis de génération en génération et qui compte parmi les lieux les plus connus» («أشهر» تبقى «connus» لا «réputés»). وطُبّق في 48-hours (body.13.p) للاتساق. |
| 16 | CG | «Revenez au centre d’Al-Hofuf pour le Qasr Ibrahim» | قُبل معدَّلاً | ← «Revenez dans le centre d’Al-Hofuf, au Qasr Ibrahim» (عُد إلى… إلى…). |
| 16 | CG | «la mosquée, les casernes et les tours» ← نكرة | قُبل | التعريف العربي جنسي؛ أول تقديم بالفرنسية بالنكرة: «une mosquée, des casernes et des tours». |
| 16 | CG | «Maison d’Allégeance» ← «maison de l’Allégeance» | رُفض | گلوس المسرد `la Maison d’Allégeance` (Visit Saudi). |
| 16 | CG | «Bay’ah» ← «Bay'ah» (فاصلة مستقيمة) | رُفض | STYLE §4: الفاصلة العليا الطباعية ’. |
| 16 | CG، GE | «de 13 h à 17 h, reportez donc» | قُبل | مستقلتان بفاصلة ← «; ». وطُبّق على الجملة نفسها في 48-hours (body.08.p). («votre visite» من CG رُفض: «sa visite» صحيحة.) |
| 19 | CG، GE | «…embaumées de parfum et le cuivre y brille, et ses bishts» | قُبل (صيغة GE) | ← «…embaumées de parfum, le cuivre y brille et ses bishts». صيغة CG «les allées embaument» رُفضت. |
| 19 | CG | «Le meilleur moment pour y aller…» ← «Privilégiez…» | رُفض | ذوق؛ «وأنسب أوقاته» خبر لا أمر. |
| 19 | CG | «C’est donc en soirée qu’il clôt votre journée» | قُبل معدَّلاً | الأصل «والمساء ختام يومك»: الفاعل المساء لا السوق، ولا «donc» ← «Le soir vient clore votre journée bien remplie, avant votre départ.» |
| 21 | CG | صيغة C29 ← «tenue couvrante…» | رُفض | phase-4 §6 و§7: الصيغة حرفية وموحّدة بين 24 و48. |
| 21 | GE | تكرار «mosquée/lieu» في صيغة C29 | رُفض | السبب نفسه. |
| 22 | CG | «souks populaires» ← «marchés traditionnels» | رُفض | المسرد `p4b-les-souks-populaires`، و«شعبي» ← populaire (traditionnel محجوزة لـ«تراثي»). |
| 12, 25 | CG، GE، LC | «la page de chaque site» ← «lieu» | قُبل | المسرد `attraction-generic`: «lieu» حين تذكر الجملة صفحةً (تُقرأ موقعاً إلكترونياً)؛ سابقة `data-trails`. طُبّق في body.02.p وbody.15.li، وفي 48-hours (fm.description وbody.21.li). |
| 25 | CG، GE، LC | «carte des sites» ← «carte des lieux» | رُفض | مدخل المسرد `p4b-carte-des-sites`، مستعمل في أربعة مقالات؛ «carte» لا تُقرأ موقعاً إلكترونياً. (يُعرض على المالك إن أراد التوحيد على «lieux».) |
| 25 | CG | «tout prêt» ← «prêt à l’emploi» | رُفض | «tout prêt» ليست عامية؛ ذوق. |
| 26 | CG، GE | «Vous avez une nuit ?» | قُبل (صيغة GE) | محاكاة «لديك ليلة؟» ← «Vous restez une nuit ?» بالمعنى نفسه. |
| 26 | CG، LC | «la ferme du citron vert Hasawi» ← «exploitation de citrons verts / ferme de citrons verts» | رُفض | علم في المسرد (`lemon-farm`). |
| 27 | CG | «Première fois à Al-Ahsa ?» ← «Vous visitez… pour la première fois ?» | رُفض | الأصل نفسه مختزل «أول مرة في الأحساء؟»؛ ذوق. |
| 14, 16 | LC | گلوس «ou montagne Al-Qarah»، «ou fort Ibrahim»، «ou Maison d’Allégeance» إضافة | رُفض | الأوامر والمسرد: گلوس عند أول ورود في المتن (STYLE §5، phase-4 §10). |
| 19 | LC | «manteaux d’apparat traditionnels» إضافة | رُفض | گلوس المسرد `bisht` عند أول ورود. |

## hasawi-lomi (blog-b)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 1 | العنوان ← «le deuxième fruit de l’oasis à l’honneur chaque année» | رُفض | يُسقط «ومعرضها السنوي». |
| 3 | الوصف يتجاوز 155 | رُفض | يقابله `fm.seoDescription` (146)؛ phase-4 §5. |
| 10 | «écorce» ← «peau» | رُفض | «écorce» هي الكلمة المعجمية لقشرة الحمضيات. |
| 12, 24 | «environ de la mi-juin à la fin août» | قُبل | «من منتصف يونيو تقريباً»: التقريب على البداية وحدها ← «de la mi-juin environ à la fin août» (الموضعان). |
| 14 | «à la saison d’été» | قُبل معدَّلاً | ← «en été»؛ «bien ancrée» تبقى لـ«أصيلة». |
| 14, 26 | «vieilli» ← «laissé à maturation» | رُفض | «يُعتَّق» = vieillir؛ ذوق. |
| 16, 18, 30 | «Chambre d’Al-Ahsa» ← «Chambre de commerce» | رُفض | المسرد `p3g-la-chambre-dal-ahsa`. |
| 19 | «l’été de l’oasis a un deuxième fruit, qui tient sa place» | قُبل معدَّلاً | محاكاة ← «Mais l’été, l’oasis a un deuxième fruit, qui a sa place dans…»؛ «place de choix» من CG رُفضت (تشديد). |
| 19 | «les gens du pays» ← «les habitants d’Al-Ahsa» | رُفض | «gens du pays» = أهل المكان، لا تُقرأ المملكة. |
| 20 | «quelle place il tient dans les provisions…» ← «comment les familles le conservent…» | رُفض | المقترح يغيّر «كيف يحضر في مؤونة البيوت». |
| 22 | «goût acide prononcé… parfum pénétrant» ← «très acidulée… intense» | رُفض | «حمضي قوي… نفّاذة» منقولة بدقة. |
| 22, 24, 34 | «jardins» ← «vergers» | رُفض | محسوم في phase-3-eval r1 (`jardin` لـ«بستان»). |
| 22 | «arbres à lomi» ← «limettiers» | رُفض | الأصل «شجرة لومي»؛ `limettier` يُطلق أيضاً على الليمون الحلو (Citrus limetta). |
| 24 | «on s’occupe aussi des dattes fraîches» | رُفض | أمين لـ«منشغلة أيضاً برطب الصيف»؛ ذوق. |
| 24 | «voir le fruit sur son arbre» ← «découvrir… directement» | رُفض | ذوق. |
| 24 | «en fait le tour complet» محاكاة | رُفض | متلازمة فرنسية سليمة. |
| 26 | «On l’utilise ainsi frais…» ضمير ملتبس | قُبل | السابق الأقرب «le jamid» ← «On utilise ainsi le lomi frais, en jus, et séché». (الفاصلة قبل «et» تبقى لحصر «pour parfumer» في المجفف.) |
| 28 | «Ouvrez une marmite» ← «Soulevez le couvercle» | رُفض | الصورة صورة الأصل «افتح قِدراً». |
| 28 | «Le tour complet des plats se trouve sur la page» | قُبل معدَّلاً | ← «La page [Cuisine d’Al-Ahsa] fait le tour complet des plats.» (على تركيب [24]). |
| 30 | «connaître» ← «découvrir» | رُفض | ذوق؛ `découvrir` مقيَّدة العدّ. |
| 30 | «familles productrices» | رُفض | المسرد `p3g-les-familles-productrices`. |
| 30 | «la cuisine en direct» ← «démonstrations culinaires» | رُفض | صيغة صفحة الفعالية المنشورة (`data-events`)؛ «démonstrations» زيادة. |
| 31 | ترتيب «à la fin de l’été chaque année» | رُفض | ذوق. |
| 32 | «qui fait référence si quelque chose change» | قُبل معدَّلاً | ← «qui fait référence en cas de changement d’une édition à l’autre». |
| 33 | «Le lomi et ses compagnons à rapporter» | قُبل معدَّلاً | «compagnons» تشخيص ← «Le lomi et d’autres richesses à rapporter» (من «رفاقه من خيرات الواحة»)؛ «spécialités» من CG رُفضت. |
| 34 | «meilleures choses» ← «les plus savoureuses» | رُفض | ذوق. |
| 34 | «sites» ← «lieux touristiques» | رُفض | المسرد `attraction-generic`: «site» حيث لا ذكر لصفحة. |
| 36 | «Faites sa connaissance» | رُفض | تقابل «تعرّف عليها»؛ ذوق. |
| 36 | «pensez à la visiter» ← «ne manquez pas» | رُفض | «ne manquez pas» ممنوعة (STYLE §6). |

## qaisariyah-souq (blog-c)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 2, 32 | «l’incendie de 2001 et son retour» | قُبل معدَّلاً | «son retour» يُقرأ عودة الحريق ← «et sa renaissance» في الوصف والعنوان الفرعي؛ «dates de» من CG رُفضت (زيادة). |
| 10, 17, 68 | «s’étend sur plus de 200 ans» ← «remonte à» | رُفض | «يمتد لأكثر من 200 عام» = s’étend sur؛ صحيح. |
| 10, 62 | «a été écrite par… Palgrave à propos de son voyage» | قُبل معدَّلاً | ثقل وتكرار ← «est celle du voyageur Palgrave, dans le récit de son voyage de 1862–1863» (والموضع الثاني «est celle de Palgrave, dans le récit…»). |
| 14 | «Ce qui est inscrit…, c’est l’oasis» | رُفض | التوكيد مقصود في الأصل («المسجّل… هو»)؛ ذوق. |
| 16, 49 | «il abrège une expression» | قُبل معدَّلاً | ← «il est la forme abrégée d’une expression» (الموضعان). |
| 17 | «les échoppes se touchent» | رُفض | فرنسية سليمة لـ«تتلاصق». |
| 17 | «de derrière sa marchandise» | رُفض | سليمة؛ ذوق. |
| 18 | «d’après ce que disent les sources, chacune citée par son nom» | رُفض | أمينة لـ«كلٌّ باسمه»؛ ذوق. |
| 20, 22, 23… | «l’agence SPA» ← «la SPA» | رُفض | صيغة فرنسية معتادة (l’agence AFP) وموحّدة في المقال. |
| 22 | «l’agence rapporte sans affirmer…» | رُفض | تطابق «تروي ولا تجزم… نوردها بقيدها» ودرجة الجزم (phase-4 §6). |
| 25 | «contre la chaleur» | رُفض | سليمة لـ«اتقاءً للحر». |
| 26 | «la broderie d’or» ← «broderies au fil d’or» | رُفض | ذوق. |
| 28 | تأنيث «Al-Qaisariyah a été rénovée… telle que» | قُبل | «le souk Al-Qaisariyah» مذكّر في المقال كله ← «Le souk Al-Qaisariyah a été rénové… tel que l’a décrit Palgrave n’est donc pas resté». |
| 28 | «organisation consultative» ← «organisme consultatif» | رُفض | التسمية الرسمية في اتفاقية التراث العالمي الفرنسية. |
| 31 | «un petit détail» | رُفض | أمين لـ«تفصيلاً صغيراً». |
| 31 | «trois pièces» ← «éléments» | رُفض | سليمة. |
| 31 | «tiges de palme» ← «nervures de feuilles de palmier» | رُفض | «tiges de palme» تؤدي جريد السعف؛ ذوق. |
| 31 | «se relève vers le haut» | قُبل | حشو ← «la troisième se relève». |
| 33 | «le feu a pris… s’est étendu» | رُفض | سليمة. |
| 36 | «sa conception a été préservée» ← «configuration d’origine» | رُفض | «d’origine» زيادة. |
| 37, 77 | «prix du Patrimoine architectural» | رُفض | المسرد `p4b-le-prix-du-patrimoine-architectural`. |
| 40 | «Le 29 juin 2018, à Manama, a été annoncée l’inscription…» + «cinquième site saoudien à y entrer» | قُبل معدَّلاً | ← «Le 29 juin 2018, [l’inscription de l’oasis d’Al-Ahsa a été annoncée à Manama](…) : l’oasis est devenue le cinquième site saoudien inscrit sur la Liste du patrimoine mondial.» (هدف الرابط كما هو.) |
| 41 | «ce sur quoi repose l’intégrité du bien» | رُفض | أمين لـ«ما تستند إليه سلامة الموقع». |
| 41 | «ou fort Ibrahim» ← «(palais fortifié Ibrahim)» | رُفض | گلوس المسرد. |
| 42, 80 | «l’entrée de leur oasis sur la Liste» | قُبل | المصطلح الفرنسي «inscription sur la Liste» (الموضعان). |
| 44 | «Le souk Al-Qaisariyah vend toujours.» | قُبل | محاكاة «ما زال يبيع» ← «reste un lieu de commerce». |
| 44 | «Parmi ses artisanats» | قُبل معدَّلاً | ← «Parmi ses métiers artisanaux» («حرفه اليدوية»). |
| 44 | «plats populaires» | رُفض | المسرد `popular-dishes`. |
| 44 | «échoppes d’herboristerie» ← «d’épices et d’herboristerie» | رُفض | المسرد `p4b-des-echoppes-dherboristerie`؛ «épices» زيادة. |
| 45 | «vous en parle» | رُفض | ذوق. |
| 46 | «Pour qui fait ses achats pour la cuisine» | قُبل معدَّلاً | تكرار «pour» ← «Pour qui achète de quoi cuisiner»؛ «Si vous souhaitez» من CG رُفضت (الغائب لا يصير مخاطباً، STYLE §9.6). |
| 46 | «riz Hasawi rouge» ← «riz rouge d’Al-Ahsa» | رُفض | phase-4 §10 نصاً، ومرفوع للمالك أصلاً. |
| 46 | «le lomi (citron vert séché)» ← «le lomi séché» | رُفض | «المجفف» محفوظة في الشرح؛ تكرارها حشو. |
| 47 | «livres de prières et d’invocations» | قُبل معدَّلاً | «الأذكار» غائبة ← «livres d’invocations et de litanies». |
| 47 | گلوس اسم المكتبة | رُفض | اسم منشأة لا يُترجم ولا يُشرح (STYLE §3). |
| 47 | «Province orientale» بحرف صغير | رُفض | المسرد `eastern-province`. |
| 50 | «s’est arrêté sur ce nom» | رُفض | متلازمة سليمة لـ«توقف عند». |
| 51 | «alcaicería lui est emprunté» | قُبل معدَّلاً | ضمير ملتبس ← «alcaicería en est un emprunt». |
| 52 | «a porté» ← «porte» | قُبل | السوق يحمل الاسم اليوم. |
| 52 | «aucune source qui réponde» | قُبل معدَّلاً | ← «qui y réponde». |
| 55 | «et» ← «mais» | رُفض | الأصل «و» بلا استدراك. |
| 59 | «faire des achats» ← «emplettes» | رُفض | ذوق. |
| 66 | «qui vend toujours» | قُبل معدَّلاً | ← «où l’on vend toujours» (مقترح CG «a renaît» خاطئ نحوياً). |
| 73 | «et le souk comme l’un des éléments» | قُبل معدَّلاً | ← «et la place du souk parmi les éléments constitutifs de l’oasis». |
| 76 | «dans son style» | قُبل معدَّلاً | «بطرازه» ← «dans son style architectural» (لا «d’origine»). |
| 84 | «nouvelle édition (deuxième)» | رُفض | ذوق ببليوغرافي. |

## tarafa-ibn-al-abd (blog-c)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 1 | العنوان ← «ses liens avec Hajar» | رُفض | «ses liens» زيادة؛ ذوق. |
| 2 | `fm.seoTitle` يُسقط «شاعر المعلقة» | رُفض | إيجاز مأذون (الأوامر وphase-4 §5). |
| 3 | الوصف > 155 | رُفض | يقابله `fm.seoDescription` (152). |
| 3 | «Sa fin» ← «Sa mort» | رُفض | «خاتمته» = sa fin، أمينة. |
| 11 | «Ce qu’ils rapportent, c’est que» | رُفض | توكيد الأصل «الذي ترويه أن». |
| 13 | «le nom collectif de contrées» | رُفض | أمينة لـ«اسم جامع لبلاد». |
| 15 | «a écrit pour Tarafa une lettre à son gouverneur» | رُفض | «كتب لطرفة إلى عامله» حرفياً؛ «remis» زيادة. |
| 15 | «contenait une récompense» | رُفض | «أن فيه جائزة» حرفياً. |
| 17, 32 | تكرار «Hajar» في «une terre de Hajar» | رُفض | «بأرض منها» في استشهاد؛ الحذف يُسقط «منها». |
| 17, 72 | «site permanent» ← «lieu» | رُفض | المسرد `attraction-generic` (site) حيث لا ذكر لصفحة؛ «permanent» تقابل المهرجان. |
| 18 | ترجمة الشطر بجملة اسمية ← فعلية | رُفض | ترجمة الشعر أمينة للمعنى (phase-4 §2)؛ ذوق. |
| 18 | «Si vous avez étudié la poésie arabe à l’école» | رُفض | phase-4 §10 نصاً (قرار توطين). |
| 18 | «le terme du chemin» | رُفض | استعارة الأصل «آخر طريق»؛ ذوق. |
| 19 | «et que reste-t-il aujourd’hui au visiteur.» | قُبل | أسئلة مباشرة بقلب ← « ? ». |
| 19 | «nous disons où ils se taisent» | رُفض | أمينة وموجزة. |
| 20 | «une image du poète» ← «portrait authentique» | رُفض | زيادة على «صورة للشاعر». |
| 22 | «issu des Bakr ibn Wa’il» ← «de la tribu des» | رُفض | السياق يبيّن القبيلة («des»)؛ زيادة. |
| 22 | «son long poème» ← «une longue ode» | رُفض | «قصيدته الطويلة» حرفياً. |
| 23 | تكرار «Tarafa» في قول ابن قتيبة | رُفض | استشهاد حرفي. |
| 25 | «…de Tarafa mais qu’il est d’Adi» | قُبل | خطأ نحوي ← «…de Tarafa, mais est d’Adi ibn Zayd Al-Ibadi». |
| 26 | «Son rang, lui, est élevé, malgré le peu de poésie qui reste de lui.» | قُبل معدَّلاً | تكرار «lui… de lui» ← «Son rang, en revanche, est élevé, bien qu’il reste peu de sa poésie.» |
| 26, 76, 81 | «maîtres poètes» | رُفض | ذوق؛ موحّد مع عنوان الكتاب. |
| 26 | «la rareté de leurs vers entre les mains des transmetteurs» | رُفض | استشهاد حرفي. |
| 26, 66, 81 | «le plus grand poète de tous pour un seul poème» | رُفض | أمين لـ«أشعر الناس واحدة». |
| 26, 66, 82 | «le meilleur d’entre eux pour le long poème» | رُفض | أمين لـ«أجودهم طويلة». |
| 26, 42, 83 | «L’homme de vingt ans» ← «Le poète» | رُفض | «ابن العشرين» لا يقول «الشاعر». |
| 28 | «qui tient à sa fin et non à sa naissance» | رُفض | سليمة. |
| 30 | «le gouverneur étant celui qu’il avait placé à leur tête» | رُفض | المقترح تفسير زائد. |
| 32 | «sont les siens» | رُفض | «les siens» = قومه، سليمة. |
| 33 | «une population nombreuse d’Abd al-Qais…» | رُفض | استشهاد حرفي. |
| 33 | «non un texte sur l’époque même du poète» | رُفض | سليمة. |
| 34 | «nous plaçons à côté le silence des sources» | قُبل معدَّلاً | محاكاة ← «nous mettons en regard le silence des sources anciennes». |
| 36 | «qu’il portait de sa propre main, du roi à son gouverneur» | قُبل معدَّلاً | ← «qu’il portait de sa propre main, adressée par le roi à son gouverneur à Hajar» («بيده» محفوظة). |
| 37, 78 | «commensal» | رُفض | دقيق لـ«ينادم» (CG يقرّ بدقته). |
| 37 | «hardi à les satiriser, eux et d’autres» | رُفض | استشهاد حرفي. |
| 38, 89 | «en Syrie» ← «au Levant (Bilad Al-Sham)» | رُفض | phase-4 §10: `la Syrie` صيغة فرنسية راسخة مقبولة. |
| 39 | «par noblesse» | قُبل | «تكرّم» خُلق لا رتبة ← «par grandeur d’âme». |
| 39 | «un homme d’Abd al-Qais» ← «de la tribu» | رُفض | زيادة؛ `Abd al-Qais` من المسرد (phase-4 §11). |
| 40 | «Les noms de l’histoire» | قُبل معدَّلاً | ← «Les noms des personnages de l’histoire». |
| 41 | «un récit rapporté par les transmetteurs» | رُفض | أمين لـ«خبراً يرويه الرواة». |
| 41 | «un agent d’Amr ibn Hind» | قُبل معدَّلاً | «عامل» = gouverneur في المقال كله ← «que celui qui la dirigeait était un gouverneur au service d’Amr ibn Hind» («حاكمها» = celui qui la dirigeait، تفادياً لـ gouvernait/gouverneur). |
| 42 | «Chez Ibn Qutayba :» ← «Selon» + مسافة غير منقسمة | قُبل جزئياً | المسافة قبل «:» بعد الرابط عادية فعلاً (فجوة في normalizeFr) ← NBSP. «Selon» ذوق، رُفض. |
| 43 | «les généreux» ← «les êtres nobles» + الفاصلة | رُفض | «الكرام» في مقابل «الفاحش» (البخيل) = généreux؛ ذوق. |
| 45 | «comment lire les noms anciens» | رُفض | أمين لـ«كيف تُقرأ الأسماء القديمة». |
| 46 | «pense qu’il s’agit» ← «pourrait croire» | رُفض | يُضعف جزم «فيظن» (phase-4 §6). |
| 47 | «toute la contrée d’Al-Bahreïn est Hajar» | رُفض | استشهاد حرفي. |
| 47 | «c’est l’avis juste» | رُفض | أمين لـ«وهو الصواب». |
| 48 | مسافة عادية قبل «:» بعد الرابط | قُبل | ← NBSP. وطُبّق اتساقاً على موضعين في asfar (body.05.p «;» وbody.33.p «:»). |
| 48 | «connue et célèbre» | رُفض | استشهاد حرفي. |
| 48 | «dans la contrée de ses villages se trouve un lac» | رُفض | استشهاد حرفي. |
| 49 | «non comme un lieu du récit sur le poète» | رُفض | سليمة. |
| 51 | «Ce qui… se rapproche le plus de Hajar est une image maritime» | رُفض | أمين لـ«أقرب ما في معلقة… صورة بحرية»؛ ذوق. |
| 52 | «la Malikite» | قُبل معدَّلاً | تُقرأ المذهب المالكي ← «la femme des Banu Malik» (النسبة كما هي). |
| 52 | «les rides de l’eau» | رُفض | استعارة فرنسية سليمة لـ«حباب الماء». |
| 52 | «fiyal» بلا شرح | رُفض | «le joueur de fiyal» يدل على لعبة؛ لا شرح في الأصل ولا في المسرد، والزيادة داخل ترجمة البيت غير مسوّغة. |
| 53 | «au-dessous d’Awal» ← «plus au sud» | رُفض | «أسفل من أوال» ملتبس في الأصل؛ «au sud» تفسير. |
| 53 | «rapportés à un peuple» | رُفض | «rapporter à» = نسب، سليمة. |
| 53 | «un marin, lui aussi des gens de Hajar» | قُبل معدَّلاً | ← «un marin, lui aussi originaire de Hajar» («من أهل هجر»). |
| 53 | «dans les mots du vers» | رُفض | أمين لـ«لفظ البيت». |
| 54, 99 | «ce que Tarafa a dit le premier» | رُفض | استشهاد/إحالة أمينة. |
| 57 | «aucune tombe à vous indiquer» | رُفض | أمين لـ«فلا قبر ندلّك عليه». |
| 58 | «Une seule trace…» | رُفض | أمين لـ«الأثر الموثّق واحد، وقد مضى». |
| 58 | «consolider les liens» ← «documenter» | رُفض (معروض) | «توثيق الروابط» تحتمل التقوية والتوثيق، والتقوية أشيع في الصياغة المؤسسية؛ لا قطع بلا نص سعوديبيديا. انظر علل المصدر. |
| 59 | «Ce qui vous reste :» | رُفض | أمين لـ«ما بقي لك». |
| 61 | «Nous relions un nom à un nom» | رُفض | المقترح يضيف «uniquement». |
| 62 | «sans prétendre à un lien avec le poète» | رُفض | ذوق. |
| 63 | «un lien de paysage, non de récit» | رُفض | أمين لـ«صلة مشهد لا صلة خبر». |
| 64 | «les métiers artisanaux d’Al-Ahsa» | رُفض | phase-4 §9: نص الرابط = عنوان المقال الهدف (قبل «:»). |
| 66 | «était des Bakr ibn Wa’il» | قُبل معدَّلاً | ← «était issu des Bakr ibn Wa’il» (صيغة المتن). |
| 71 | «une image qu’il a trouvée le premier» | رُفض | أمين لـ«سبق إليه». |
| 73 | «sur lesquels le poète a pleuré» | رُفض | «pleurer sur les vestiges» متلازمة الأطلال. |
| 73 | «où son chemin a pris fin» | رُفض | استعارة الأصل، موحّدة مع [18]. |
| 75 | «le volume et la page tels qu’ils y apparaissent» | رُفض | ذوق. |
| 77, 78 | «la version des vingt(-six) ans» | رُفض | إحالة ببليوغرافية موجزة كالأصل. |
| 87 | «ses lieux» ← «ses localités» | رُفض | ذوق. |
| 93 | «dépendance… envers» ← «soumission» | رُفض | «تبعية» = dépendance. |
| 98 | «le vers des navires adawlis et d’Ibn Yamin» | رُفض | إحالة موجزة كالأصل. |

## ahsa-irrigation-project (blog-d)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 1 | «a jailli» ← «s’est mise à couler» | رُفض | «انطلق» في العنوان تحتمل الاندفاع؛ ذوق. |
| 2 | تكرار «oasis» | رُفض | المقترح يُسقط «من الواحة». |
| 9 | «créé» ← «lancé» | رُفض | «أُنشئ» = créé. |
| 10, 27 | «zones désertiques basses» | رُفض | سليمة. |
| 12, 17 | إسقاط «طيب الله ثراه» | رُفض | phase-4 §9 وSTYLE §5. |
| 16, 48 | صياغة «Les drains… rassemblent leurs eaux» | رُفض | أمينة؛ ذوق. |
| 17 | «a coupé le ruban et saisi la pompe, et l’eau» | قُبل معدَّلاً | ← «a coupé le ruban, a saisi la pompe, et l’eau s’est mise à couler» (بلا «puis» ليست في الأصل). |
| 18 | «et où en voir la trace» في تعداد اسمي | قُبل معدَّلاً | ← «et les endroits où en voir la trace». |
| 20 | «étaient heureux du drainage» | رُفض | أمين لـ«سعداء بالصرف». |
| 21 | «L’eau avait un second défaut.» | رُفض | أمين؛ المقترح يقدّم «الملوحة» قبل أوانها. |
| 21 | «stagnait en marécages salés» | قُبل معدَّلاً | ← «s’accumulait en marécages salés» («يتجمّع»). |
| 21 | «croûte blanche mortelle» | رُفض | «قاتلة» حرفياً؛ «aux cultures» زيادة. |
| 22 | «Les sables» ← مفرد | رُفض | الأصل جمع «الرمال». |
| 28 | «plan unifié» | رُفض | أمين لـ«خطة موحدة». |
| 31, 61 | «irrigation par élévation» | قُبل | ليس مصطلحاً فرنسياً ← «par pompage» (مقابل «par gravité»)، الموضعان. |
| 31 | «augmenterait… les terres cultivables» | قُبل | ← «la superficie des terres cultivables». |
| 33 | «usine dédiée» | قُبل معدَّلاً | ← «usine réservée à cet usage» («spécialement conçue» زيادة). |
| 34 | «puis de 10 à 15 minutes» | رُفض | حذف سليم؛ ذوق. |
| 38 | تكرار «régions» | رُفض | الأصل «مناطق… المناطق». |
| 39 | «Deux poèmes ont suivi, du cheikh…» | قُبل معدَّلاً | ← «Puis deux poèmes ont été récités, l’un du cheikh…, l’autre de M. …, et deux allocutions ont été prononcées par les représentants…». |
| 39 | الفاصلة قبل «et a indiqué» | رُفض | بعد اقتباس طويل؛ ذوق. |
| 40 | «d’y placer tout le bien…» | رُفض | قول الملك حرفياً. |
| 40, 41 | إبقاء النصين العربيين | رُفض | phase-4 §2: العربي في الوسوم للشعر والعبارات المشكولة وحدها. |
| 42 | العنوان الفرعي | رُفض | ذوق. |
| 43 | «était devenu saoudien en 1978» | قُبل | «بحلول 1978» لا يؤرّخ التحوّل ← «était saoudien dès 1978». |
| 44 | «de l’agriculteur» ← جمع | رُفض | الأصل مفرد جنسي. |
| 44 | «champs de démonstration» | رُفض | مصطلح زراعي قائم. |
| 45 | «n’ont pas gardé leur état d’origine» | رُفض | أمين. |
| 45 | «volumes» ← «débits» | رُفض | «كمياتها» = volumes. |
| 45 | «puits non autorisés» | رُفض | أمين لـ«غير المرخصة». |
| 46 | «prises d’eau des agriculteurs» | رُفض | أمين. |
| 46 | «salle de commande à distance» | رُفض | بنية الأصل نفسها «غرفة تحكم عن بعد». |
| 46 | «efficience du transport» | رُفض | مصطلح الري الفرنسي. |
| 46 | «35 km linéaires» | رُفض | «طولياً» في الأصل. |
| 46, 55 | «6 des dix» | رُفض | الأرقام كما في الأصل («6 من قطاعات الواحة العشرة»). |
| 47 | «trace» ← «effets» | رُفض | «أثر»؛ ذوق. |
| 49 | «destinations touristiques» | رُفض | أمين لـ«وجهات سياحية». |
| 49 | «Vérifiez donc l’état d’une source» | رُفض | ذوق. |
| 50, 76 | «prix des Structures d’irrigation du patrimoine mondial» | رُفض | المسرد `p4b-le-prix-des-structures…`. |
| 50, 76 | «patrimonial» ← «traditionnel» | رُفض | المسرد `p4b-systeme-dirrigation-patrimonial…`. |
| 52 | «était aux prises avec une eau» | رُفض | سليمة. |
| 53 | «pour 208 millions SAR» | قُبل معدَّلاً | «millions» اسم يحتاج «de» ← «208 millions de SAR» (الرمز بعد أول ذكر، STYLE §4؛ الاسم الكامل مرفوض). |
| 55 | «en conduites» ← «fermées» | رُفض | الأصل هنا «أنابيب» بلا «مغلقة». |
| 56 | الصلة الثقيلة | رُفض | سليمة؛ ذوق. |
| 62 | «l’invitation adressée à Wakuti et Hans Bahr» | قُبل معدَّلاً | الدعوة لواكوتي وحدها (المتن [24])، وهانس بار مستشهَد به ← «l’invitation adressée à Wakuti, l’ingénieur Hans Bahr». انظر علل المصدر. |
| 68 | «La baisse des sources» | رُفض | إحالة موجزة كالأصل. |
| 68 | «eaux de drainage traitées» ← «eaux usées traitées» | رُفض | «مياه الصرف» تشمل الصرفين؛ المقترح يضيّق. |
| 70 | «les vannes des agriculteurs» | رُفض | إحالة موجزة كالأصل. |
| 74 | «classement en réserve» | رُفض | المصطلح الإداري الفرنسي لـ«إعلانها محمية». |
| 10, 27… | شرح «dounams» | رُفض | محوَّل إلى الهكتار عند أول ورود. |

## asfar-lake-history (blog-d)

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 2 | «le plus ancien texte que nous ayons trouvé à le nommer, qui date de 1908» | قُبل معدَّلاً | ← «le plus ancien texte nommant le lac que nous ayons trouvé, daté de 1908». |
| 3 | `seoDescription` تُسقط «أقدم نص» | رُفض | إيجاز مأذون في حدود 160. |
| 4 | `Sites d’Al-Ahsa` | رُفض | phase-4 §8 و§9. |
| 11 | «répondre d’un mot» | رُفض | سليمة. |
| 11 | «Le nom… figure… comme le lieu où aboutit» | قُبل معدَّلاً | الاسم لا يكون مكاناً ← «figure dans l’ouvrage de Lorimer de 1908, qui le désigne comme le lieu où aboutit». |
| 11, 26, 27, 60, 69 | «surplus» ← «eaux excédentaires» | رُفض | «فائض» = surplus؛ ذوق (قُبل في [54] وحده حيث «surplus de l’oasis» مبهم). |
| 13, 25, 69 | عنوان «Gazetteer» كاملاً | رُفض | phase-4 §9 (C76). |
| 15, 42 | «Le plus ancien auteur que nous ayons trouvé à l’identifier» | قُبل معدَّلاً | ← «Parmi les auteurs que nous avons trouvés, le plus ancien à l’identifier…» (الموضعان). |
| 17 | شرح «asfar = jaune» زيادة | رُفض | phase-4 §9: مأذون في الموضعين ([17] و[49]). |
| 18 | إعادة صياغة الافتتاح | رُفض | ذوق. |
| 19 | «le projet… qui s’y déverse» | قُبل | ← «dont les eaux s’y déversent aujourd’hui». |
| 19 | «chacun sous le nom de son auteur» | رُفض | أمين لـ«كلٌّ باسم صاحبه». |
| 19 | «nous laissons ouvert ce qui n’est pas établi» | رُفض | أمين. |
| 21 | «et avec eux ce qu’elle appelle» | قُبل معدَّلاً | ← «ainsi que ce qu’elle appelle». |
| 25 | «grands étangs d’eau stagnante» | رُفض | ذوق. |
| 26 | «la réunion du surplus des eaux» | رُفض | استشهاد لوريمر. |
| 26 | «consommée par l’irrigation» | رُفض | «يُستهلك» = consommer. |
| 29, 35 | «à l’extrémité des villages de l’est» | رُفض | ذوق. |
| 30 | «Il l’évalue à trois milles» | رُفض | الجملة التالية تبيّن الالتباس نفسه. |
| 30 | «amère, zu’aq»، الشرح | رُفض | الشرح قائم في الجملة. |
| 30, 41 | «trois milles sur autant» | رُفض | «في مثلها» حرفياً. |
| 30 | «mesure prise» | رُفض | ذوق. |
| 32 | تعريف السبخة | رُفض | أمين لـ«أرض منخفضة مالحة». |
| 33 | «le sable qui avançait a bouché cette issue» | رُفض | أمين لـ«الرمل الزاحف». |
| 33 | «two miles square, sur six pieds» | رُفض | ذوق. |
| 34, 72 | «mise en valeur des années soixante» | رُفض | تسمية الجبر («ما يسميه»). |
| 35 | «ne s’accordent pas sur les termes» | رُفض | أمين لـ«لا تتفق على لفظ واحد». |
| 37 | «aucune description donnant à son eau une superficie…» | قُبل معدَّلاً | ← «aucune description indiquant la superficie et la profondeur de son eau». |
| 37 | «avec sa réserve « parfois »» | رُفض | أمين لـ«بقيده». |
| 38 | «a invité» ← «a fait appel» | رُفض | «دعت»؛ موحّد مع مقال الري. |
| 41, 45 | «du côté des villages» | رُفض | أمين لـ«في ناحية قرى». |
| 41 | «un nom qui réunit des contrées» | قُبل معدَّلاً | ← «un nom collectif désignant des contrées situées sur la côte…»، موحَّداً مع الاستشهاد نفسه في مقال طرفة. |
| 41 | «ne décroît pas» | رُفض | مشروحة في الجملة. |
| 41 | «stagnante, zu’aq» | رُفض | «zu’aq» مشروحة في [30]. |
| 42 | «Parmi les contemporains, le journal Al-Watan…» | قُبل معدَّلاً | «من المعاصرين» للمؤرخ لا للصحيفة ← «Chez les contemporains, l’historien Abdulkhaliq Al-Janbi, cité en 2014 par le journal Al-Watan, indique que…». |
| 42 | «et l’est aujourd’hui sous celui de» | قُبل | ← «et porte aujourd’hui celui de». |
| 45, 76 | «qasaba» | رُفض | مشروحة في موضعها، وموحّدة مع مقال طرفة. |
| 45 | «ce qui en fait son opinion personnelle» | قُبل معدَّلاً | ← «ce qui indique qu’il s’agit de son opinion personnelle». |
| 45 | «mis au duel» | رُفض | مصطلح نحوي سليم. |
| 45 | «qui nomment les deux» | قُبل معدَّلاً | ← «qui nomment les deux mers». |
| 45, 78 | «L’Aube du nyctalope» | قُبل | nyctalope = من يبصر ليلاً، عكس «الأعشى» ← «L’Aube de celui qui voit mal la nuit, dans l’art de la rédaction» (المتن والمصادر بصيغة واحدة، phase-4 §9). |
| 46, 80 | «Ain» ← «Ayn» | رُفض | رسم الموقع (`Ain Najm`…). |
| 17, 49 | «nous ne lui avons trouvé aucune source fiable» | قُبل معدَّلاً | ← «nous n’avons trouvé aucune source fiable qui l’appuie» (الموضعان). |
| 52 | «le terrain du lac» | رُفض | ذوق. |
| 53, 88 | «étude pour le développement du lac» | قُبل | «تطوير» موقع طبيعي ← «étude sur l’aménagement du lac» (الموضعان). |
| 54 | «surplus de l’oasis» | قُبل معدَّلاً | ← «des eaux excédentaires de l’oasis». |
| 54 | «oiseaux d’eau» | رُفض | مصطلح سليم (CG يقرّ). |
| 54 | «Le site était alors proposé comme réserve.» | رُفض | سليمة. |
| 54 | «qualifie l’eau de son site de douce» | قُبل معدَّلاً | ← «qualifie de douce l’eau du site qu’elle décrit». |
| 54 | «l’eau de leur lac de zu’aq» | قُبل معدَّلاً | ← «qualifient tous deux de zu’aq l’eau du lac qu’ils décrivent» («fortement salées» رُفضت: المصطلح مشروح في [30]). |
| 57 | «Choisissez le coucher du soleil.» | رُفض | أمر الأصل «اختر الغروب». |
| 57 | «La page… le considère comme son plus beau moment» | قُبل معدَّلاً | ضمائر ملتبسة ← «Selon la page du lac sur notre site, c’est le moment où il est le plus beau». |
| 58 | «grottes fraîches de l’oasis» زيادة | رُفض | phase-4 §9: نص الرابط = العنوان الفرنسي النهائي للمقال الهدف. |
| 60 | «Le plus ancien texte… qui nomme le lieu» | رُفض | سليمة. |
| 65 | «des questions qui attendent encore un document» | رُفض | صورة الأصل. |
| 69 | «du surplus de son bras qui y aboutit» | رُفض | إحالة موجزة كالأصل. |
| 70 | «Matabi’ Al-Riyadh» ← «Imprimeries de Riyad» | رُفض | phase-4 §3: اسم الناشر بصيغته الرسمية. |
| 73 | «sa recommandation de lacs d’évaporation» | رُفض | إحالة موجزة كالأصل. |
| 2–89 | ملاحظة طباعية عامة | رُفض | بلا موضع محدد؛ الطباعة سليمة (فحص lintFr). |
| 13, 29, 70 | «en 1379 de l’hégire (1960)» | رُفض | صيغة §7 مطبّقة؛ «en» حيث يقتضيها التركيب وحده. |

## علل المصدر العربي (لا تُصلح في الفرنسية؛ تُعرض على المالك)

1. **ahsa-irrigation-project، المصدر 4** «والدعوة إلى واكوتي وهانس بار»: يُقرأ دعوةً للاثنين، والمتن ([24]) يقول إن الدعوة لواكوتي وحدها وإن هانس بار كبير مهندسيها المستشهَد به. الفرنسية أُزيل منها الإيهام دون واقعة جديدة (`l’invitation adressée à Wakuti, l’ingénieur Hans Bahr`)؛ مقترح للأصل: «ودعوة واكوتي، وهانس بار كبير مهندسيها».
2. **tarafa-ibn-al-abd [58]** «توثيق الروابط بين شعراء العرب الأوائل مع مواقعهم الجغرافية» (اقتباس سعوديبيديا): «توثيق» تحتمل التقوية والتوثيق، و«بين… مع» تركيب ملتبس. أُبقي `consolider` (القراءة الأشيع)؛ الحسم بنص المصدر عند المالك.

## ما لم يُحسم أو يحتاج قراراً

- `carte des sites` (المسرد `p4b-carte-des-sites`) اعترض عليه المقيّمون الثلاثة، وصار جار «Mes lieux enregistrés» و«page de chaque lieu» في الجملة نفسها. أُبقي بحكم المسرد؛ توحيده على `carte des lieux` قرار للمدير/المالك يمسّ أربعة مقالات.
- فجوة أداة: `normalizeFr` لا يضع NBSP قبل «:»/«;» إذا سبقها رابط ماركداون (`](…) :`) ولا قبل «:» يتلوها `*` (`**Emplacement :**`). صُحّحت أربعة مواضع في المقالات المقيَّمة؛ وبقيت مواضع في مقالات غير مقيَّمة (`souvenirs` body.14–15، `jabal-qarah` body.14–16، `hasawi-lomi-history` body.20–27 و34 و46) خارج نطاق هذه الجولة.

---

# الجولة 1ب (2026-12-06): حكم المدير، والمسافات غير المنقسمة، وملاحظات Gemini على خمسة مقالات

التعديلات في `edits-b.json` (33 مدخلاً) ويطبّقها `apply-r1b.mjs` (`--check` بلا تعديل معلّق). المجلد في كل مدخل (`dir`) دفعة من phase-4 أو `sample-1/blog-worth-visiting` (يقرؤه `apply-blog.mjs` كما هو)، ويُطبَّق على `fr.rev.json` و`final.json` معاً، وتُنسخ القيمة إلى نسخة التقييم حيث وُجدت. وصار مدخلان في `edits.json` (qaisariyah `body.24.p` وtarafa `body.24.p`) يحملان الصيغة النهائية كي يبقى `apply-r1.mjs --check` نظيفاً بعد 1ب.

## 1. «خريطة المعالم» ← `carte des lieux` (حكم المدير)
- خمسة مواضع، كلها نص رابط `/خريطة/`: 24-hours `body.15.li`، 48-hours `body.23.li`، jabal-qarah `body.16.li`، qaisariyah-souq `body.43.li`، worth-visiting `body.13.li` (`sample-1/blog-worth-visiting`).
- المسرد: `p4b-carte-des-sites` ← `"fr": "carte des lieux"` مع ملاحظة الحكم، بتعديل داخل المدخل وحده (السطران 12672 و12681؛ نهايات الأسطر LF كما هي). `update-termbase-blog.mjs --check`: «no change» (صف `blog-a/notes.md` بالصيغة القديمة لم يعد في `final.json` فلا يُدخَل، والمعرّف قائم أصلاً)، فلم يلزم تعديله.
- خارج النطاق: `carte des sites` باقية في `sample-1/attraction-jabal-al-qarah/{fr.rev,final}.json` (`body.p10`، نص لا رابط) وفي `memory/tm.json`.

## 2. المسافة غير المنقسمة بعد رابط أو داخل `**Label :**`
21 موضعاً في الملفات المولَّدة، وكلها صُحّحت في مصدرها (ASCII ← U+00A0):
- بعد رابط (8): souvenirs `body.14.li` و`body.15.li` («:»)، jabal-qarah `body.15.li` («;»)، hasawi-lomi-history `body.26.ol` و`body.34.p` و`body.46.p` («;»)، qaisariyah-souq `body.24.p` («:»، دخل في r1 [40])، worth-visiting `body.12.li` («;»).
- داخل التسمية الغامقة (13): jabal-qarah `body.14–16.li`، hasawi-lomi-history `body.20.p` و`body.21.p` و`body.25–27.ol`، worth-visiting `body.12–16.li`.
- عناوين المصادر غير الفرنسية (rulings §8) لم تُمسّ: لا موضع منها بين المطابقات. بعد التطبيق: صفر مسافة عادية قبل `: ; ! ? »` أو بعد `«` في كل `src/content/blog/*-fr.md`.

## 3. ملاحظات Gemini

| المقال | [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|---|
| hasawi-lomi | 36 | «Faites sa connaissance» ← «Découvrez-le» | رُفض | حكم r1 نفسه: تقابل «تعرّف عليها»، و`découvrir` مقيَّدة العدّ. |
| hasawi-lomi | 36 | «pensez à la visiter» ← «ne manquez pas de la visiter» | رُفض | «ne manquez pas» ممنوعة (STYLE §6). |
| hasawi-lomi | 20 | «dans les plats de la cuisine» حشو | قُبل معدَّلاً | ← «dans les provisions des foyers et dans leurs plats» («أطباق المطبخ» لبيوت الجملة نفسها). |
| hasawi-lomi | 14 | «à la saison d’été» | قُبل في r1 | صارت «en été». |
| hasawi-lomi | 3 | «qui a lieu chaque année» ← «l’Exposition annuelle du lomi Hasawi» | رُفض | اسم المعرض علم بالمسرد؛ الصفة داخله تغيّره، والصلة تحفظ «السنوي». |
| hasawi-lomi | 22, 24 | «jardins» ← «vergers» | رُفض | محسوم في phase-3-eval r1 (`jardin` لـ«بستان»). |
| qaisariyah-souq | 31 | «se relève vers le haut» | قُبل في r1 | صارت «se relève». |
| qaisariyah-souq | 46 | «riz Hasawi rouge» ← «riz rouge d’Al-Ahsa» | رُفض | phase-4 §10 نصاً، ومرفوع للمالك. |
| qaisariyah-souq | 80 | «par les habitants» تتعلق بـ«l’inscription» | قُبل | ← «La célébration par les habitants d’Al-Ahsa, au souk Al-Qaisariyah, de l’inscription de l’oasis sur la Liste.» (احتفال أهالي الأحساء). |
| tarafa-ibn-al-abd | 33, 39 | «Abd al-Qais» ← «Abd Al-Qays» | رُفض | phase-4 §11: `Abd al-Qais` كما في المسرد (منشورة سابقاً). |
| tarafa-ibn-al-abd | 41 | «celui qui la gouvernait/dirigeait» ضمير مؤنث | قُبل | السابق «Al-Bahreïn» مذكّر ← «celui qui le dirigeait». |
| tarafa-ibn-al-abd | 17, 72 | «site permanent» ← «lieu» | قُبل معدَّلاً (عكس رفض r1) | «aucun site permanent à son nom» تُقرأ موقعاً إلكترونياً باسمه، وهي حالة الأمر نفسها («lieu» حيث تُقرأ «site» موقعاً إلكترونياً) ← «de lieu permanent portant son nom» و«aucun lieu permanent à son nom». |
| tarafa-ibn-al-abd | 13, 15, 46, 76–100 | عناوين الكتب بالمائل لا بين « » | رُفض | phase-4 §9: العنوان العربي المترجم بين « » بصيغة قائمة المصادر. |
| tarafa-ibn-al-abd | 19 | شرح «Al-Bahreïn» زيادة | رُفض | أول ورود في المتن (الأسئلة الشائعة حقول frontmatter)؛ phase-4 §10. |
| irrigation | 53 | «208 millions SAR» | قُبل في r1 | صارت «208 millions de SAR». |
| irrigation | 46 | «de 50–70 %» ← «de 50 à 70 %» | قُبل | «de» تستدعي «à»؛ الأرقام كما هي. |
| irrigation | 46, 55 | «6 des dix» | رُفض | الأرقام كما في الأصل («6 من قطاعات الواحة العشرة»)؛ حكم r1. |
| irrigation | 48 | «l’encyclopédie Saudipedia» مكرّرة | رُفض | أول ورود نثري في المتن (السابق في الأسئلة الشائعة، وفي `body.27.p` نص إحالة بين قوسين). |
| irrigation | 46, 71 | «efficience» / «efficacité» لـ«كفاءة» | قُبل | توحيد ← «13. L’efficience du système de conduites» (المصطلح المعتمد في المتن). |
| asfar | 13… | عناوين الكتب والدوريات بالمائل | رُفض | phase-4 §9. |
| asfar | 13, 25, 69 | «Gazetteer du Golfe» | رُفض | phase-4 §9 (C76). |
| asfar | 45 | العنوان الكامل لـ«صبح الأعشى» زيادة | رُفض | phase-4 §9: العنوان في المتن بصيغة قائمة المصادر. |
| asfar | 56 | «4x4» ← «4×4» | رُفض | صيغة الموقع المنشورة (`trails.mode.4x4` ومقال jabal-qarah) والاستعمال الفرنسي الشائع. |

### حصيلة 1ب
- Gemini: 23 ملاحظة؛ قُبل 6 جديدة (منها 2 معدَّلتان، وواحدة تعكس رفض r1)، و3 كانت مطبّقة في r1، ورُفض 14. بحسب المقال: hasawi-lomi 1/1 سابقاً/4، qaisariyah-souq 1/1/1، tarafa 2/0/3، irrigation 2/1/2، asfar 0/0/4 (مقبول/مطبّق في r1/مرفوض).
- مدخلات `edits-b.json`: 5 (حكم المدير) + 21 (مسافات) + 7 (Gemini) = 33؛ و`lintFr` على المقاطع الـ28 المعدّلة: صفر.

---

# الجولة 1ج (2026-12-06): ملاحظات Le Chat على خمسة مقالات

التعديلات في `edits-c.json` (5 مدخلات بعد إلغاء مدخل Al-Dakheel في الجولة 2) ويطبّقها `apply-r1c.mjs` (البنية نفسها لـ`apply-r1b.mjs` بلا جزء المسرد). `--check` نظيف للسكربتات الثلاثة، و`lintFr` على المقاطع الستة صفر، و`apply-blog.mjs --check` «0 file(s) would change».

| المقال | [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|---|
| hasawi-lomi | 28 | شرح «riz Hasawi» زيادة | رُفض | شرح المسرد عند أول ورود (phase-4 §10)، و«الأرز الأحسائي» ← `riz Hasawi` على قياس §10، مرفوع للمالك. |
| hasawi-lomi | 32 | «qui fait référence si…» | طُبّق في r1 | صارت «qui fait référence en cas de changement…»؛ و«fait référence» بلا مفعول فرنسية سليمة. |
| hasawi-lomi | 24 | «dattes fraîches» ← «rutab» | رُفض | «رطب» = الدَّرَجة الطرية من التمر، و«dattes fraîches» تؤديها؛ لا شرح في الأصل ولا مدخل في المسرد. |
| hasawi-lomi | 28 | «marmite» ← «chaudron» | رُفض | ذوق؛ حكم r1. |
| hasawi-lomi | 26 | حذف «ainsi»، و«ou» بدل «et» | رُفض | «ainsi» تقابل فاء «فيُستعمل»، والأصل «و». |
| qaisariyah-souq | 46 | «riz Hasawi rouge» | رُفض | phase-4 §10. |
| qaisariyah-souq | 3, 59 | «Sites d’Al-Ahsa» و«carte des sites» | الخريطة طُبّقت في 1ب؛ الموضوع رُفض | `fm.topic` بحكم §8. |
| qaisariyah-souq | 22 | «à l’an 1238 de l’hégire (1822)» | قُبل | توحيد مع `fm.faq.0.a` و`body.46.li` ← «remonte « à 1238 de l’hégire (1822), selon… »». |
| qaisariyah-souq | 80 | ترتيب المتعلقات | طُبّق في 1ب | |
| qaisariyah-souq | 84 | «(deuxième)» ← «2e édition» | رُفض | ذوق؛ حكم r1. |
| qaisariyah-souq | 37 | «Patrimoine» بحرف صغير | رُفض | المسرد `p4b-le-prix-du-patrimoine-architectural`. |
| tarafa-ibn-al-abd | 19 | شرح «Al-Bahreïn» زيادة | رُفض | أول ورود في المتن (§10)؛ حكم 1ب. |
| tarafa-ibn-al-abd | 58 | «consolider» ← «documenter» | قُبل (عكس رفض r1) | «توثيق الروابط بين الشعراء… مع مواقعهم الجغرافية»: الربط بين الشاعر ومكانه تسجيلٌ لا تقوية، والمعنى الحديث الغالب لـ«توثيق» التوثيق؛ قال به مقيّمان مستقلان ← «« de documenter les liens…»». تبقى علّة المصدر (تركيب «بين… مع») معروضة. |
| tarafa-ibn-al-abd | 18 | «Si vous avez étudié la poésie arabe à l’école» | رُفض | phase-4 §10 نصاً. |
| tarafa-ibn-al-abd | 52 | «vallées de Dad» ← «en pleine mer» | رُفض | الشرّاح (الزوزني): «النواصف أماكن تتسع من نواحي الأودية، ودد اسم وادٍ». |
| tarafa-ibn-al-abd | 52 | «joueur de fiyal» ← «l’augure» | رُفض | «المفايل» لاعب الفِيال (لعبة يُخبأ فيها الشيء في التراب ويُقسم)، لا عرّاف؛ حكم r1. |
| tarafa-ibn-al-abd | 38 | «un garçon d’Al-Hira» ← «serviteur» | رُفض | «غلام» = garçon/jeune homme؛ «serviteur» تفسير. |
| irrigation | 12, 17, 38, 41 | إسقاط «طيب الله ثراه» | رُفض | phase-4 §9 وSTYLE §5. |
| irrigation | 24 | «datation au carbone 14» ← «analyse du carbone radioactif» | رُفض | التحليل هنا لتحديد العمر («أثبت أن… عمره»)؛ «datation au carbone 14» هي العبارة الفرنسية المعتادة. |
| irrigation | 16 | «riyals saoudiens (SAR)» زيادة | رُفض | STYLE §4: الاسم والرمز عند أول ورود. |
| irrigation | 31 | «par élévation» | طُبّق في r1 | صارت «par pompage». |
| irrigation | 48, 73 | «Al-Dakheel et ses collègues» / «et al.» | رُفض (قُبل ثم أُلغي) | «et al., 2009» نصَّ رابطٍ وحده كتلةٌ إنجليزية في نثر فرنسي يُسقطها C88 (الجولة 2)؛ أُعيدت «Al-Dakheel et ses collègues, 2009» («وزملاؤه»)، وحُذف المدخل من `edits-c.json`. |
| irrigation | 43 | «personnel… en 1978» ← «cadres… dès 1978» | «dès» طُبّق في r1؛ «cadres» رُفض | «كوادر» = الطاقم المؤهَّل، و«cadres» بالفرنسية الإطارات الإدارية. |
| asfar | 4 | «Sites d’Al-Ahsa» | رُفض | §8. |
| asfar | 58 | «autre site naturel» ← «lieu» | رُفض | لا ذكر لصفحة، ولا تُقرأ موقعاً إلكترونياً؛ المسرد `attraction-generic`. |
| asfar | 26 | «Jabal Al-Qarah, ou montagne Al-Qarah» | رُفض | شرح المسرد عند أول ورود. |
| asfar | 2, 3 | «ce qui n’est pas établi sur son nom» | قُبل معدَّلاً | «son» بعد Al-Azhari ملتبس ← «sur le nom du lac» في `fm.description` و`fm.seoDescription` (160 محرفاً، الحد الأعلى). فقد «أقدم نص وجدناه» في [3] إيجاز مأذون، رُفض. |
| asfar | 45, 78 | «nyctalope» | طُبّق في r1 | |
| asfar | 25 | «dont le principal est» | قُبل | «أبرزها» ← «[dont le plus notable est « Birkat-al-Asfar »](…)» (الهدف كما هو). |

### حصيلة 1ج
- Le Chat: 29 ملاحظة؛ قُبل 4 جديدة (بعد إلغاء Al-Dakheel)، و6 مطبّقة في r1/1ب (كلياً أو في جزئها المقبول)، ورُفض 19. بحسب المقال (جديد/سابق/مرفوض): hasawi-lomi 0/1/4، qaisariyah-souq 1/2/3، tarafa 1/0/5، irrigation 0/2/4، asfar 2/1/3.
- `hasawi-lomi-history::body.38.p` فيها «Al-Dakheel et ses collègues» أيضاً، خارج المقالات المقيَّمة؛ لم تُمسّ.

## الحصيلة الكلية للجولات r1 و1ب و1ج

| المقيّم | قُبل | رُفض | ملاحظة |
|---|---|---|---|
| ChatGPT | 77 (+3 = 80 صافياً) | 213 (−3 = 210) | ثلاثة رفوض في r1 انعكست لاحقاً: `carte des sites` (حكم المدير)، و«site permanent» (1ب)، و«consolider» (1ج). |
| Gemini | 4 + 6 = 10 (+3 مكرّرة سبق تطبيقها) | 1 + 14 = 15 | رفض `carte des sites` في r1 انعكس بحكم المدير. |
| Le Chat | 1 + 4 = 5 (+6 مكرّرة سبق تطبيقها) | 4 + 19 = 23 | رفض `carte des sites` في r1 انعكس بحكم المدير. |
