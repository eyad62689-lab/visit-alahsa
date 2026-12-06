# Révision — functional-report-404 (sample-1)

Réviseur : 02-reviseur. Source : `ar.json` (39 clés). Sortie : `fr.rev.json` (mêmes clés, même ordre ; 4 clés modifiées, 4 corrections).

## Corrections

| Clé | Avant | Après | Catégorie | Preuve |
|---|---|---|---|---|
| `ReportView.pagePh` | Lien de la page ou nom du lieu à visiter | Lien de la page ou nom du lieu | terminologie | Décision 5 : «معلم» dans une phrase qui évoque la page devient `lieu`, et « lieu à visiter » est proscrit |
| `ui:search.idle` | …parmi les lieux à visiter et les pages d’Al-Ahsa. | …parmi les lieux et les pages d’Al-Ahsa. | terminologie | Décision 5 (ar «معالم الأحساء وصفحاتها», la phrase évoque les pages) |
| `ui:search.escHint` | pour fermer, flèches pour naviguer, Entrée pour ouvrir le résultat | pour fermer · flèches pour naviguer · Entrée pour ouvrir le résultat | typo | Décision 7 : le point médian de la source est rétabli |
| `ReportThanksView.d` | corrigera ce qui se confirme | corrigera ce qui sera confirmé | naturel | ar «ويصحح ما يثبت منها» : « ce qui se confirme » est peu idiomatique, tandis que le passif futur suit la vérification annoncée |

Vérifié sans changement : `Signaler une erreur` / `le signalement` (termbase), `Accueil`, `Sites à visiter` (`nav.attractions`, termbase), `Fil d’Ariane`, `lang.suggest` en français (décision 9), `vous` partout, verbes à l’infinitif pour les actions d’interface (`Fermer`, `Partager`, `Envoyer le signalement`), l’espace finale de `form.honeypot`, `name@example.com`, aucun tiret long (`msgPh` scindée), `search.placeholder` avec `site` (décision 5 : la phrase ne mentionne pas la page).

## Points signalés, non tranchés

1. **`search.placeholder` « un site, une expérience, un lieu… »** : la forme est conforme à la décision 5, mais « site » dans un champ de recherche de site web reste ambigu pour le lecteur. Je ne l’ai pas modifiée. Il faut voir si la décision 5 doit traiter les champs de recherche comme des « phrases qui évoquent le site ».
2. **Sujet technique relevé par le traducteur** : le script 404 ne détecte pas le préfixe `fr`, et les tableaux `HOME`/`LIST` n’ont pas d’entrée `fr`. Ce point relève de l’intégration.

## Notes (texte après révision)

| Critère | /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9,5 | — |
| Naturel et fluidité | 9 | — |
| Terminologie et cohérence | 9 | — (point 1) |
| Adéquation culturelle et style touristique | 9 | — |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 9 | — (dépend de l’intégration, point 2) |
