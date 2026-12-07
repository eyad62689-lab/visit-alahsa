# Source issues, concierge-ui (recorded, not fixed)

1. trip.card: en “arranged with Bulbul” vs ar «رتّبها بلبل» (Bulbul arranged it). German follows ar.
2. trip.verify: en “opening hours and prices” vs ar «أوقات وأسعار» (times in general); en “venue” vs ar «الجهة» (the responsible party). German follows en for „Öffnungszeiten“ and the published det.hoursNotice for „Betreiber“.
3. trip.verify / trip.book: ar uses two words for the same party («الجهة» / «المنشأة»), en one (“venue”). German uses one („Betreiber“).
4. trip.saved: en “Sights saved to your places” drops «الخطة» (ar: the plan's sights) and shortens “saved places” to “places”.
5. trip.mins: en “Time there” vs ar «المدة» (duration, no ‘there’).
6. advisor.stPlace: en “on the map” (singular) vs ar «في الخرائط» (in the maps, i.e. the maps service). German follows en; if the tool is a Google Maps place lookup, „in den Karten“ would not be idiomatic either, so no change proposed.
7. trip.up / trip.down: ar names the object («قدّم المحطة» / «أخّر المحطة»), en does not (“Move earlier/later”).
8. advisor.notice: en “Answers come from this site first” has no subject for who answers; ar «يجيب» (he answers = Bulbul). German follows the published advisor.notice opening „Antworten stammen …“.
9. Code, not text (src/scripts/trip-board.ts:60): km = (m/1000).toFixed(1) always prints a decimal point („12.5 km“). German (and ru/tr/de style rules) need a decimal comma: „12,5 km“. Needs locale formatting in the script; cannot be fixed in the string.
10. Code (src/scripts/trip-board.ts:393): t('trip.myTrip') is used for the link after trip.stored, but the key is not among the 42 source keys and has no entry in src/i18n/ui.ts. If it is meant to exist, the German label is the published „Merkliste“ (nav.myTrip).
11. trip.date is reused three ways in the script: form label, print line „{label}: {date}“ and tooltip of the disabled calendar button. „Datum des ersten Tages“ works for the first two; as a tooltip it only names the missing field without saying that it must be filled in (same in en/ar).
12. advisor.notice: “stay in your browser” / «تبقيان في متصفحك» stands next to “Questions are processed by Anthropic’s service”; a first-time reader takes the two as contradictory (blind obs. 1). Same in en and ar; German follows the source.
13. advisor.notice: “language” / «اللغة» in the bracket does not say whether the language written in or speech is meant (blind obs. 3, second half).
14. advisor.notice / advisor.ext: the notice promises that outside content is labelled “with its source”; the tag itself only says “From outside the site” and relies on the link that follows it.
15. advisor.reduced: no reason and no duration for the light mode, and nothing on whether a plan with driving times can still be made (blind obs. 13).
16. trip.useShared: neither en nor ar says that the visitor’s own plan is replaced (it is: trip-board.ts line 316) and there is no undo (blind obs. 6).
17. trip.ics: no hint that a calendar file is downloaded or that the date field must be filled first; the disabled button only shows the field name as tooltip (blind obs. 18).
18. trip.stored / trip.shared: the source does not explain that the plan travels inside the share link itself (blind obs. 16).
19. trip.card: en “arranged with Bulbul” vs ar «رتّبها بلبل»; German follows ar.
20. trip.verify: en “opening hours” vs ar «أوقات»; en “venue” vs ar «الجهة» (trip.book: «المنشأة»). German: „Öffnungszeiten“, one name „Betreiber“.
21. trip.save / trip.saved: ar «معالم الخطة»; en drops “the plan’s” in trip.saved. German leaves „des Plans“ to the position of the button on the plan (stage 2+3 decision, kept; 55 characters otherwise).
22. trip.up / trip.down: the same label is used for breaks (kind break), which are not stops to visit; German now neutral.
23. Code, not text (trip-board.ts line 60): km is printed with toFixed(1), i.e. a decimal point („12.5 km“); German needs a comma. Cannot be fixed in the string.
24. Code (trip-board.ts line 393 and src/pages/data/concierge-i18n/[lang].json.ts): the link after trip.stored takes its label from nav.myTrip, published „Merkliste“; nothing to translate.
