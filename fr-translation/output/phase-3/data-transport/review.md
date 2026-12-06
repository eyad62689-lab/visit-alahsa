# data-transport : révision (réviseur indépendant)

169 clés relues contre `ar.json`, clé par clé, puis en lecture aveugle. `fr.rev.json` = `fr.json` + 10 corrections ci-dessous, normalisé par `normalizeFr`.
Contrôle (script hors dépôt) : clés identiques et dans le même ordre que `ar.json` ; 5 `{tel:N}` et le lien `(page:visa)` conservés à l’identique ; aucune lettre arabe, aucun U+2014 ni U+202F ; `seoTitle` 53 (30–60), `seoDesc` 153 (110–160) ; `lintFr` champ par champ : 0 erreur, 0 avertissement ; `node tools/fr-typo.mjs lint phase-3` : 0 erreur, 0 avertissement.

## Corrections

| Clé | Avant | Après | Catégorie | Justification |
|---|---|---|---|---|
| `transport:seoDesc` | `applications, parkings, avec les liens des opérateurs officiels.` | `applications et parkings, avec les liens officiels des opérateurs.` | fidélité | « بروابط المشغّلين الرسمية » : c’est le lien qui est officiel, pas l’opérateur. 153 points de code. |
| `transport:checked` | `, dernière vérification :` | `. Dernière vérification :` | localisation | Gabarit `Source : {labels séparés par listSep}{checked} {date}` : avec `listSep` = `, `, le suffixe à virgule se lisait comme une source de plus (`Source : Uber, Careem, dernière vérification : …`). Le point sépare la date de la liste, comme le tiret de l’arabe (« — آخر تحقق »). |
| `groups.0.sections.0.paras.0` | `recherchez la date de votre voyage dans le moteur de réservation` | `lancez une recherche à la date de votre voyage dans le moteur de réservation` | fidélité · naturel | « ابحث بتاريخ رحلتك » = chercher *avec* la date, non chercher la date. |
| `groups.0.sections.2.paras.1` | `la réservation en ligne accepte les cartes de paiement` | `la réservation en ligne se règle par carte de paiement` | naturel | Sujet inanimé qui « accepte » : calque de « يقبل الحجز الإلكتروني » (STYLE §9.2). |
| `groups.0.sections.3.after.0` | `vérifiez votre jour de voyage lors de la réservation.` | `vérifiez-les pour votre jour de voyage au moment de réserver.` | fidélité · naturel | « تأكّد من يوم سفرك في الحجز » : il s’agit de vérifier les horaires du jour choisi, pas le jour lui-même ; `les` reprend `Les horaires` de la même phrase. |
| `groups.0.sections.5.src.0.label` | `Autorité de la chaussée du Roi-Fahd` | `King Fahd Causeway Authority` | terminologie | Même organisme que « المؤسسة العامة لجسر الملك فهد » de data-visa (`links.rows.8.org`, `arrive.land`), gardé sous sa forme latine déclarée (consigne du chef de projet, rulings §8) ; une seule forme dans les deux pages. |
| `groups.1.sections.0.table.rows.3.1` | `via Al-Qaisariyah et la gare` | `via le souk Al-Qaisariyah et la gare` | terminologie | « القيصرية » = le souk ; glossaire `qaisariyah` = `le souk Al-Qaisariyah`. Sans nom générique, le lecteur ne sait pas ce qu’est Al-Qaisariyah. |
| `groups.1.sections.0.table.rows.7.1` | `D’Al-Qaisariyah à la ville d’Al-Omran 6` | `Du souk Al-Qaisariyah à la ville d’Al-Omran 6` | terminologie | Idem. |
| `groups.1.sections.2.paras.0` | `via l’application Uber et connaître le prix avant de commander.` | `via l’application Uber, qui en indique le prix avant la commande.` | naturel | Répétition `commander … commander`. Le fait (« معرفة السعر قبل الطلب ») est conservé. |
| `groups.1.sections.5.src.0.label` | `Municipalité d’Al-Ahsa : Mawaqif` | `Municipalité d’Al-Ahsa : « Mawaqif »` | typo | Cohérence du nom sur la page (STYLE §9.13) : `« Mawaqif »` entre guillemets dans le paragraphe et la légende du tableau. |

## Conservé, avec réserve
- `transport:srcLabel` `Source :` au singulier devant une liste de 1 à 4 sources : fidèle à « المصدر: » ; un éditeur français écrirait plutôt `Sources :`. Non modifié (choix du traducteur défendable, notes (هـ)) ; au chef de projet d’harmoniser avec data-emergency (`Sources :`).
- `groups.0.sections.5.h` `Par la route depuis les pays du golfe Arabique` : forme admise par le glossaire (`arabian-gulf` : « les pays du golfe Arabique ») et fidèle à « دول الخليج ». Le corps passe ensuite au nom officiel du CCG. Gardé.
- `groups.0.sections.5.src.2/3` `L’Autorité :` : abrégé sans antécédent dans la ligne (« الهيئة: ») ; fidèle à l’arabe, gardé. Voir point 3 ci-dessous.
- `poste frontière` / `postes frontières` sans trait d’union : graphie admise (TLFi) ; le Larousse donne aussi `poste-frontière`. Non modifié.
- `Khafji`, `Jubail` sans `Al-` : demande de glossaire du traducteur, à trancher (voir ci-dessous).
- Avertissements de page de `lintFr` (texte concaténé) : `propose` ×5 (sujets = entreprises, pas des lieux), parenthèses et énumérations issues des tableaux et des légendes de la source. Aucun au niveau du champ.

## Pour le chef de projet / l’agent d’intégration
1. **Cellules non extraites (intégration).** `src/data/transport.ts` l. 104 et 142 : horaires Darb Alwatan `14:00`, `22:40`, `09:00`, `17:30`, `09:30`, `13:30`, `18:00`, `22:00` → `14 h`, `22 h 40`, `9 h`, `17 h 30`, `9 h 30`, `13 h 30`, `18 h`, `22 h` (sans zéro initial) ; tarifs taxi `2.1`, `0.9`, `10` → `2,1`, `0,9`, `10`.
2. **Gabarits.** `TransportView.astro` l. 47 et 79 : `{C.reviewed} {C.date}` et `{C.srcLabel} {labels joints par C.listSep}{C.checked} {C.date}`. Vérifié avec `listSep` = `, ` et `checked` = `. Dernière vérification :` → « Source : SAR : réseau ferroviaire, SAR : catégories de billets. Dernière vérification : 17 octobre 2026 ». `C.date` du fichier `transport.fr.ts` doit être une date française (`17 octobre 2026`, mois en minuscule). Aucun gabarit à pluriel ni à préposition variable dans cette page (pas de `à` + nom à article du type `Le Caire`).
3. **`L’Autorité :` (src.2/3).** Proposer `ZATCA :` (comme l’anglais) ou le nom complet ; décision au propriétaire, l’arabe porte la même ellipse.
4. **« Mawaqif » / « Mawgif ».** Le système (« مواقف ») et l’application (« موقف ») sont distingués comme dans l’arabe ; l’anglais les confond. Graphie latine officielle du système non vérifiée.
5. **Al-Hofuf / Hofuf** dans « تسمّيه شركات الطيران «الهفوف» » : le glossaire donne `Al-Hofuf` ; les moteurs de réservation affichent `Hofuf`. Je soutiens la note du traducteur : au propriétaire.
6. **Glossaire.** J’appuie : `la chaussée du Roi-Fahd` (rulings §10), `l’aéroport international Roi-Fahd`, `SAR`, `SAPTCO`, `flyadeal`, `Darb Alwatan`, `pays du CCG`. J’amende : « مؤسسة جسر الملك فهد » → `King Fahd Causeway Authority` (forme déclarée, alignée sur data-visa), et non `l’Autorité de la chaussée du Roi-Fahd`. À trancher : `Khafji` / `Al-Khafji` et `Jubail` / `Al-Jubail` (la règle du noyau latin du site donnerait `Al-` ; l’usage français courant l’omet) ; « القيصرية » seule doit-elle toujours porter `le souk` (je l’ai ajouté ici, comme dans le glossaire).
7. **Source arabe.** Aucune nouvelle erreur factuelle repérée ; titre « دول الخليج » / corps « دول مجلس التعاون » (déjà relevé par le traducteur).

## Bilan
10 corrections : fidélité 3, naturel 3 (dont 2 croisées avec fidélité), terminologie 3, typo 1, localisation 1.

| Critère | Note /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9 | — |
| Naturel et fluidité | 8,5 | Quelques tournures de liste administrative héritées de la source (`exige … et que le véhicule vous appartienne`) ; acceptables. |
| Terminologie et cohérence | 8,5 | Formes non encore au glossaire (Khafji, Jubail, Mawaqif, catégories de billets SAR). |
| Adéquation culturelle et style touristique | 9 | — |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 8,5 | Cellules horaires et tarifaires hors `ar.json` à localiser à l’intégration (point 1). |
