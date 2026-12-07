# Decisions, batch concierge-ui (de), 2026-12-07

Result: 91/100, APPROVE (accuracy 27, nativeness 26, termbase/orthography/style 19, traveller fit 9, structure 10). Threshold 90. One round, no correction loop.

## Trace files
- `de-01.json` stage 1 (translator, with notes)
- `de-03.json` stages 2+3 (editor, localizer; 5 strings changed)
- `de-05.json` stages 4+5 (benchmarker with fact fence, proofreader checklist; nothing changed, nothing removed by the fence)
- `blind-input.r1.txt`, `blind-reader.r1.md` stage 6 (reader saw the German and the on-screen placement only; 26 observations; comprehension 7.5/10, naturalness 7.5/10)
- `judge-r1.json` stage 7 (rulings: 12 applied, 13 rejected, 1 source; 12 strings edited)
- `final.json` = `strings.json` (the deliverable, 42 keys in source order)
- `source-issues.md`, `termbase-additions.json` (candidates, not merged)
- `mkblind.cjs`, `finalize.cjs` (helpers: blind input builder; key, placeholder and ellipsis check, tm merge)

## Wording decisions (by precedent, no owner question)
1. Name: „Bulbul“, Latin script, no article (published advisor.* strings, termbase „der Berater Bulbul“).
2. Register: Sie everywhere, also in `advisor.chip4`, the sentence the visitor sends to Bulbul („Bitte planen Sie mir eine zweitägige Reise“). Site rule: no du anywhere.
3. Ellipsis: „ …“ with a preceding space, as in the published „Bulbul schreibt …“ and „Schreiben Sie Ihre Frage …“. Status lines carry the subject „Bulbul“ like the published `advisor.thinking`.
4. «لوحة الرحلة» / trip board = „Reiseplan“; its content «الخطة» / the plan = „Plan“. No „Board“ (Denglisch), not „Merkliste“ (the saved-sights tool), not „Route“ (the driven line and the trails).
5. Saved places = „Merkliste“ (termbase, published `nav.myTrip`): `trip.save` „Sehenswürdigkeiten auf meine Merkliste setzen“, `trip.saved` „Sehenswürdigkeiten auf Ihre Merkliste gesetzt: {n}“. The count stays after a colon because the code substitutes {n} without plural logic. „des Plans“ is left implicit: the literal button text is 55 characters.
6. Stops = „Station(en)“ (termbase, trails.*). Sights = „Sehenswürdigkeiten“. The two are kept apart as in the Arabic.
7. Reused published wordings: „Route in Google Maps öffnen“ (plan.route), „Auf WhatsApp teilen“ (plan.share), „Link kopiert“ (plan.copied, without the check mark), „Freigabelink“ (plan.shared.d), „externer Link“ (termbase).
8. Venue («الجهة» / «المنشأة») = „Betreiber“, as in the published `det.hoursNotice`; „Anbieter“ is ruled out by the termbase note on that key.
9. `advisor.ext` = „Externe Quelle“ (short tag; the source name follows it in the rendered answer).
10. `trip.up` / `trip.down` = „Nach vorn verschieben“ / „Nach hinten verschieben“: the buttons also sit on breaks, where „besuchen“ would not fit.
11. `trip.date` = „Erster Reisetag“: works as field label, print line and tooltip of the disabled calendar button.
12. `trip.mins` = „Aufenthalt: {n} Min.“; `trip.card` follows the Arabic (Bulbul arranged the plan).

## Limits of this run
- Stage 1 was done by the orchestrating agent; stages 2+3 and 4+5 by one separate agent in sequence; stage 6 and stage 7 by separate agents each.
- The 12 strings edited at stage 7 were re-verified by script and by the judge, but were not read again by a second fresh blind reader.
- The on-screen order in `blind-input.r1.txt` was written from the task description, not cut from a built page.
- `glossary/termbase.json` was not changed; the 10 candidates are in `termbase-additions.json`.
- `memory/tm.json` (+42 pairs) and `memory/scores.csv` (+1 row) were updated. Nothing under `src/`, `netlify/`, `tools/` was touched; no build, commit or push.
