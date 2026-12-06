# data-visa : révision (réviseur indépendant)

131 clés relues contre `ar.json`, clé par clé, puis en lecture aveugle. `fr.rev.json` = `fr.json` + 10 corrections (9 clés), normalisé par `normalizeFr`.
Contrôle (script hors dépôt) : clés identiques et dans le même ordre que `ar.json` ; les 12 `href` internes et les 2 externes identiques à la source ; aucune lettre arabe hors `href`, aucun U+2014 ni U+202F ; `seo.title` 60 (≤ 60), `seo.description` 158 (140–160) ; 7 questions (5–7) ; 12 liens internes (≥ 5) ; `lintFr` champ par champ : 0 erreur, 0 avertissement ; `node tools/fr-typo.mjs lint phase-3` : 0 erreur, 0 avertissement.

## Corrections

| Clé | Avant | Après | Catégorie | Justification |
|---|---|---|---|---|
| `visa:lead` | `qui vous convient, dont le visa touristique électronique, que les voyageurs appellent couramment « visa tourisme pour l’Arabie saoudite ».` | `qui vous convient, notamment le visa touristique électronique, connu des voyageurs sous le nom de « visa tourisme pour l’Arabie saoudite ».` | fidélité · naturel | Phrase arabe conservée (l’arabe gouverne). `dont` rattaché à un singulier défini (`le visa … qui vous convient`) se lisait mal ; « ومنها » = « notamment ». « المعروفة بين المسافرين بـ » = `connu des voyageurs sous le nom de`, plus fidèle que `appellent couramment`. `visa tourisme` garde le registre courant de « فيزا ». |
| `visa:intro.parts` | `On y trouve le Jabal Al-Qarah, ou montagne Al-Qarah, Qasr Ibrahim, ou fort Ibrahim, le souk` | `On y trouve le Jabal Al-Qarah (ou montagne Al-Qarah), le Qasr Ibrahim (ou fort Ibrahim), le souk` | typo · terminologie | Dans une énumération, les gloses en `, ou …,` se lisaient comme des éléments supplémentaires (STYLE §8.7, §9.10) ; parenthèses avec `ou`. `le Qasr Ibrahim` avec article, comme dans les pages déjà validées (`le [Qasr Ibrahim]`, `à l’intérieur du Qasr Ibrahim`). |
| `visa:table.rows.1.1` | `Titulaires d’un titre de séjour dans un pays du CCG valable au moins 3 mois` | `Titulaires d’un titre de séjour valable au moins 3 mois dans un pays du CCG` | langue | `valable` se rattachait à `pays` ; « إقامة خليجية سارية 3 أشهر على الأقل » : c’est le titre de séjour qui est valable. |
| `visa:routes.0.who.text` | `aux titulaires d’un visa de visite en cours de validité délivré par l’espace Schengen, les États-Unis ou le Royaume-Uni,` | `aux titulaires d’un visa de visite Schengen, américain ou britannique en cours de validité,` | langue · naturel | L’espace Schengen ne délivre pas de visa (ce sont les États membres) ; « تأشيرات زيارة سارية من شنغن أو الولايات المتحدة أو المملكة المتحدة ». Forme alignée sur `table.rows.0.1`. |
| `visa:routes.3.h` | `pour les voyageurs en transit en Arabie saoudite` | `pour les voyageurs en correspondance en Arabie saoudite` | naturel | Répétition `Visa de transit (escale) … en transit` ; « لمن لديه ترانزيت » = qui a une correspondance. |
| `visa:routes.4.who.text` | `La visite familiale s’adresse aux proches : proches au premier degré … et proches des résidents.` | `La visite familiale concerne les proches : ceux au premier degré … et ceux des résidents.` | naturel | `proches : proches` calque « للأقارب: أقارب ». Faits inchangés (premier degré, liste entre parenthèses, proches des résidents). |
| `visa:arrive.land` | `via la chaussée du roi Fahd.` | `via la chaussée du Roi-Fahd.` | terminologie | Rulings §10 (ouvrages : `Roi-X` avec trait d’union) et forme de data-transport. |
| `visa:arrive.land` | `à chaque point de passage dans le` | `à chaque poste frontière dans le` | terminologie | « منفذ » = `poste frontière` dans data-transport (tableau des postes frontières) ; un seul équivalent pour les deux pages. |
| `visa:faq.items.2.a` | `Ils déposent leur demande via la voie des résidents` | `Ils déposent leur demande par la voie des résidents` | naturel | `via la voie` est maladroit ; `par la voie de` est la locution française. Écart assumé à la règle « عبر = via » (STYLE §9.8 : « ما لم يفرض السياق غيره »). |
| `visa:links.rows.8.route` | `Chaussée du roi Fahd` | `Chaussée du Roi-Fahd` | terminologie | Idem `arrive.land`. |

## Conservé, avec réserve
- **`voie` pour « مسار »** (titre SEO, tableau, liens, FAQ) : un éditeur français dirait plutôt `type de visa` ou `formule` ; `Choisissez votre voie` peut évoquer un choix de vie. Mais `voie` est cohérent sur toute la page, défendable (`voie d’obtention`) et ne fausse aucun fait. Non modifié ; à trancher par le chef de projet avec l’entrée de glossaire demandée (« غير مؤكد »).
- **`visa:seo.description`** `8 voies, public, validité et lien officiel` : `public` seul est un peu sec, mais compréhensible ; toute forme plus explicite dépasse 160 (mesuré : 163 à 180). Gardé.
- **`King Fahd Causeway Authority`** (`arrive.land`, `links.rows.8.org`) : forme latine déclarée, gardée (consigne). `sur le site de la King Fahd Causeway Authority` : l’article féminin suit `Authority` = autorité ; acceptable.
- **`la omra` / `le hajj`** sans glose : mots attestés en français ; gardés.
- **Phrase « فيزا سياحية للسعودية »** traduite et non supprimée (l’arabe gouverne). La forme `« visa tourisme pour l’Arabie saoudite »` reproduit l’effet de requête courante ; si le propriétaire préfère la requête réelle des francophones, `« visa touristique Arabie saoudite »` ou `« e-visa Arabie saoudite »` sont les candidats (non vérifiés).
- Avertissements de page de `lintFr` (texte concaténé) : `unique` ×2 = `entrée unique` (terme technique), deux-points et parenthèses des intitulés `À qui s’adresse ce visa ?`, `Validité … :` et des colonnes. Aucun au niveau du champ.

## Pour le chef de projet / l’agent d’intégration
1. **Liens internes** : les 12 `href` arabes (`/معالم/`, `/خطط/#getting-there`, `/رحلتي/`…) restent tels quels et sont convertis vers `/fr/` par `apply-visa-guide.mjs`. Le texte de lien `[Comment venir ?](/خطط/#getting-there)` doit correspondre au titre français final de la section cible de la page « Préparer votre voyage » (STYLE §9.13) ; à vérifier à l’intégration.
2. **Liens externes** : `https://kfca.sa/en/` et `https://www.visitsaudi.com/en/help-center` pointent vers les versions anglaises ; si une version française du centre d’aide Visit Saudi existe, l’intégration peut la préférer (le libellé `centre d’aide de Visit Saudi` n’a pas été vérifié sur la page française).
3. **Aucun gabarit composé** dans cette page (pas de `{n}`, pas de préposition + nom variable).
4. **Cohérence entre les deux pages** (vérifiée après correction) : `la chaussée du Roi-Fahd`, `l’aéroport international Roi-Fahd de Dammam`, `l’aéroport international d’Al-Ahsa`, `King Fahd Causeway Authority`, `poste frontière`, `pays du CCG` avec nom complet du glossaire au premier emploi, `le royaume` en minuscule.
5. **Source arabe** : rien de nouveau au-delà des cinq points du traducteur (notes (و)), que je confirme : « مدينة سعودية » alors que le site présente Al-Ahsa comme gouvernorat ; logique de « العمرة … باستثناء الحج » ; visite familiale limitée aux citoyens des « دول المجلس » ; « تصريح السفر الإلكتروني » pour les citoyens britanniques à vérifier (risque de confusion avec l’ETA britannique). Observation (non bloquante) : « تأشيرة زيارة السعودية » sert de nom générique pour les huit voies, y compris l’omra et le transit, qui ne sont pas des visas de visite au sens strict ; traduit tel quel (`visa de visite saoudien`).
6. **Glossaire** : j’appuie `visa de visite saoudien`, `visa touristique électronique`, `Nusuk`, `Saudia`, `flynas`, `le ministère des Affaires étrangères`, `Autorisation de voyage électronique`, `le centre d’aide de Visit Saudi`. J’amende `la chaussée du roi Fahd` → `la chaussée du Roi-Fahd` (rulings §10). Réserve sur `voie` (voir plus haut).

## Bilan
10 corrections : terminologie 3, naturel 3, langue 2, fidélité 1 (avec naturel), typo 1.

| Critère | Note /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9 | — |
| Naturel et fluidité | 8,5 | `voie` comme nom générique des catégories de visa. |
| Terminologie et cohérence | 8,5 | Plusieurs noms officiels sans forme française vérifiée (ministère du Hajj et de la Omra, visa forfait, voie). |
| Adéquation culturelle et style touristique | 9 | — |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 9 | — |
