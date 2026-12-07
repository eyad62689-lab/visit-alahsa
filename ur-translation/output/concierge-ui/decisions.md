# Decisions, concierge-ui (ur), 2026-12-07

Batch: 42 interface strings (advisor.* 9, trip.* 33). Source: docs/concierge/ui-strings.source.json. English is the working source, Arabic the authority.
Result: APPROVE 91/100 (28/26/18/9/10) in round 3 of 3. Round 1: 88, round 2: 89 (both RETURN). Four blind readers (r1-r4), the last with 0 A and no edit after it.
Final text: strings.json (= final.json = judge-r3.json `strings`).

## Not done in this batch (left to the writer who applies)
- src/i18n/ui.ts is not edited. No build, no commit.
- memory/tm.json, memory/scores.csv and glossary/termbase.json are not merged: the pairs are strings.json against the pack, the proposed entries are termbase-additions.json (all `pending`; bring its notes to the final wording of trip.up / trip.down before entry), and the scores row is below.
- Width in the 400px panel was not measured (no build). Longest buttons: trip.save (8 words, wraps), advisor.stPlan and trip.cardOpen (7 and 6 words).

scores.csv row:
"concierge-ui (ur): Bulbul advisor additions and trip board, 42 interface strings",2026-12-07,3,91,"APPROVE 91 (28/26/18/9/10); rounds 88, 89, 91; blind readers r1 21 obs, r2 24, r3 20, r4 16 (0 A, no edit); loans «کیلنڈر» (NC1) and «ٹریفک» (NC2) admitted pending under P16-test; N89 marks on the board and list names; 13 source items and 11 owner options logged; panel width unmeasured"

## Decisions by precedent
1. Brands. «گوگل میپس» and «واٹس ایپ» in Urdu script: verified termbase entries (P16) and the published neighbours plan.route, plan.share, foot.l.whatsapp. The task brief asked for Latin "Google" / "WhatsApp" as the precedent batch does; the precedent writes them in Urdu script, so the binding glossary was followed. «Anthropic» stays Latin (published advisor.notice); «PDF» stays Latin (no entry; a format abbreviation).
2. Bulbul is feminine (published advisor.*): «دیتی ہے», «کر رہی ہے».
3. Saved places: byte-identical to nav.myTrip, «میرے محفوظ کردہ مقامات» in trip.save (quoted as a label, N89) and «آپ کے محفوظ کردہ مقامات» in trip.saved.
4. Trip board = «سفر کا خاکہ» (new, pending); plan = «سفری منصوبہ» / «منصوبہ» (N612, N790). The sources' board / plan distinction is kept; in advisor.stPlan and trip.cardOpen the board's name stands in “ ” with «میں منصوبہ» so the reader can tell the panel from its content (N89; P23 form repair).
5. Stop = «پڑاؤ» (N526 / N790), kept against four readers' taste on binding precedent.
6. Published pairs reused verbatim: trip.gmaps = plan.route; trip.share = plan.copy; trip.wa = plan.share; trip.copied = plan.copied without the tick; trip.shared on plan.shared.d; advisor.extLink on ev.shop; sentence 2 of advisor.notice.
7. Loans. «کیلنڈر» (phone calendar only; «تقویم» keeps calendar systems and the events calendar) and «ٹریفک» (trip.google only) admitted as pending under P16-test on loop 2's evidence; «شیئر», «پرنٹ», «اپ ڈیٹ» refused (N3, N732, N738). «بکنگ» used on its pending entry.
8. trip.up / trip.down name the screen direction («ایک درجہ اوپر / نیچے») after three readers of three read every earlier / later build as "postpone"; same operation, logged SD-C13 with the literal pair as fallback.
9. Where English and Arabic diverge the Arabic is followed: trip.card (made by Bulbul), trip.saved (the plan's sights). trip.mins follows the English ("Time there").
10. Counts moved inside the string so they do not read as ordinals: trip.stops «{n} پڑاؤ», trip.saved «منصوبے کے {n} مقامات …». Known cost: «1 مقامات» at n = 1 (SD-C12; a singular key is owner option 9).

Source issues and owner options: source-issues.md.
