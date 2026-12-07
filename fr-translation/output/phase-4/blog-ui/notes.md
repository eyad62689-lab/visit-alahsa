# phase-4 / blog-ui — notes du traducteur

9 clés, même ordre que `ar.json`. `fr-typo` (fonctions `normalizeFr`/`lintFr`) : 0 erreur, 0 avertissement ; aucune lettre arabe, aucune U+2014.

- `ui::meta.blog.title` : 59 points de code (« Blog d’Al-Ahsa : visite d’un ou deux jours, achats, cadeaux »). «جدول يوم أو يومين ودليل التسوق والهدايا» resserré pour tenir dans 60 : «دليل» (guide) non rendu ; le sens « achats et cadeaux » reste.
- `ui::meta.blog.desc` : 159 points de code. La tournure arabe énumère les titres d’articles comme mots-clés ; rendue par les intitulés français (« 24 heures à Al-Ahsa », « 48 heures à Al-Ahsa », « que rapporter d’Al-Ahsa », « Al-Ahsa vaut-elle la visite ») ; «اقرأ قبل أن تسافر» ← « À lire avant de partir. »
- `ui::blog.lead` : mêmes intitulés ; «رحلة أوفى» ← « un voyage plus complet ».
- `ui::blog.empty` : «المقالات في الطريق — عُد قريباً» ← « Les articles sont en préparation : revenez bientôt. » (tiret long remplacé par deux-points).
- `ui::blog.published` : « Publié le » (suivi de la date, `6 décembre 2026`) ; à vérifier à l’intégration que le gabarit place bien la date après le libellé.
- `ui::blog.back` : «← كل المقالات» ← « Tous les articles → » : la flèche suit le sens de lecture LTR, comme en/de/zh/ru (« All articles → »).
- `ui::blog.faq` : « Questions fréquentes » (TM : data-emergency, data-events, data-transport).
- `ui::blog.title` « Le blog d’Al-Ahsa » ; `ui::blog.eyebrow` « Guides et articles ».

## glossary-requests
| العربي | الصيغة | المصدر | الثقة |
|---|---|---|---|
| مدونة الأحساء | `Le blog d’Al-Ahsa` | المسرد `nav-blog` (Blog) | مرجّح |
| نُشر في | `Publié le` | — | مؤكد |
| كل المقالات | `Tous les articles →` | سابقة en/de | مؤكد |
