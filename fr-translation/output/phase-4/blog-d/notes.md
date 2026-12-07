# blog-d — notes du traducteur (ar → fr)

Source : `ar.json` (165 clés). `fr.json` : 168 clés, mêmes clés dans le même ordre, plus trois clés SEO autorisées (rulings §5), insérées après `fm.description` :
- `ahsa-irrigation-project::fm.seoTitle` (59) : titre complet 85 points de code (> 60).
- `ahsa-irrigation-project::fm.seoDescription` (156) : description complète 232 (> 160). Raccourcie sans information nouvelle (omet « inondait » et le renvoi au lac Al-Asfar, présents dans le titre, la description et le corps).
- `asfar-lake-history::fm.seoTitle` (53) : titre complet 63 (> 60).
- `asfar-lake-history::fm.seoDescription` existe déjà dans l’arabe : traduite et raccourcie (153). Description complète 271.

Liens : cibles `](...)` recopiées octet pour octet depuis l’arabe par script (chemins internes arabes inchangés) ; parité des liens, du gras `**` et des préfixes Markdown vérifiée par script. Chiffres : chaque nombre de l’arabe retrouvé dans le français (vérification par script), sauf l’exception expliquée en (c).

Typographie : `tools/fr-typo.mjs` en ligne de commande n’accepte qu’un nom de lot de premier niveau (`output/<lot>/<page>/`) et ne peut pas viser `phase-4/blog-d` (fichiers à plat). J’ai donc appliqué ses fonctions exportées `normalizeFr` (à `fr.json` lui-même, en place) puis `lintFr` sur les 168 valeurs : **0 erreur, 0 avertissement**. Aucun `final.json` n’a été écrit.

## (أ) Consultation de l’anglais
- `body.08.p` et la liste de sources (`body.46.ol`) : « هانس بار » ← `Hans Bahr`, graphie de l’article anglais (le rendu arabe est ambigu : Bahr, Baer, Bär).
- `asfar body.12.p`, `body.53.ol` : « آل عبدالقادر » ← `Al Abdulqadir`, alignement sur l’anglais.
- `asfar body.16.p` : « two miles square » gardé en anglais, comme dans l’arabe.
- Le reste a été traduit directement depuis l’arabe.

## (ب) Conflits arabe/anglais (l’arabe l’emporte)
- « المؤسسة العامة للري » : l’anglais dit `Irrigation Organization` ; la traduction suit l’arabe : `Organisation générale de l’irrigation`.
- `asfar body.37.p` : l’arabe glose « Al-Hasa lagoons » par « بحيرات الأحساء » (lacs). J’ai suivi l’arabe (`les lacs d’Al-Ahsa`), alors que l’anglais « lagoons » signifie plutôt `lagunes`.

## (ج) Choix de traduction à valider
1. **Titres d’ouvrages arabes dans le corps** : j’ai mis le titre traduit entre « » dans le corps, sous la même forme que dans la liste des sources, où il est suivi de `(en arabe)` (rulings §3). Les titres sont : `L’Épuration de la langue` (تهذيب اللغة), `Dictionnaire des pays` (معجم البلدان), `L’Aube du nyctalope dans l’art de la rédaction` (صبح الأعشى…), `Description de la péninsule Arabique` (صفة جزيرة العرب), `Les Lieux` (الأماكن), `Le Présent de qui s’instruit, sur l’histoire d’Al-Ahsa d’hier et d’aujourd’hui` (تحفة المستفيد…), forme courte `Le Présent de qui s’instruit`. Pour revenir à des titres translittérés (Tahdhib al-lugha…), il suffit de remplacer ces chaînes.
2. **Lorimer** : `« Gazetteer » (répertoire géographique)` partout (constraints, C76). Pas de titre complet, ni « Golfe ».
3. **Date hégirienne `body.09.p`** : « 10-9-1386هـ » ← `10 ramadan 1386 de l’hégire` (le 9e mois est ramadan, sans conversion de calendrier). C’est la seule exception au contrôle des chiffres (« 9 » n’apparaît plus). Pour garder la forme numérique : `10/9/1386 de l’hégire`.
4. **Dates grégoriennes** des citations (« 30-11-1971 ») converties au format de STYLE (`30 novembre 1971`).
5. **Hégire** : forme complète à la première mention de chaque champ affiché (`1391 de l’hégire`, `1379 de l’hégire (1960)`), puis `1392 H / 1972` (rulings §6). Dates de décès : `(mort en 370 H / vers 980)`.
6. **« طيب الله ثراه »** (deux fois, après le nom du roi Faisal) : non traduit, selon STYLE §5 (formules religieuses après les noms). `Sa Majesté` est conservé.
7. **« Wakuti (Wakuti A.G.) »** (`body.08.p`) : la parenthèse arabe ne donne que la forme latine, d’où une seule mention : `Wakuti A.G.`.
8. **Glose de sens ajoutée (rulings phase 3 §6)** : sur « al-asfar » = « jaune » dans `asfar fm.faq.3.a` (`(« asfar » signifie « jaune » en arabe)`) et dans `body.32.p` (`le nom d’une couleur, le jaune`). L’arabe raisonne sur « le nom d’une couleur », ce qui reste incompréhensible en français sans le sens du mot. À retirer si le gérant le refuse. Ce n’est pas la traduction « lac Jaune » écartée par le glossaire.
9. **« بركة الأصفر »** ← `étang d’Al-Asfar` partout (Lorimer, Tracy, FAQ, En bref). `Birkat-al-Asfar` est gardé seulement dans les citations de Lorimer.
10. **« زعاق »** gardé tel quel, `zu’aq` (l’arabe le définit lui-même) ; « مرّ زعاق » ← `« amère, zu’aq »`.
11. **`fm.topic` « معالم الأحساء »** ← `Sites à visiter à Al-Ahsa`, repris de la mémoire de traduction (`ui:list.title`, même source arabe). À harmoniser avec les lots blog-a/b/c.
12. **Monnaie** : première mention dans le corps `208 millions de riyals saoudiens (SAR)`, puis `208 millions SAR` (STYLE §4).
13. **Dounam** : `dounams`, toujours accompagné de son équivalent en ha quand l’arabe le donne.
14. **« الستينيات »** ← `années soixante` (sans chiffres, pour ne pas ajouter « 1960 » à côté de la date de 1960 d’Al-Ansari).

## (د) Erreurs possibles de la source (non corrigées)
- `asfar fm.description` : 164 points de code en arabe, au-delà de la limite. La source a déjà un `fm.seoDescription`, traduit ici.
- `ahsa body.33.p` : Al-Jawhariyah est citée parmi les sources aménagées en sites touristiques, alors que `body.29.p` la dit tarie depuis 1996. L’article le signale lui-même ; c’est rendu tel quel.
- `ahsa body.23.p` : « قصيدتان للشيخ محمد … والأستاذ عبدالرحمن الحواس » ne dit pas explicitement « un poème chacun ». J’ai gardé cette ambiguïté.
- `ahsa body.08.p` ne dit pas que Wakuti est suisse, `asfar body.21.p` le dit (« السويسرية »). Ce n’est pas une contradiction, seulement un détail absent du premier article ; chaque texte est traduit tel quel.
- `asfar body.64.ol` : « الأماكن ص880 » alors que l’URL se termine par `/815`. Il s’agit peut-être d’un identifiant de page Shamela et non d’une erreur ; à vérifier.
- Le jeudi 10 ramadan 1386 correspond bien à un jeudi de décembre 1966 (vers le 22) : cohérent. Le 13 chawwal 1391 correspond bien au 1er décembre 1971.

## (هـ) Titres et blocs anglais conservés tels quels (C88(b), à ajouter à `FR_NAMES`)
Blocs de deux mots ou plus qui figurent aussi dans l’article anglais correspondant :
- ahsa-irrigation-project : `The Twice-Used Water`, `Farming in the Sand`, `Asian Journal of Earth Sciences`, `Aramco World`, `Al-Dakheel et al.`, `Philipp Holzmann`, `Hans Bahr`, `Wakuti A.G.`, `Umm Al-Qura`, `Al-Eqtisadiah`/`Al-Yaum`/`Al-Madina`/`Al-Watan`/`Al-Jazirah` (noms de journaux).
- asfar-lake-history : `The Restless Sands`, `The Twice-Used Water`, `Agriculture in al-Hassa Oasis, Saudi Arabia` (graphie « al-Hassa » du titre original, conservée), `Asian Journal of Earth Sciences`, `BirdLife International, Key Biodiversity Areas`, `Al-Hasa lagoons`, `two miles square`, `Birkat-al-Asfar`, `Gazetteer`, `Internet Archive`, `Al-Maktaba Al-Shamela`, `Aramco World`, `J. G. Lorimer`, `William Tracy`, `Tor Eigeland`, `Mohammed A. Al-Jabr`, `Matabi’ Al-Riyadh`.
- Aucun titre retenu ne contient « Persian » (C76).

## (و) Liens internes sans page française aujourd’hui
- `asfar body.28.p` → `/مدونة/طرفة-بن-العبد-والأحساء/` (lot blog-c), texte du lien `Hajar`.
- `asfar body.41.li` → `/مدونة/دليل-زيارة-جبل-القارة/` (lot blog-b). Texte du lien : `Guide de visite du Jabal Al-Qarah`. Il faudra l’aligner sur le titre français définitif de cet article (STYLE §9.13).

## glossary-requests

| Arabe | Forme utilisée | Source / raison | Confiance |
|---|---|---|---|
| المؤسسة العامة للري | l’Organisation générale de l’irrigation | traduction littérale (l’anglais du site dit « Irrigation Organization ») | غير مؤكد |
| هيئة الري والصرف بالأحساء | l’Autorité de l’irrigation et du drainage d’Al-Ahsa | modèle `saudi-tourism-authority` (هيئة ← Autorité) | غير مؤكد |
| وزارة الزراعة والمياه | le ministère de l’Agriculture et de l’Eau | règle ; ministère historique (1966) | مرجّح |
| اللجنة الدولية للري والصرف | la Commission internationale des irrigations et du drainage | nom officiel français de l’ICID/CIID | مرجّح |
| جائزة منشآت الري التراثية العالمية (WHIS) | le prix des Structures d’irrigation du patrimoine mondial (WHIS 2026) | traduction ; nom anglais « World Heritage Irrigation Structures » évité (C88) | غير مؤكد |
| منظومة الري التراثي بالأحساء | « système d’irrigation patrimonial d’Al-Ahsa » | traduction | مرجّح |
| لجنة التراث العالمي | le Comité du patrimoine mondial | nom officiel UNESCO | مؤكد |
| بحيرة صرف زراعي | « lac de drainage agricole » | UNESCO en français (note du glossaire `drainage-channel`) | مؤكد |
| منطقة عازلة | zone tampon | terme UNESCO en français | مؤكد |
| المصرف (الرئيس) D2 / D1 | le drain (principal) D2 / D1 | terme technique | مرجّح |
| بحيرات التبخر/التبخير | lacs d’évaporation | terme technique | مؤكد |
| الري بالراحة / بالرفع | irrigation par gravité / par élévation | terme technique | مرجّح |
| المياه المعالجة ثلاثياً | eaux ayant subi un traitement tertiaire | terme technique | مؤكد |
| مياه الصرف الصحي المعالجة | eaux usées traitées | terme technique | مؤكد |
| دونم | dounam(s) | usage français pour cette unité | مرجّح |
| سبخة | sebkha(s) | précédent `data-wildlife` | مؤكد |
| زعاق | zu’aq (eau très salée) | translittération, définie par la source | مرجّح |
| القصبة | qasaba (ville principale) | translittération, définie par la source | مرجّح |
| عين الحقل | Ain Al-Haql | règle de translittération (modèle `ain-*`) | مرجّح |
| السليسل | Al-Sulaisil | règle (l’anglais du site écrit « the Sulaisil ») | مرجّح |
| بحيرة العيون | le lac Al-Uyun | règle | مرجّح |
| بركة الأصفر | l’étang d’Al-Asfar (cité par Lorimer : « Birkat-al-Asfar ») | traduction | مرجّح |
| بحيرة هجر | le lac de Hajar | règle (modèle `p3-fort-de-hajar`) | مرجّح |
| هجر | Hajar | règle | مرجّح |
| البحرين (الإقليم القديم) | Al-Bahreïn | glossaire `bahrain`, sans glose (le texte arabe précise lui-même que ce n’est pas le royaume) | مؤكد |
| محلّم / عين الجريب / قضبى | Muhallim / Ain Al-Jurayb / Qudba | règle | غير مؤكد |
| البصرة / عُمان / بحر الهند | Bassora / Oman / la mer de l’Inde | exonymes français | مؤكد |
| المنامة / كلكتا | Manama / Calcutta | exonymes (mémoire de traduction : Manama) | مؤكد |
| جامعة درم | l’université de Durham | nom officiel | مؤكد |
| الأزهري (أبو منصور) | (Abu Mansur) Al-Azhari | règle | مرجّح |
| الأنصاري (محمد بن عبدالله آل عبدالقادر) | Mohammed bin Abdullah Al Abdulqadir Al-Ansari | règle `bin` ; Al Abdulqadir comme l’anglais | مرجّح |
| القلقشندي / الهمداني / الحازمي / الأصمعي | Al-Qalqashandi / Al-Hamdani / Al-Hazimi / Al-Asma’i | règle (’ pour ع) | مرجّح |
| عبدالخالق الجنبي | Abdulkhaliq Al-Janbi | règle | مرجّح |
| محمد الجبر | Mohammed Al-Jabr (titre de la thèse : Mohammed A. Al-Jabr) | règle et graphie de la thèse | مرجّح |
| الأصفر الثعلبي | Al-Asfar Al-Tha’labi | règle | مرجّح |
| بنو العباس | les Abbassides | exonyme français | مؤكد |
| الملك فيصل بن عبدالعزيز آل سعود | le roi Faisal bin Abdulaziz Al Saud | règle `bin`, `Saud` (phase 3 §5) | مرجّح |
| الشيخ حسن المشاري | le cheikh Hassan Al-Mishari | règle | مرجّح |
| الأستاذ صالح البداح | M. Saleh Al-Baddah | règle ; « الأستاذ » ← M. | مرجّح |
| الشيخ محمد ابن الشيخ عبدالله المبارك | le cheikh Mohammed, fils du cheikh Abdullah Al-Mubarak | règle | مرجّح |
| الأستاذ عبدالرحمن الحواس | M. Abdulrahman Al-Hawas | règle | مرجّح |
| واكوتي | Wakuti (A.G.) | nom de la société | مؤكد |
| فيليب هولزمان | Philipp Holzmann | nom de la société | مؤكد |
| هانس بار | Hans Bahr | article anglais | مرجّح |
| وليام تريسي / تور إيغلاند | William Tracy / Tor Eigeland | graphie d’origine | مؤكد |
| لوريمر | J. G. Lorimer, « Gazetteer » (répertoire géographique) | constraints | مؤكد |
| صحيفة الجزيرة | le journal Al-Jazirah ; « صحيفة الجزيرة السعودية » ← le journal saoudien Al-Jazirah | modèle `p3g-le-journal-al-watan` | مرجّح |
| أم القرى (الجريدة الرسمية) | Umm Al-Qura ; « الجريدة الرسمية » ← le Journal officiel | règle | مرجّح |
| الاقتصادية / سبق | Al-Eqtisadiah / le journal Sabq | graphie latine des journaux | مرجّح |
| أرشيف الصحف السعودية | archives de la presse saoudienne | traduction | مرجّح |
| المكتبة الشاملة / أرشيف الإنترنت | Al-Maktaba Al-Shamela / Internet Archive | noms propres (comme l’anglais) | مرجّح |
| مطابع الرياض | Matabi’ Al-Riyadh | nom de l’éditeur (exception « Riyadh » : nom propre) | غير مؤكد |
| تهذيب اللغة / معجم البلدان / صبح الأعشى في صناعة الإنشا / صفة جزيرة العرب / الأماكن / تحفة المستفيد… | voir (ج) 1 | traduction des titres | غير مؤكد |
| كحل الصيف وبياض الشتاء | « khôl de l’été et blancheur de l’hiver » | traduction | مرجّح |
| مصنع القوالب | l’usine d’éléments (préfabriqués) de canaux | traduction | مرجّح |
| الهيئة السعودية للسياحة، سعوديبيديا، وكالة الأنباء السعودية، صحيفة الوطن/عاجل/اليوم/المدينة، وزارة البيئة…، المركز الوطني لتنمية الغطاء النباتي… | formes du glossaire | glossaire | — |
