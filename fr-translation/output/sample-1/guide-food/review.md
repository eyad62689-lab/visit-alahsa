# Révision — guide-food (sample-1)

Réviseur : 02-reviseur. Source : `ar.json` (45 clés). Sortie : `fr.rev.json` (mêmes clés, même ordre ; 6 clés modifiées, 6 corrections).

## Corrections

| Clé | Avant | Après | Catégorie | Preuve |
|---|---|---|---|---|
| `FoodView.heroSum` | le riz Hasawi local, … des plats populaires d’Al-Ahsa comme le harees et le mufallaq jusqu’au pain aux dattes d’Al-Ahsa | le riz Hasawi (riz local cultivé à Al-Ahsa), … depuis les plats populaires d’Al-Ahsa, comme le harees et le mufallaq, jusqu’au pain aux dattes d’Al-Ahsa | terminologie | Décisions 8 et 12 : la glose `riz local cultivé à Al-Ahsa` accompagne le premier emploi dans le corps et couvre «المحلي». La construction « des … jusqu’au » est corrigée en « depuis … jusqu’au » (ar «من … إلى») |
| `FoodView.methodP2` | Lorsque quatre fiches mentionnent … (…), elles décrivent | Les quatre fiches qui mentionnent … (…) décrivent | naturel | « Lorsque » rendait conditionnel un fait ; ar «أمّا ما تذكره أربعُ بطاقاتٍ … فيصف» |
| `dishes.hasawi-rice.pre` | un riz local d’Al-Ahsa cuit avec | du riz Hasawi local, cuit avec | terminologie | ar «أرزٌ أحسائي محلي» ; le termbase `hasawi-rice` couvre «الأرز الأحسائي» = `le riz Hasawi`. Cela supprime aussi la répétition « d’Al-Ahsa … d’Al-Ahsa » dans la même phrase |
| `dishes.mandi.pre` | un plat qui raconte une oasis où l’on a connu la générosité | un plat qui raconte l’histoire d’une oasis qui connaissait la générosité | fidélité | ar «يروي حكاية واحةٍ عرفت الكرم» : le sujet est l’oasis, pas un « on » indéfini, et le mot «حكاية» manquait |
| `dishes.date-bread.alt` | saj, plaque de cuisson, | saj, plaque de cuisson bombée, | terminologie | Glose du termbase `saj` = `plaque de cuisson bombée` |
| `dishes.date-bread.pre` | parsemé de nigelle, ou « graine noire » | parsemé de nigelle, ou cumin noir | localisation | ar «حبّة البركة (الحبّة السوداء)» : le second nom arabe a pour équivalent français usuel « cumin noir », alors que « graine noire » est un calque qui ne nomme rien en français |

Vérifié sans changement : `lomi (citron vert séché)` et jamais `citron noir`, les noms « pain aux dattes » et « pain rouge » associés dans la même fiche, aucun ajout « Hasawi » sur le pain rouge (l’arabe ne le porte pas), la flèche `→` en LTR, les boutons à l’infinitif, `beurre clarifié`, `nigelle`, `jareesh`, `tannour`, `dallah`, le ramadan en minuscule, le titre SEO (54 caractères) et la description (143 caractères). Les images de la source (mandi, harees, sagou) ont été conservées sans ajout.

## Points signalés, non tranchés

1. **Gloses de `harees` et `mufallaq` au premier emploi** (`heroSum`) : elles sont absentes. Les fiches les définissent quelques lignes plus bas. Par ailleurs, la glose du termbase pour `harees` (« longuement mijotés ») porte une durée que l’arabe de cette page ne dit pas (le traducteur a écarté « ساعات طوال » de l’anglais). Je ne l’ai pas insérée. Il faut décider si la décision 12 impose la glose dans le chapô quand la fiche définit le terme, et revoir la glose du termbase.
2. **« la capitale du palmier »** (`balaleet.pre`) : l’affirmation n’a pas de source (déjà sur la liste du propriétaire). Elle est traduite telle quelle.
3. **`seoTitle` sans « populaires »** («8 أكلات شعبية») : l’omission est due à la limite de 60 caractères (avec ce mot, on arrive à 64). Le titre est conservé ; une perte de nuance est acceptée.
4. **Gloses dans les textes alternatifs** (`saj`, `dallah`) : la décision 12 limite les gloses au corps. Ces deux termes n’y apparaissent pas, donc les gloses sont maintenues dans les `alt`. Il faut confirmer que l’`alt` est bien concerné.

## Notes (texte après révision)

| Critère | /10 | Ce qui l’empêche d’atteindre 9 |
|---|---|---|
| Exactitude et fidélité | 9 | — |
| Naturel et fluidité | 8,5 | Les fiches lyriques (mandi, sagou) suivent fidèlement des images arabes très chargées (« se confie aux entrailles de la terre », « joyau translucide ») ; c’est fidèle, mais à la limite du registre descriptif visé par STYLE §1 |
| Terminologie et cohérence | 9 | — (point 1 ouvert) |
| Adéquation culturelle et style touristique | 8,5 | Même réserve sur le lyrisme, qui vient de la source |
| Langue et typographie | 9 | — |
| Complétude de la localisation | 9 | — |
