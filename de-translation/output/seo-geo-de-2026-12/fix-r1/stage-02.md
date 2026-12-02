# fix-r1 – Stage 2 (Editor)

Input `de-01.json` → output `de-02.json`. 2 of 41 ids changed. `node _measure.mjs de-02.json`: every line `ok` (no FAIL).

## Changed

- **H-B3.unesco.de.page.lead**
  - before: „… (Stätte Nr. 1563). Die Bestandteile umfassen die Palmenhaine, Festungen, …“
  - after: „… (Stätte Nr. 1563). Sie umfassen die Palmenhaine, Festungen, …“
  - reason: „Bestandteile“ stood four times in four sentences; plural verb makes „Sie“ unambiguous (not die Oase). 452 → 439 chars, all facts and the gloss kept.

- **P.lemon-farm.practical.hours.value_de**
  - before: „In der Anbausaison täglich 16:00–21:30 Uhr“
  - after: „In den Anbausaisons täglich 16:00–21:30 Uhr“
  - reason: en „growing seasons“ / ar «المواسم الزراعية» are plural; the singular narrowed the source. Plural „Saisons“ per Duden. Times unchanged.

## PASS (unchanged, read as natural German)

A1 (44 tokens, required sentence wording and description sentences kept; the park sentence stays telegraphic because a full verb clause would exceed 45 tokens), A2a, A2b, A2c, A3 (splices correctly into „… der zwölf Bestandteile der Stätte Oase Al-Ahsa …“), S-B1a, S-B1b, U-B1, U-B2a („Farmen“ per termbase category label), U-B2b, H-B1a, H-B1b („mit den Städten“ would exceed 175), H-B2a, H-B2b (146, no „Quelle“), H-B4, D-B1a, D-B1b, DESC.events.dates-festival / horse-racing / creative-ahsa („Wettbewerbe“ is in TEXT_DE acts), DESC.dining.koud (matches body_de; name kept article-less as in body_de), DESC.attractions.ameeriah (literal, not touched), P.plan.air.d, P.khuzam, P.strawberry-farm, P.salwa-beach, P.uqair-beach, P.palm-village, P.stay.hero.tail, P.attractions.list.top.jawatha, P.blog.crafts-de.seoTitle, P.plan.faq.timecur.a, P.events.answerDe.exClause, P.fruits.heroSum.lime, P.dining.koud.seoTitle_de, P.dining.alsayed, P.dining.sharq, P.stay.wahat-alezz.blurb_de, P.ui.det.nearDining.note.
