# أحكام المراجع على ملاحظات المقيّمين — phase-2 / r1 (2026-12-06)

المقيّمون: **CG** = ChatGPT (الصفحات الست)، **LC** = Le Chat (cards-a وcards-b وlegal-a). أرقام [n] = ترتيب المفتاح في `ar.json` للصفحة.
المرجع: STYLE.md (§8 و§9، و«المحسوم لا يُعاد فتحه» §9.1)، `glossary/termbase.json`، `output/sample-1/rulings.md` (حكم n = البند n)، `review.md` و`notes.md` لكل صفحة، وأحكام مدير المشروع لهذه الدفعة: العنوان يتبع العنوان العربي في عناصر الاسم؛ `Parc touristique de Jawatha`؛ «وكلاء الإجابة» = `moteurs de réponse`؛ العين ’ في المخرج؛ الأسماء غير المؤكدة تبقى وتُرفع؛ المسرد ملزم ما لم يخالف العنوان العربي.
التطبيق: `apply-r1.mjs` (استبدالات حرفية مؤكَّدة المرساة في `fr.rev.json`، المفاتيح والترتيب كما هي) ثم `fr-typo fix phase-2` و`lint phase-2`: صفر خطأ، صفر تنبيه. القيود المقيسة بعد التطبيق: `about:seoDesc` 155، `legalview:SEO_DESC` 154، `about:seoTitle` 55، `legalview:title` 32؛ لا شرطة طويلة؛ المسافة الختامية في `contactPre` (about وlegal-a) محفوظة. والمسرد حُدّث بـ`update-termbase.mjs`، والذاكرة بـ`fr-tm-add phase-2`.

**الحصيلة** (الصف = مقترح؛ المقترح المكرر عند المقيّمَين صف واحد):

| الصفحة | قُبل | قُبل بصياغة أخرى أو جزئياً | رُفض | تصحيح ذاتي |
|---|---|---|---|---|
| ui-shell | 1 | 1 | 17 | 0 |
| about | 4 | 9 | 21 | 0 |
| legal-a | 2 | 12 | 38 | 0 |
| legal-b | 4 | 8 | 20 | 0 |
| cards-a | 2 | 8 | 33 | 1 |
| cards-b | 0 | 11 | 29 | 0 |
| **المجموع** | **13** | **49** | **158** | **1** |

نحو نصف المرفوض اعتراض على محسوم: مدخل مسرد (montagne/mont، royaume، fichiers de suivi، canaux de contact، Parc environnemental Roi-Abdullah، Jardins aux oiseaux، orientale/occidentale)، أو حكم (lieu/site، Mes lieux enregistrés، moteurs de réponse، الگلوس في المتن لا في البطاقة)، أو صيغة قانونية فرنسية لا يقولها الأصل (traceurs، réglementation applicable). والربع ذوق يبدّل صحيحاً بمرادفه. والمقبول أغلبه في الطبيعية: محاكاة تركيب («source d’accès»، «sans s’y limiter»، «chaque fait garde un chiffre»)، وضمير بلا سابق، وصفة قبلية تقلب المعنى («une ancienne mosquée»).

## ui-shell

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG | Saveurs et achats → Gastronomie et shopping | رُفض | المسرد `nav-g-taste`؛ `shopping` دخيل إنجليزي (§8.17)، و«Saveurs» أقرب إلى «تذوّق» من «Gastronomie». |
| 12 | CG | Boutiques en ligne → Boutiques | رُفض | المسرد `nav-stores`؛ القسم متاجر إلكترونية فعلاً (الإنجليزية Online Stores)، فلا تضليل. مرفوع للعلم في review. |
| 13, 18 | CG | Où séjourner à Al-Ahsa | رُفض | المسرد `nav-stay`، وسطر الترويسة يضيق؛ اللغات كلها تُسقطها والسياق موقع الأحساء. |
| 14 | CG | Mes sites favoris | رُفض | حكم 1. أكثر الاعتراضات تكراراً منذ sample-1. |
| 20 | CG | qui a une histoire à raconter / vergers | رُفض | «à raconter» زيادة (notes)، و«vergers» مرفوضة في جولتي sample-1 (`palm-grove`: اليونسكو «des jardins»)، والجملة الثانية من الذاكرة. |
| 21 | CG | جملتان + «guide touristique» | رُفض | النص نفسه يصير `ORG_DESC.fr` ويطابق about؛ «touristique» زيادة على «موقع إرشادي»؛ ذوقي. |
| 23 | CG | Préparer → Planifier | رُفض | §9.8: «خطّط» = Préparer في الذاكرة كلها، و`nav-plan`. |
| 26 | CG | À propos du site Visit Al-Ahsa | رُفض | المسرد `foot-about-site`؛ «du site» زيادة. |
| 27 | CG | L’oasis d’Al-Ahsa au patrimoine mondial de l’UNESCO | رُفض | المسرد `foot-unesco`، واللغات الست كلها على «UNESCO World Heritage». نقص «واحة الأحساء» مرفوع للمالك (review). |
| 29 | CG | Comment s’y rendre | رُفض | ذوقي؛ سابقة الذاكرة «كيف تصل؟» = `Comment venir ?`. |
| 30 | CG | Politiques et conditions d’utilisation | رُفض | المسرد `foot-privacy` نص الرابط؛ عنوان الصفحة `Politiques et conditions légales`. «d’utilisation» تضيّق (الصفحة ست سياسات). |
| 36–37 | CG | Ajouter aux favoris / Dans vos favoris | رُفض | حكم 1 والاستثناء الموثّق من حكم 5 (`fav-add`). CG نفسه يقرّ أن الحالي غير خاطئ. |
| 40 | CG | lieux du patrimoine → sites patrimoniaux | رُفض | «الأماكن» لا «المعالم» (حكم 5 لـ«معلم»)؛ `lieux du patrimoine` سليمة. |
| 40 | CG | النقطة ← نقطتان قبل «choisissez» | قُبل | تقابل الشرطة العربية وتصل الجملة الاسمية بالدعوة كما في الأصل. |
| 43 | CG | ne correspond à votre recherche pour le moment | رُفض | الحالة الفارغة تظهر بعد تصفية الفئة لا بعد البحث وحده؛ «à votre recherche» زيادة قد تكذب. |
| 60 | CG | D’après le Guinness World Records (Livre Guinness des records, …) | قُبل بصياغة أخرى | ← «Selon l’homologation du Guinness World Records»: «تسجيل» = homologation، ويزول تكرار record/Records. ورُفض الگلوس (المسرد `guinness`، مرفوض في sample-1). |
| 62 | CG | groupes → catégories | رُفض | العربية «المجموعات» لا «الفئات»، والصفحة تستعمل «فئة» في `list.lead`؛ المقابلان يحفظان التمييز. |
| 14, 36… | CG | توحيد lieu/site على site | رُفض | حكم 5. |
| 4, 15, 23 | CG | Planifier في `foot.col.plan` | رُفض | مكرر [23]. |

([38] و[53]: CG بلا مقترح.)

## about

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1–2 | CG | À propos du site Visit Al-Ahsa | رُفض | المسرد؛ زيادة. |
| 3 | CG | إعادة الجملة الساقطة (منهج التحقق، الأقسام، اللغات، التواصل) | قُبل بصياغة أخرى | ← «Visit Al-Ahsa, initiative indépendante, non gouvernementale et sans mandat officiel : guide numérique d’Al-Ahsa. Vérification, rubriques, langues, contact.» (155). تعود الواقعة الساقطة كلها؛ والمحذوف الآن «touristique» و«محافظة». ورُفضت «non officiel» (CG) لأنها تُسقط «مبادرة» و«ليست جهة حكومية». |
| 4 | CG | où se trouve la plus grande oasis du monde | رُفض | الأصل يُسند الوصفين إلى «محافظة الأحساء»؛ علّة مصدر مرفوعة للمالك (review 3). التصحيح ترقيع (§8.2). |
| 4 | CG | ne relève d’aucun organisme gouvernemental | رُفض | يغيّر «ليست جهة حكومية» إلى «لا تتبع جهة». |
| 5 | CG | Ce qu’est cette initiative → Présentation de l’initiative | قُبل | «Ce qu’est…» عنواناً محاكاة لـ«ما هذه المبادرة»، والبديل عنوان فرنسي معتاد بلا تغيير معنى. |
| 6 | CG | Ce guide en ligne rassemble toutes les informations utiles | رُفض | «toutes les informations» زيادة؛ «réunit en un seul endroit» = «يجمع في مكان واحد». |
| 6 | CG | les temps forts saisonniers | رُفض | «المواسم» أسماء أقسام الموقع (`winter-season` = la saison d’hiver)؛ «temps forts» زيادة. |
| 6 | CG | des suggestions d’itinéraires | رُفض | ذوقي. |
| 6 | CG | préparer votre voyage | رُفض | §9.6: الأصل لا يخاطب هنا. |
| 7 | CG | Lorsque nous nous appuyons…, nous les citons | قُبل بصياغة أخرى | ← «Les sources officielles sur lesquelles le site s’appuie sont citées, avec un lien»: يزيل الظرف المعلّق، بلا «nous» لم يقله الأصل. |
| 7 | CG | les annonces de l’organisateur lui-même font foi | قُبل | المتلازمة الفرنسية لـ«القرار الأخير يعود إلى»؛ أدق من استعارة «le dernier mot». |
| 8 | CG | Comment nous vérifions les informations | قُبل | `vérifier` متعدٍّ، والعنوان بلا مفعول ناقص بالفرنسية؛ «المعلومة» مفعول الفقرة نفسها. |
| 10 | CG | تكرار confirmé/confirmation؛ «tant qu’elle n’a pas été vérifiée» | قُبل بصياغة أخرى | ← «tant que ce n’est pas le cas». ورُفض «vérifiée»: «يتأكد» غير «يُتحقق منه». |
| 11 | CG | Nous indiquons la saison, sans avancer de date non confirmée | قُبل بصياغة أخرى | ← «on indique la saison, sans hasarder de date» («يُخمَّن» = hasarder). ورُفض «nous» و«non confirmée» (زيادة). |
| 12 | CG | الجمع/المفرد «l’établissement» | قُبل بصياغة أخرى | ← «le nom qu’ils se donnent eux-mêmes» («المنشأة نفسها» محفوظة بـeux-mêmes). |
| 12 | CG | sans indication de prix ni appréciation | رُفض | ذوقي؛ «appréciation de qualité» ردّها المراجع (ليست متلازمة). |
| 13 | CG | Les appellations courantes figurent aux côtés… | رُفض | ذوقي. |
| 13 | CG | chaque fait garde un chiffre (محاكاة) | قُبل بصياغة أخرى | ← «et à chaque fait correspond un seul chiffre sur l’ensemble du site». |
| 14 | CG | générés à partir des données | رُفض | العربية «مبنيٌّ آلياً **في** بيانات الصفحة» حاكمة (تعارض عربي/إنجليزي مسجَّل). |
| 14 | CG | Les fiches des sites touristiques | رُفض | حكم 5 (الجملة تذكر الصفحات). |
| 16 | CG | une version anglaise intégrale est également disponible | رُفض | «تليها» ترتيب؛ ذوقي. |
| 16 | CG | réussir une relecture (محاكاة) | قُبل بصياغة أخرى | ← «après avoir atteint le seuil de validation d’une relecture linguistique» (مدخل `validation-threshold`). ورُفض «seuil de qualité requis» (زيادة). |
| 16 | CG | «y» ← dans cette langue | رُفض | `traduire dans une langue` يقبل «y»؛ سليم. |
| 17 | CG | Aidez-nous à corriger nos informations | رُفض | «Aidez» زيادة؛ «Corrigez-nous» = «صحّح لنا» متلازمة («n’hésitez pas à nous corriger»). |
| 18 | CG | un tarif a changé | رُفض | العربية فعلان مختلفان (تغيّر/اختلف)، و«est différent» أمين. |
| 18 | CG | Signalez-nous ces changements | رُفض | اسم مضاف؛ «signalez-le-nous» سليمة. |
| 18 | CG | nous corrigeons les informations concernées et indiquons la date | رُفض | ذوقي. |
| 21 | CG | Le contenu de Visit Al-Ahsa est protégé par le droit d’auteur | قُبل | «les droits d’auteur» جمعاً تُقرأ عائدات المؤلف؛ المفرد اسم الحق، والملكية في «de Visit Al-Ahsa». |
| 21 | CG | accompagnées de la mention de la source et d’un lien | رُفض | ذوقي. |
| 21 | CG | à grande échelle | رُفض | ذوقي؛ موحّد مع السياسات (`bulk-scraping`). |
| 21 | CG | agents de réponse | رُفض | حكم المدير: `moteurs de réponse`. |
| 21 | CG | qui répondent aux besoins d’un visiteur réel | قُبل بصياغة أخرى | ← «qui sont au service d’un visiteur réel». |
| 21 | CG | llms.txt est mis à leur disposition à cet effet | قُبل بصياغة أخرى | ← «est mis à leur disposition» (بلا «à cet effet»). |
| 22 | CG | Politiques et conditions juridiques | رُفض | المسرد `foot-privacy`، ونص الرابط يطابق المذكور في المتن. |

## legal-a

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1, 4, 11 | CG | légales → juridiques | رُفض | «القانونية» = légales، مُقرّة (`legal-title`)؛ لا «Mentions légales». |
| 4 | CG | patrimoine naturel et culturel | رُفض | يدمج العناصر الأربعة («تراثاً وطبيعةً وثقافةً وفعاليات») في اثنين. |
| 4, 14, 55, 63 | CG | royaume → Royaume | رُفض | المسرد (`saudi-arabia`: le royaume بحرف صغير). CG نفسه يعدّها تفضيلاً. |
| 5 | CG | Si vous êtes en désaccord avec l’une quelconque | رُفض | ذوقي. |
| 7 | CG | coordonnées de contact | رُفض | «التواصل» بلا «بيانات»؛ زيادة. |
| 8 | CG | conservent leur validité et leur force exécutoire | قُبل بصياغة أخرى | ← «les autres dispositions conservent leur validité et leur effet» (صيغة بند الفصل الفرنسية). ورُفض «force exécutoire» (للأحكام والسندات لا للبنود). |
| 9 | CG | vos droits relatifs à vos données personnelles | قُبل | «المتعلقة بـ» = relatifs à، و«droits sur» تُقرأ ملكية. |
| 9 | CG | nous vous invitons à nous écrire | رُفض | «يسعدنا تواصلكم» أمين ومخاطبة الأصل. |
| 11 | CG+LC | الوصف: أسماء البنود كاملة | قُبل بصياغة أخرى | ← «Visit Al-Ahsa : politique de confidentialité, conditions d’utilisation, clause de non-responsabilité, cookies, propriété intellectuelle et liens externes.» (154؛ صيغة LC تبلغ 167). الساقط «Politiques et conditions légales» وهو عنوان الصفحة. ورُفض «responsabilité» (CG): يعكس «إخلاء المسؤولية». |
| 14, 66 | CG | Chez → Sur / L’équipe de | رُفض | «نولي في زوروا الأحساء» = «Chez X, nous»، الصيغة الفرنسية المعتادة لأي جهة. |
| 14 | CG | conformément aux bonnes pratiques | رُفض | «أفضل الممارسات» أمينة بـmeilleures، و«conformément» تتكرر في الجملة. |
| 17 | CG | l’adresse IP (protocole Internet) | قُبل | «adresse IP» التسمية الفرنسية المستقرة؛ الشرح محفوظ. |
| 17 | CG | le type de navigateur et le système d’exploitation utilisés | رُفض | ذوقي؛ الأصل «نوع المتصفح ونظام التشغيل» يحتمل الوجهين كالفرنسية. |
| 17 | CG | la provenance du trafic | قُبل بصياغة أخرى | ← «ainsi que la source du trafic vers le site» («إلى الموقع» محفوظة)، ومقابل واحد مع legal-b «les sources de trafic» (`traffic-source`). |
| 23 | CG | dans une démarche d’amélioration continue | قُبل بصياغة أخرى | ← «à des fins d’amélioration continue» («développement continu» مصطلح برمجي). |
| 26 | CG | ne faisons commerce de vos données | رُفض | يكسر تعداد الأفعال الثلاثة المتعدية (vendons, louons, commercialisons). |
| 26 | CG | la réglementation applicable nous impose | رُفض | «النظام» مطلقاً = la loi (`regulations-in-force`)؛ «la loi l’exige» تشمل اللوائح في الفرنسية. |
| 27–28 | CG | fichiers de suivi → traceurs | رُفض | العربية «ملفات»، و«traceurs» مصطلح CNIL (قانون بلد بعينه، حكم المدير). `tracking-files`. |
| 28 | CG | technologies de suivi | رُفض | «وسائل» = moyens؛ ذوقي. |
| 28 | CG | Vous pouvez consulter les modalités… | رُفض | ذوقي. |
| 28 | CG | la politique de confidentialité de Google | رُفض | «sa propre politique» لا تلتبس (فاعل الجملة Google). |
| 35 | CG | Droit de retrait du consentement | رُفض | «droit de retirer son consentement» صيغة النص الفرنسي الأوروبي نفسه؛ ذوقي. |
| 35 | CG | retirer à tout moment votre consentement | رُفض | «التراجع عن» = revenir sur، و«retrait» في آخر الجملة. |
| 36 | CG | par les moyens de contact officiels | رُفض | المسرد `official-channels` (وفي legal-b ثلاثة مواضع). |
| 38 | CG | en-têtes HTTP de sécurité (Security Headers) | رُفض | «HTTP» زيادة. |
| 40 | CG | ne cherche pas à collecter intentionnellement | رُفض | ذوقي؛ «n’a pas pour objet… sciemment» أمين لـ«لا يستهدف… عن قصد». |
| 40 | CG+LC | nous procéderons à leur suppression / nous veillerons à les supprimer sans délai | رُفض | «nous nous empresserons» = «سنبادر» حرفاً، لا عامية فيها؛ «procéder à» سجل إداري (§8.18). `we-will-hasten`. |
| 43 | CG | qu’il propose | رُفض | «يتضمن» ≠ «يقدم» (`intro.0` يحمل `propose` لـ«يقدمه»). |
| 45 | CG | ses sites patrimoniaux et naturels | رُفض | حكم 5 (الجملة تذكر «site d’information»). |
| 45 | CG | ne propose pas directement de services | رُفض | ذوقي. |
| 47 | CG | relative à la protection du droit d’auteur | رُفض | ذوقي؛ صيغة المسرد `copyright-law`. |
| 51 | CG | Reproduire de courts extraits du contenu à titre de citation | قُبل بصياغة أخرى | ← «Citer des extraits limités du contenu» («المحدود» لا «القصير»)، و«en les attribuant». |
| 53 | CG | les actes suivants sont interdits | قُبل بصياغة أخرى | ← «Lorsque vous utilisez le site, il vous est interdit de :» (البنود مصادر، فتتصل بها). |
| 57 | CG | گلوس bots/scrapers | رُفض | الأصل يذكرهما بلفظهما مثالين بين قوسين. |
| 57 | CG+LC | moteurs de réponse → agents de réponse | رُفض | حكم المدير (`answer-engines`). |
| 57 | CG | dans les limites des autorisations définies par ce fichier | قُبل بصياغة أخرى | ← «dans les limites qu’il fixe» (يزيل تكرار autorise بلا إطالة). |
| 58 | CG | dûment documenté | رُفض | «dûment» زيادة. |
| 60–61 | CG | suspension et cessation / mettre fin | رُفض | ذوقي؛ «إيقاف» لا يحدد الدوام. |
| 68 | CG | monuments et sites touristiques | رُفض | حكم 5؛ الأصل نفسه يقرن مترادفين. |
| 68 | CG | les tarifs d’entrée et les prix des services | قُبل بصياغة أخرى | ← «les tarifs d’entrée et ceux des services». |
| 68 | CG | à titre d’information générale | رُفض | قاعدة «إرشادي» = indicatif في الإخلاء (review، `indicative`). |
| 68 | CG | les exploitants des sites et les organisateurs des événements | قُبل بصياغة أخرى | ← «des exploitants des lieux et des organisateurs des événements» (الحدث يُنظَّم لا يُشغَّل؛ lieux بحكم 5). |
| 70 | CG | ne sauraient être tenus responsables | قُبل بصياغة أخرى | ← «Le site Visit Al-Ahsa et les personnes qui le gèrent n’assument aucune responsabilité quant à :» (يزيل «ni… ni… aucune»، ويبقى `aucune responsabilité` مقابلاً واحداً مع legal-b). |
| 71 | CG | du fait de s’être fondé sur les informations | قُبل بصياغة أخرى | ← «ou du fait de se fier à ses informations» («الاعتماد» = الاتكال، لا الثقة). |
| 73 | CG | une recommandation engageant le site | رُفض | «توصية ملزمة» التباس في الأصل مسجّل للمالك؛ الترجيح بلا سند. |
| 74 | CG | échappant raisonnablement au contrôle des responsables du site | رُفض | فاعل مضاف؛ الالتباس مسجّل. |
| 75 | CG | Contenu informatif, sans valeur de conseil spécialisé | رُفض | «spécialisé» زيادة؛ قاعدة indicatif. |
| 76 | CG | Les informations publiées… sont fournies à titre… | رُفض | تكرار «المحتوى» في الأصل نفسه؛ ذوقي. |
| 76 | CG | la diligence nécessaire à titre personnel | رُفض | ذوقي. |
| 76 | CG | procéder à ses propres vérifications | قُبل بصياغة أخرى | ← «effectuer ses propres vérifications» (بلا «procéder»، §8.18). |
| 4 | LC | de l’hégire → H | رُفض | أول ذكر بالصيغة الكاملة (STYLE §8.14، المسرد `typography.dates`). |
| 18 | LC | le plus souvent → pour l’essentiel | رُفض | ذوقي؛ «في الغالب» = le plus souvent. |

## legal-b

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG | contrôler → gérer | رُفض | «التحكم» ≠ «إدارة» ([12] يحمل `gérer` لـ«إدارة»)؛ التمييز محفوظ. |
| 7 | CG | indispensables au fonctionnement de base | قُبل بصياغة أخرى | ← «requis pour le fonctionnement de base du site» («لعمل الموقع»)؛ ورُفض «indispensables» (تشديد). |
| 8 | CG | sources d’accès → sources de trafic | قُبل | محاكاة؛ «sources de trafic» المصطلح الفرنسي للتحليلات (`traffic-source`). |
| 8 | CG | enrichir le contenu / l’expérience de navigation | رُفض | «تطوير» ≠ إثراء، و«التجربة» بلا وصف في الأصل. |
| 9 | CG | mise en service | رُفض | «lors de leur adoption» سليمة لـ«اعتمادها». |
| 10 | CG | publicitaire ou marketing | رُفض | ذوقي. |
| 11 | CG | Options de gestion | رُفض | «التحكم» (انظر [3]). |
| 15 | CG | mode de navigation privée (ou incognito) | قُبل بصياغة أخرى | ← «l’utilisation du mode incognito ou de la navigation privée» (التنسيق المختلّ أُصلح، وترتيب الأصل «الخفي أو الخاص» محفوظ). |
| 15 | CG | stockage des traceurs | قُبل جزئياً | «stockage» لـ«تخزين» (لا «enregistrement»)؛ ورُفض «traceurs» (انظر legal-a [27]). |
| 16 | CG | perturber certaines fonctionnalités | قُبل بصياغة أخرى | ← «peut affecter certaines fonctionnalités du site» (يزيل fonctionnement/fonctions؛ «perturber» أشدّ من «يؤثر»). |
| 19 | CG | Titularité des droits | رُفض | «بيان الملكية» = Déclaration de propriété أمينة. |
| 20 | CG | sans s’y limiter → notamment, sans que cette liste soit exhaustive | قُبل بصياغة أخرى | ← «à titre d’exemple et de façon non exhaustive» («sans s’y limiter» محاكاة without limitation؛ `non-exhaustive`). |
| 20 | CG | images ayant fait l’objet d’un traitement | رُفض | «المعالجة» للصور = retouchées، والبديل سجل إداري. |
| 20 | CG | le personnage représentant un bulbul | رُفض | ذوقي. |
| 20 | CG | des titulaires des droits correspondants | رُفض | «ses titulaires» تعود على «contenu» بلا لبس. |
| 22 | CG | la loi du Royaume … relative à | رُفض | المسرد (royaume، `copyright-law`). |
| 24 | CG | dont vous êtes titulaire | قُبل بصياغة أخرى | ← «dont vous-même ou les personnes que vous représentez êtes titulaires» (يزيل تكرار «qui appartiennent»). |
| 24, 31, 41 | CG | par les moyens de contact officiels | رُفض | المسرد `official-channels`. |
| 25 | CG | حذف الفاصلة قبل «et» | قُبل | عطف بسيط بين مفعولين؛ الفاصلة لا تلزم. |
| 27 | CG | l’autorisation d’agir | رُفض | «mandat d’agir au nom de» صيغة قانونية سليمة لـ«التفويض». |
| 29 | CG | rectification de l’attribution de l’œuvre | رُفض | «de l’œuvre» زيادة؛ «تصحيح» = correction. |
| 29 | CG | et informerons… de la suite donnée | قُبل | «du signalement du résultat» تتابع إضافتين ثقيل؛ «la suite donnée» = النتيجة المعلنة. |
| 30 | CG | licence et d’autorisation d’utilisation | رُفض | الأصل بالإيجاز نفسه («طلبات الترخيص والاستخدام»). |
| 31 | CG | pédagogiques | رُفض | ذوقي؛ «تعليمية» = éducatives. |
| 34 | CG | les sites web des événements | قُبل | «les sites des événements» تُقرأ أماكن الفعاليات؛ السياق مواقع إلكترونية. |
| 34 | CG | faciliter les démarches des visiteurs et enrichir le contenu | قُبل بصياغة أخرى | ← «faciliter la tâche des visiteurs et enrichir le contenu» (اسمية «commodité/enrichissement» محاكاة؛ «démarches» زيادة). |
| 35 | CG | relatives aux liens externes | رُفض | الأصل «الروابط»، والسياسة كلها عن الخارجية. |
| 36 | CG | l’organisme ou du service vers lequel pointe le lien | قُبل بصياغة أخرى | ← «l’entité vers laquelle il renvoie». |
| 38 | CG | avant de recourir à leurs services | رُفض | «التعامل» أعم من الخدمات. |
| 39 | CG | opération / tiers / s’effectue | رُفض | «جهة خارجية» غير «أطراف أخرى» ([34] tiers)؛ ذوقي. |
| 40–41 | CG | liens brisés | رُفض | محاكاة broken link؛ «lien mort» المصطلح الفرنسي (`dead-link`). |
| 41 | CG | Nous prendrons les mesures nécessaires | رُفض | «سنبادر» (`we-will-hasten`)، والبديل يُسقط المبادرة. |

([22] Convention de Berne: CG بلا مقترح.)

## cards-a

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 2 | CG | sa collection rare | رُفض | ذوقي. |
| 4 | CG | Une mosquée historique datant d’environ | رُفض | «تراثي» ≠ «تاريخي» (review: patrimoniale). |
| 6 | CG | گلوس majlis | رُفض | حكم 12: الگلوس في المتن لا في الملخص. |
| 10 | CG | Royaume | رُفض | المسرد. |
| 10 | CG | rencontrent les eaux bleues | رُفض | الجملة من الذاكرة؛ «تلامس» = touchent، و«Là où le désert rencontre la mer» كليشيه مرفوض في sample-1. |
| 12 | CG | enseignement structuré | رُفض | `formal-school`: اصطلاح اليونسكو الفرنسي formel/non formel. |
| 13 | CG | Mont Al-Arba | رُفض | المسرد (`arbaa`، generic_nouns: لا mont). |
| 14 | CG+LC | collines → plateaux | رُفض | «مخروطية» تنفي التسطّح الذي تعنيه «plateau»؛ المتن «تكوينات مخروطية متجاورة»، والإنجليزية hills. التناقض في الأصل مسجّل. |
| 14 | CG | un lieu réputé… excursions | رُفض | «وجهة» بمقابل واحد في البطاقات (§9.8)، و«sorties dans le désert» من الذاكرة. |
| 16 | CG | village consacré… l’histoire de la civilisation | رُفض | «histoire» و«différentes» زيادة. |
| 20 | CG | گلوس cadi | رُفض | حكم 12. |
| 20 | CG | elle → cette demeure | قُبل بصياغة أخرى | ← «et la maison est ainsi devenue»: «elle» يعود نحوياً على «allégeance» (§9.9). |
| 21–22 | CG | تعريف ribat | رُفض | الملخص نفسه يعرّفه («une fondation pieuse vouée au savoir»). |
| 22 | CG | étudiants en sciences religieuses → étudiants | قُبل | «طلبة العلم» لا يصرّح بالعلوم الشرعية؛ والتخصيص ترجيح (§2). «vouée au savoir» تحمل السياق. |
| 22 | CG | consacrée à l’enseignement | رُفض | «وقف علمي» = vouée au savoir. |
| 24 | CG | métiers de l’artisanat | رُفض | ذوقي. |
| 26 | CG | Une demeure de style traditionnel | قُبل بصياغة أخرى | ← «Une maison dans l’ancien style d’Al-Ahsa» («القديم» لا «التقليدي»؛ والإضافة تلتصق بالأسلوب لا بالصفة). |
| 26 | CG | au cœur des exploitations agricoles | رُفض | generic_nouns: مزرعة = ferme لا exploitation. |
| 26 | CG | de rares pièces historiques et objets | رُفض | قرار المراجعة: الندرة للاثنين. |
| 28 | CG | qui se forment pendant les périodes pluvieuses | قُبل بصياغة أخرى | ← «qui se forment en période de pluies» (المضارع المتكرر «تنشأ»؛ «formés» حدث ماضٍ). |
| 28 | CG | un lieu apprécié | رُفض | §9.8. |
| 34 | CG | l’un des lieux les plus réputés du Royaume pour cet artisanat | قُبل بصياغة أخرى | ← «l’un des lieux les plus connus du royaume pour cet artisanat» («sites… de cet artisanat» إضافة ركيكة؛ connus = أشهر؛ royaume صغيرة). |
| 36 | CG | dans le cadre de la mise en valeur | رُفض | «dans le cadre de» ممنوعة (§8.18)، و«تطوير» ≠ mise en valeur. |
| 36 | CG | Il n’accueille plus de marché | قُبل بصياغة أخرى | ← «Le souk n’y est plus en activité ; le bâtiment abrite aujourd’hui…» («ne fonctionne plus comme souk» محاكاة). |
| 36 | CG+LC | Sharq Restaurant → le restaurant Sharq | قُبل جزئياً | ← «le Sharq Restaurant»: أداة فرنسية تُدمج الاسم في الجملة، والاسم يبقى بالمسرد (`dining-sharq-alqaisariah` مؤكد) وبسياسة الموقع المعلنة في من نحن (المنشأة باسمها كما تسمّي نفسها). |
| 38 | CG | eaux de drainage des exploitations agricoles | قُبل بصياغة أخرى | ← «formé par les eaux de drainage des fermes de l’oasis» (يزيل agricole/fermes؛ ورُفض exploitations). |
| 40 | CG | où le cheikh… dispensait ses enseignements | قُبل بصياغة أخرى | ← «où le cheikh Abdulaziz Al-Alji donnait ses leçons» («accueillir des leçons» متلازمة ضعيفة). |
| 42 | CG+LC | douces → chaleur / tièdes | رُفض | الجملة من الذاكرة؛ «tièdes» رُفضت في sample-1 (§9.1)، والدفء للشتاء محفوظ (C16). |
| 43–44 | CG | Grande mosquée Al-Jabri | رُفض | المسرد `jami`: لا «grande mosquée» (دعوى حجم). |
| 44 | CG | toujours / depuis | رُفض | «ما يزال… منذ» = toujours… depuis؛ سليم. |
| 40, 44 | CG | XIIIᵉ | رُفض | طباعة STYLE §4 (CG يعدّها مقبولة). |
| 48 | CG | de l’histoire de l’islam | رُفض | «histoire» زيادة. |
| 50 | CG | propice aux promenades en famille | رُفض | «propice» تفسير؛ ذوقي. |
| 51, 53 | CG | Mont Kanzan / Parc du mont Kanzan | رُفض | المسرد (`kanzan`، `kanzan-park`). |
| 52 | CG | connu sous le nom de Kanzan dans les ouvrages historiques | رُفض | ذوقي. |
| 54 | CG | luge de montagne → glisse en montagne | قُبل | «تزلج جبلي» لا يحدد الأداة، والمتن الإنجليزي «mountain slide arenas»؛ «glisse» الأقل ادعاءً (حكم المدير). مرفوع للمالك. |
| 54 | LC | ski de montagne | رُفض | «ski» يدّعي ثلجاً لا يقوله الأصل ولا المتن. |
| 56 | CG | souk traditionnel | رُفض | «شعبي» ≠ «تراثي» (traditionnel محجوزة لها). |
| 56 | CG | témoignent | رُفض | «تغطي» = couvrent. |
| 59 | CG+LC | Parc écologique / environnemental du roi Abdullah | رُفض | المسرد `king-abdullah-park` (غير مؤكد، مرفوع للمالك؛ ورُفض في sample-1). |
| 60 | CG | parc écologique aménagé | رُفض | «بيئي» = environnemental (المسرد)، و«مخصص» = dédié. |
| 2–60 | CG | تنويع البدايات (Un musée… Une mosquée…) | رُفض | بنية البطاقة من الأصل نفسه. |
| 11 | LC | École Al-Amiriah | رُفض | «الأميرية» صفة لا علم بأداة؛ المسرد `ameeriah`. الأداة في العناوين مرفوعة للمالك مع delfoon/najm. |
| 6 | المراجع | une ancienne maison → une maison ancienne | تصحيح ذاتي | الصفة القبلية «ancienne» تعني «سابقة» (§9.4)؛ «بيت أحسائي قديم». |

## cards-b

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 2 | CG | aménagé dans le cadre du projet | قُبل بصياغة أخرى | ← «qui fait partie du projet « Humanisation des villes »» (يزيل تكرار parc/parcs؛ «dans le cadre de» ممنوعة §8.18). |
| 3–4 | CG | citron vert Hasawi + گلوس | رُفض | قرار المالك: «الأحسائي» ← d’Al-Ahsa، و«الحساوي» للعلم المستثنى وحده. |
| 6 | CG | fort servant de poste de surveillance | قُبل بصياغة أخرى | ← «Un petit fort de guet» (المتلازمة الفرنسية لـ«حصن مراقبة»). |
| 8 | CG | parc destiné aux familles, situé dans | رُفض | ذوقي. |
| 8 | CG | équipements ludiques inclusifs | قُبل بصياغة أخرى | ← «avec des jeux inclusifs où les enfants en situation de handicap jouent aux côtés de leurs camarades» («associent… à» ركيكة). |
| 14 | CG | réputées pour leurs vertus thérapeutiques | رُفض | تحفّظ مضاف؛ «الاستشفائية» = thérapeutiques. |
| 16 | CG | forêt plantée | رُفض | «forêt artificielle» اصطلاح حرجي فرنسي مستقر. |
| 18 | CG | Un village saisonnier aménagé | قُبل بصياغة أخرى | ← «Une destination saisonnière mise en place par» («وجهة» تبقى؛ «destination organisée» متلازمة ضعيفة). |
| 18 | CG | boutiques spécialisées dans les dattes | رُفض | ذوقي. |
| 18 | CG | musée du palmier | رُفض | عرف الكبيرة في أسماء المتاحف (musée de la Marine)، `palm-museum`. |
| 20 | CG | إعادة الصياغة (تكرار souk، «destination pour») | قُبل بصياغة أخرى | ← «Vieux de plus de deux siècles, ce souk compte parmi les plus anciens souks populaires et traditionnels d’Al-Ahsa ; on y vient pour l’artisanat et les produits locaux.» وصُحّح معه تناوب traditionnel/patrimoniaux لـ«تراثي» الواحد (§9.8). |
| 22 | CG | toits → plafonds | رُفض | «أسقف» = toits أمينة، وCG نفسه يعلّقها على تأكيد. |
| 24 | CG | cette mosquée… du palais | قُبل بصياغة أخرى | ← «…du Qasr Ibrahim, dont elle est l’un des éléments architecturaux les plus remarquables» (يحسم عود «ses»). |
| 26 | CG | composantes / inscrit sur la Liste | رُفض | المسرد `component-part` (اليونسكو الفرنسية)، وحكم 11. |
| 29 | CG | Parc ornithologique Al-Sawsan | رُفض | المسرد `sawsan-gardens`؛ رُفض في sample-1. |
| 30 | CG | où vous pourrez observer… dans le cadre | رُفض | مخاطبة مخترعة (§9.6)، و«dans le cadre» ممنوعة. |
| 31, 43, 45 | CG | Mont Al-Shaban / Al-Thulaim / Abu Husais | رُفض | المسرد (generic_nouns: جبل = la montagne). |
| 33 | CG | Parc du stade | رُفض | المسرد `stadium-park`. |
| 35–36 | CG | Ferme de fraises / exploitation / vous pouvez | رُفض | المسرد `strawberry-farm`؛ «exploitation» مرفوضة؛ مخاطبة مخترعة. |
| 37, 39 | CG | Mosquée Est / Ouest | رُفض | المسرد `tahimiyah-e`، `tahimiyah-s`. |
| 38, 40 | CG | ancienne → historique | قُبل بصياغة أخرى | ← «Une mosquée ancienne…»، «L’une des mosquées anciennes…»: الصفة بعد الاسم (قبله تعني «مسجد سابق»، §9.4)؛ «historique» محجوزة لـ«تاريخي» (`athari`). |
| 42 | CG | parc zoologique destiné aux familles | رُفض | «zoo familial» المتلازمة المعتادة. |
| 44 | CG | Le premier point de repère que l’on aperçoit… | قُبل بصياغة أخرى | ← «Le premier site d’Al-Ahsa que l’on rencontre en arrivant par le nord» («à son entrée nord» ركيكة، و«عند مدخلها» تحسم القراءة المكانية). ورُفض «aperçoit» و«repère». |
| 46 | CG | ceinture villageoise de l’est d’Al-Ahsa | رُفض | «d’Al-Ahsa» زيادة؛ ذوقي. |
| 48 | CG | dans le cadre du projet | قُبل بصياغة أخرى | ← «restaurée grâce au projet des mosquées historiques» (§8.18). |
| 50 | CG | lieux de villégiature estivale | قُبل بصياغة أخرى | ← «l’un des plus anciens lieux de villégiature estivale au bord du golfe Arabique» (`summer-resort`). |
| 52 | CG | veille sur le port | رُفض | «تحرس» = garde. |
| 54 | CG | équipements | رُفض | ذوقي. |
| 55 | CG | Souk traditionnel des femmes | رُفض | المسرد `women-souq`؛ «شعبي» = populaire. |
| 56 | CG | il témoigne de la vitalité du commerce traditionnel | قُبل بصياغة أخرى | ← «et il offre un aperçu vivant du commerce populaire de la ville» («scènes vivantes du commerce» محاكاة؛ و«traditionnel» تبدّل «الشعبية»). |
| 56 | CG | les étals sont tenus par des femmes | رُفض | ذوقي؛ «بائعاته» = ses vendeuses. |
| 58 | CG | exploitations + گلوس riz Hasawi | رُفض | المسرد، وحكم 12. |
| 58 | CG | festivités pendant la saison de la récolte | رُفض | «fêtes de la moisson» متلازمة لـ«احتفالات موسم الحصاد». |
| 58 | CG | feuilles de palmier | رُفض | «palmes» = السعف. |
| 2–58 | CG | تنويع البدايات | رُفض | بنية البطاقة من الأصل. |
| 34 | LC | stade sportif | رُفض | «sportif» حشو (review). |
| 13 | LC | Ain Al-Najm | رُفض | المسرد `najm-park`؛ الأداة مرفوعة للمالك. |
| 31 | LC | Al-Shibaan | رُفض | المسرد؛ رُفض في sample-1. |
| 5–6, 51 | LC | توحيد Palais/fort/forteresse | رُفض | generic_nouns: قصر = palais، حصن = fort، قلعة = forteresse؛ الوصف يتبع العربية. |
| 50 | LC | sur le golfe Arabique | رُفض | review: «au bord du» لساحل، و«du golfe» إقليم. |

## دروس الجولة

1. **العنوان العلم والمسرد يُعلَنان للمقيّم.** نحو ثلاثين صفاً اعتراض على صيغ المسرد في عناوين البطاقات وأسماء الجنس (mont، Royaume، écologique، Est/Ouest). أُضيف إلى `prompts/eval-externe.md`.
2. **النص القانوني يتبع الأصل لا قانون بلد فرنكفوني** (traceurs، réglementation applicable، Titularité). أُضيف إلى الموجز.
3. **الصفة القبلية تقلب المعنى:** «une ancienne mosquée» = مسجد سابق. «أثري» ← صفة بعدية (مدخل `athari`)، و«une maison ancienne».
4. **المحاكاة الاسمية في السجل القانوني** أكثر ما ثبت من ملاحظات الطبيعية: «source d’accès»، «sans s’y limiter»، «commodité… enrichissement»، «le dernier mot revient». تُحلّ بمتلازمة فرنسية لا بسجل إداري (§8.18 يردّ «procéder à» و«dans le cadre de» حتى حين يقترحها المقيّم).
