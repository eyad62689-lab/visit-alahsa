# blog-d — révision linguistique (ar → fr)

Réviseur indépendant. Fichier révisé : `fr.rev.json` (168 clés, mêmes clés et même ordre que `fr.json`). L’arabe fait foi.

## Bilan
- `ahsa-irrigation-project` : **20 corrections** (fidélité 4, naturel 10, terminologie 2, typo 3, langue 4).
- `asfar-lake-history` : **38 corrections** (naturel 12, fidélité 3, terminologie 4, langue 6, localisation 1, typo 12).

## Corrections

| Clé | Avant | Après | Catégorie | Raison / preuve |
|---|---|---|---|---|
| `ahsa::fm.description` | a doté l’oasis de canaux et d’un drainage qui évacue l’eau qui inondait et salinisait ses terres | a doté l’oasis de canaux et d’un réseau de drainage évacuant hors de l’oasis l’eau qui inondait et salinisait ses terres | fidélité · naturel | «يُخرج من الواحة» omis ; double relative « qui évacue l’eau qui… » |
| `ahsa::fm.seoDescription` | de canaux et de drains contre l’eau qui salinisait ses terres. | de canaux et de drains évacuant l’eau qui salinisait ses terres. | naturel | « des drains contre l’eau » imprécis ; aligné sur fm.description |
| `ahsa::fm.topic` | Sites à visiter à Al-Ahsa | Sites d’Al-Ahsa | terminologie | rulings phase 4 §9 (et §8) |
| `ahsa::body.02.p` | 55 ans ont passé depuis ce matin-là. | Depuis ce matin-là, 55 ans ont passé. | typo · naturel | phrase ouverte par un chiffre |
| `ahsa::body.02.p` | des canaux pour régler l’irrigation | des canaux pour réguler l’irrigation | langue | «تنظّم الري» : réguler, non régler |
| `ahsa::body.04.p` | Selon une autre information parue le même jour | Selon un autre article paru le même jour | naturel | «خبر آخر» : calque « une autre information » |
| `ahsa::body.08.p` | Le magazine rapporte les propos de Hans Bahr, ingénieur en chef de Wakuti, selon qui la datation au carbone 14 a établi que certaines eaux des sources avaient 17 000 ans. | Selon Hans Bahr, ingénieur en chef de Wakuti, cité par le magazine, la datation au carbone 14 a établi que certaines eaux de source avaient 17 000 ans. | naturel | construction lourde « rapporte les propos de… selon qui » ; présent isolé dans un récit au passé |
| `ahsa::body.11.li` | situées à 25 à 30 km de la zone agricole | distantes de 25 à 30 km de la zone agricole | langue | « situées à 25 à 30 km » fautif |
| `ahsa::body.17.p` | au début de l’an 1387 H. | au début de l’année 1387 de l’hégire. | typo | rulings §7 : forme hégirienne de STYLE §4 |
| `ahsa::body.17.p` | dans une usine spéciale | dans une usine dédiée | naturel | «مصنع خاص» = usine propre au chantier, non « spéciale » |
| `ahsa::body.22.p` | Le roi Faisal a quitté Riyad par la route pour Al-Ahsa, afin d’inaugurer le projet, le mardi à 10 h 15 ; | Le mardi à 10 h 15, le roi Faisal a quitté Riyad par la route pour aller inaugurer le projet à Al-Ahsa ; | naturel | ordre des compléments calqué, incise de but enclavée |
| `ahsa::body.23.p` |  ; puis ont été déclamés deux poèmes du cheikh Mohammed, fils du cheikh Abdullah Al-Mubarak, et de M. Abdulrahman Al-Hawas, et prononcées deux allocutions des représentants | . Deux poèmes ont suivi, du cheikh Mohammed, fils du cheikh Abdullah Al-Mubarak, et de M. Abdulrahman Al-Hawas, ainsi que deux allocutions des représentants | naturel | phrase de 90 mots à double passif inversé (« ont été déclamés… et prononcées ») ; ambiguïté de l’arabe sur l’attribution des poèmes conservée |
| `ahsa::body.27.p` | En 1392 H / 1972 a été créée | En 1392 de l’hégire (1972) a été créée | typo | rulings §7 |
| `ahsa::body.27.p` | dont le personnel était saoudien dès 1978 | dont le personnel était devenu saoudien en 1978 | fidélité | «بحلول 1978» = au terme d’une évolution, non « dès » (précocité ajoutée) |
| `ahsa::body.28.p` | Auparavant, l’accès de chaque agriculteur à un point d’eau reposait sur un accord formel avec le propriétaire de la source, qui lui accordait en vertu de cet accord des jours et des heures | Auparavant, chaque agriculteur qui avait accès à un point d’eau était lié par un accord formel à son propriétaire, qui lui attribuait à ce titre des jours et des heures | naturel | chaîne nominale « l’accès de… à… reposait sur » et répétition accord/accordait |
| `ahsa::body.28.p` | des films réalisés sur place | des films produits localement | fidélité | «محلية الصنع» = de fabrication locale, non tournés « sur place » |
| `ahsa::body.29.p` | des exploitations relevant de l’Organisation à Al-Ahsa | des exploitations situées dans le périmètre de l’Organisation à Al-Ahsa | fidélité | «في نطاق المؤسسة» = zone desservie, non tutelle administrative |
| `ahsa::body.30.p` | avec 6 000 vannes équipant les prises d’eau des agriculteurs, reliées à une salle de commande à distance | avec 6 000 vannes installées aux prises d’eau des agriculteurs et reliées à une salle de commande à distance | langue | accord ambigu de « reliées » (prises ou vannes ?) ; l’arabe relie les vannes |
| `ahsa::body.30.p` | le système de conduites avait porté l’efficacité de l’acheminement de 50 à 70 % dans l’ancienne irrigation de surface à plus de 90 % | le système de conduites avait fait passer l’efficience du transport de l’eau de 50–70 % avec l’ancienne irrigation de surface à plus de 90 % | terminologie · langue | «كفاءة التوصيل» = efficience de transport (vocabulaire de l’irrigation) ; « de 50 à 70 %… à plus de 90 % » se lisait comme une double fourchette |
| `ahsa::body.45.ol` | « Informations rapides sur le projet | « Informations en bref sur le projet | naturel | calque de «معلومات سريعة» |
| `asfar::fm.description` | le plus ancien texte que nous ayons trouvé qui le nomme, de 1908, | le plus ancien texte que nous ayons trouvé à le nommer, qui date de 1908, | naturel | relative et complément de date mal raccordés |
| `asfar::fm.seoDescription` | Les documents datés : un texte de 1908, Al-Azhari et l’origine de son nom. | Le texte de 1908, celui d’Al-Azhari et ce qui n’est pas établi sur son nom. | fidélité | «وما لم يثبت في اسمها» : « l’origine de son nom » promettait une origine que l’article déclare non établie |
| `asfar::fm.topic` | Sites à visiter à Al-Ahsa | Sites d’Al-Ahsa | terminologie | rulings phase 4 §9 |
| `asfar::fm.faq.0.a` | d’un bras du torrent Al-Sulaisil | d’un bras du cours d’eau Al-Sulaisil | terminologie | «سيل» alimenté par le trop-plein de sources : un torrent est un cours d’eau de montagne rapide (faux ami) |
| `asfar::fm.faq.0.a` | Après la mise en service du réseau d’irrigation et de drainage en 1971, le drain principal D2 s’est dirigé vers lui | Depuis la mise en service du réseau d’irrigation et de drainage en 1971, le drain principal D2 s’y déverse | naturel | « le drain s’est dirigé vers lui » (drain sujet d’un verbe de mouvement) ; «صار يتجه إليها» = désormais |
| `asfar::fm.faq.3.a` | a publié que le lac tenait | a écrit que le lac tenait | langue | « publier que » impropre |
| `asfar::body.05.p` | sur la page [Al-Ahsa sur la Liste de l’UNESCO] | sur la page [L’oasis d’Al-Ahsa sur la Liste du patrimoine mondial] | localisation | titre réel de la page française /fr/unesco/ (unesco-components-i18n.ts) ; STYLE §9.13 |
| `asfar::body.08.p` | une description de l’oasis d’Al-Ahsa indique que certaines de ses parties comptent des marécages et de grands étangs d’eau stagnante, | une description de l’oasis d’Al-Ahsa signale, dans certains de ses secteurs, des marécages et de grands étangs d’eau stagnante, | naturel | « certaines de ses parties comptent » : calque de «في بعض نواحيها» |
| `asfar::body.09.p` | « un torrent semblable à une rivière, | « un cours d’eau semblable à une rivière, | terminologie | voir fm.faq.0.a (torrent) |
| `asfar::body.09.p` | Le torrent naît | Ce cours d’eau naît | terminologie | idem |
| `asfar::body.12.p` | dont les eaux restantes aboutissent | dont les eaux excédentaires aboutissent | fidélité | «فضلاتها» = le trop-plein, l’excédent |
| `asfar::body.15.p` | se dirigeaient vers l’est, vers des dépressions | se dirigeaient vers l’est, en direction de dépressions | naturel | répétition « vers… vers » |
| `asfar::body.16.p` | Puis le sable en mouvement a bouché | Puis le sable qui avançait a bouché | fidélité | «الرمل الزاحف» = sable qui progresse, envahissant (le texte arabe parle de son avancée) |
| `asfar::body.20.p` | Et pour la période antérieure au projet | Pour la période antérieure au projet | naturel | « Et » initial calqué sur le و de liaison |
| `asfar::body.22.p` | En 1971 sont entrés en service [un réseau d’irrigation dont les canaux en béton s’étendent sur 1 450 km](https://scialert.net/fulltext/?doi=ajes.2009.1.21) et, avec lui, le réseau de drainage, selon une étude scientifique publiée en 2009 sur le lac et sa sebkha. | Selon une étude scientifique publiée en 2009 sur le lac et sa sebkha, [un réseau d’irrigation dont les canaux en béton s’étendent sur 1 450 km](https://scialert.net/fulltext/?doi=ajes.2009.1.21) est entré en service en 1971, en même temps que le réseau de drainage. | naturel | inversion du sujet sur 25 mots, attribution rejetée en fin de phrase |
| `asfar::body.24.p` | Au IVe siècle de l’hégire, le Xe siècle de notre ère, le lexicographe | Au IVe siècle de l’hégire (Xe siècle de notre ère), le lexicographe | naturel | apposition lue comme une seconde date |
| `asfar::body.24.p` | (mort en 370 H / vers 980) | (mort en 370 de l’hégire, vers 980) | typo | rulings §7 ; même forme que fm.faq.2.a |
| `asfar::body.24.p` | (mort en 626 H / vers 1229) | (mort en 626 de l’hégire, vers 1229) | typo | rulings §7 |
| `asfar::body.28.p` | (mort en 821 H / vers 1418) | (mort en 821 de l’hégire, vers 1418) | typo | rulings §7 |
| `asfar::body.28.p` | par les mots « je dis, moi » | par la formule « quant à moi, je dis » | naturel | «قلت أنا» : la mise en relief se rend en français par « quant à moi » |
| `asfar::body.29.p` | (mort vers 334 H / 945) | (mort vers 334 de l’hégire, soit vers 945) | typo | rulings §7 ; l’approximation porte sur les deux dates |
| `asfar::body.29.p` | (mort en 584 H / vers 1188) | (mort en 584 de l’hégire, vers 1188) | typo | rulings §7 |
| `asfar::body.29.p` | qu’Al-Bahreïn [a été ainsi nommée d’après sa rivière Muhallim et la rivière d’Ain Al-Jurayb] | qu’Al-Bahreïn [doit son nom à sa rivière Muhallim et à la rivière d’Ain Al-Jurayb] | langue | accord féminin « nommée » sur Al-Bahreïn (masculin dans le glossaire `bahrain`) ; tournure plus directe |
| `asfar::body.32.p` | a publié que le lac | a écrit que le lac | langue | « publier que » impropre |
| `asfar::body.32.p` | , qu’il présente comme le gouverneur | , présenté comme le gouverneur | langue | « il » ambigu (Al-Tha’labi ou le journal ?) |
| `asfar::body.35.p` | avait [engagé une correspondance avec le ministère | avait [entamé des démarches auprès du ministère | naturel | «بدأت مخاطبة» : registre administratif ; « engager une correspondance » est un calque |
| `asfar::body.37.p` | Plus ancienne encore, une évaluation de 1994 dans laquelle l’organisation BirdLife décrit un site | Plus ancienne encore, une évaluation de 1994 de l’organisation BirdLife décrit un site | langue | phrase sans verbe principal |
| `asfar::body.37.p` | [le seul vaste habitat d’eau douce | [le seul grand habitat d’eau douce | naturel | «الواسع الوحيد» ; « vaste » antéposé sonne traduit |
| `asfar::body.44.li` | en 1379 H / 1960, | en 1379 de l’hégire (1960), | typo | rulings §7 |
| `asfar::body.45.li` | Après la mise en service du réseau d’irrigation et de drainage en 1971, le drain D2 s’est dirigé vers lui | Depuis la mise en service du réseau d’irrigation et de drainage en 1971, le drain D2 se déverse dans le lac | naturel | voir fm.faq.0.a ; « lui » sans antécédent dans la puce |
| `asfar::body.48.p` | une eau que le projet y déverse désormais | une eau que le projet déverse désormais dans le lac | langue | « y » sans antécédent dans le paragraphe |
| `asfar::body.53.ol` | 1379 H / 1960, p. 47 | 1379 de l’hégire (1960), p. 47 | typo | rulings §7 |
| `asfar::body.58.ol` | (mort en 370 H) | (mort en 370 de l’hégire) | typo | rulings §7 |
| `asfar::body.59.ol` | (mort en 626 H) | (mort en 626 de l’hégire) | typo | rulings §7 |
| `asfar::body.61.ol` | (mort en 821 H) | (mort en 821 de l’hégire) | typo | rulings §7 |
| `asfar::body.63.ol` | (mort vers 334 H) | (mort vers 334 de l’hégire) | typo | rulings §7 |
| `asfar::body.64.ol` | (mort en 584 H) | (mort en 584 de l’hégire) | typo | rulings §7 |
| `asfar::body.68.ol` | La correspondance de l’Organisation générale de l’irrigation avec le ministère | Les démarches de l’Organisation générale de l’irrigation auprès du ministère | naturel | aligné sur body.35.p |

## Décisions de glossaire et de rulings

Appliquées :
- `fm.topic` des deux articles : `Sites d’Al-Ahsa` (rulings §9, §8), au lieu de `Sites à visiter à Al-Ahsa`. مؤكد
- Dates hégiriennes unifiées sur STYLE §4 / rulings §7 (`1392 de l’hégire (1972)`, `mort en 370 de l’hégire, vers 980`), y compris dans les listes de sources. Plus aucune forme `H /` ni `H)` dans le lot. مؤكد (corps) / مرجّح (bibliographie, voir doutes)
- `10 ramadan 1386 de l’hégire` (rulings §9) conservé. مؤكد
- Formes du glossaire vérifiées et conservées : `le lac Al-Asfar`, `élément constitutif`, `zone tampon`, `la Liste du patrimoine mondial`, `Jabal Al-Qarah, ou montagne Al-Qarah` (glose à la 1re mention), `Al-Hofuf`, `Al-Mubarraz`, `Riyad`, `Djeddah`, `Dammam`, `Al-Khobar`, `Al-Qatif`, `la Province orientale`, `l’encyclopédie Saudipedia` (1re mention), `l’Autorité saoudienne du tourisme`, `l’Agence de presse saoudienne`, `le ministère de l’Environnement, de l’Eau et de l’Agriculture`, `le Centre national de développement du couvert végétal et de lutte contre la désertification`, `le journal Ajel / Al-Madina / Al-Yaum`, `Ain Al-Harrah`, `4x4`, `riyals saoudiens (SAR)` puis `SAR`, `« Gazetteer » (répertoire géographique)` sans « Golfe » (C76, rulings §9), `Birkat-al-Asfar` dans les seules citations de Lorimer, glose « jaune » une fois dans chacun des deux endroits autorisés (rulings §9), « طيب الله ثراه » non rendu (rulings §9). مؤكد
- Cohérence avec la page publiée `asfar.md` (`*_fr`) : 4x4 uniquement, oiseaux migrateurs du début de l’hiver jusqu’en mai, deux passages par an, réserve naturelle annoncée en 2019, coucher du soleil : aucune contradiction ni renommage. Aucun nom d’oiseau dans le lot (rien à aligner sur CINFO). مؤكد
- Titre de la page `/fr/unesco/` dans le texte du lien d’`asfar body.05.p` : `L’oasis d’Al-Ahsa sur la Liste du patrimoine mondial` (titre réel, `src/data/unesco-components-i18n.ts`). مرجّح
- Vocabulaire technique : `lac de drainage agricole` (UNESCO FR), `zone tampon` (UNESCO FR), `drain principal D2`, `lacs d’évaporation`, `irrigation par gravité / par élévation`, `eaux ayant subi un traitement tertiaire`, `eaux usées traitées`, `sebkha` (précédent data-wildlife), `efficience du transport de l’eau` (pour «كفاءة التوصيل», terme d’hydraulique agricole) : مرجّح à مؤكد. `Commission internationale des irrigations et du drainage` : nom officiel français de l’ICID (CIID) مرجّح.

Recommandées au gérant (texte laissé conforme au glossaire ou à l’arabe) :
- `najm-park` impose la glose `Ain Najm (la source Najm)` à la 1re mention. Dans `ahsa body.33.p`, Ain Najm apparaît dans une énumération introduite par « transformer des sources en destinations touristiques, parmi lesquelles… » : la glose y serait redondante. Laissée sans glose ; à trancher. غير مؤكد
- `ain-jawhariyah` = `Ain Al-Jawhariyah`, mais l’arabe écrit «الجوهرية» sans «عين» (ahsa body.29, body.33, body.52) : `Al-Jawhariyah` conservé par fidélité. مرجّح
- Demandes de glossaire du traducteur (notes.md) : à inscrire telles quelles, sauf `هيئة الري والصرف بالأحساء` → `l’Autorité de l’irrigation et du drainage d’Al-Ahsa` et `المؤسسة العامة للري` → `l’Organisation générale de l’irrigation` : غير مؤكد (aucune forme française officielle trouvée ; noms historiques saoudiens). `جائزة منشآت الري التراثية العالمية (WHIS)` → `prix des Structures d’irrigation du patrimoine mondial` : traduction, la forme française de la CIID n’est pas confirmée. غير مؤكد
- Ajouter au glossaire : `السليسل` → `Al-Sulaisil` (cours d’eau ; «سيل» rendu `cours d’eau`, pas `torrent`) مرجّح ; `زعاق` → `zu’aq` مرجّح ; `سبخة` → `sebkha` مؤكد ; `دونم` → `dounam` مرجّح.

## Problèmes de source

Confirmés (relevés par le traducteur) :
- `asfar fm.description` : 164 points de code en arabe (> 160) ; la source a déjà un `fm.seoDescription`.
- `ahsa body.33.p` : Al-Jawhariyah figure parmi les sources aménagées en destinations touristiques alors que `body.29.p` la dit tarie depuis 1996 (l’article le signale lui-même).
- `ahsa body.23.p` : l’arabe ne dit pas « un poème chacun » ; ambiguïté conservée.
- `asfar body.64.ol` : « الأماكن ص880 » mais l’URL se termine par `/815` (identifiant Shamela ou erreur : non vérifié).

Ajoutés :
- `ahsa body.52.ol` résume le recours aux «مياه الصرف المعالجة» alors que `body.29.p` distingue eaux de drainage agricole et eaux usées traitées : le résumé fusionne les deux. Mineur, rendu tel quel.
- `asfar body.12.p` / `body.18.p` situent le lac « à l’extrémité des villages de l’est », la page publiée dit « au nord-est de la palmeraie » : compatible, pas de contradiction.
- Néant d’autre : chiffres, dates et unités vérifiés par script (aucun chiffre perdu, aucune unité convertie ; 17 absences = numéros de mois des dates `jj-mm-aaaa` rendues en toutes lettres, et le « 9 » de `10-9-1386` rendu `ramadan`, rulings §9).

## Doutes à trancher
1. Glose `Ain Najm (la source Najm)` dans une énumération déjà introduite par « sources » (ci-dessus).
2. `torrent` → `cours d’eau` pour «سيل» (Al-Sulaisil, 4 occurrences) : le mot anglais exact de Lorimer n’a pas été consulté ; si l’original dit « torrent », revenir au choix du traducteur. غير مؤكد
3. Dates hégiriennes dans les listes de sources : passées en forme pleine (`1379 de l’hégire (1960)`, `mort en 370 de l’hégire`) par application littérale de rulings §7 ; une forme compacte bibliographique peut être préférée.
4. Texte du lien `asfar body.41.li` (`Guide de visite du Jabal Al-Qarah`) : le titre provisoire de blog-b est `Jabal Al-Qarah : guide de visite des grottes fraîches de l’oasis` ; à aligner à l’intégration (rulings §9).
5. Texte du lien `asfar body.28.p` (`Hajar`) vers l’article Tarafa (blog-c) : cible sans page française aujourd’hui (constraints).
6. Noms d’organismes غير مؤكد (Autorité / Organisation générale de l’irrigation, WHIS).

## Notes (après révision, six critères)

| Critère | ahsa-irrigation-project | asfar-lake-history |
|---|---|---|
| Exactitude et fidélité | 9 | 9 |
| Naturel et fluidité | 8,5 | 8,5 |
| Terminologie et cohérence | 8,5 | 9 |
| Adéquation culturelle et style touristique | 9 | 9 |
| Langue et typographie | 9 | 9 |
| Complétude de la localisation | 9,5 | 9,5 |

Ce qui empêche 9 partout : (irrigation) noms d’organismes et du prix WHIS non confirmés ; quelques longues phrases de relevé de faits (body.23, body.29, body.30) restent denses, par fidélité à l’accumulation de données de l’arabe. (Al-Asfar) titres d’ouvrages arabes traduits (« L’Aube du nyctalope… », « Le Présent de qui s’instruit… ») sans équivalent français établi ; prose d’érudition dense (body.24, body.28, body.37) où l’enchaînement des attributions impose des phrases longues.

## Contrôles
- `normalizeFr` puis `lintFr` (fonctions exportées de `tools/fr-typo.mjs`) sur les 168 valeurs de `fr.rev.json` : **0 erreur, 0 avertissement**. Aucun titre de source non français ne contient de `:`/`;`/`?`/`!` : rien à restaurer après normalisation.
- Script de vérification (avec test de cassure en mémoire : arabe, cible de lien, U+2014, U+202F, chiffre, clé, chacun fait échouer le contrôle) : mêmes clés et même ordre que `fr.json` (168) ; aucune lettre arabe hors cibles de liens ; cibles `](...)` identiques à `ar.json` clé par clé ; aucun U+2014 ; aucun U+202F ; tout nombre de l’arabe présent dans le français (exceptions documentées ci-dessus).
- SEO : `ahsa fm.seoTitle` 59, `fm.seoDescription` 158 ; `asfar fm.seoTitle` 53, `fm.seoDescription` 154 (points de code). Aucun fait absent de l’article.
- Garde-fous : aucun `golfe Persique`, `lac naturel`, `lac Jaune`, U+2014.
