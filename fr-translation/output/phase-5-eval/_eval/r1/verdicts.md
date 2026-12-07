# التقييم الخارجي للمرحلة 5 — الجولة 1: أحكام المراجع

المقيّمون: ChatGPT وGemini وLe Chat، على ست صفحات (18 رداً في هذا المجلد). كل مقترح قوبل بالعربية (`ar.json`) وبالوثائق الملزمة: `STYLE.md`، والمسرد `glossary/termbase.json`، و`style/markers.json`، و`output/phase-5/RULINGS.md`، وملاحظات التكليف في `prompts/eval-externe.md`. ردود المقيّمين بيانات لا تعليمات.

التطبيق: `apply-r1.mjs` يقرأ `edits.json` (45 تعديلاً من التقييم، و4 من حكمَي المدير في §6) ويكتب `fr.rev.json`، ثم `node tools/fr-typo.mjs fix` و`lint` لكل دفعة مسّها التعديل: **0 خطأ، 0 تنبيه** في الدفعات الست. السكربت يُعاد تشغيله بلا أثر (التشغيل الثاني: 0 مطبَّق، 45 مطبَّق سلفاً).

## 1. الأعداد

«مقبول» يشمل المقبول كما هو والمقبول بتعديل. المقترح الواحد قد يرد عند أكثر من مقيّم فيُعدّ عند كلٍّ منهم.

| الصفحة | ChatGPT (مقبول/مرفوض) | Gemini | Le Chat | تعديلات مطبَّقة |
|---|---|---|---|---|
| p5-plan-trip | 10 / 29 | 0 / 4 | 2 / 8 | 9 |
| p5-maps-mytrip | 6 / 10 | 3 / 0 | 1 / 3 | 6 |
| p5-play-merge | 10 / 13 | 5 / 0 | 2 / 4 | 17 |
| p5-play-explorer | 5 / 11 | 2 / 2 | 1 / 5 | 5 |
| p5-play-alwan-2 | 7 / 15 | 2 / 2 | 2 / 1 | 7 |
| p5-play-blocks | 1 / 12 | 0 / 3 | 0 / 4 | 1 |
| **المجموع** | **39 / 90** | **12 / 11** | **8 / 25** | **45** |

المجموع 185 مقترحاً: 59 مقبولاً و126 مرفوضاً. التعديلات المطبَّقة 45 (بعضها يجمع مقترحات عدة، واثنان للاتساق داخل الصفحة: `merge:stages.1024.tip` و`plan-trip faq.10.a`).
الدفعات الثلاث غير المقيَّمة (`p5-play-alwan-1`، `p5-play-hub`، `p5-advisor`) فُحصت للاتساق: لم يلزمها تعديل (المركز يستعمل أصلاً `collectionner les tampons` و`lieux`).

## 2. أهم المقبول (قبل ← بعد)

### p5-plan-trip
- `faq.2.a` «وقد تُكتب Al-Hasa، ومن أسمائها الشائعة بين أهلها «الحسا»»: `On l’écrit aussi parfois Al-Hasa, et « Al-Hasa » est l’un des noms courants…` ← `On rencontre aussi la graphie Al-Hasa, qui est également l’un des noms courants…` (ChatGPT، Le Chat). الرسم والاسم المحلي متمايزان بلا تكرار.
- `faq.5.a` «وقد تُمدّد المواعيد في العطلات»: `pendant les congés` ← `pendant les vacances` (ChatGPT، Le Chat؛ مدخل المسرد `hours-may-extend`). وطُبّق على «أيام العطل» في `faq.10.a` اتساقاً.
- `faq.7.a` «وجهةٌ على مدار العام… أمّا الصيف فموسم الرطب والثمار الطازجة والتجارب المسائية والمنتزهات»: `Une destination à visiter toute l’année ; … la saison des dattes fraîches, des fruits frais, des sorties en soirée et des parcs` ← `Al-Ahsa se visite toute l’année ; … la saison des dattes fraîches et des fruits frais, des sorties en soirée et des promenades dans les parcs`.
- `faq.13.a` «تمور الخلاص الذهبية (أشهر أصنافها)»: `(sa variété la plus célèbre)` ← `(la plus célèbre de ses variétés)`.
- `faq.14.a` «واحةٌ سخيّةٌ بعيونها وأفلاجها ومياهها الجوفية»: `généreuse par ses sources, ses canaux…` ← `généreuse en sources, en canaux d’irrigation et en eaux souterraines`.
- `faq.3.a` «جولة مكثفة»: `circuit intensif` ← `circuit condensé`؛ `faq.16.q` `restaurants de petit-déjeuner traditionnel` ← `restaurants pour un petit-déjeuner traditionnel`؛ `ITIN.lead` «يبني لك» `qui vous construit` ← `qui construit pour vous`.

### p5-maps-mytrip
- `map.lead.a` و`loc.pre` «ابحث أو اختر فئة»: `Recherchez ou choisissez une catégorie` ← `Faites une recherche ou choisissez une catégorie` (المجرد كان يُقرأ «ابحث عن فئة»)؛ و`de l’Arabie saoudite` ← `d’Arabie saoudite` توحيداً مع `meta.map.desc` (الثلاثة).
- `tmap.lead` «تضاريس الواحة مجسّمة»: `en volume` ← `en trois dimensions`.
- `plan.lead` «رتّبها»: `Ordonnez-les` ← `Choisissez leur ordre` (ChatGPT وGemini وصفاها بالجمود؛ «Organisez» تُسقط معنى الترتيب).
- `plan.routeLimit`: `…par itinéraire, c’est pourquoi l’itinéraire s’ouvre…` ← `…par itinéraire ; le vôtre s’ouvre donc…`.
- `plan.shared.d` «وصلتك هذه القائمة»: `Cette liste vous est parvenue…` ← `Vous avez reçu cette liste…` وحذف الفاصلة قبل `ou`.

### p5-play-merge
- `stages.64.note` «بداية خضراء»: `Un départ vert` ← `Un départ verdoyant` (Gemini، ChatGPT).
- `stages.2048.note` «وأكمل أختام الأحساء الستة»: `complétez les six tampons` ← `réunissez les six tampons` (الاثنان؛ يوافق `winFinalP`).
- «خطة/تخطيط»: `Essayez un nouveau plan` ← `Essayez une nouvelle stratégie` (الاثنان)، ومثلها `stages.1024.tip` و`stages.512.note` (`Mettez votre stratégie à l’épreuve`).
- «صور المعالم» و«من معالم الأحساء»: `sites` ← `lieux` (Gemini؛ حكم 12، و`site` في الصفحة نفسها الموقعُ الإلكتروني).
- `runtime.levelRestored` «استُعيدت رحلتك في هذا المستوى»: `Votre voyage… a été restauré` ← `Votre progression à ce niveau a été restaurée` (ChatGPT، Le Chat).
- `page.demoNote` «شاهد كيف يتحول»: ← `Regardez comment deux nombres égaux deviennent…` (Le Chat؛ «كيف» في الأصل).
- `page.board` `faites glisser pour déplacer` ← `… pour déplacer les tuiles`؛ `helpH` «وحكاية أكبر» `une histoire plus grande` ← `une histoire qui grandit`؛ `winH` `dans votre voyage` ← `pour votre voyage`؛ `welcomeDone` `vers la suivante` ← `jusqu’à l’étape suivante`.
- `5×5`/`4×4` ← `5 × 5`/`4 × 4` بمسافتين غير منقسمتين (Gemini) في `helpNote` وأوصاف المستويات الثلاثة.

### p5-play-explorer
- `page.seoDesc`: أسقطت الترجمة «واكتشف حكاية كل معلم». ← `Jeu de mémoire gratuit pour enfants, 3 niveaux : associez les photos du Jabal Al-Qarah, du Qasr Ibrahim…, découvrez leur histoire et gagnez des tampons.` (152 محرفاً). سوق القيصرية لم يتسع مع الوقائع الثلاث (انظر §5).
- `page.collectStamps` «اجمع أختام جوازك»: `Tamponnez votre passeport` ← `Collectionnez vos tampons` (اللاعب يجمع الأختام ولا يختم)، و`page.lead` `collectez` ← `collectionnez` (كما في مركز الألعاب).
- `page.start` «ابدأ التحدي»: `Lancez le défi` ← `Relevez le défi` (ChatGPT وGemini: «lancer un défi» تحدّي الغير).
- `places.asfar.fact` «تعبرها الطيور المهاجرة»: `où passent` ← `que traversent`.

### p5-play-alwan-2
- `tips.2` «ضغط القلم يغيّر حجم الخط… اللمس يستخدم ضغطًا ثابتًا»: `la taille… ; au toucher, la pression reste fixe` ← `l’épaisseur… ; au doigt, la pression reste constante`.
- `toolDesc.pan` «تحريك · قرّب التفاصيل»: `rapprochez-vous des détails` ← `zoomez sur les détails` (ChatGPT، Le Chat).
- `toolDesc.fill` «لوّن المساحة بلمسة»: `d’un appui` ← `d’un toucher`.
- `compare` «مقارنة اللون السابق والجديد»: `de l’ancienne et de la nouvelle couleur` ← `de la couleur précédente et de la nouvelle` (يوافق `prevColor`).
- `tips.3` `pour atteindre les détails` ← `pour accéder aux détails`؛ `bookP` «صفحة لكل رسمة باسمها» `avec son nom` ← `avec son titre` (كان يلتبس باسم الطفل قبلها)؛ `exportReady` حذف فاصلة زائدة.

### p5-play-blocks
- `copy.keyboard` «بالمفاتيح 1–3»: `les touches 1–3` ← `les touches 1 à 3` (نثر: STYLE §4).

## 3. أهم المرفوض وسببه

**يخالف المسرد أو الأحكام**
- `Préparer votre voyage` ← `Préparez` (المسرد `nav-plan`)؛ `la chaussée du Roi-Fahd` ← `le pont` (المسرد)؛ `les plats populaires` ← `spécialités` (المسرد `popular-dishes`)؛ `village/souk patrimonial` ← `traditionnel/historique` (المسرد `ardh-alhadarat` وسابقة `patrimonial` لـ«تراثي»).
- گلوس غينيس `Livre Guinness des records` (مرفوض صراحةً في المسرد `guinness`)؛ وگلوس Visit Al-Ahsa «le site officiel du tourisme» (Le Chat): **باطل وقائعياً**، فالموقع مبادرة مستقلة (`faq.15.a`).
- `riz rouge d’Al-Ahsa` بدل `riz Hasawi` (Le Chat): المسرد `hasawi-rice` يجمع «الأرز الأحسائي / الرز الحساوي» على `le riz Hasawi` بقرار المالك.
- حذف گلوس الشاليه «villas de location privées avec piscine» (Gemini، Le Chat: «إضافة»): گلوس أول ورود من المسرد (`chalet`)؛ رُفض هنا ورُفع (§5).
- `crayon de couleur`/`crayon de cire` بدل `crayon de bois`/`craie grasse` (ChatGPT، Gemini): حكم 13؛ رُفع (§5).
- `Annuler` للتراجع والإلغاء معاً (Le Chat): حكم 14 يفرّق `Annuler le coup` و`Annuler`.
- `Blocs oasis` ← `Blocs de l’oasis` (الثلاثة): `short_name` محدود بـ12 محرفاً تحت أيقونة الهاتف، والصيغة بقرار مدير المشروع؛ `name` يبقى كاملاً.
- `province orientale` بحرف صغير (ChatGPT): المسرد `eastern-province` = `la Province orientale`.
- `vérifiez la prise` بدل `la fiche` (ChatGPT): صفحة أدوات السفر المنشورة (المرحلة 3) تسمّي القابس `fiche` في كل موضع؛ والتغيير هنا يكسر الاتساق مع الصفحة التي يحيل إليها.

**يتجاوز حداً مقيساً**
- `infos pratiques` ← `informations pratiques` في `seoDesc` (159 > 155)؛ `palmiers et sable(s)` في `seoCore` (61–62 > 60)؛ `dans le navigateur` + «ختم لكل محطة» في وصف رحلة الدمج (164 > 155)؛ `collectionnez/des 12 lieux` في وصف كتل الواحة (156–160 > 155).
- `Afficher sur la carte` بدل `Localiser` (ChatGPT، Le Chat)، `Carte du relief en 3D`، `Appuyez pour révéler`، `Paires trouvées`: تتجاوز حد حكم 9 (+30 % على الإنجليزية) في تسميات قصيرة، والصيغة القائمة صحيحة.

**قراءة خاطئة من المقيّم**
- `événement` بحرف صغير (الثلاثة): يُعرض وسماً بين قوسين بعد اسم المعلم في خلية الجدول (`src/lib/tables.ts`: `Nom (événement)`)، لا تسمية مستقلة.
- `Ligne {r}, colonne {c} : {v}` و`couleur actuelle {c}` (ChatGPT): قرأ النوائب فراغاً.
- حروف أسماء الأشكال الصغيرة في كتل الواحة (Le Chat): تُدرج بعد نقطتين في `Pièce d’une case : {shape}`.
- `ui:map.lead.a` يبدأ بحرف صغير (Le Chat): الكود يسبقه بالعدد.
- `Vous commencez en jouant… et continuez en explorant` بلا نقطة (Gemini، Le Chat): عنوان، ولا نقطة في آخر العنوان (STYLE §1).
- `ne peut plus accueillir aucune` «نفي مزدوج» (Gemini): «ne… plus aucun» فرنسية سليمة.

**يضيف أو يحذف معلومة**
- `près de 3 h 20` ← `environ` (Le Chat): «قرابة» تقابلها `près de` و«نحو» تقابلها `environ`، وفي الصفحة تفريق ثابت بينهما (STYLE §9.8).
- `Événements de saison` بحذف «الآن»، و`Observez bien` بحذف «الآن»، و`le vieux Al-Hofuf` (صفة ليست في الأصل)، و`les plus connues` (تفضيل غير موجود، §8.3)، و`forme en L` لـ«زاوية»، و`balaleet (vermicelles… au safran et à la cardamome)`، و`fils dorés « zari »`، و`Découvrez les événements…` (علامة مقيَّدة وإضافة).
- `rangées` ← `lignes` في كتل الواحة (ChatGPT): الأصل يفرّق «الصفوف» من «الخطوط» (عدّاد `Lignes` يشمل الصفوف والأعمدة).

**ذوق بلا مكسب**
- `Caractère` ← `Esprit`، `conservateur` ← `attachée à ses traditions`، `selon vos centres d’intérêt`، `Vous êtes prêt ?` (المفرد يخالف الجمع المذكر العام §4) و`Envie de partir ?`، `Votre liste personnelle` (حسمه المراجع)، `Rejouer` بدل `Rejouez` (دعوة بـvous، حسمه المراجع)، `sauvegarde` بدل `enregistrement`، `Saisissez` بدل `Écrivez` (لعبة أطفال)، `Bon retour parmi nous` (متسقة مع رحلة الدمج)، `tuile cible` (يكسر «هدف = objectif» في الصفحة)، `étapes débloquées` (يكسر «فتح = ouvrir»)، `casse-tête et voyage` في عنوان كتل الواحة (البدائل الأدق تتجاوز 60، والعطف لا يقول باطلاً).

## 4. أخطاء في الأصل العربي (للعلم، لا تُصحَّح)

لم يكشف المقيّمون علّة مصدر جديدة. أقرب ما مسّوه:
- `faq.2.a`: «وقد تُكتب Al-Hasa، ومن أسمائها الشائعة بين أهلها «الحسا»» يكرر الاسم الواحد برسمين (مدوَّن في `notes.md` ج-5)؛ الصيغة الجديدة تخفف التكرار ولا تُصلح الأصل.
- اعتراض Le Chat على «Hasawi» لـ«الأرز الأحسائي» يعود إلى ازدواج التسمية في الأصل نفسه («الأرز الأحسائي» في الصفحة و«الرز الحساوي» في قرار المالك)، وقد حسمه المسرد.
- العلل المرفوعة سلفاً في `p5-plan-trip/notes.md` (مسجد جواثا ضمن «تراث الهفوف»، «الأحمر» للأرز، «مهرجان التمور» بلا «المصنّعة») باقية ولم يلتقطها المقيّمون.

## 5. نقاط مفتوحة

1. **گلوس الشاليه** «villas de location privées avec piscine» (`practical.1.v`): مقيّمان عدّا «avec piscine» إضافة على «شاليهات». الگلوس من المسرد فبقي؛ يُعرض على المالك/المدير: هل «avec piscine» صفة لازمة لكل شاليه، أم يُكتفى بـ`villa de location privée`؟
2. ~~**`crayon de bois`**~~: حُسم بحكم المدير (§6).
3. **وصف «مستكشف الأحساء الصغير»**: لا يتسع لـ155 مع سوق القيصرية والحكاية والأختام معاً؛ أسقطنا السوق (سابقه «وغيرها»). إن كان السوق أولى من الأختام فالقرار للمدير.
4. **`collectionner` في كتل الواحة**: الوصف (`copy.description` و`manifest:description`) بقي `gagnez les tampons` لأن البديل يتجاوز 155 بمحرف واحد؛ والمركز يقول `collectionner` للعبارة العربية نفسها. (وتوحيد «الصفوف» بين المركز واللعبة حُسم بحكم المدير، §6.)
5. **`tableau` لـ«لوحتك»** في ألوان الأحساء (ChatGPT): الفرنسية تقول عادةً `coloriage` أو `dessin` لعمل الطفل. أبقيناه لأن alwan-1 يستعمله في ثلاثة مواضع (`page.lead`، `page.libraryNote`، `page.save`)؛ تغييره قرار يشمل الدفعتين.
6. **قيود حكم 9 على تسميات أوضح**: `Localiser` (أظهر على الخريطة) و`Appuyez pour voir` (اضغط للكشف) أضعف دلالةً من البدائل المقترحة، والبدائل تتجاوز الحد. إن قيس الحيّز الفعلي في الواجهة واتسع، فالبديلان `Voir sur la carte` و`Appuyez pour révéler`.
7. **گلوس البلاليط** وگلوس `zari`: المسرد بلا گلوس لهما (طُلب في المراجعة)؛ مقيّمان طالبا بشرح.

## 6. حكمان من مدير المشروع بعد الجولة (طُبّقا بالطريقة نفسها: `edits.json` ← `apply-r1.mjs` ← fix + lint)

1. **تعديل حكم 13**: «خشبي» = `crayon de couleur` في الأوصاف والمتن، و`Crayon` على الزر (`alwan:page.tools.pencil` بلا تغيير)، و`craie grasse` بلا تغيير. حُدّث سطر الحكم في `output/phase-5/RULINGS.md`. المواضع الثلاثة (لا رابع لها في الدفعات التسع):
   - `p5-play-alwan-2` `alwan:page.tips.1`: `Le crayon de bois accroche le grain du papier…` ← `Le crayon de couleur accroche le grain du papier…`
   - `p5-play-alwan-2` `alwan:runtime.toolDesc.pencil` «خشبي · حبيبات ناعمة»: `Crayon de bois · grain fin` ← `Crayon de couleur · grain fin` (29 محرفاً؛ وصف أداة لا زر، ولا صيغة أقصر صحيحة).
   - `p5-play-hub` `play:page.games.alwan.1` «بأدوات خشبي وشمعي ومائي»: `avec crayon de bois, craie grasse et aquarelle` ← `avec crayon de couleur, craie grasse et aquarelle`.
2. **«الصفوف» بين المركز وكتل الواحة**: العبارة العربية واحدة حرفياً («رتّب الكتل لتمحو الصفوف والأعمدة» في `play:page.games.blocks.1` و`blocks:copy.description`)، فوُحّد المركز على `rangées`: `effacer lignes et colonnes` ← `effacer rangées et colonnes`.

النتيجة: 49 تعديلاً في `edits.json`؛ `fr-typo lint` على `p5-play-alwan-2` و`p5-play-hub` و`p5-play-alwan-1`: 0 خطأ، 0 تنبيه.
