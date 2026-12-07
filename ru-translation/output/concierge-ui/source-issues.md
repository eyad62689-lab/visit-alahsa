# Source issues: concierge-ui (ru), 2026-12-07

Recorded, not fixed. The Russian keeps faith with the source; where English and Arabic diverge it follows the Arabic.

## A. English / Arabic divergences

| Key | English | Arabic | Russian follows |
|---|---|---|---|
| trip.card | "arranged **with** Bulbul" | «رتّبها بلبل» (arranged **by** Bulbul) | Arabic: «составленный Бюльбюлем» |
| trip.mins | "Time there" | «المدة» (duration) | Arabic sense, as a label: «На посещение» |
| trip.up / trip.down | "Move earlier" / "Move later" (no object) | «قدّم المحطة» / «أخّر المحطة» (object: the stop) | Arabic: «Передвинуть точку раньше / позже» |
| trip.saved | "Sights saved to your places" (no "plan") | «حُفظت معالم الخطة في محفوظاتك» (the plan's sights) | Arabic: «достопримечательностей из плана» |
| trip.empty | "plan your trip … it will appear" (it = the plan) | «يرتّب لك رحلة وستظهر هنا» (grammatically the trip) | English reading: «и план появится здесь» |
| advisor.stPlace | "Looking on the map" (singular) | «يبحث في الخرائط» (the maps, i.e. the map service) | English: «Ищет на карте…» (two blind readers took the plural for paper maps or cards) |
| advisor.reduced | "for now" | «الآن» (now) | «сейчас» |
| advisor.notice | "Answers come from this site first" (impersonal) | «يجيب من محتوى الموقع أولاً» (he answers) | Arabic: «Бюльбюль отвечает…» |
| trip.title | "Trip board" | «لوحة الرحلة» | Neither is calqued: «План по дням». The board/plan distinction is kept by the qualifier «по дням» and by never calling the board «План поездки» (published page). |

## B. Source defects raised by the blind reader (for the owner)

1. **advisor.notice** (obs 1). "Questions are processed by Anthropic's service" is followed directly by "Your conversation … stay in your browser". A reader takes the two sentences as contradictory. Both languages.
2. **advisor.notice** (obs 2). Anthropic is named and not explained.
3. **advisor.notice** (obs 3). "a summary with no personal data (topics and language)": a summary of what, and which language, is not said.
4. **advisor.reduced** (obs 9). No reason or duration for light mode, and nothing on whether a trip plan can still be arranged in it.
5. **Board template, stop line** (obs 16). Duration and district are printed on one line separated by a middle dot, the district unlabelled ("60 мин · Эль-Хуфуф"). Layout, not a string.
6. **trip.stored / trip.share** (obs 26). "The plan is saved in your browser", yet it can be shared by link. How the plan travels and whether the recipient sees later changes is not said.
7. **trip.save** (obs 23). Only sights are saved. Nothing tells the visitor that cafés, hotels and other stops of the plan are not, or why.
8. **trip.useShared / trip.keepMine** (obs 28, 29). The source does not say what happens to the visitor's own plan when the shared one is adopted (replaced? lost?), and "Keep my plan" has no meaning when the visitor has no plan.
9. **trip.card** (obs 30). "A trip plan arranged by Bulbul" stops being true once the visitor rearranges the plan or adopts one from a share link.

Added after the second blind reader (blind-reader.r2.md):

10. **trip.mins** (r2 obs 4). The template prints "60 min" where a reader expects "1 h"; it is not said whether the duration is advice or a fixed slot, nor whether it is shown on hotels, where "time to spend" reads oddly.
11. **trip.verify** (r2 obs 5). The board does not show which hours and prices came from outside the site; the "outside source" tag exists only in chat answers, so the visitor cannot tell what the advice applies to.
12. **trip.date / trip.ics** (r2 obs 10, 11). Nothing says what the start date is used for, which calendar the button adds to, what is added (each day or each stop), or that the button needs the date.

Item 6 extended (r2 obs 12): "removed from this browser" and "saved in your browser" leave open whether the plan exists anywhere else (with a recipient of the link, on the visitor's phone).

## C. Layout notes (not source defects)

- **trip.save** is 59 characters in Russian («Добавить достопримечательности из плана в сохранённые места») and wraps to two lines in the 400px panel. It cannot be shortened without dropping one of: the infinitive, "sights", "of the plan", the published list name «сохранённые места».
- **advisor.stPlan** is a verb phrase («Раскладывает поездку по дням…») and shares only «по дням» with the board name «План по дням».
