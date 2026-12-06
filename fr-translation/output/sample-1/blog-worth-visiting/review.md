# Révision — blog-worth-visiting (sample-1)

Réviseur : 02-reviseur. Source : `ar.json` (28 clés). Sortie : `fr.rev.json` (mêmes clés, même ordre ; 4 clés modifiées, 5 corrections).

## Corrections

| Clé | Avant | Après | Catégorie | Preuve |
|---|---|---|---|---|
| `fm.faq.0.a` | trois jours laissent le temps des musées, des parcs et des souks hebdomadaires | trois jours laissent du temps pour les musées, les parcs et les souks hebdomadaires | naturel | « laisser le temps des musées » ne se dit pas ; ar «تمنح مساحة للمتاحف…» |
| `body.05.p` | les murs de terre gardent | les murs de terre crue gardent | terminologie | ar «الجدران الطينية» ; termbase `mud-architecture` = `la terre crue` |
| `body.05.p` | célébrée après Médine | célébrée après celle de Médine | naturel | ar «أول صلاة جمعة أُقيمت بعد المدينة» : « après Médine » se lit comme une date ou un lieu ; « celle de » reprend la prière, sans fait ajouté |
| `body.06.p` | Le [souk Al-Qaisariyah](…) commerce depuis plus de deux siècles | Le [souk Al-Qaisariyah](…) vit du commerce depuis plus de deux siècles | langue | « commercer » n’a pas un lieu pour sujet ; ar «يتاجر منذ أكثر من قرنين» |
| `body.16.li` | couvrent toute la table | font le tour de la table | naturel | « couvrir la table » = mettre la nappe ; ar «يغطيان المائدة» = couvrent tout le sujet |

Vérifié sans changement : la plus grande oasis du monde, le golfe Arabique, Mes lieux enregistrés (décision 1), la grotte (décision 4), les gloses de premier emploi (Jabal Al-Qarah, bisht, Qasr Ibrahim, Dougha Al-Gharash), les liens et le gras (même nombre que l’arabe), 2,5 millions, aucun tiret long. La description fait 154 caractères et le titre 49.

## Points signalés, non tranchés

1. **Dougha ou Duqa** (`body.07.p`) : l’ancre arabe dit «دوغة», le chemin dit `دوقة`. Le point figure déjà sur la liste du propriétaire (décisions) ; le texte est conforme au termbase.
2. **`fm.description`** : «تجربة لا تشبه غيرها في السعودية» devient « ce qui distingue … en Arabie saoudite ». Le sens est préservé, mais « la plus grande oasis du monde en Arabie saoudite » peut se lire comme une localisation. Le texte n’a pas été modifié, car la limite de 155 caractères est presque atteinte (154) ; la question est laissée à l’intégration SEO.
3. **`fm.faq.1.a` = 47 mots** (le traducteur l’a signalé) : aucune limite ne s’applique aux FAQ du blog dans le brief. À trancher si la règle des 35 à 45 mots s’étend aux FAQ.
4. **`body.08.p` « premier port maritime de l’est du Royaume »** : l’arabe est ambigu (premier dans le temps ou en importance ?). La traduction conserve l’ambiguïté.
5. **Demandes de termbase du traducteur** (`hisy`, `maisons de potiers`, `souks hebdomadaires`) : elles restent ouvertes. `maisons de potiers` pour «بيوت الفخار» est acceptable, mais la forme doit être fixée.

## Notes (texte après révision)

| Critère | /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9 | — (seul reste le léger glissement de la description, point 2) |
| Naturel et fluidité | 8,5 | Quelques calques rythmiques de l’arabe (« la vie y bat parmi… », « tiennent le même rendez-vous ») ; ils sont acceptables mais encore perceptibles |
| Terminologie et cohérence | 9 | — |
| Adéquation culturelle et style touristique | 9 | — |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 9 | Les liens internes restent des chemins arabes, ce qui relève de l’intégration |
