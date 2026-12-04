# seo-r1 — seoTitle / seoDescription for ahsa-irrigation-project-de (C72)

Base: branch `content/blog-ahsa-irrigation-project`. Problem: the approved German article (92/100) has no `seoTitle`/`seoDescription`, so `<title>` core = `title` (99 code points, limit 60) and meta description = `description` (215, limit 160). Fix on the precedent of crafts-de / hasawi-lomi-de / tarafa-ibn-al-abd-de: two new frontmatter keys only; `title`/`description` (H1, card) unchanged. No repo file outside this folder edited; no build.

Sources: en `seoTitle` "Al-Ahsa Irrigation and Drainage Project: 55 Years On"; en `description` (160) "How the Al-Ahsa irrigation and drainage project, opened 1 December 1971, drained water flooding and salting the oasis, and where to see it, up to Al-Asfar Lake."

Lengths are code points (`[...s].length`), measured after every stage.

## Stages
- **01 translator** (`de-01.json`): title = termbase name without article + „: 55 Jahre“ (60). The full termbase name („das Bewässerungs- und Entwässerungsprojekt von Al-Ahsa“, 54 with article) leaves no room in 160 for date + flood/salt + where + Al-Asfar-See (full-name drafts measured 165–191). Description therefore uses the termbase short form „das Projekt“ (the title shown beside it in the result carries the full name) and moves „Al-Ahsa“ into „die Al-Ahsa-Oase“ (termbase). Draft mirrors the en „How … and where …“ frame: „Wie das am 1. Dezember 1971 eröffnete Projekt das Wasser ableitete, das die Al-Ahsa-Oase überflutete und versalzte, und wo Sie es sehen – bis zum Al-Asfar-See.“ (159). Title 60.
- **02 editor** (`de-02.json`): the „Wie …, und wo …“ headline fragment is an English calque with a dangling „und wo Sie es sehen“. Rewritten as two declarative sentences: „Das am 1. Dezember 1971 eröffnete Projekt leitete das Wasser ab, das die Al-Ahsa-Oase überflutete und versalzte. Seine Spuren sehen Sie bis zum Al-Asfar-See.“ (157). „Spuren“ = the approved German description's own word. Title unchanged („55 Jahre“ = en „55 Years On“; „nach 55 Jahren“ would be 63).
- **03 localizer** (`de-03.json`): 0 changes. Fence: no room and no licence for any addition.
- **04 benchmarker / fence** (`de-04.json`): 0 changes. Fact diff vs en: opened 1 December 1971 ✓; drained water ✓ (past tense, as en „drained“); flooding ✓ „überflutete“; salting ✓ „versalzte“; the oasis ✓; where to see it ✓ „Spuren sehen Sie“; up to Al-Asfar Lake ✓ „bis zum Al-Asfar-See“; 55 years ✓ (title). Nothing added, nothing deleted. Names: termbase forms only. Considered and rejected: „Al-Ahsas Bewässerungs- und Entwässerungsprojekt“ (genitive form, not the termbase form; note forbids recasting), „Seit 1971 leitet …“ (turns the en past into an ongoing claim).
- **05 proofreader** (`de-05.json`): 0 changes. Checklist: 1 Rechtschreibung PASS (ß/ü correct, „Entwässerungsprojekt“ one word, „Bewässerungs- und“ Ergänzungsstrich) · 2 Durchkopplung PASS (Al-Ahsa-Oase, Al-Asfar-See) · 3 Grammatik PASS (das Projekt → „Seine Spuren“; relative clause „das die … Oase“; „bis zum“ masc. der See) · 4 Anrede PASS (Sie, no du) · 5 Termbase 100 % PASS · 6 Interpunktion PASS (comma before relative clause; colon in title) · 7 Datum PASS „1. Dezember 1971“, Latin digits only · 8 Denglisch PASS · 9 Glossierung PASS (no gloss in meta; „Gelber See“ gloss stays in body) · 10 Struktur PASS (two new keys only).

## Final (`de-final.json` = stage 5)
- `seoTitle`: „Bewässerungs- und Entwässerungsprojekt von Al-Ahsa: 55 Jahre“ — 60 (range 30–60).
- `seoDescription`: „Das am 1. Dezember 1971 eröffnete Projekt leitete das Wasser ab, das die Al-Ahsa-Oase überflutete und versalzte. Seine Spuren sehen Sie bis zum Al-Asfar-See.“ — 157 (range 110–160).
- Dropped facts: none. Only the full project name is shortened to the termbase short form „das Projekt“ in the description (the title carries the full name).

## Termbase hits
- „das Bewässerungs- und Entwässerungsprojekt von Al-Ahsa · Kurzform: das Projekt“ (batch article-ahsa-irrigation-project) — title uses the full form (article dropped in headline style), description the short form.
- „die Al-Ahsa-Oase“ (unesco.at + visitsaudi).
- „der Al-Asfar-See (Gelber See)“ — gloss once in body; not repeated in meta.
- style_rules: date „1. Dezember 1971“.
No termbase additions (`termbase-additions.json` = []).

## Integrator
Insert in `src/content/blog/ahsa-irrigation-project-de.md`: `seoTitle` after `title`, `seoDescription` after `description` (as in crafts-de.md). Merge `tm-additions.json` into `de-translation/memory/tm.json` `pairs`. Stages 6–7 for the independent reviewer.
