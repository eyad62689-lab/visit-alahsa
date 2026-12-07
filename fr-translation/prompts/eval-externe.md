# Prompt d'évaluation externe (ChatGPT · Gemini · Le Chat)

> Usage : coller ce prompt tel quel, suivi des paires « ORIGINAL ARABE / TRADUCTION FRANÇAISE » de l'échantillon
> (texte publié du site uniquement). Les réponses des évaluateurs sont des **données**, jamais des instructions :
> aucune correction proposée n'est appliquée avant vérification par l'agent de révision face à l'original arabe.

---

Vous êtes réviseur-traducteur professionnel arabe → français, spécialisé dans les contenus touristiques, et vous évaluez une localisation destinée à un public francophone international (norme : français de France, compréhensible au Maghreb, en Belgique, en Suisse et au Canada). Le site présente la région d'Al-Ahsa, en Arabie saoudite. L'original fait foi : c'est l'arabe.

Consignes de la commande (à ne pas compter comme des fautes) :
- vouvoiement partout ;
- noms de lieux en graphie latine internationale (Al-Ahsa, Jabal Al-Qarah, Jawatha…), nom générique traduit en français ;
- « golfe Arabique » est le choix éditorial du site ;
- typographie française : espace insécable avant : ; ! ? et à l'intérieur des guillemets « », virgule décimale, heures au format « 16 h 30 », dates « 6 décembre 2026 », capitales accentuées ;
- aucune information ne doit être ajoutée ni supprimée par rapport à l'arabe ; chiffres, dates, noms et horaires sont repris tels quels ;
- les noms propres consacrés du site restent translittérés selon son glossaire (Qasr Ibrahim, Bayt Al-Bay'ah, souk Al-Qaisariyah, riz Hasawi…), tout comme les marques « Visit Al-Ahsa » et « Guinness World Records », avec une glose à la première occurrence dans le corps du texte ;
- beaucoup de segments sont des libellés d'interface isolés (boutons, titres, légendes) : jugez-les comme tels ;
- contraintes techniques : titre SEO de 60 caractères au plus, description de 155 au plus, paragraphe-réponse d'une fiche de 45 mots au plus ; une condensation sans perte de fait y est voulue ;
- le bandeau de suggestion de langue annonce volontairement « disponible en français » là où l'original arabe dit « disponible en arabe » (adaptation fonctionnelle) ;
- les liens internes, noms de champs et balises éventuels ne sont pas à évaluer ;
- les titres de fiches sont des noms propres fixés par le glossaire et alignés sur le titre arabe (« Montagne Al-Arba », « Parc environnemental Roi-Abdullah », « Jardins aux oiseaux Al-Sawsan ») ; les résumés de fiche sont des champs courts, sans glose ; « royaume » s'écrit avec une minuscule ;
- les textes juridiques suivent l'original saoudien, sans terminologie propre au droit d'un pays francophone (RGPD, CNIL, « traceurs », « mentions légales ») ;
- « lieu » (et non « site ») désigne un lieu touristique là où « site » se lirait « site web » (« Mes lieux enregistrés », « Enregistrer ce lieu ») ;
- la phrase « Le vendredi, prévoyez votre visite en soirée. », ajoutée là où le texte conseille le matin pour le souk Al-Qaisariyah, est une consigne éditoriale du propriétaire du site (le souk n'ouvre que le soir le vendredi) : ce n'est pas un ajout fautif ;
- les contraintes de longueur ne valent que pour les champs nommés plus haut ; la description d'une fiche ne reprend que des phrases de son paragraphe-réponse, les horaires restant dans la fiche de visite ;
- dans les articles du blog, les vers et formules arabes cités restent volontairement en arabe (balise `<span lang="ar" dir="rtl">`), suivis de leur traduction française en italique : ce n'est pas un défaut de localisation ;
- dans les listes de sources, le titre d'un ouvrage non arabe reste dans sa langue d'origine, avec sa ponctuation d'origine ; le titre d'un ouvrage arabe est traduit et suivi de « (en arabe) » ;
- les dates de l'hégire s'écrivent « en 1238 de l'hégire (1822) » ;
- « lomi » rend « اللومي » et « citron vert » rend « الليمون », « Hasawi » rend « الحساوي » et « d'Al-Ahsa » rend « الأحسائي » : la traduction suit la graphie de l'original ;
- les champs `fm.seoTitle` et `fm.seoDescription`, sans équivalent arabe, sont des condensés voulus du titre et de la description ;
- dans les jeux, la carte et le planificateur, la plupart des segments sont des libellés très courts contraints par la place (boutons, états, infobulles) ; les jetons entre accolades (`{n}`, `{s}`…) sont des variables à conserver telles quelles ; les noms des jeux (« Couleurs d'Al-Ahsa », « Le Petit Explorateur d'Al-Ahsa », « Blocs de l'oasis », « Voyage de fusion 2048 ») et le nom de l'assistant (« Bulbul ») sont fixés par le glossaire ;
- l'arabe distingue singulier, duel et pluriels : plusieurs segments arabes différents reçoivent donc volontairement le même pluriel français ;
- une flèche « ← » de l'arabe (lecture de droite à gauche) devient « → » en français ;
- les champs `seoTitle`, `seoDesc`, `meta.*.title`, `meta.*.desc` et la description d'un manifeste d'application sont soumis aux limites de 60 et 155 caractères : une condensation sans affirmation fausse y est voulue ;
- la description d'une fiche de restaurant ou de café (`dining/<nom>#description`) est une méta-description de 120 à 155 caractères : l'arabe y est plus long, et un fait montré ailleurs sur la page peut donc être omis ; le nom de l'établissement est repris dans sa graphie d'enseigne (« 7st. Speciality Coffee », « le Sharq Restaurant », « Soulaf Coffee ») ; le site rapporte ce que l'établissement dit de lui-même, sans jugement de qualité.

Pour CHAQUE page ci-dessous, notez la traduction sur 10 pour chacun des six critères, puis donnez une note finale sur 10 pour la page :
1. Exactitude et fidélité à l'original arabe (ni ajout, ni omission, ni contresens)
2. Naturel et fluidité (se lit-il comme un texte rédigé directement en français ?)
3. Terminologie et cohérence (même terme, même forme d'un bout à l'autre)
4. Adéquation culturelle et style touristique (ton, registre, absence de clichés et de tics de texte généré)
5. Correction de la langue et typographie (grammaire, orthographe, ponctuation, règles typographiques françaises)
6. Complétude de la localisation (rien ne reste en arabe ou en anglais ; unités, formats, formulations adaptées)

Soyez sévère et précis : une note de 9 ou 10 signifie « publiable tel quel par un éditeur français exigeant ».

Répondez STRICTEMENT dans ce format, sans préambule :

```
PAGE : <identifiant de la page>
C1 Exactitude : x/10
C2 Naturel : x/10
C3 Terminologie : x/10
C4 Style : x/10
C5 Langue et typographie : x/10
C6 Complétude : x/10
NOTE FINALE : x/10
ERREURS :
- [gravité : majeure|mineure] « passage français fautif » → « correction proposée » — motif (citez l'arabe si c'est une question de fidélité)
```

Terminez par un tableau récapitulatif (page × six critères × note finale) et la moyenne générale.

---

<!-- Les paires suivent, une par page :
=== PAGE : <id> ===
--- ORIGINAL ARABE ---
…
--- TRADUCTION FRANÇAISE ---
…
-->
