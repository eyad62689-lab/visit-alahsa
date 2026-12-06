# أحكام المراجع على ملاحظات المقيّمين — sample-1 / r2 (2026-12-06)

المقيّمون: **CG** = ChatGPT (الصفحات الخمس كاملة)، **LC** = Le Chat (الصفحات الخمس كاملة)، **GE** = Gemini (أجزاء كل صفحة). أرقام [n] = ترتيب المفتاح في `ar.json`.
المرجع: STYLE.md، `glossary/termbase.json`، `rulings.md` (حكم n = البند n)، وأحكام الجولة الأولى `_eval/r1/verdicts.md` (r1). ما رُفض في r1 لسبب قائم لا يُعاد فتحه، ويُكتب سببه «r1».
التطبيق: `apply-r2.mjs` (استبدالات حرفية مؤكَّدة المرساة في `fr.rev.json`، المفاتيح والترتيب كما هي)، ثم `fr-typo fix` و`lint`: صفر خطأ، صفر تنبيه. والقيود المقيسة يفحصها `check-r2.mjs`: إجابة جبل القارة 45 كلمة، وصفه 146 محرفاً وأجزاؤه حرفية من الإجابة، الأوصاف ≤ 155، نوى العناوين ≤ 60 (أطولها 60: `FoodView.seoTitle`)، لا شرطة طويلة، لا ماركداون في متن المعلم.

**الحصيلة** (الصف = مقترح؛ المقترح المكرر عند أكثر من مقيّم صف واحد):

| الصفحة | قُبل | قُبل بصياغة أخرى أو جزئياً | رُفض | تصحيح ذاتي |
|---|---|---|---|---|
| home | 4 | 1 | 44 | 0 |
| attraction-jabal-al-qarah | 4 | 11 | 33 | 0 |
| blog-worth-visiting | 2 | 7 | 37 | 0 |
| guide-food | 5 | 4 | 36 | 0 |
| functional-report-404 | 2 | 1 | 14 | 1 |
| **المجموع** | **17** | **24** | **164** | **1** |

نحو 60 % من المرفوض اعتراض على محسوم: مدخل مسرد (citron vert، jardin، Naqa، Shaban، la porte، 4x4، Province orientale…)، أو حكم (lieu/site، Mes lieux enregistrés، classée par l’UNESCO، عنوان SEO)، أو قرار r1 قلبه المقيّم نفسه (Accès rapide/rapides، palpite/bat son plein، «à vous»).

## home

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1 | CG | Accès rapide → Accès rapides | رُفض | r1: المفرد قُبل من CG نفسه في الجولة الأولى. قلب لقرار بلا دليل جديد. |
| 3 | CG | programme… tout prêt → itinéraire… clé en main | رُفض | «itinéraire» محجوزة لـ«مسار» (المسرد `nav-trails`)، و«tout prêt» = «جاهز». ذوقي. |
| 12 | CG+LC | العنوان يتجاوز 60 | رُفض | حكم 10: الطول المقيس للنواة وحدها (59)، ولاحقة «Visit Al-Ahsa» يحسمها التكامل. |
| 13 | CG+LC | classée par l’UNESCO → inscrite au patrimoine mondial؛ إعادة صياغة الوصف | رُفض | حكم 11 (الوصف 155 محرفاً). وما يطلبه LC («أكبر واحة») ليس في الوصف العربي. |
| 16 | GE | حذف «à vous» | رُفض | r1: «تتكشّف لك»، والمخاطبة لا تسقط. |
| 17 | CG | Province → province | رُفض | المسرد `eastern-province`. |
| 17 | CG | گلوس «Livre Guinness des records» | رُفض | المسرد `guinness` (الاسم التجاري الحالي)، r1. |
| 18 | CG | Entrez dans le récit | رُفض | r1. |
| 19 | CG | Passez à la préparation du voyage | رُفض | «انتقل إلى التخطيط» بلا «الرحلة»؛ الزر قصير. |
| 21 | GE | La porte → Porte d’entrée / Le portail | رُفض | المسرد `chapters-gate-finale`. و«portail» تُقرأ بوابة إلكترونية. |
| 24 | CG | carte interactive | رُفض | r1. |
| 30 | LC | Deux sources artésiennes | رُفض | «عيناً» تمييز بعد عدد يعرضه القالب (≥ 11)، لا مثنى. التسمية تبدأ بحرف صغير لأنها تلي الرقم. |
| 33 | CG+GE | «(palmiers) ; et la» → «;» أو «et la» | رُفض | تعداد مصادر بفواصل منقوطة، و«; et» قبل الأخير جائز في الفرنسية. r1 أضاف «et la» ليصح التعداد قبل اسم القائمة. |
| 41 | CG | Matinée → Milieu de matinée | قُبل | «الضحى» منتصف الصباح لا الصباح كله، كما تُرجم «الأصيل» بدقة ([42] Fin d’après-midi). |
| 44 | CG | Découvrir Jabal Al-Qarah | رُفض | r1. |
| 47 | CG | اختصار svgLabel | رُفض | r1. |
| 51 | CG+GE | Page du lieu → Page du site / Fiche du site | رُفض | حكم 5: جملة تذكر الصفحة ← lieu. |
| 54 | CG+GE | fréquentés par des générations successives | قُبل | بصياغة GE ← «des souks où se sont succédé les générations»: أقرب لـ«تعاقبت عليها الأجيال» وأخف. ورُفضت «se sont transmis» (CG) لأنها تجعل الأسواق موروثاً. |
| 55, 56 | CG | Sites patrimoniaux | رُفض | r1. |
| 85, 86, 115 | CG+GE | lieux → sites | رُفض | حكم 1: هذه السلاسل تحيل إلى أداة «Mes lieux enregistrés». |
| 86 | CG | Créer mon itinéraire | رُفض | حكم 1: «رحلتي» = Mon voyage. |
| 89 | CG | l’Est → l’est | رُفض | «الشرق» مرفوع للمالك (rulings). والحرف الصغير يمحو دلالة الإقليم. |
| 92, 93, 98, 106 | CG | jardins → vergers | رُفض | المسرد `palm-grove`، r1. |
| 94 | CG+GE | 4x4 → 4×4 | رُفض | المسرد `four-wheel`. |
| 97 | CG | près du mont Al-Qarah | رُفض | المسرد `jabal-al-qarah`. |
| 99 | CG+GE | le parc touristique de Jawatha | رُفض | المسرد `jawatha-park` ملزم. الاعتراض في محلّه أمانةً، فجُدّد اقتراحه للمسرد (`glossary-proposals.md`). |
| 99 | CG | parc écologique du roi Abdullah | رُفض | المسرد `king-abdullah-park`. |
| 99 | CG | en fin d’après-midi → l’après-midi | رُفض | r1 («ولآخر النهار… عصراً»). |
| 99 | CG | parc ornithologique Al-Sawsan | رُفض | المسرد `sawsan-gardens`. |
| 99 | CG | ferme de culture de fraises | رُفض | ذوقي، وأثقل. |
| 100 | CG+GE | le mont Al-Arba | رُفض | المسرد `arbaa` (جبل ← montagne). |
| 101 | CG | l’itinéraire (حرف صغير) | رُفض | المسرد `trail-historic-hofuf`. |
| 102 | CG+GE | celles et ceux / si vous souhaitez | رُفض | r1. «لمن يريد» ليست مخاطبة. و«celles et ceux» قريبة من الكتابة الشاملة (§4). |
| 104 | CG | (بلا تعديل) | رُفض | لا مقترح. |
| 105 | LC | Site du patrimoine mondial de l’UNESCO · 2018 | قُبل بصياغة أخرى | «موقع» سقطت ← «Site du patrimoine mondial · UNESCO 2018» على بناء الأصل وبلا إطالة كبيرة للشارة. |
| 107 | CG+GE | palpite → bat son plein | رُفض | r1 قبل «palpite» من المقيّمَين. و«bat son plein» = ذروة صخب أو حفل، معنى آخر. |
| 108 | CG | dès que vous écartez le sable de la main | رُفض | r1. الضمير «la» يعود إلى «l’eau» بلا لبس. |
| 108 | CG | Depuis toujours, cette terre est… | رُفض | ذوقي. |
| 110 | CG | itinéraire | رُفض | r1. |
| 111 | CG | incarnent | رُفض | r1. «تختصر» = résument. |
| 111 | GE | parsemée → percée de grottes | قُبل | «parsemée» لسطح تتناثر عليه أشياء، والكهوف في جوف الجبل. «percée de grottes» المتلازمة الفرنسية. |
| 114 | CG | cœur historique, eaux, végétation | رُفض | ذوقي. «التراثي» = patrimonial. |
| 120 | GE | زوجمة «chargées de parfums et de cuivres» | قُبل | بصياغة GE ← «Des allées où se mêlent parfums et cuivres». ورُفضت صياغة CG («l’éclat des objets en cuivre») لإضافتها «البريق» (r1). |
| 120 | CG+LC | gens du pays → artisans locaux / du souk | رُفض | r1. «أهلها» لا تقول حرفيين. |
| 122, 123 | CG | citron Hasawi (بلا vert) | رُفض | المسرد `lemon-farm` و`hasawi-lime`: lime ← citron vert، و«ليمونها الأحسائي» ← d’Al-Ahsa (قرار المالك). |
| 122 | CG | Ferme de culture du citron | رُفض | المسرد. |
| 125 | CG | port historique | رُفض | r1. |
| 126 | CG | Pourquoi visiter Al-Ahsa ? | رُفض | r1. |
| 130 | CG+LC+GE | arrosent → irriguent / alimentent / إضافة الأداة | رُفض | r1: «canaux d’irrigation irriguent» تكرار. «arroser la terre» فصيحة. والتسمية تلي رقماً يعرضه القالب فلا تحتاج أداة. |

## attraction-jabal-al-qarah

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 6 | CG+GE | site UNESCO → site inscrit au patrimoine mondial | رُفض | حد 45 كلمة (الإجابة 45 بالضبط). وصيغة GE «classé à l’UNESCO» تصف الجبل بأنه مسجّل، وهذا ممنوع (المسرد `jabal-al-qarah`). |
| 6 | CG+GE | restent vers 20 °C | قُبل بصياغة أخرى | «vers» للزمن والاتجاه لا للدرجة ← «gardent environ 20 °C» بعدد الكلمات نفسه. |
| 6, 7 | CG | Ouvert tous les jours de 8 h à 23 h | رُفض | r1 (الحد). |
| 6, 7 | CG | Entrée adulte : 50 SAR auprès de | رُفض | r1 (STYLE §8.1 والحد). |
| 7 | GE | الوصف بلا فاعل، و«Ouvert» بعد «Colline» | قُبل بصياغة أخرى | علّة حقيقية رفعتها r1 للقالب. حُلّت داخل الحدين: بدأت الإجابة بالاسم وقُدّمت «dans l’oasis d’Al-Ahsa» على «à l’est d’Al-Hofuf»، فصار الوصف «Le Jabal Al-Qarah, colline tabulaire dans l’oasis d’Al-Ahsa. Ouvert…» (146 محرفاً، أجزاء حرفية من الإجابة). سقطت «شرق الهفوف» من الوصف وحده (باقية في الإجابة و`fm.area`)، والقياس موثّق في notes.md. |
| 6, 7, 11, 17, 37 | CG+GE | 50 riyals saoudiens (SAR) عند أول ذكر | قُبل جزئياً | المسرد `riyal` ينصّ عليه. طُبّق في أول ذكر في المتن [37]. ورُفض في الإجابة والوصف والبطاقة والسؤال: حقول مقيّدة، كالگلوس (حكم 12). |
| 9, 15, 37 | CG+GE | vacances → périodes de congés / jours fériés et vacances | رُفض | r1: «vacances» تشمل العطلات. |
| 9, 15, 37 | GE | «parfois» = تكرار، و«قد» = إمكان | قُبل بصياغة أخرى | ← «horaires pouvant être prolongés». |
| 11, 17, 37 | CG+GE | par l’intermédiaire de → auprès de / via | قُبل بصياغة أخرى | رُفضت «auprès de» (r1). لكن ملاحظة GE صحيحة: «عبر» نفسها نُقلت «via» في [6] و[7] و«par l’intermédiaire de» في غيرها. وُحّدت «via» (STYLE §8.1 تجيزها) فخفّت الجملة. |
| 37 | GE | vendu par ce dernier | رُفض | «ce dernier» ملتبس بين الجبل و«Terre des civilisations»، والأصل يكرر الاسم. |
| 37 | CG | qui en assure la vente | رُفض | كسابقه. وأُخذ بالتخفيف عبر «via». |
| 12 | CG+GE | Convient pour → Idéal pour | قُبل بصياغة أخرى | «Convient pour» ركيكة، و«Idéal» تفضيل ليس في الأصل (§8.3) ← «Adapté à» (اقتُرح للمسرد). |
| 18 | CG | réputées, tempérée | رُفض | r1. |
| 19 | CG | La température des grottes reste proche… | رُفض | ذوقي. |
| 25, 26 | CG | première composante | رُفض | المسرد `component-part`: «élément constitutif» مصطلح اليونسكو الفرنسية. |
| 25 | CG | l’oasis orientale | رُفض | المسرد `comp-1563-001`. وأُزيل التعارض من STYLE §3. |
| 25 | LC | paysage culturel évolutif | رُفض | المسرد `unesco-property` (مؤكد، صفحة اليونسكو الفرنسية حرفياً). |
| 26 | CG+LC | (mont Al-Qarah) / حذف الگلوس | رُفض | المسرد (گلوس أول ورود) وSTYLE §8.7 (`ou` تسمّي العلاقة)، r1. |
| 26 | CG | ce sont ses grottes… qui font sa singularité | رُفض | ذوقي. |
| 26 | CG | au cœur de l’hiver | رُفض | المتن [26] يقول «في الشتاء» فقط. «قلب الشتاء» في [19] وحده. |
| 26 | GE | grottes → cavernes | رُفض | حكم 4. |
| 28 | CG+LC | Al-Shaaban / Al-Shibaan | رُفض | المسرد `jabal-al-shaban` (بلا رمز العين، قاعدة النقل). |
| 28 | CG | Avant la généralisation de la climatisation | رُفض | r1. |
| 28 | CG | notamment pendant la journée, durant le ramadan | رُفض | «les journées du ramadan» تؤدي «نهارات». ذوقي. |
| 28 | CG | a fait l’objet d’une ouverture partielle | رُفض | سجل إداري (§8.18). |
| 28 | CG | salle d’information destinée aux visiteurs | رُفض | إضافة. |
| 28 | LC | Ardh Al-Hadarat أولاً | رُفض | المسرد `ardh-alhadarat`. |
| 28 | LC+GE | D’après la presse de 2020 | قُبل | بصياغة LC ← «Selon une couverture médiatique de 2020»: «تغطية» بالمفرد، ولا تحدد الصحافة المكتوبة. أما «des articles» (GE) فرفضتها r1. |
| 3 | LC | douces → tièdes | رُفض | r1. |
| 21, 30 | LC+GE | Al-Naqa, Al-Eid, Al-Mahyoub, Al-Nashab | رُفض | المسرد `naqa-cave` ينصّ على التعداد بلا Al-. |
| 30 | CG | aux formes et aux longueurs variées | رُفض | ذوقي. |
| 30 | CG+GE | passages → galeries longitudinales | رُفض | r1: «galeries» محجوزة لـ«أروقته». |
| 30 | CG | couloirs aux parois élevées / salle haute | رُفض | r1. |
| 30 | CG | (جسيم) s’élèvent vers la surface, où des ouvertures… | رُفض | الترجمة الحالية تطابق «تصعد أروقته إلى سطح الجبل عبر فتحات»: «par des ouvertures» = عبر فتحات. المقترح يُسقط «عبر». |
| 30 | CG+GE | L’altération → L’érosion / إعادة بناء | رُفض | «التجوية» = altération، و«التعرية» = érosion ونُقلت كذلك في [26]. التمييز واقعة جيولوجية. |
| 30 | CG | offre une vue sur les palmeraies | رُفض | r1. |
| 31 | CG | abritent des ateliers de poterie traditionnelle | قُبل بصياغة أخرى | «servent d’ateliers à» ثقيلة ← «abritent les ateliers de potiers traditionnels» (الأصل يصف الصانعين بالتقليديين). |
| 31 | CG+GE | le secteur de la montagne / تكرار «de la montagne» | قُبل بصياغة أخرى | ← «et le site a été équipé d’éclairages…» («منطقة الجبل»؛ site = معلم في المسرد). |
| 31, 33, 39 | GE | Al-Yaum بخط مائل | رُفض | متن المعلم نص خام بلا ماركداون (قيد القالب). |
| 33 | CG+GE | climat → températures agréables / microclimat | قُبل بصياغة أخرى | «climat» لا يقال لجوف كهف ← «grâce au microclimat de ses grottes» (GE). ورُفضت «agréables» (إضافة، r1). |
| 33 | CG | saison de migration des oiseaux | رُفض | ذوقي. الجملة عن الطيور أصلاً. |
| 35 | CG | applications de réservation de trajets | رُفض | r1. |
| 35 | CG | la page « Accès et déplacements » | قُبل | عنوان صفحة يُذكر في متن بلا روابط ← بين « » (الاتساق مع « 48 heures à Al-Ahsa »). |
| 35 | LC | حذف گلوس Dougha Al-Gharash | رُفض | المسرد `duqat-algharash`، r1. |
| 37 | GE | La montagne est ouverte → Le site est ouvert | قُبل | «تُفتح الجبل» محاكاة. المواعيد تُسند إلى الموقع. |
| 39 | CG+GE | chercheur spécialiste des grottes / leurs | قُبل | بصياغة GE ← «Un spéléologue prévient que certains passages des grottes…». «باحث في الكهوف» = spéléologue، و«leurs» بلا مرجع قريب. |
| 39 | CG | فصل الجملة الطويلة | قُبل بصياغة أخرى | ← «… habitants des environs. De son côté, le journal Al-Yaum conseille…». |
| 39 | CG+GE | ضمير «l’» الملتبس، وتنصيص العنوانين | قُبل بصياغة أخرى | ← «lisez « Guide de visite des grottes du Jabal Al-Qarah » ; pour inclure les grottes dans un circuit plus large, consultez « 48 heures à Al-Ahsa »». («ضمّها» = الكهوف). العنوانان يطابَقان مع العنوانين الفرنسيين النهائيين في التكامل (notes.md). |

## blog-worth-visiting

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1, 4 | CG | vaut-elle le détour | رُفض | r1. |
| 2 | CG | offre une expérience unique | رُفض | عبارة ممنوعة (§6)، وr1. |
| 2 | LC | «لمن يوازن» سقطت | رُفض | r1: «avant de choisir» مقابلها، والوصف 154 محرفاً. |
| 8 | CG | cœur historique | رُفض | ذوقي. |
| 8 | CG | البناء المختزل «… le littoral le second» | قُبل بصياغة أخرى | ← «le premier pour le cœur patrimonial d’Al-Hofuf, le second pour la nature, l’eau et le littoral de l’oasis»: يطابق «طبيعة الواحة وماؤها وساحلها» ويحذف «puis» المضافة. عدد الكلمات لم يتغير (49). |
| 8 | CG | marchés hebdomadaires | رُفض | المسرد `souk-generic` واتساق §5. |
| 10, 23 | CG+GE | Mes sites enregistrés | رُفض | حكم 1. |
| 10 | CG+GE | prêt à être ouvert dans Google Maps | قُبل | «جاهز» سقطت، والموصولان المتتاليان ثقيلان ← «en un itinéraire prêt à être ouvert dans Google Maps». |
| 10, 23 | LC | le moyen le plus pratique ← بلا تفضيل | رُفض | r1 (درس 4): التعريف في «هي الوسيلة العملية» للحصر. |
| 11 | CG | La réponse est simple… unique | رُفض | «unique» مقيَّدة، وتُسقط «تقليدها». |
| 11 | GE | et pour ce qu’… ne peut imiter | قُبل بصياغة أخرى | «pour ce que» ثقيلة، و«des raisons… égaler» لا يستقيم (r1) ← «et pour des atouts qu’aucune autre destination d’Arabie saoudite ne peut imiter». |
| 11 | CG | bat son plein | رُفض | كما في home [107]. |
| 11 | CG | raconte à lui seul l’histoire du lieu | رُفض | ذوقي. |
| 11 | CG | emmagasinée → retenue | رُفض | «emmagasiner» مصطلح هيدرولوجي لـ«المختزن». |
| 12 | CG+GE | correspond à vos envies / à votre voyage | رُفض | ذوقي. CG يضيف «envies». |
| 14 | CG | Une montagne au milieu d’une mer de palmiers | رُفض | r1. |
| 14, 20 | CG | vergers | رُفض | المسرد. |
| 14 | CG+LC | (mont Al-Qarah) / حذف الگلوس | رُفض | المسرد وSTYLE §8.7، r1. |
| 14 | CG | sous vos pieds | قُبل بصياغة أخرى | «sous vos pieds» حرفية لـ«تحتك» من القمة ← «regardez les palmiers s’étendre en contrebas». ورُفضت «palmeraies» و«contemplez». |
| 14 | LC | tièdes | رُفض | r1. |
| 15 | CG | Un épisode parmi les plus anciens | رُفض | r1. |
| 16 | CG | vit du commerce | رُفض | r1. |
| 16 | CG+GE | gens du pays | رُفض | r1. |
| 16 | CG | أدوات التنكير | قُبل جزئياً | ← «le fort qui réunit une mosquée, des casernes et des tours» (التعريف العربي جنسي). وتبقى «le fort qui» (r1). |
| 16 | GE | bishts بخط مائل | رُفض | STYLE §5: المائل غير مطلوب. |
| 17 | CG | pas une reconstitution | قُبل بصياغة أخرى | «reconstitution» إحياء ممارسة تاريخية، و«عرضاً تمثيلياً» عرض مسرحي ← «pas une mise en scène». |
| 17 | CG | façonner l’argile au tour | رُفض | r1. |
| 17 | CG+GE | maisons de poterie → ateliers de poterie | قُبل بصياغة أخرى | «maisons de poterie» محاكاة (والمقيّمان معاً). و«atelier» في الگلوس قبلها، فأُعيد البناء بلا تكرار ← «atelier de poterie traditionnel au pied du Jabal Al-Qarah et l’un des plus connus du royaume, la famille Al-Gharash tourne toujours l’argile». |
| 17 | LC | حذف الگلوس | رُفض | المسرد `duqat-algharash`. |
| 18 | CG | Là où le désert rencontre la mer | رُفض | r1 (كليشيه). |
| 18 | CG | resplendit au contact des eaux bleues | رُفض | ذوقي. |
| 20 | CG | parenthèse verdoyante… authentique | رُفض | «authentique» مقيَّدة وإضافة. |
| 20 | CG | loin des décors aménagés | رُفض | r1. |
| 22 | CG | paysages aquatiques, exploitations agricoles | رُفض | الحالية تطابق «(القلب التراثي مع الماء والمزارع والساحل)». |
| 22–26 | CG | المسافات غير المنقسمة | رُفض | آلية: `final.json` يحملها. |
| 24 | CG | Conseils par forte chaleur | رُفض | r1. |
| 24 | CG | حذف «à l’intérieur» | رُفض | r1. |
| 24 | CG+GE | «réservez… au matin… le souk au soir» | قُبل بصياغة أخرى | «réserver X au soir» غير متلازمة ← «réservez les étapes en plein air pour le matin et le coucher du soleil, et le souk pour le soir». |
| 25 | CG | sources officielles | رُفض | ذوقي. «القنوات» = canaux. |
| 26 | CG | vous font découvrir | رُفض | ذوقي. |
| 26 | GE | تكرار «cuisine» | قُبل | ← «font le tour de la gastronomie locale» («المائدة» غير «المطبخ»). |
| 26 | CG+LC | citron Hasawi | رُفض | «ليمونها الأحسائي» ← d’Al-Ahsa (قرار المالك: «الحساوي» للأعلام المستثناة وحدها)، و«vert» من المسرد. |
| 28 | CG | cocher les cases | رُفض | r1. |
| 28 | CG+LC | riches en découvertes / très agréables | رُفض | إضافة أو إضعاف. r1. |
| 28 | CG | habitants, millénaires | رُفض | ذوقي. |
| 28 | CG | justifie à elle seule le voyage | رُفض | r1. |

## guide-food

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG | riz Hasawi (variété locale de riz) | رُفض | حكم 8. |
| 3 | CG | بناء «des plats… des plats populaires… jusqu’au» | قُبل بصياغة أخرى | «jusqu’au» بلا «de» يقابلها، و«plats» مكررة ← «transmis de génération en génération, du harees et du mufallaq, plats populaires de la région, jusqu’au pain aux dattes d’Al-Ahsa». |
| 3 | LC | mélasse de dattes (dibs) | رُفض | المسرد `dibs-syrup`. |
| 3, 13 | GE | haris, balalit | رُفض | المسرد، r1. |
| 4 | CG | Parcours gourmand | رُفض | r1. |
| 5, 9 | CG | spécialités traditionnelles | رُفض | r1. |
| 9 | CG | proportions, appellations, foyer | رُفض | ذوقي، و«foyer» r1. |
| 10 | CG | Les plats présentés sur cette page | رُفض | ذوقي. |
| 10 | CG | traditions culinaires | رُفض | r1. |
| 10 | CG+LC | périodes de dégustation / vous sera servi | رُفض | r1. «للزائر» ليست مخاطبة. |
| 10 | GE | soirées d’hiver | رُفض | ذوقي، و«ليالي» = nuits (اتساق مع [37]). |
| 10, 17 | GE | repas de réception | رُفض | r1 (اقتراح المسرد قائم). |
| 11 | CG+GE | Parcourez les restaurants | قُبل | «parcourir» لمكان مادي ملتبس ← «Consultez le guide des restaurants et cafés →» (اسم الصفحة الهدف، انظر المدونة [26]). |
| 12 | CG | 8 plats → 8 spécialités | قُبل | تستعيد بعض «شعبية» التي أسقطها الطول في r1. النواة 60 بالضبط. |
| 13 | CG | Découvrez la cuisine | رُفض | «découvrez» مقيَّدة خارج الأزرار، وr1. |
| 16, 24 | CG | chauffée au feu de bois | رُفض | ذوقي، r1. |
| 17 | CG | حذف «local» | رُفض | r1. |
| 17 | CG | jusqu’à ce qu’il prenne… saveur intense | رُفض | ذوقي. «intense» ≠ «الغنية». |
| 17 | CG | occasions festives | رُفض | r1: «les grandes occasions» المتلازمة الفرنسية لـ«المناسبات». |
| 20 | CG | گلوس tannour في النص البديل | رُفض | حكم 12: الگلوس في المتن [21]. |
| 21 | CG+LC | «traditionnel» زائدة | رُفض | گلوس المسرد `tannour`. |
| 21 | CG | effluves | رُفض | «أنفاس التنور» = souffle. ذوقي. |
| 21 | CG | la générosité existait… | رُفض | r1. |
| 23–25 | CG | گلوس harees | رُفض | بطاقة الطبق نفسها تعرّفه بلفظ الأصل [25] («Quand le blé et la viande se mêlent»)؛ الگلوس تكرار. |
| 25 | CG | ainsi naît / Symbole de générosité | رُفض | r1 وذوقي. |
| 25 | CG+GE | depuis longtemps / temps immémoriaux | رُفض | r1. |
| 28 | CG | Cuisson du mufallaq… | رُفض | r1. |
| 29 | CG | consistant → riche et nourrissant | قُبل بصياغة أخرى | «دسم» = riche (لا consistant) ← «Un plat riche». ورُفضت «nourrissant» (إضافة). |
| 29 | GE | lomi (citron noir séché) | رُفض | الگلوس في [3] («citron vert séché»)، و«citron noir» ممنوعة (قرار المالك). |
| 32 | CG | grillés → que l’on fait dorer | قُبل | «تحميص» = faire dorer؛ «grillés» توحي بالشواية. |
| 32 | CG | poêle contenant une omelette | رُفض | r1. |
| 33 | CG+LC | capitale des palmiers / du palmier dattier | رُفض | r1 (ذوقي)، و«عاصمة النخيل» مرفوعة للمالك. |
| 33 | CG | c’est la datte elle-même qui… | رُفض | ذوقي. |
| 35, 39 | CG | گلوس asida وsagou | رُفض | المسرد بلا گلوس، وبطاقتا الطبقين تصفانهما. و«bouillie» ممنوعة عنواناً (المسرد `date-asida`). |
| 36 | CG+GE | تراكم المتممات، والبدل «une dallah, cafetière arabe» | قُبل بصياغة أخرى | ← «Assiette d’asida aux dattes, son creux central rempli de sirop de dattes, avec des dattes et une dallah (cafetière arabe)». البدل العاري يُقرأ شيئين في تعداد (§8.7). ورُفضت «fruits frais» (إضافة). |
| 37 | CG+GE | farine de blé complet | رُفض | r1، مرفوع للمالك. شاهد جديد مسجّل في مقترحات المسرد (عرف الخليج: «البُرّ» قمح، و«دقيق البُرّ» يُطلق كثيراً على الأسمر). |
| 37 | GE | «تمرُ الأحساء ذاته» | قُبل | سقط التوكيد ← «Les dattes d’Al-Ahsa elles-mêmes fondent…». |
| 37 | GE | assida | رُفض | المسرد `date-asida`. |
| 37 | CG | se fondent / épaississe / nappe / réconfortant / onctueuse / froides nuits d’hiver | رُفض | r1. |
| 41 | CG | «sucrées» تُسقط «بالسكر» | قُبل بصياغة أخرى | سبب جديد غير سبب r1: الصفحة تفرّق بين ما يُحلّى بالدبس وما يُحلّى بالسكر، فالمادة واقعة. والصيغة بلا تكرار ← «De petites perles cuites à l’eau et au sucre». |
| 41 | CG | joyau / place d’honneur / savoir-faire de génération en génération | رُفض | r1. |
| 41 | LC+GE | emblématique / Dessert traditionnel | رُفض | «emblématique» مقيَّدة، و«de longue tradition» قرار r1. |
| 44 | CG+GE | allumé → en chauffe / ardent | رُفض | ذوقي. «المشتعل» = allumé. |
| 45 | CG+GE | تكرار «pâte» | قُبل | بصياغة GE ← «Un pain local pétri ou fourré à la pâte de dattes». |
| 45 | CG+LC | cumin noir / habbat al-baraka | رُفض | r1. |

## functional-report-404

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1 | CG | garantir l’exactitude des informations | رُفض | r1. |
| 3 | CG | une image qui ne correspond pas au contenu | رُفض | «في غير مكانها» = mal placée. |
| 3 | CG+GE | «nous l’examinerons» بعد ثلاثة سوابق | قُبل | بصياغة GE ← «signalez-le-nous et nous vérifierons». |
| 3 | LC | notre priorité | رُفض | r1. |
| 5, 35 | CG+GE | lieu → site / site à visiter | رُفض | حكم 5. |
| 7 | CG | correcte / indiquez-les également | رُفض | ذوقي. |
| 9 | GE | name@example.com → nom@example.com | قُبل | حكم r1 (قُبل بصياغة أخرى) لم يكن قد طُبّق في `fr.rev.json`. طُبّق الآن (والتحقق الآلي من بقية أحكام r1 المقبولة: كلها مطبّقة). |
| 11 | CG+GE | rien de son contenu n’est publié | قُبل بصياغة أخرى | ← «et aucun élément n’en est rendu public» («لا يُنشر منه شيء»). ورُفض فصل الجملتين (CG). |
| 12 | CG | Merci, … bien été reçu ! | رُفض | r1. |
| 13 | CG | fiabilité | رُفض | «دقيقاً» = précis. |
| 13 | LC | ce qui s’avère fondé | رُفض | r1. |
| 16 | CG | vous être écarté | رُفض | ذوقي. |
| 17 | CG+LC | Retrouvez votre chemin… / l’un de ces accès | رُفض | CG يضيف. و«rubriques» تسمية الأقسام المعتادة (LC نفسه يجيزها). |
| 29 | CG | Faire défiler | رُفض | r1. |
| 35 | CG | saisir votre recherche | رُفض | «Commencez à taper» صيغة واجهات معيارية. |
| 36 | CG+LC | « Échap » | رُفض | r1 (وسم `<kbd>` من القالب). |
| 37 | CG | Aucun résultat trouvé | رُفض | r1. |
| — | المراجع | تطبيق حكم r1 على [9] | تصحيح ذاتي | انظر [9]. |

## دروس الجولة الثانية (دُمجت مع دروس r1 في STYLE §9)

1. **المقيّم يقلب نفسه.** CG قلب «Accès rapide» الذي اقترحه، والمقيّمون قلبوا «palpite» و«à vous». حكم الجولة السابقة لا يُعاد فتحه إلا بدليل جديد (كما في sago [41]).
2. **حدود القالب تولّد علّة لا يحلّها المترجم وحده:** وصف بلا فاعل لأن الإجابة بدأت بصفة. الحل في القالب: تبدأ الإجابة باسم المعلم.
3. **الحرف الواحد لـ«عبر» في الصفحة**، و**«قد» إمكان لا تكرار** (parfois).
4. **قيود المتن الخام**: لا مائل في متن المعلم، فعناوين الصفحات والمقالات بين « » واسم الصحيفة بلا تمييز.
5. **ضمير بلا سابق قريب** يُستبدل بالاسم (l’intégrer، l’examinerons، leurs passages).
