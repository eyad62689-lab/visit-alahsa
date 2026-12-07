# blog-b: notes de traduction (ar → fr)

Articles : `jabal-qarah` (30 clés + `fm.seoTitle`, `fm.seoDescription`), `hasawi-lomi` (36 clés + `fm.seoDescription`), `hasawi-lomi-history` (82 clés + `fm.seoTitle`). Total `fr.json` : 152 clés, ordre de `ar.json`, chaque clé SEO ajoutée placée juste après sa clé de base.

## 1. Clés SEO ajoutées (rulings §5, constraints « الرأس »)
Mesures en points de code, après `fr-typo fix` :

| Clé | Base | Ajout |
|---|---|---|
| `jabal-qarah::fm.title` 64 | > 60 | `fm.seoTitle` 54 |
| `jabal-qarah::fm.description` 230 | > 160 | `fm.seoDescription` 153 |
| `hasawi-lomi::fm.title` 89 | `fm.seoTitle` déjà dans la source | `fm.seoTitle` 56 (clé source) |
| `hasawi-lomi::fm.description` 219 | > 160 | `fm.seoDescription` 146 |
| `hasawi-lomi-history::fm.title` 75 | > 60 | `fm.seoTitle` 52 |
| `hasawi-lomi-history::fm.seoDescription` 159 | clé source | (aucun ajout) |

Abrègements de ces champs (permis par phase-3 §7, le contenu reste dans le corps) : `jabal-qarah` seoTitle sans « de visite » ; `hasawi-lomi` seoDescription sans « votre guide de » ni « annuelle » ; `hasawi-lomi-history` seoTitle « de l’Asie à Al-Ahsa » (sans « du Sud-Est » ni « jardins ») ; seoDescription « Arabie orientale » (forme STYLE §4) et « Al-Ahsa ou Al-Qatif » sans « la vérité sur la question ».

## 2. Arabe cité dans l’article (rulings §2 contre constraints.md)
- **Conflit de consignes** : `constraints.md` (hasawi-lomi-history, `body.31.p`/`body.59.ol`) demande une translittération latine seule et laisse le maintien de l’arabe balisé à l’intégration ; `rulings.md` §2 (phase 4) demande de garder l’arabe tel quel dans `<span lang="ar" dir="rtl">…</span>`, suivi d’un rendu français en italique. J’ai suivi **rulings §2** (texte plus récent, cité par le manager) et ajouté la translittération en italique (*banzahir*, *badzahr*, *bad*, *zahr*), ce qui satisfait aussi constraints.md.
- `body.31.p` : 4 segments balisés (« بَنْزَهِير », « بادزهر », « باد », « زهر ») ; `body.59.ol` : 1 segment. `body.60.ol` (« بادزهر » non listé par §2) : translittération seule, « badzahr ». FAQ (`fm.faq.3.a`, texte brut et JSON-LD) : translittération seule.
- **Lint** : la règle `AR` de `tools/fr-typo.mjs` ne fait pas d’exception pour `<span lang="ar">` (contrairement à C88(a) dans `tools/check-fr-text.mjs`, qui exclut les éléments `lang="ar"`). D’où 2 erreurs `AR` résiduelles, voulues, sur `body.31.p` et `body.59.ol`. Avec les spans masqués : 0 erreur. Si le manager préfère la translittération seule, il suffit de retirer les 5 spans.
- Les cibles de lien almaany contiennent des lettres arabes (`/ar-ar/بنزهير/`) : laissées telles quelles, octet pour octet (cible, non texte visible).

## 3. Lomi / citron vert (rulings phase-3 §9, phase-4 §4)
- « الليمون الأحسائي » → `citron vert d’Al-Ahsa` ; « اللومي الأحسائي » → `lomi d’Al-Ahsa` ; « الليمون الحساوي » → `citron vert Hasawi` ; « اللومي الحساوي » → `lomi Hasawi`. **Cause source possible (§4)** : « الحساوي » comme nom de variété hors liste des noms propres approuvés par le propriétaire, transposé `Hasawi` :
  - hasawi-lomi : aucune occurrence hors noms propres approuvés (`Exposition du lomi Hasawi`, `ferme du citron vert Hasawi`).
  - hasawi-lomi-history : `fm.title`, `fm.seoTitle` (ajoutée), `fm.description`, `fm.seoDescription`, `fm.tags.0`, `fm.faq.0.q/a`, `fm.faq.2.q/a`, `body.03.h2`, `body.04.p`, `body.05.p`, `body.32.p` (« Hasawi » comme nisba), `body.34.p`, `body.41.li`, `body.44.li`, `body.51.ol`, `body.52.ol`, `body.62.ol`.
- Glose de `lomi` en première occurrence : hasawi-lomi, aucune (la source glose déjà : `fm.title` et `body.01.p` associent « citron vert d’Al-Ahsa » et « lomi ») ; hasawi-lomi-history, `body.01.p` « lomi (citron vert d’Al-Ahsa) » (contexte du fruit). Pas de « séché » hors des endroits où la source dit « مجفف ». Jamais « noir ».
- **Écart contextuel de §9 dans hasawi-lomi-history** : l’article distingue botaniquement `الأترج` (cédrat), `الليمون` (citron, *Citrus limon*, `body.15.li`, « Forum romain ») et `الليمون الحامض (اللايم)` (citron vert, lime). J’ai rendu `الليمون` = `le citron` seulement en `body.15.li`, où l’énumération l’impose (sinon deux vagues seraient « citron vert ») ; partout ailleurs `الليمون`/`الليمون الحامض` → `citron vert` (§9). `الليمون العادي` (TM, hasawi-lomi `fm.faq.0.q`) → `citron ordinaire`, repris de la TM.
- Arbres : « شجرة لومي » → `arbre à lomi` (TM) ; « شجرة ليمون » → `arbre à citron vert`.

## 4. Mémoire de traduction et cohérence
- Repris de la TM : `hasawi-lomi::fm.faq.0.q` (identique à `events:lomi.faq.4.q`) ; formulations de `fruits.lomi.pre`, `events:lomi.sections.0.ps.0/1` (« à l’écorce fine et au jus abondant… parfum pénétrant », « arbres à lomi en production », « jus de lomi exposé au soleil puis vieilli », « coutume estivale bien ancrée ») ; `dishes.hasawi-rice.pre` (« brun rougeâtre ») ; `dishes.mufallaq.pre` ; `events:lomi.faq.1.a` (« rue Al-Salam (route d’Ain Najm), à Al-Hofuf ») ; `blog-worth-visiting body.13.li` (« Planifiez vos étapes avec la carte des sites et l’outil Mes lieux enregistrés »), « Côté pratique », « En bref », « les canaux officiels font foi ».
- Jabal Al-Qarah aligné sur `sample-1/attraction-jabal-al-qarah` : glose « ou montagne Al-Qarah » en première mention du corps ; « grottes Naqa, Eid et Mahyoub » ; « en journée » ; « au plus fort de l’été » / « douce chaleur au cœur de l’hiver » (C16 : chaleur rattachée à l’hiver) ; « silhouette » (C38) ; 28 puis 1,5 km dans une même phrase (C33) ; 2,5 millions de palmiers à la forme positive « cette étendue forme une partie d’une oasis qui compte… » (C35) ; « billets vendus via « Terre des civilisations » » ; glose « (en arabe, Ardh Al-Hadarat) » en première mention du corps (`body.09.p`).
- `riz Hasawi` (`hasawi-lomi::body.10.p`) : entrée `hasawi-rice` du glossaire pour « الأرز الأحسائي », avec sa glose de première mention « (riz local cultivé à Al-Ahsa) ».
- Titres de pages en texte de lien : `Fruits de l’oasis` (« ثمار الواحة »), `Fruits de saison d’Al-Ahsa` (« ثمار الأحساء الموسمية », TM), `Fruits d’Al-Ahsa` (« ثمار الأحساء »), `Cuisine d’Al-Ahsa`, `Planifiez votre voyage` (« خطّط لرحلتك », exemple STYLE §1 ; aucune entrée au glossaire : à confirmer, voir §6).
- Topics (aucun précédent hors échantillon) : « معالم الأحساء » → `Sites d’Al-Ahsa` ; « من خيرات الواحة » → `Richesses de l’oasis` (à harmoniser avec blog-a/c/d).
- `hasawi-lomi::body.18.p` « فلا تفوّت زيارته » → « pensez à la visiter » (`ne manquez pas` est interdit, markers.json).

## 5. Consultations de l’anglais et conflits (l’arabe gouverne)
- `hasawi-lomi-history::body.16.li` « الزنباع » : vérifié dans l’anglais (« pomelo ») → `pomelo`.
- `body.08.p`/`body.04.p` « مجموعة الببيدا » → `groupe des papedas` (anglais « papeda group »).
- **Conflit** `body.09.p` : l’arabe dit « 60 عيّنة » (60 échantillons), l’anglais « 60 genomes ». Rendu selon l’arabe : `60 échantillons`.
- `body.13.p` : l’arabe cite l’étude sous un titre traduit « «طريق الحمضيات» » ; rendu par le titre original « The Citrus Route Revealed » (constraints : titres dans leur langue d’origine).
- `body.17.p` : le livre de Watson est cité en arabe sous un titre traduit ; rendu par le titre original tel que l’arabe le donne dans la liste des sources (item 8) : « Agricultural Innovation in the Early Islamic World (700 to 1100) ».

## 6. Titres anglais conservés (C88(b) : à inscrire dans `FR_NAMES`)
Chaînes anglaises de deux mots ou plus présentes telles quelles dans le texte français et dans l’article anglais homologue :
- `Key lime`, `Mexican lime`, `West Indian lime` (`body.04.p`, `body.06.p`, `body.25.ol`, `body.49.ol`)
- `The Citrus Route Revealed` (`body.13.p`) et `The Citrus Route Revealed: From Southeast Asia into the Mediterranean` (`body.55.ol`)
- `Agricultural Innovation in the Early Islamic World (700 to 1100)` (`body.17.p`, `body.56.ol`) ; `Andrew M. Watson`, `Andrew Watson`
- `Wu, G. A. et al., Genomics of the origin and evolution of Citrus, Nature 554 (2018)` (`body.53.ol`, inchangé sauf typographie)
- `NC State Extension`, `APS Journals`, `Plant Pathology`, `Plant Disease`, `Al-Ghaithi et al.`, `Alhudaib et al.`
- Noms scientifiques : `Citrus × aurantiifolia`, `Citrus micrantha`, `Citrus medica`, `C. micrantha`, `C. medica`, `Candidatus Phytoplasma aurantifolia`
- `body.55.ol` : `fr-typo fix` a mis une espace insécable avant le deux-points du titre anglais (« Revealed : From… ») ; constraints l’autorise (« علامات الترقيم والمسافات »), mais la chaîne ne correspond plus octet pour octet à l’anglais. À l’intégration de décider si `FR_NAMES` doit porter les deux formes.

## 7. Demandes de glossaire (glossary-requests)
| Arabe | Forme utilisée | Source / justification | Confiance |
|---|---|---|---|
| كهف المهيوب | la grotte Mahyoub | approuvée dans l’énumération de `naqa-cave` et sample-1 (pas d’entrée propre) | مرجّح |
| الليمون القطيفي / القطيفي | citron vert Qatifi / « Qatifi » | parallèle de `citron vert Hasawi` (nisba conservée comme Hasawi) ; anglais « Qatifi lime » | مرجّح |
| البنزهير (Égypte) | banzahir | anglais « banzahir » ; translittération sans signes diacritiques | غير مؤكد |
| بَنْزَهِير / بادزهر / باد / زهر (translittérations) | *banzahir*, *badzahr*, *bad*, *zahr* | anglais ; règle sans diacritiques | مرجّح |
| المعجم الوسيط | Al-Mu’jam Al-Wasit (« le dictionnaire Al-Mu’jam Al-Wasit ») | anglais « Al-Mu'jam Al-Wasit » ; apostrophe ’ pour l’ayn (phase-3 §5) | مرجّح |
| المعاني (site) | Almaany | nom latin du site (domaine almaany.com) ; anglais « Almaany » | مؤكد |
| معجم الألفاظ الأعجمية | Dictionnaire des mots d’origine étrangère (en arabe) | traduction du titre arabe (rulings §3) | غير مؤكد |
| صحيفة الوطن | le journal Al-Watan | anglais « Al-Watan newspaper » ; modèle « le journal Al-Yaum » | مرجّح |
| أخبار 24 | Akhbaar 24 | nom latin du site (akhbaar24.com) ; anglais | مرجّح |
| هيئة سلامة الأغذية الأوروبية | l’Autorité européenne de sécurité des aliments | nom officiel français de l’EFSA | مؤكد |
| ويكيبيديا | Wikipédia (« encyclopédie Wikipédia » en première mention, comme l’arabe « موسوعة ويكيبيديا ») | forme française usuelle | مؤكد |
| جامعة ولاية كارولاينا الشمالية | l’université d’État de Caroline du Nord | traduction usuelle de NC State University | مرجّح |
| مرض المكنسة الساحرة (في الليمون الحامض) | la maladie du balai de sorcière (du citron vert) | terme phytopathologique français « balai de sorcière » | مرجّح |
| فيتوبلازما | un phytoplasme | terme français (masc.) | مؤكد |
| الببيدا | les papedas | terme botanique français « papeda » | مرجّح |
| النارنج | l’orange amère | français usuel (bigarade) | مؤكد |
| الزنباع | le pomelo | anglais « pomelo » | مرجّح |
| الليمون الحامض / اللايم | le citron vert (lime) | Larousse « lime ou citron vert » | مؤكد |
| الليمون (Citrus limon, body.15) | le citron | sens botanique du passage | مؤكد |
| الليمون العُماني | le citron vert omanais | parallèle de citron vert | مرجّح |
| الرياح الموسمية | la mousson | français usuel | مؤكد |
| العصر الميوسيني | le Miocène | français usuel | مؤكد |
| آسام / يونان / ميانمار | l’Assam, le Yunnan, le Myanmar | formes françaises (Myanmar plutôt que Birmanie, comme la source) | مرجّح |
| بلاد فارس والشام / القدس | la Perse, le Levant / Jérusalem | formes françaises usuelles | مؤكد |
| المنتدى الروماني | le Forum romain | forme française usuelle | مؤكد |
| حجر الترياق / bezoar | la pierre de thériaque ; « bezoar » gardé tel que dans l’arabe (le français dit « bézoard ») | voir §8 | مرجّح |
| خطّط لرحلتك (page) | Planifiez votre voyage | exemple STYLE §1 ; pas d’entrée au glossaire | مرجّح |
| معالم الأحساء / من خيرات الواحة (topics) | Sites d’Al-Ahsa / Richesses de l’oasis | à harmoniser entre lots | غير مؤكد |

## 8. Points pour la relecture
- `fm.faq.3.a` et `body.31.p` : « bezoar » gardé tel que l’arabe le cite (forme européenne/anglaise) ; la forme française est « bézoard ». Le relecteur peut préférer « bezoar (en français, bézoard) », mais ce serait un ajout.
- `hasawi-lomi::fm.faq.3.a` : l’arabe situe le Centre des expositions « à Al-Hofuf » (aussi dans `body.13.p`), alors que la note du glossaire `expo-center` dit que la ville du centre (Al-Hofuf ou Al-Mubarraz) est en suspens chez le propriétaire et « ne se nomme pas ». J’ai traduit la source (fidélité) ; **à arbitrer** par le manager.
- `jabal-qarah::fm.faq.1.a`/`body.14.li` « عند قرية القارة » → « au village d’Al-Qarah » (l’attraction approuvée dit « dans le village d’Al-Qarah »).
- `jabal-qarah::body.10.p` « تذكر التغطيات الصحفية » → « Selon des articles de presse » (même degré de certitude : attribution sans engagement).
- `hasawi-lomi-history::body.27.ol` « رُجّح أنها » → « qu’on l’a jugée comme l’une des causes probables » ; `body.43.li` « مرجّح » → « s’est probablement faite » ; `body.21.p`/`body.29.p` gardent « déduction raisonnable » / « du domaine du probable ».
- Pas de suggestion de visite matinale de la Qaisariyah dans ce lot (rulings §6, sans objet).

## 9. Erreurs possibles de la source arabe (non corrigées)
- `hasawi-lomi-history::body.58.ol` : PubMed 29527419 est attribué à « Euphytica 2012 » ; non vérifié, simplement transposé.
- `hasawi-lomi::body.12.p` / `fm.faq.3.a` : « غرفة الأحساء » organise seule (faq) contre « بالشراكة مع هيئة تطوير الأحساء » (corps) ; traduit tel quel dans chaque champ.

## 10. Vérifications effectuées
- `fr-typo` (normalizeFr / lintFr appliqués directement à `fr.json`, car la CLI attend `output/<lot>/<page>/`, structure absente ici) : fix → 110 champs normalisés ; lint → **2 erreurs `AR`** (spans arabes voulus de §2, voir §2 ci-dessus), 0 avertissement. Lint avec spans masqués : **0 erreur**.
- Script de contrôle : clés et ordre identiques à `ar.json` (hors 3 clés SEO ajoutées) ; aucune lettre arabe hors `<span lang="ar" dir="rtl">` ni hors cibles de lien ; cibles `](...)` identiques à l’arabe, clé par clé ; préfixes Markdown et nombre de `**` identiques ; aucune U+2014 ni U+202F ; pas de Markdown dans les FAQ ; nombres identiques (seuls écarts attendus : « سبعينيات/التسعينيات » → « années 1970/1990 », et « douze », « six cents » écrits en lettres comme dans l’arabe).
