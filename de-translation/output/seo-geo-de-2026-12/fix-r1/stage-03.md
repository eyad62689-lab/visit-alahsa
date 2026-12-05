# fix-r1 – Stage 3 (Localizer, DACH)

Input `de-02.json` → output `de-03.json`. 0 of 41 ids changed. `node _measure.mjs de-03.json`: every line `ok` (no FAIL).

## Considered and rejected (fence or measured limit)

- **DESC.events.creative-ahsa.seoDesc** – a gloss for „Freej“ (e.g. „(Wohnviertel)“) would help a DACH reader, but 154 + gloss > 160; „Traditioneller Freej“ is also the page's own place name in TEXT_DE. Kept.
- **P.dining.sharq.description_de** – „Hasawi-Reis“ is glossed in body_de („der Reis aus Al-Ahsa“); repeating the gloss pushes the description over 160. Kept (gloss rule: once per page, body text).
- **A1.jawatha-mosque.answer_de** – en/ar „per person“ for the park fee: „pro Person“ would raise C24 tokens 44 → 46 (> 45). Kept; not a new fact lost relative to HEAD (old wording also lacked it).
- **H-B4.plan.C.de.lead** – „Hofufs Altstadt, dann Oase und Küste“ matches ar «الهفوف التراثية ثم الواحة وساحلها»; no planning detail may be added. Kept.
- **P.plan.faq.timecur.a** – „mitteleuropäischen Zeit (MEZ)“ reads correctly for DE/AT/CH; no summer-time claim added. Kept.
- **U-B1.seo-benefits.free.de** – „Besuch kostenlos“ fits mosques, souqs and open sites alike for all three markets; „Eintritt frei“ is the blocker. Kept.
- **D-B1a / D-B1b** – Swiss wording states only what the EDA states; no exemption reading, no own rule. Kept.

## PASS (unchanged)

All 41 ids, including A2a–c, A3, S-B1a/b, U-B2a/b, H-B1a/b, H-B2a/b, H-B3, DESC.events.dates-festival / horse-racing, DESC.dining.koud, DESC.attractions.ameeriah (literal, not touched), P.plan.air.d, P.lemon-farm, P.khuzam, P.strawberry-farm, P.salwa-beach, P.uqair-beach, P.palm-village, P.stay.hero.tail, P.attractions.list.top.jawatha, P.blog.crafts-de.seoTitle, P.events.answerDe.exClause, P.fruits.heroSum.lime, P.dining.koud.seoTitle_de, P.dining.alsayed, P.stay.wahat-alezz.blurb_de („Khudud-Quelle“ glosses „Ain“ once), P.ui.det.nearDining.note.

No fact added, none removed.
