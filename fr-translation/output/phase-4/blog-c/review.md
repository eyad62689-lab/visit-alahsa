# blog-c — revue linguistique (ar → fr)

Réviseur indépendant. Base : `fr.json` du traducteur, contrôlé contre `ar.json` clé par clé, puis lu seul. Sortie : `fr.rev.json` (188 clés, même ordre).

Décompte des modifications : **qaisariyah-souq** 15 (terminologie 1, typo 7, fidélité 1, langue 2, naturel 4) · **tarafa-ibn-al-abd** 33 (fidélité 9, localisation 1, typo 7, langue 5, naturel 9, terminologie 2).

## 1. Modifications

| clé | avant | après | catégorie | raison / preuve |
|---|---|---|---|---|
| `Q fm.topic` | Sites à visiter à Al-Ahsa | Sites d’Al-Ahsa | terminologie | rulings ph-4 §8/§9 : « معالم الأحساء » = Sites d’Al-Ahsa |
| `Q fm.faq.0.a` | remonte à 1238 de l’hégire / 1822 « | remonte à 1238 de l’hégire (1822) « | typo | rulings ph-4 §7/§10 : forme hégirienne de STYLE §4 |
| `Q body.01.p` | qui lève les yeux vers vous derrière sa marchandise | qui lève les yeux vers vous de derrière sa marchandise | fidélité | « من خلف بضاعته » : le regard vient de derrière la marchandise |
| `Q body.06.p` | « à l’an 1238 de l’hégire / 1822, selon | « à l’an 1238 de l’hégire (1822), selon | typo | rulings ph-4 §10 |
| `Q body.09.p` | des ruelles couvertes de palmes pour se protéger de la chaleur | des ruelles couvertes de palmes contre la chaleur | langue | sujet implicite fautif (les ruelles « se protègent ») ; « اتقاءً للحر » |
| `Q body.18.p` | le journal décrit le souk incendié | le journal décrivait le souk incendié | langue | concordance avec « a rapporté » (body.17) |
| `Q body.21.p` | le souk, reconstruit et réhabilité, et géré par la municipalité d’Al-Ahsa, | le souk, reconstruit, réhabilité et géré par la municipalité d’Al-Ahsa, | naturel | coordination lourde « et …, et » |
| `Q body.24.p` | éléments constitutifs. Et [le souk Al-Qaisariyah | éléments constitutifs. [Le souk Al-Qaisariyah | naturel | « Et » initial calqué sur la واو |
| `Q body.31.p` | en 1368 de l’hégire / 1948 | en 1368 de l’hégire (1948) | typo | rulings ph-4 §10 |
| `Q body.42.li` | et le programme [48 heures à Al-Ahsa](/مدونة/48-ساعة-في-الأحساء/) termine sa première journée par lui. | et celui de [48 heures à Al-Ahsa](/مدونة/48-ساعة-في-الأحساء/) en fait la dernière étape de sa première journée. | naturel | « termine … par lui » : pronom maladroit ; « يختم به يومه الأول » |
| `Q body.46.li` | remonte à 1238 de l’hégire / 1822 « | remonte à 1238 de l’hégire (1822) « | typo | rulings ph-4 §10 |
| `Q body.50.p` | Un souk dont l’incendie a ravagé la plus grande partie, qui s’est relevé et qui vend toujours. | Un souk en grande partie ravagé par le feu, qui s’est relevé et qui vend toujours. | naturel | « dont l’incendie » se lit « son incendie » ; « أتى الحريق على معظمه » |
| `Q body.60.ol` | de 1422 de l’hégire / 2001 | de 1422 de l’hégire (2001) | typo | rulings ph-4 §10 |
| `T fm.faq.2.a` | Amr ibn Hind a remis à Tarafa une lettre pour son gouverneur d’Al-Bahreïn en lui laissant croire qu’elle contenait une récompense ; Tarafa l’a portée et a été tué. | Amr ibn Hind a écrit pour Tarafa une lettre à son gouverneur d’Al-Bahreïn en lui laissant croire qu’elle contenait une récompense ; Tarafa est parti avec elle et a été tué. | fidélité | « كتب لطرفة إلى عامله … كتاباً » = a écrit (non « a remis ») ; « فمضى به » |
| `T body.01.p` | Peut-être vous souvenez-vous de cet hémistiche depuis l’école, et du nom de son auteur | Si vous avez étudié la poésie arabe à l’école, vous vous souvenez peut-être de cet hémistiche, et du nom de son auteur | localisation | rulings ph-4 §10 (« قد تذكره من أيام المدرسة ») |
| `T body.05.p` | sa Mu’allaqa est le long poème sur la foi duquel les critiques anciens l’ont placé au premier rang | c’est pour sa Mu’allaqa, son long poème, que les critiques anciens l’ont distingué | fidélité | « قدّمه بها النقاد » = l’ont mis en avant ; « au premier rang » renforce le degré |
| `T body.05.p` | (mort en 1093 H) | (mort en 1093 de l’hégire) | typo | rulings ph-4 §10 : pas d’abréviation H |
| `T body.05.p` | (mort en 276 H) | (mort en 276 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.08.p` | mais est d’Adi ibn Zayd Al-Ibadi | mais qu’il est d’Adi ibn Zayd Al-Ibadi | langue | parallélisme de la complétive après « selon qui » |
| `T body.09.p` | Et [Ibn Qutayba](https://shamela.ws/book/23785/179) rapporte | [Ibn Qutayba](https://shamela.ws/book/23785/179) rapporte aussi | naturel | « Et » initial calqué ; deux phrases de suite ouvertes sur Ibn Qutayba |
| `T body.12.p` | Trois passages portent ce lien : | Ce lien apparaît dans trois passages : | naturel | calque « تحمل هذه الصلة » |
| `T body.14.li` | Puis Tarafa fit route jusqu’à ce qu’il arrive chez le gouverneur | Puis Tarafa fit route jusqu’au gouverneur | langue | concordance passé simple / subjonctif présent |
| `T body.15.li` | sur l’une de ses terres appartenant aux Banu Qays ibn Tha’laba | sur une terre de Hajar appartenant aux Banu Qays ibn Tha’laba | fidélité | « ses » ambigu (Tarafa ?) ; « بأرض منها » = une terre de Hajar (cf. fm.faq.3.a) |
| `T body.15.li` | Et « aujourd’hui » désigne ici le temps du narrateur, non le nôtre. | « Aujourd’hui » désigne ici l’époque du transmetteur, non la nôtre. | terminologie | الراوي = transmetteur (body.09, body.24) ; « Et » initial |
| `T body.20.p` | Il a fait la satire du roi, et celle-ci est parvenue au roi. | Il a composé une satire contre le roi, qui en a eu connaissance. | naturel | répétition « roi » ; « هجا الملك فبلغه الهجاء » |
| `T body.21.p` | a proposé qu’ils regardent ce que disaient les lettres | a proposé qu’ils examinent les lettres | naturel | « ينظرا في الكتابين » |
| `T body.22.p` | Il a refusé : « Par Dieu, je ne le ferai jamais. » Tarafa a donc été emprisonné | Tarafa a refusé : « Par Dieu, je ne le ferai jamais. » Il a donc été emprisonné | langue | « Il » renvoyait au gouverneur, dernier sujet ; « فأبى » = Tarafa |
| `T body.23.p` | Nous ne tranchons pas entre elles. | Nous ne tranchons pas entre ces versions. | langue | « elles » sans antécédent féminin (« Les noms ») |
| `T body.24.p` | C’est pourquoi mieux vaut lire cette histoire comme un récit que transmettent les rapporteurs. | C’est pourquoi il vaut mieux lire cette histoire comme un récit rapporté par les transmetteurs. | terminologie | الرواة = transmetteurs (comme body.09) ; « mieux vaut » en tête après « C’est pourquoi » |
| `T body.25.p` | C’est comme s’il se décrivait lui-même lorsqu’il a dit : | On croirait qu’il se décrivait lui-même lorsqu’il a dit : | naturel | « وكأنه كان يصف نفسه » |
| `T body.26.quote` | des biens de l’avare acharné.* | des biens de l’avare endurci.* | fidélité | « الفاحش المتشدد » = l’avare qui serre son bien ; « acharné » (= tenace, féroce) dévie |
| `T body.29.p` | Le visiteur lit « Al-Bahreïn » dans les récits sur Tarafa et pense | Le visiteur qui lit « Al-Bahreïn » dans les récits sur Tarafa pense | naturel | juxtaposition calquée sur « يقرأ … فيظن » |
| `T body.31.p` | celui qui l’a développée et fortifiée | celui qui l’a bâtie et fortifiée | fidélité | « عمّرها » : « développée » est anachronique |
| `T body.35.quote` | que le marin tantôt laisse dériver, tantôt remet sur sa route | que le marin tantôt fait dévier, tantôt remet sur sa route | fidélité | « يجور بها الملاح » : le marin les écarte de la route (actif), il ne les laisse pas dériver |
| `T body.36.p` | explique « adawli » par plusieurs avis : selon l’un, | donne plusieurs explications du mot « adawli » : selon l’une, | naturel | « expliquer par plusieurs avis » : calque de « بأقوال » |
| `T body.36.p` | selon un autre, ils sont | selon une autre, ils sont | langue | accord avec « explications » |
| `T body.47.p` | Et si l’aspect culturel | Si l’aspect culturel | naturel | « Et » initial calqué |
| `T body.54.li` | mentionne un marin des gens de Hajar, et l’un de ses vers sur le navire, qu’il a été le premier à composer, a été repris par les poètes venus après lui. | mentionne un marin originaire de Hajar, et l’un de ses vers sur le navire porte une image qu’il a trouvée le premier et que les poètes venus après lui ont reprise. | fidélité | « سبق إليه » = il a eu le premier l’image (cf. body.37), non « le premier à composer » le vers |
| `T body.56.p` | un nom ancien de cette contrée même. | un nom ancien de cette contrée. | fidélité | « même » ajoute une insistance absente (« لهذه الناحية ») |
| `T body.60.ol` | (mort en 1093 H) | (mort en 1093 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.61.ol` | (mort en 276 H) | (mort en 276 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.63.ol` | (mort en 328 H) | (mort en 328 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.70.ol` | (mort en 626 H) | (mort en 626 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.75.ol` | (mort en 1408 H) | (mort en 1408 de l’hégire) | typo | rulings ph-4 §10 |
| `T body.77.ol` | <span lang="ar" dir="rtl">شرح القصائد السبع الطوال الجاهليات</span> | <span lang="ar" dir="rtl">أرى الموت يعتام الكرام</span> | fidélité | le span portait le titre de l’ouvrage au lieu de l’incipit cité « أرى الموت يعتام الكرام » (l’arabe de la clé) |
| `T body.80.ol` | le sens du mot Al-Ahsa dans la langue | le sens lexical du mot Al-Ahsa | naturel | « لغةً » |
| `Q body.55.ol` | Year’s | Year's | typo | titre anglais : apostrophe d’origine restaurée après normalisation (rulings ph-4 §3, §8) |
| `Q body.56.ol` | Arabia : The | Arabia: The | typo | titre anglais : deux-points sans espace insécable (rulings ph-4 §8) |

`Q` = qaisariyah-souq, `T` = tarafa-ibn-al-abd. Les remplacements hégiriens appliquent rulings ph-4 §7/§10 (`en 1238 de l’hégire (1822)`, sans « / » ni « H »).

## 2. Traductions des vers et citations arabes

| clé | vers | rendu (après revue) | jugement |
|---|---|---|---|
| tarafa `body.01.p` | لخولة أطلال ببرقة ثهمد | *Les vestiges du campement de Khawla, à Burqat Thahmad* | Conservé. « du campement » explicite le sens de أطلال (traces d’un campement abandonné) ; acceptable, mais c’est une glose : si le chef de projet veut la lettre stricte, « *À Khawla sont des vestiges, à Burqat Thahmad* » ou « *Khawla a laissé des vestiges à Burqat Thahmad* ». Doute léger. |
| tarafa `body.07.quote` | وظلم ذوي القربى… الحسام المهند | *Pour l’homme, l’injustice de ses proches est plus cuisante que le coup du sabre indien.* | Fidèle (مضاضة = brûlure, douleur cuisante ; المهنّد = lame d’acier indien). Conservé. |
| tarafa `body.26.quote` | أرى الموت يعتام الكرام ويصطفي / عقيلة مال الفاحش المتشدد | *… et se réserver le plus précieux des biens de l’avare endurci.* | **Modifié** : « acharné » → « endurci ». الفاحش = l’avare à l’excès (glose d’Ibn Al-Anbari), المتشدد = qui serre son bien. « acharné » dit l’obstination féroce, pas la ladrerie. |
| tarafa `body.35.quote` v. 1 | كأن حدوج المالكية غدوة / خلايا سفين بالنواصف من دد | *Au matin, les litières de la Malikite semblaient de grands navires dans les larges vallées de Dad,* | Fidèle (خلايا = grands navires ; النواصف = élargissements des vallées). Conservé. |
| v. 2 | عدولية أو من سفين ابن يامن / يجور بها الملاح طوراً ويهتدي | *… que le marin tantôt fait dévier, tantôt remet sur sa route ;* | **Modifié** : « laisse dériver » → « fait dévier » (يجور بها : le marin les écarte de la route, action volontaire ; doute léger sur la nuance exacte, mais aucune lecture ne donne une dérive passive). |
| v. 3 | يشق حباب الماء حيزومها بها / كما قسم الترب المفايل باليد | *leur proue fend les rides de l’eau comme le joueur de fiyal partage de la main le tas de terre.* | Conservé. « le tas » vient de la description du jeu du fiyal (terre amassée où l’on cache un objet) ; il n’est pas dans le vers. Doute léger : « partage de la main la terre » serait plus littéral. حيزوم = poitrail, ici « proue » (lecture reçue). |
| tarafa `body.27.p` | يعتام | « *ya’tam* » ; « il choisit » | Conforme au commentaire cité. |
| tarafa `body.31.p` | حِسي | *hisy* | Conforme (forme de sample-1). |
| tarafa `body.77.ol` | أرى الموت يعتام الكرام | span corrigé | **Erreur corrigée** : le span contenait « شرح القصائد السبع الطوال الجاهليات » (titre de l’ouvrage, présent dans la même clé arabe, d’où le passage du contrôle du traducteur). Mon contrôle ajoute une vérification explicite de cet incipit. |

Les 12 lignes de vers et les 14 spans sont identiques octet par octet à la source (script, test de rupture fait).

## 3. Noms propres classiques (règle du glossaire ou forme française établie)

| arabe | forme | statut | confiance |
|---|---|---|---|
| ياقوت الحموي | Yaqut Al-Hamawi | glossaire `p3-yaqut-al-hamawi` | مرجّح |
| عبد القيس | Abd al-Qais | glossaire `banu-abd-al-qais` (casse `al-` interne au glossaire, à harmoniser par le chef de projet) | مرجّح |
| البحرين (historique) | Al-Bahreïn + glose à la 1re occurrence du corps | glossaire `bahrain` | مؤكد |
| القطيف / المشقر / جواثا / العقير | Al-Qatif / Al-Mushaqar / Jawatha / Al-Uqair | glossaire + `title_fr` publiés | مؤكد / مرجّح |
| البصرة / عُمان / الشام | Bassora / Oman / la Syrie | exonymes établis (rulings §10) | مؤكد / مؤكد / مرجّح (« la Syrie » au sens historique de *Bilad al-Sham*) |
| ابن قتيبة | Ibn Qutayba | forme savante française | مؤكد |
| امرؤ القيس | Imru’ Al-Qays | règle du glossaire (forme savante : Imru’ al-Qays) | مؤكد |
| لبيد | Labid | forme française usuelle | مؤكد |
| طرفة بن العبد | Tarafa ibn Al-Abd | règle du glossaire (ibn pour l’époque classique, comme Ibn Qutayba) ; à inscrire au glossaire | مرجّح |
| عمرو بن هند / الحيرة | Amr ibn Hind / Al-Hira | règle du glossaire (savant : ‘Amr ibn Hind, al-Hira) | مرجّح |
| المتلمس | Al-Mutalammis | règle | مرجّح |
| ابن سلام الجمحي | Ibn Sallam Al-Jumahi | règle | مرجّح |
| ابن الأنباري / البغدادي / الأزهري / المقريزي | Ibn Al-Anbari / Al-Baghdadi / Al-Azhari / Al-Maqrizi | règle | مرجّح |
| أبو عبيدة / أبو جعفر | Abu Ubayda / Abu Ja’far | règle | مرجّح |
| عدي بن زيد العبادي | Adi ibn Zayd Al-Ibadi | règle | مرجّح |
| الطرمّاح | Al-Tirimmah | règle | مرجّح |
| جواد علي | Jawad Ali | règle | مرجّح |
| بكر بن وائل / بنو قيس بن ثعلبة / تميم | Bakr ibn Wa’il / Banu Qays ibn Tha’laba / Tamim | règle | مرجّح |
| ربيعة بن الحارث العبدي / الربيع بن حوثرة / المعلّى بن حنش العبدي | Rabi’a ibn Al-Harith Al-Abdi / Al-Rabi’ ibn Hawthara / Al-Mu’alla ibn Hanash Al-Abdi | règle ; vocalisation non vérifiée dans une édition | غير مؤكد |
| الآرة / الزارة / السابور / بينونة / الغابة / الخط / الصفا / دارين | Al-Ara / Al-Zara / Al-Sabur / Baynuna / Al-Ghaba / Al-Khatt / Al-Safa / Darin | règle | غير مؤكد (Ara, Zara, Sabur) ; مرجّح (autres) |
| خولة / برقة ثهمد / دد / ابن يامن / عدولى / أوال | Khawla / Burqat Thahmad / Dad / Ibn Yamin / Adawla / Awal | règle | غير مؤكد |
| المعلقة | la Mu’allaqa (pl. Mu’allaqat) | forme française courante (« les Mu’allaqât ») sans diacritiques | مرجّح |
| بلجريف / زويمر / تشيزمان | W. G. Palgrave / S. M. Zwemer / R. E. Cheesman | graphie originale | مؤكد |
| القيصرية | le souk Al-Qaisariyah | glossaire `qaisariyah` + `title_fr` | مرجّح |
| المدرسة الأميرية / مسجد جواثا / قصر إبراهيم / بيت البيعة | école Amiriah / mosquée Jawatha / Qasr Ibrahim, ou fort Ibrahim / Bayt Al-Bay’ah (la Maison d’Allégeance) | glossaire + `title_fr` | مرجّح / مؤكد |
| هيئة تطوير الأحساء / هيئة التراث / أمانة الأحساء / محافظة الأحساء | l’Autorité de développement d’Al-Ahsa / la Commission du patrimoine / la municipalité d’Al-Ahsa / le gouvernorat d’Al-Ahsa | glossaire | غير مؤكد / غير مؤكد / مرجّح / مرجّح |

Aucune forme inventée relevée. Le texte est cohérent avec la page publiée du souk (`title_fr` « Souk Al-Qaisariyah », « quartier Al-Rifaa », Al-Hofuf, bisht glosé « manteau d’apparat traditionnel ») ; la page dit « plus de deux siècles », l’article « plus de 200 ans » : même fait.

**Recommandations au glossaire** : inscrire Tarafa ibn Al-Abd, Amr ibn Hind, Al-Hira, Al-Mutalammis, Ibn Qutayba, Ibn Al-Anbari, Hajar (ville et région historique), la Mu’allaqa ; trancher la casse `Abd al-Qais` / `Al-` ; inscrire « mer de l’Inde » ou la forme française établie « mer des Indes » (voir § 5).

## 4. Problèmes de source (non corrigés)

1. `qaisariyah::body.30.p` « الأرز الأحسائي الأحمر » : rendu « le riz Hasawi rouge » (rulings §10) ; la glose du glossaire (« riz local cultivé à Al-Ahsa ») et la couleur « rouge » restent à trancher par le propriétaire (le glossaire note que la couleur viendrait de la cuisson). **Confirmé.**
2. `qaisariyah::body.29.p` « البشوت والعبايات الأحسائية » → `d’Al-Ahsa` : correct (adjectif, pas l’exception « bisht Hasawi »). **Confirmé, pas un défaut.**
3. `tarafa::body.83.ol` : libellés ص132/135/138 contre cibles /130, /133, /136 : écart pagination imprimée / numérotation Shamela, cibles inchangées. **Confirmé.**
4. **Ajouté** — `tarafa::body.14.li`, `body.32.p`, `fm.faq.0.a` « قدم على العامل وهو بهجر » : le pronom « وهو » peut renvoyer à Tarafa ou au gouverneur. La traduction (après l’anglais) le rapporte au gouverneur, ce que confirme la rédaction de `body.22.p` (« قدم على العامل بهجر »). Pas de changement ; ambiguïté signalée.
5. **Ajouté** — `tarafa::body.05.p` « شاعر جاهلي، أي من شعراء ما قبل الإسلام » : la glose arabe devient tautologique en français (« préislamique, c’est-à-dire d’avant l’islam »). Conservée par fidélité ; le chef de projet peut autoriser sa suppression.

## 5. Doutes non résolus (décision demandée)

1. **« mer de l’Inde »** (`tarafa::fm.faq.1.a`, `body.29.p`) pour « بحر الهند » : la forme française établie est « mer des Indes ». Je ne l’ai **pas** changée parce que le lot blog-d (`asfar-lake-history::body.24.p`) cite la même phrase de Yaqut avec « mer de l’Inde » ; changer un seul lot créerait deux formes. Recommandation : « mer des Indes » dans les deux lots.
2. **Spans hors vers** (`body.01.p`, `body.27.p`, `body.31.p`, `body.77.ol`) : décision d’intégration déjà réservée par rulings §2/§8 ; conservés.
3. **« la sahifa d’Al-Mutalammis »** (`body.19.p`, `body.76.ol`) et h2 « la lettre d’Al-Mutalammis » : deux désignations du même récit dans la page ; acceptable (la source nomme et explique le terme), à unifier si le chef de projet préfère « la lettre d’Al-Mutalammis » partout.
4. Vers `body.01.p` (« du campement ») et `body.35.quote` v. 3 (« le tas ») : gloses légères dans la traduction, voir § 2.
5. Textes de liens vers les articles non encore traduits (« Une journée à Al-Ahsa », etc.) : provisoires, à aligner à l’intégration (rulings §9).

## 6. Typographie et contrôles

- `normalizeFr` appliqué à toutes les valeurs de `fr.rev.json` ; `lintFr` avec les spans `lang="ar"` masqués : **0 erreur, 0 avertissement** (188 champs). Ponctuation d’origine ensuite restaurée dans les deux titres anglais (`Year's`, `Arabia: The`) : ce sont les deux seuls écarts attendus d’un `lint` non masqué (TYPO), avec les 7 `AR` des spans.
- Script de vérification (hors dépôt) : même jeu et même ordre de clés que `fr.json` (188) ; aucune lettre arabe hors spans et cibles de liens ; 14 spans dont le contenu figure dans la source de la même clé, lignes de vers identiques et dans l’ordre ; cibles `](...)` identiques à `ar.json`, clé par clé ; nombre de `**` et préfixes Markdown identiques ; aucune ligne vide dans une valeur ; aucun Markdown dans la FAQ ; aucune U+2014, aucune U+202F ; aucune forme hégirienne « / » ou « H ». Test de rupture en mémoire (lettre de vers, cible de lien, mot arabe hors span, tiret long, clé supprimée, ancien span de `body.77.ol`) : les six défauts sont détectés.
- SEO : qaisariyah `seoTitle` 57, `seoDescription` 143 ; tarafa `seoTitle` 58, `seoDescription` 152 (points de code). Aucun fait absent de l’article ; les omissions (« son retour » ; Yaqut et « le poète de la Mu’allaqa ») sont couvertes par le corps (rulings ph-3 §7).
- Vendredi (Al-Qaisariyah) : l’article ne propose aucune visite le matin ; aucun avertissement requis (constat du traducteur confirmé).

## 7. Notes après revue (/10)

| critère | qaisariyah-souq | tarafa-ibn-al-abd |
|---|---|---|
| Exactitude et fidélité | 9,5 | 9 |
| Naturel et fluidité | 9 | 8,5 |
| Terminologie et cohérence | 9 | 8,5 |
| Adéquation culturelle et style touristique | 9 | 9 |
| Langue et typographie | 9,5 | 9,5 |
| Complétude de la localisation | 9,5 | 9 |

**Ce qui empêche 9 ou plus** : tarafa, naturel 8,5 : la prose suit encore de près la syntaxe des citations classiques (incises « selon », chaînes de compléments), choix défendable pour un texte de sources, mais lourd par endroits ; terminologie 8,5 : une vingtaine de noms classiques en مرجّح/غير مؤكد hors glossaire, la casse `Abd al-Qais`, « mer de l’Inde » et le doublet *sahifa*/lettre attendent une décision. Qaisariyah : rien de bloquant ; il reste la glose du *sadu* imposée par le glossaire (« le tissage sadu (tissage bédouin traditionnel) », répétition de « tissage ») à revoir dans le glossaire.
