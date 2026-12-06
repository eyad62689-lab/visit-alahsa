# Révision — attraction-jabal-al-qarah (sample-1)

Réviseur : 02-reviseur. Source : `ar.json` (39 clés). Sortie : `fr.rev.json` (mêmes clés, même ordre ; 14 clés modifiées, 15 corrections).

## Corrections

| Clé | Avant | Après | Catégorie | Preuve |
|---|---|---|---|---|
| `fm.summary` | fraîches en été et chaudes en hiver | fraîches en été et tièdes en hiver | fidélité | ar «تدفأ في الشتاء» = deviennent tièdes, pas chaudes ; même forme que le blog |
| `fm.answer` | …appartient au site UNESCO. Ses 12 cavités restent vers 20 °C par plus de 40 °C. Ouvert tous les jours, de 8 h à 23 h. Billet adulte 50 SAR via Terre des civilisations. | …appartient au site UNESCO. Ses 12 grottes restent vers 20 °C par plus de 40 °C. Ouvert chaque jour, 8 h – 23 h. Billet adulte 50 SAR via « Terre des civilisations ». | terminologie | Décisions 4 (grotte) et 6 (guillemets). Le compte reste à 45 mots (`\s+`, guillemets compris) : un mot est gagné par « chaque jour », un autre par la forme de plage horaire. Tous les nombres (12, 20, 40, 8, 23, 50) figurent dans le corps ou la fiche (vérifié par script) |
| `fm.description` | …Ouvert tous les jours, de 8 h à 23 h. Billet adulte 50 SAR via Terre des civilisations. | …Ouvert chaque jour, 8 h – 23 h. Billet adulte 50 SAR via « Terre des civilisations ». | terminologie | Décision 6. Les trois phrases sont des sous-chaînes littérales de `fm.answer` (vérifié). 147 caractères |
| `fm.practical.0.value` | Tous les jours, de 8 h à 23 h (…) | Tous les jours, 8 h – 23 h (…) | typo | STYLE §4 : dans les fiches, la plage horaire s’écrit `8 h – 23 h` ; `de … à …` est réservé à la prose |
| `fm.practical.2.label` | Convient aux | Convient pour | langue | « aux » ne s’accorde pas avec « photographie » ni avec « jours de forte chaleur » |
| `fm.practical.2.value` | Familles, photographie, jours de forte chaleur | Familles · photographie · jours de forte chaleur | typo | Décision 7 : le point médian de la source est rétabli |
| `fm.faq.2.a` | Ses cavités gardent … 20 °C : on y trouve une agréable fraîcheur… | Les grottes gardent … 20 °C, d’où une agréable fraîcheur… | terminologie | Décision 4. « Ses » n’avait pas d’antécédent dans la réponse ; ar «فتحتفظ» marque une conséquence, d’où « d’où » plutôt que les deux-points |
| `fm.faq.3.q` | Combien de cavités compte… | Combien de grottes compte… | terminologie | Décision 4 (ar «مغارات») |
| `fm.faq.3.a` | 12 cavités aux formes variées | 12 grottes aux formes variées | terminologie | Décision 4 |
| `body.p01` | parcourue de cavités et de passages | parcourue de grottes et de passages | terminologie | Décision 4 (ar «مغارات وممرات») |
| `body.p03` | ses cavités servaient de refuge | ses grottes servaient de refuge | terminologie | Décision 4 |
| `body.p05` | compte 12 cavités | compte 12 grottes | terminologie | Décision 4 |
| `body.p05` | la température des cavités | la température des grottes | terminologie | Décision 4 |
| `body.p10` | la carte des sites à visiter | la carte des sites | terminologie | Décision 5 (« lieu à visiter » proscrit) ; alignement sur le blog (`carte des sites`) |
| `body.p14` | consultez 48 heures à Al-Ahsa. | consultez l’article « 48 heures à Al-Ahsa ». | localisation | Le corps est en texte brut et ne porte donc pas de lien. Sans marque, le titre se lisait comme une durée ; il est désormais nommé et mis entre guillemets |

Vérifié sans changement : chaleur en hiver et non la nuit (décision du propriétaire), le Jabal n’est pas qualifié de « site UNESCO » dans le corps (élément constitutif, l’Oasis de l’Est), la grotte Naqa, « Jabal Al-Shaban », Al-Tuwaither, Al-Dalwah, `par l’intermédiaire de` pour «عبر», 1,5 km, 10 %, aucun lien ni gras dans le corps.

## Points signalés, non tranchés

1. **« site UNESCO » dans `fm.answer`** (`appartient au site UNESCO`) : la forme est conservée pour tenir dans la limite de 45 mots, et elle situe le Jabal dans le site sans le qualifier. Si le propriétaire juge que STYLE §3 l’exclut aussi ici, il faudra retirer un autre mot (par exemple « dans »), au prix de la fluidité.
2. **« 8 h – 23 h » dans la réponse et la description** : il s’agit d’une forme de fiche dans un champ semi-rédigé, choisie pour respecter les 45 mots après l’ajout des guillemets (décision 6). Elle est à valider, car la forme rédigée « de 8 h à 23 h » donne 46 mots.
3. **« toute l’année » dans `fm.faq.2.a`** : cette mention ne figure pas dans le corps (déjà sur la liste du propriétaire).
4. **Ambiguïté de « 1,5 km »** (`body.p05`) : la distance peut être le total ou valoir pour chaque passage (déjà sur la liste du propriétaire). L’ambiguïté est conservée.
5. **« pendant les vacances » pour «العطلات»** : le mot arabe couvre aussi les jours fériés. La forme est conservée faute de précision dans la source.
6. **Noms des grottes Nashab, Eid, Mahyoub et Bu Saleh** : aucune n’a d’entrée propre dans le termbase. Une entrée est demandée (déjà demandée par le traducteur).

## Notes (texte après révision)

| Critère | /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9 | — |
| Naturel et fluidité | 8,5 | La réponse et la description restent télégraphiques (« Billet adulte 50 SAR via… ») à cause de la limite de 45 mots ; une forme plus rédigée est impossible sans perte d’information |
| Terminologie et cohérence | 9 | — |
| Adéquation culturelle et style touristique | 9 | — |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 9 | — (renvois en texte brut : à l’intégration de décider s’il faut des liens hors du corps) |
