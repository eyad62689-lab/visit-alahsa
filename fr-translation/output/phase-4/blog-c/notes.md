# blog-c — notes du traducteur (ar → fr)

Articles : `qaisariyah-souq` (85 clés + `fm.seoTitle` + `fm.seoDescription` = 87) · `tarafa-ibn-al-abd` (100 clés + `fm.seoDescription` = 101). Total `fr.json` : 188 clés, même ordre que `ar.json` (les clés SEO ajoutées suivent `fm.title` / `fm.description`).

## Vérifications faites
- Script node (hors dépôt) : jeu et ordre des clés identiques à `ar.json` (hors 3 clés SEO autorisées) ; cibles `](...)` identiques octet par octet, dans le même ordre, clé par clé ; nombre de `**` et préfixes Markdown (`## `, `- `, `N. `, `> `) identiques ; aucune ligne vide dans une valeur ; aucun Markdown dans `fm.faq.*` ; pas de U+2014 ni U+202F.
- Aucun caractère arabe hors `<span lang="ar" dir="rtl">…</span>` (cibles de liens exclues) ; 14 spans, contenu de chacun présent tel quel dans la source ; les 12 lignes de vers des trois `quote` identiques octet par octet à la source et dans l’ordre. Test de rupture fait en mémoire (une lettre de vers, un lien, un mot arabe hors span) : les trois défauts sont détectés.
- Typographie : `normalizeFr` appliqué à `fr.json` (133 champs normalisés), puis `lintFr` : **0 erreur, 0 avertissement**, contenu des spans masqué. Sans masquage, `lintFr` signale exactement 7 erreurs `AR`, une par champ portant un span autorisé (`body.01.p`, `07.quote`, `26.quote`, `27.p`, `31.p`, `35.quote`, `77.ol` de tarafa) : c’est attendu (règle §2), à traiter par le garde C88(a) qui accepte `lang="ar"`.
- Invocation de l’outil : `node tools/fr-typo.mjs fix <lot>` parcourt les sous-dossiers d’un lot et écrit `final.json` dans chacun ; avec `phase-4` il aurait réécrit les dossiers des autres lots. J’ai donc appelé les fonctions exportées `normalizeFr`/`lintFr` sur `blog-c/fr.json` seul (aucun `final.json` écrit).

## Longueurs SEO (points de code)
| article | title | seoTitle | description | seoDescription |
|---|---|---|---|---|
| qaisariyah-souq | 84 | 57 (ajouté) | 212 | 143 (ajouté) |
| tarafa-ibn-al-abd | 114 | 58 (clé source) | 207 | 152 (ajouté) |
- qaisariyah `seoTitle` : « Al-Ahsa » retiré (reste dans titre, description, corps). `seoDescription` : extraits de la description, sans information nouvelle.
- tarafa `seoTitle` : l’arabe porte « ما ترويه كتب التراث عن شاعر المعلقة » ; « le poète de la Mu’allaqa » retiré pour tenir sous 60 (présent dans `fm.title` et le corps). `seoDescription` : le segment « le sens de Hajar et d’Al-Bahreïn chez Yaqut Al-Hamawi » retiré (sur le précédent de l’anglais) ; il reste dans le corps et la FAQ.

## Choix imposés par les règles, et écarts à signaler
1. **Arabe dans `tarafa::body.01.p`** : `constraints.md` demandait une translittération en italique. J’ai suivi `rulings.md` §2 de phase 4 et la consigne du chef de projet : l’hémistiche reste en arabe dans un span, suivi d’une traduction fidèle en italique. **Décision d’intégration à confirmer.**
2. **Spans hors vers** (même règle §2, mots arabes cités) : « يعتام » (`body.27.p`, avec la translittération *ya’tam*), « حِسي » (`body.31.p`, mot vocalisé, avec *hisy* comme dans `sample-1`) et l’incipit « أرى الموت يعتام الكرام » (`body.77.ol`, avec sa traduction). On peut les remplacer par la seule translittération si le chef de projet le préfère.
3. **Vers** : mise en forme en/de/tr, soit lignes arabes, puis `>`, puis une ligne italique par vers séparée par `>`. Traductions sans rime, sans ajout.
4. **Dates hégiriennes** : la forme `1238 de l’hégire / 1822` est employée à la première occurrence de chaque champ, puis `H` (`(mort en 1093 H)`). C’est le format barre oblique de phase 4 §6 combiné à STYLE §8.14 (hégire en toutes lettres à la première occurrence). Le précédent de phase 3 et du glossaire (`hijra`) utilise des parenthèses ; à harmoniser si le chef de projet le souhaite. « ت » est rendu par « mort en ».
5. **Guillemets imbriqués** : `lintFr` rejette « “ ” » comme erreur QUOTE, alors que STYLE §4 les prescrit. Dans `tarafa::body.17.p`, les guillemets internes de « … باسم "هجر" » sont supprimés (« autrefois connu sous le nom de Hajar »). Dans `body.25.p`, « فيقال له ابن العشرين » est rendu sans guillemets internes (« d’où son surnom, l’homme de vingt ans »). Contradiction outil/STYLE à trancher.
6. **Gloses imposées par le glossaire** (première occurrence dans le corps) : `bisht` (manteaux d’apparat traditionnels), `sadu`, `riz Hasawi` (riz local cultivé à Al-Ahsa), `lomi` (citron vert séché ; la glose porte le « المجفف » de la source), `Qasr Ibrahim, ou fort Ibrahim`, `Bayt Al-Bay’ah (la Maison d’Allégeance)`, `Al-Bahreïn (la région historique de la côte orientale, et non l’actuel royaume de Bahreïn)` dans `tarafa::body.02.p`. Ces gloses viennent du glossaire, pas de la source arabe.
7. **Genre** : « le souk Al-Qaisariyah » est au masculin. « Al-Qaisariyah » employé seul, comme القيصرية dans l’arabe, est au féminin (« Al-Qaisariyah a été rénovée »).
8. **« قد تذكره من أيام المدرسة »** (`tarafa::body.01.p`) s’adresse à un lecteur arabophone. Rendu fidèlement (« Peut-être vous souvenez-vous de cet hémistiche depuis l’école ») alors que l’anglais l’adapte (« many Arabic speakers remember »). L’arabe prévaut. **Point de localisation à arbitrer.**
9. **Liens vers des articles non encore traduits** (lots blog-a/blog-b, et `/خريطة/`) : textes provisoires « Une journée à Al-Ahsa », « 48 heures à Al-Ahsa », « Que rapporter d’Al-Ahsa », « l’artisanat traditionnel d’Al-Ahsa », « carte des sites ». À aligner sur les titres français définitifs à l’intégration (STYLE §9.13).
10. **Anglais consulté** (l’arabe était ambigu ou je voulais vérifier la cohérence) : « وهو بهجر » (gouverneur à Hajar), « غلمان الحيرة », « حدوج », « المفايل » (jeu du fiyal), forme « kabank » de « كبنك ». Aucun conflit de fond ar/en relevé.

## Titres non français conservés (C88(b) : à ajouter à `FR_NAMES` s’ils figurent en bloc dans l’anglais)
- « Narrative of a Year’s Journey through Central and Eastern Arabia (1862-63) » : `fr-typo` change l’apostrophe ASCII en ’, ce qui diffère donc de l’anglais à l’octet près.
- « Arabia : The Cradle of Islam » : `fr-typo` insère U+00A0 avant « : » à l’intérieur du titre anglais. Faut-il protéger ce titre ?
- « In Unknown Arabia » ; « The Encyclopaedia of Islam » (sources + parenthèse de `body.33.p`, comme dans l’arabe) ; « Patronato de la Alhambra y Generalife » (corps et lien) ; « Fleming H. Revell » ; « E. J. Brill » ; « Internet Archive » ; « Al-Maktaba Al-Shamela » ; « Keysareeyah » ; « Ḳaysāriyya » ; « Iran–Kha » ; « 42 COM 8B.16 ».

## Tenue du vendredi (Al-Qaisariyah)
L’article ne propose **aucune visite le matin**. `body.41.li` conseille de vérifier les horaires, « surtout le vendredi », et `body.42.li` place le souk en soirée. Aucun avertissement n’est requis et je n’en ai pas ajouté.

## Problèmes possibles dans la source (non corrigés)
1. `qaisariyah::body.30.p` « الأرز الأحسائي الأحمر » : le glossaire (`hasawi-rice`) écarte « riz rouge », la couleur brun rougeâtre venant de la cuisson selon `dishes.ts`. La source (SPA) dit « rouge » : traduit « le riz Hasawi rouge ». Le terme « الأحسائي » est rendu par `Hasawi` parce que l’entrée du glossaire et la TM associent « الأرز الأحسائي » à « riz Hasawi ». À trancher.
2. `qaisariyah::body.29.p` « البشوت والعبايات الأحسائية » → « bishts et abayas d’Al-Ahsa ». « الأحسائية » est un adjectif, d’où `d’Al-Ahsa` ; ce n’est pas l’exception « bisht Hasawi ».
3. `tarafa::body.83.ol` : les libellés ص132/135/138 renvoient aux pages Shamela /130, /133, /136. C’est probablement l’écart entre numérotation imprimée et numérotation en ligne, pas une erreur. Cibles conservées.

## Demandes de glossaire (formes utilisées à titre provisoire)
Règle appliquée aux noms classiques : la forme savante française quand elle est établie et sûre (exonymes), sinon la règle du glossaire (`Al-` en capitale, ’ pour ‘ayn/hamza, sans signes diacritiques). Je n’ai pas reproduit la convention savante française `al-` en minuscule ni les accents circonflexes, parce que le glossaire impose `Yaqut Al-Hamawi`. Exception : `Abd al-Qais`, repris tel quel de l’entrée `banu-abd-al-qais`. Cette incohérence de casse est interne au glossaire.

**Lieux et noms communs**
| arabe | fr utilisé | confiance |
|---|---|---|
| إيكوموس | l’ICOMOS | مؤكد |
| لجنة التراث العالمي | le Comité du patrimoine mondial | مؤكد |
| دائرة المعارف الإسلامية | l’Encyclopédie de l’Islam | مؤكد |
| منظمة المدن العربية | l’Organisation des villes arabes | مرجّح |
| جائزة التراث المعماري | le prix du Patrimoine architectural | غير مؤكد |
| محافظة الأحساء | le gouvernorat d’Al-Ahsa (composé à partir de `governorate`) | مرجّح |
| صحيفة الجزيرة | le journal saoudien Al-Jazirah (modèle de `le journal Al-Madina`) | مرجّح |
| المنامة / الدوحة | Manama / Doha | مؤكد |
| القاهرة / فاس / غرناطة | Le Caire / Fès / Grenade | مؤكد |
| قصر الحمراء | l’Alhambra | مؤكد |
| البصرة | Bassora | مؤكد |
| عُمان | Oman | مؤكد |
| الشام | la Syrie (sens historique) | مرجّح |
| بحر الهند | la mer de l’Inde (dans une citation) | مرجّح |
| المكتبة الشاملة | Al-Maktaba Al-Shamela | مرجّح |
| قيصرية (nom commun) | qaisariyah, pluriel qaisariyahs | مرجّح |
| الكبنك | « kabank » (forme de l’anglais, vocalisation non vérifiée) | غير مؤكد |
| القفة | « quffa » (un panier fait de tiges de palme) | مرجّح |
| النحاسيات | la dinanderie | مرجّح |
| العطارة | des échoppes d’herboristerie | مرجّح |
| العبايات | abayas | مرجّح |
| دبس الرمان | la mélasse de grenade (≠ `dibs-syrup`) | مؤكد |
| مكتبة التعاون الثقافي | la librairie Al-Ta’awun Al-Thaqafi | مرجّح |
| المعلقة / المعلقات | la Mu’allaqa / Mu’allaqat | مرجّح |
| صحيفة المتلمس | la « sahifa d’Al-Mutalammis » ; titre h2 : « la lettre d’Al-Mutalammis » | مرجّح |
| قصبة | « la qasaba de Hajar » (c’est-à-dire sa ville principale). Partout ailleurs, قصبة = « ville principale » et قاعدة = « chef-lieu » : la source distingue les deux mots | مرجّح |
| كتب التراث | les ouvrages classiques | مرجّح |
| الأخباريون / أهل الأخبار | les chroniqueurs | مرجّح |
| الرواة | les transmetteurs / les rapporteurs | مرجّح |
| ينادم | être le commensal de | مرجّح |
| مهرجان طرفة بن العبد | le Festival Tarafa ibn Al-Abd (modèle de `bisht-festival`) | مرجّح |

**Personnes et tribus**
| arabe | fr utilisé | confiance |
|---|---|---|
| بلجريف | W. G. Palgrave | مؤكد |
| زويمر | S. M. Zwemer | مؤكد |
| تشيزمان | R. E. Cheesman | مؤكد |
| المقريزي | Al-Maqrizi | مرجّح |
| عبدالله بن عبدالرحمن الملا | Abdullah bin Abdulrahman Al-Mulla | مرجّح |
| طرفة بن العبد | Tarafa ibn Al-Abd (forme savante : Tarafa ibn al-‘Abd) | مرجّح |
| عمرو بن هند | Amr ibn Hind | مرجّح |
| الحيرة | Al-Hira | مرجّح |
| المتلمس | Al-Mutalammis | مرجّح |
| ابن سلام الجمحي | Ibn Sallam Al-Jumahi | مرجّح |
| ابن قتيبة | Ibn Qutayba (forme savante française ; l’anglais écrit Qutaybah) | مؤكد |
| ابن الأنباري | Ibn Al-Anbari | مرجّح |
| البغدادي | Al-Baghdadi | مرجّح |
| ياقوت الحموي | Yaqut Al-Hamawi (glossaire) | مرجّح |
| أبو جعفر | Abu Ja’far | مرجّح |
| عدي بن زيد العبادي | Adi ibn Zayd Al-Ibadi | مرجّح |
| لبيد | Labid | مرجّح |
| امرؤ القيس | Imru’ Al-Qays | مرجّح |
| أبو عبيدة | Abu Ubayda | مرجّح |
| الطرمّاح | Al-Tirimmah | مرجّح |
| جواد علي | Jawad Ali | مرجّح |
| الأزهري | Al-Azhari | مرجّح |
| بكر بن وائل | (les) Bakr ibn Wa’il | مرجّح |
| بنو قيس بن ثعلبة | les Banu Qays ibn Tha’laba | مرجّح |
| تميم | Tamim | مرجّح |
| عبد القيس | Abd al-Qais (entrée `banu-abd-al-qais`) | مرجّح |
| ربيعة بن الحارث العبدي | Rabi’a ibn Al-Harith Al-Abdi | غير مؤكد |
| الربيع بن حوثرة | Al-Rabi’ ibn Hawthara | غير مؤكد |
| المعلّى بن حنش العبدي | Al-Mu’alla ibn Hanash Al-Abdi | غير مؤكد |

- **Généalogie** : Sufyan, Sa’d, Malik, Dubay’a, Qays ibn Tha’laba ; la mère, Warda. Confiance : مرجّح.
- **Lieux cités par Yaqut** : Al-Khatt, Al-Qatif (glossaire), Al-Ara, Baynuna, Al-Zara, Jawatha, Al-Sabur, Darin, Al-Ghaba, Al-Safa, Al-Mushaqar (glossaire). Confiance : مرجّح, sauf Al-Ara, Al-Zara et Al-Sabur : غير مؤكد.
- **Noms tirés des vers** : Khawla, Burqat Thahmad, Dad, la Malikite, Adawla (adjectif adawli), Awal, Ibn Yamin, fiyal. Confiance : غير مؤكد.

**Titres arabes traduits, avec « (en arabe) » selon §3**
- « Les Classes des maîtres poètes » (طبقات فحول الشعراء)
- « Le Trésor de la littérature » (خزانة الأدب)
- « La Poésie et les poètes » (الشعر والشعراء)
- « Commentaire des sept longues odes préislamiques » (شرح القصائد السبع الطوال الجاهليات)
- « Le Dictionnaire des pays » (معجم البلدان)
- « Histoire détaillée des Arabes avant l’islam » (المفصل في تاريخ العرب قبل الإسلام)

Toutes ces traductions de titres sont de confiance مرجّح. Dans le corps et la FAQ, « معجم البلدان » et « خزانة الأدب » prennent la même forme française, entre guillemets.
