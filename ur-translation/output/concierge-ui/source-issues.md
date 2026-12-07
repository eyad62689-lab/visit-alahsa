# Source issues, concierge-ui (ur batch, 2026-12-07)

Recorded, not fixed. From judge-r3.json (consolidated).

1. SD-C1 advisor.notice: 'questions are processed by Anthropic's service' beside 'your conversation and plan stay in your browser, and we keep a summary'; the reader asks whether the conversation leaves the browser, and a summary of what. Arabic and English alike.
2. SD-C2 advisor.notice: 'Anthropic' named with no word saying what it is; the bracket's bare 'language' does not say which.
3. SD-C3 advisor.notice / advisor.ext: the note promises a source for outside information; the tag says only 'from outside the site'.
4. SD-C4 trip.useShared / trip.keepMine: neither button says what is lost ('Make it my plan' overwrites the visitor's plan with no question; 'Keep my plan' discards the shared one). Weighted A in round 2, B in round 3.
5. SD-C5 trip.book: 'To book: the venue's page' does not say that the page is this site's page about the business, nor whether one can book there. Three readers; weighted A in round 3.
6. SD-C6 trip.drive: the day line does not say it is the day's total, beside the leg line in the same units.
7. SD-C7 trip.ics: does not say that a calendar file is downloaded, nor that the date of the first day must be set first (the button is disabled until then).
8. SD-C8 advisor.reduced: names outside search and distances as off but not the map lookup, and gives neither reason nor end.
9. SD-C9 English against Arabic: trip.card (by / with Bulbul; Urdu follows the Arabic), trip.saved (the plan's sights; Arabic), trip.mins (English detail with the Arabic's noun), trip.verify ('opening hours' vs bare «أوقات», imperative vs passive; Arabic's noun), advisor.stPlace ('on the map' vs the map service).
10. SD-C10 trip.stops / trip.saved: the form 'label: number' invites reading the number as an ordinal; the Urdu moved the number (form only).
11. SD-C11 trip.stored against trip.share and trip.clearAsk: 'saved in your browser' beside 'copy share link'; no string says that the link itself carries the plan, nor that the plan is absent on another device or browser (widened in round 3).
12. SD-C12 trip.saved: one template for every number; the count-first Urdu has no singular string, so «1 مقامات … ہو گئے» at n = 1. Left as it is: no wording safe for every n has been read.
13. SD-C13 (new, P23 record; not a fault of the Arabic or English as such) trip.up / trip.down: the sources name the move by time ('Move earlier' / 'Move later', «قدّم» / «أخّر») on buttons that show an up and a down arrow in a vertical list. In Urdu every build on earlier/later was read by three readers of three as postponement, so the Urdu names the screen direction and the one step. Literal fallback on record: «پڑاؤ کو ترتیب میں پہلے کریں» / «پڑاؤ کو ترتیب میں بعد میں کریں».

## Owner options (not applied)

1. 1. «اشتراک» → «شیئر» site-wide: now six independent readers (three of the saved-places page, three here). P16-test (1) fails, so only the owner can open it, as one site-wide amendment.
2. 2. trip.ics: «کیلنڈر» is written (NC1, pending). To refuse it: «تقویم میں شامل کریں».
3. 3. trip.google: «ٹریفک» is written (NC2, pending). Either refuse it («ان میں گاڑیوں کی موجودہ آمد و رفت شامل نہیں۔») or let the emergency page follow in one site-wide amendment.
4. 4. Board and plan as one word («سفری منصوبہ» for trip.title, advisor.stPlan, trip.cardOpen): what three readers would find simplest; it erases the board/plan distinction of the sources.
5. 5. trip.book → «بکنگ کے لیے: اس ویب سائٹ پر اس جگہ کا صفحہ» (better repaired in the sources, SD-C5). The only A of round 3: first to settle.
6. 6. trip.drive → «گاڑی کا کل سفر: …» if 'total' is to be said (SD-C6).
7. 7. trip.useShared / trip.keepMine: wording that states the replacement or the discard, only with a source change (SD-C4).
8. 8. trip.pdf → «پرنٹ کریں یا PDF محفوظ کریں», with plan.print and trails.print, site-wide.
9. 9. trip.saved: a singular string («منصوبے کا 1 مقام … شامل ہو گیا») needs a second key in the template (SD-C12).
10. 10. trip.verify: «جو کھلنے کے اوقات اور قیمتیں …» (the English's 'opening hours') in place of the bare «اوقات»; then det.hoursNotice and plan.printNote should be weighed with it.
11. 11. trip.up / trip.down: if the owner wants the sources' earlier/later kept in Urdu whatever the readers say, the literal pair of SD-C13 is ready.
