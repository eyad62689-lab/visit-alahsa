# notes — batch `seo-geo-de-2026-12/dach-traveller`

Executor run on 2026-12-02. Stages 1–5 ran as five fresh sub-agents (model opus), one per stage, strictly in order (de-01 … de-05; de-final = de-05 text). Stages 6 (blind reader on the built page) and 7 (judge, threshold 90) are NOT run — they belong to the independent reviewer. Nothing in src/, termbase.json or tm.json was edited; no build.

## Process
1. Every official page was re-opened by the executor today (node fetch of raw HTML, tags stripped; client-rendered pages — EDA advisory, visa.visitsaudi.com, Swiss embassy contacts — read in a browser). Raw copies outside the repo: `C:\Users\truyr\node-store\va-scratch\de-seo\dach-fetch\out\`. Fact list with exact quotes and URLs: `facts.md`.
2. Internal English source `source-en.md` written from facts.md only (fact ids per sentence); `pack.json` = 54 ids with target, render, constraints.
3. Stages 1–5 → `de-final.json`. Stage 4: 0 facts removed (stage 3 added none), 59 fact-fence rows (`de-04.json` → `fact_fence`), 15 termbase additions.

**EDA retry:** the EDA advisory page is now readable (browser render, «Gültig am: 01.12.2026 | Publiziert am: 30.10.2026»). For entry, it refers to the foreign missions and links the Saudi e-visa portal, and it states the duty to carry the passport (or a copy with the visa). The Swiss card uses those facts plus the Saudi portal's eligible list. The EDA does NOT state a visa requirement, visa on arrival or a passport validity for Swiss citizens, so the card does not either.

## Where each string goes (integration)
Data shape follows the tech executor's uncommitted change in the worktree (`HomeCountryCard`, `homeCountries`, `VISA_HOME_CARD_IDS`, `EMBASSIES`). `integ/tech-phase1.md` did not exist when this batch was written.

| ids | target | code/data change |
|---|---|---|
| vg.home.{germany,austria,switzerland}.{h,p1,p2,src} | `src/data/visa-guide.de.ts` → `homeCountries: [{id:'germany',h,parts:[p1,p2],src}, {id:'austria',…}, {id:'switzerland',…}]`. In `src`, replace each placeholder href with the URL in pack.json `links` | `VISA_EXTRA_OFFICIAL_LINKS.de` = the three source pages: `aaSaudi` (AA), `bmeiaSaudi` (BMEIA), `edaSaudi` (EDA). These are the only external links the cards use, and all three are then present (C28 c). |
| vg.dach.advice | **NEW** field needed, e.g. `homeAdvice?: Rich` in `VisaGuideContent`, rendered once right after the three cards as one `<p>` (same link rendering as `src`: `target="_blank" rel="noopener"`). Its three links are the same three URLs, so C28 (c) is unchanged. | YES (type + view). Fallback if the manager rejects a new field: append it as `parts[2]` of the switzerland card. That would need `parts` to accept Rich, so the new field is simpler. |
| vg.faq.dach1.q/a | `visa-guide.de.ts` → `faq.items[0]` (new first item). **Drop** «Darf ich mit einem Touristenvisum arbeiten?» so the count stays at 7 (C28 d, max 7). | Precedent: the ru round dropped the same question («Можно ли работать по туристической визе?»), whose content repeats the tourist route's «Für wen» text. |
| em.{germany,austria,switzerland}.* | `src/data/emergency.de.ts` → `sections`, three new objects after `id:"lost"`, in this order: `germany-embassy`, `austria-embassy`, `switzerland-embassy`. Shape `{id,h,paras:[{lead,text}×4,{text}],src:[{label,href}]}`. p1–p4 have lead+text; p5 has text only. | `EMBASSIES.de` in tools/check-visa-guide.mjs: `{id:'germany-embassy', href:'https://saudiarabien.diplo.de/ksa-de/ueber-uns/botschaft'}`, `{id:'austria-embassy', href:'https://www.bmeia.gv.at/oeb-riyadh'}`, `{id:'switzerland-embassy', href:'https://www.schweiz-saudiarabien.eda.admin.ch/de/kontakte-schweizer-vertretungen'}`. The file is generated: route it through its apply step. |
| plan.faq.timecur | `PlanTripView.astro` → `de.faq`, after «Wann ist die beste Reisezeit für Al-Ahsa?» | data only |
| plan.faq.arrive | `de.faq`, after «Wie weit ist Al-Ahsa von Dammam und Bahrain entfernt?» | data only |
| plan.faq.official | `de.faq`, `{ more: ['about'], … }` right before the dining item (the en/ru position) | `MORE` (line ~445) is built only for ar/en/ru. For de, map `about` the way ru does (`/de/legal/` with the de `foot.l.privacy` label), because no German about page exists (audit gap 14). Without it, the item renders with no link, which is also acceptable. |

**Gloss «Flughafen Dammam»:** on /de/plan-your-trip/ the first body mention of the König-Fahd-Flughafen is the existing «Mit dem Flugzeug» row (PlanTripView.astro ~line 236). plan.faq.arrive.a therefore carries no gloss. If batch hub-answers does not already place «(auch: Flughafen Dammam)» on that page (termbase form), add it once at that first mention, not in this FAQ. On /de/visa-guide/ the existing `arrive.air` text already names the airport. This batch adds no airport mention there.

**C28 checks on the final text (run by the executor):** every vg.* string is free of the C28 (b)/moneyDe pattern (no currency word, no fee word + digit) and of doubt phrases. Each card's `src` has one external official link. FAQ stays at 7. `updatedLine` stays «Stand: 17. Oktober 2026» (guarded). The cards carry their own «Stand: 2. Dezember 2026».

## Manager flags (data, not published)
- **Security content was read, not used.** The manager decided the page quotes, summarises and characterises no ministry's assessment. For the record (do not publish): today the AA page is headed «Reisewarnung» («Stand - 02.12.2026, unverändert gültig seit 20.11.2026»). BMEIA shows «Sicherheitsstufe 4 (regional) / 3». The Austrian embassy page carries a notice recommending that airports be avoided. The **EDA advisory now names Al-Ahsa explicitly**: its «Eastern Province» paragraph, under «Al-Qatif/Al Ahsa», describes political and religious tensions. The EDA «Grundsätzliche Einschätzung» advises against tourist travel to Saudi Arabia. The owner may want to know this before the D-A-CH pages are promoted. The batch carries only the neutral pointer `vg.dach.advice`.
- The neutral sentence family is NOT reused on /de/emergency/ (optional per brief; not needed). The embassy sections end with a contact-check line only.

## Decisions by precedent / rule
- Card headings by passport («Mit deutschem / österreichischem / Schweizer Reisepass: Visum und Einreise») and embassy headings («… Staatsangehörige: die Botschaft in Riad») follow the ru card and section pattern.
- Ministry names: «das Auswärtige Amt»; «das österreichische Außenministerium (BMEIA)», then «das BMEIA»; «das Eidgenössische Departement für auswärtige Angelegenheiten (EDA)», then «das EDA». Plain «das Außenministerium» stays reserved for the Saudi ministry (termbase). Termbase additions are proposed with sources.
- Official self-names, addresses, phones and e-mails are kept exactly as each official page prints them, including «Riyadh» in «Österreichische Botschaft Riyadh» and in addresses (ru precedent). Running text uses «Riad» (termbase).
- «Visa on Arrival» is quoted as the AA and BMEIA write it, glossed once at its first body mention (germany.p2) as «(Visum bei der Ankunft)», a translation rather than a fact.
- «ELEFAND» is written in capitals, as the AA text writes it.
- Time difference: only «MEZ +2 h» (BMEIA). The MESZ line exists only inside an HTML comment, so no summer-time value is written.
- The Swiss card says «saudischen Botschaften und Konsulate». The EDA text says «die zuständigen ausländischen Botschaften und Konsulate» (from a Swiss viewpoint the competent foreign missions for Saudi Arabia are the Saudi ones, and the same EDA page says «Die Botschaft von Saudi-Arabien in Bern erteilt Auskunft»). The reviewer may revert this to «ausländischen».
- plan.faq.official.a reuses `foot.independence` (de) verbatim, followed by the translation of the en clause «it names and links official sources wherever it relies on them».

## Fact fence (per string; full table in `de-04.json` → `fact_fence`, 59 rows, all kept)
- vg.home.germany.p1: D1, D2 (AA, auswaertiges-amt.de …saudiarabiensicherheit-202298) and V1 (visa.visitsaudi.com). p2: D3, D4, D5 (AA). src: D6 date and the AA link.
- vg.home.austria.p1: A1, A2 (bmeia.gv.at …/land/saudi-arabien) and V1. p2: A3, A4 (BMEIA). src: A5 and the BMEIA link.
- vg.home.switzerland.p1: V1 (visa.visitsaudi.com) and C2 (eda.admin.ch/de/reisehinweise-fuer-saudi-arabien links visa.visitsaudi.com). p2: C1, C3 (EDA). src: C4 and the EDA link.
- vg.dach.advice: no fact (pointer plus the three links).
- vg.faq.dach1.a: D1, A1, V1, C1, D5, A4, with date and attribution.
- em.germany: E1 (name, address), E2 (Ostprovinz in the consular district; saudiarabien.diplo.de/ksa-de/ueber-uns/botschaft), S1 (Al-Ahsa in the Eastern Province, site), E3 (phones, hours), E4 (duty number, «no visa questions»; …/hilfe-fuer-deutsche-und-krisenvorsorgeliste-1201448), E5 (ELEFAND recommendation and app; auswaertiges-amt.de/de/reiseundsicherheit/elefand).
- em.austria: E6 (name, address, phone), E7 (hours, appointment; bmeia.gv.at/oeb-riyadh/ueber-uns/anfahrt-und-oeffnungszeiten), E8 (Amtsbereich = Kingdom), E9 (duty number; bmeia.gv.at/oeb-riyadh), E10 (free registration and app).
- em.switzerland: E11 (address, P.O. box, phone, e-mail, appointment only, Regional Consular Center; schweiz-saudiarabien.eda.admin.ch/de/kontakte-schweizer-vertretungen, browser-read by the executor today, «Veröffentlicht am 27. April 2026»), E12 (EDA name of the embassy), E13 (Helpline numbers and e-mail, «365 Tage im Jahr – rund um die Uhr»; eda.admin.ch/de), E14 (where to turn; EDA advisory, «Nützliche Adressen»), E15 (Travel Admin; eda.admin.ch/de/travel-admin-app).
- plan.faq.timecur.a: A6 (BMEIA), G1 (AA «Reiseinfos»), A7.
- plan.faq.arrive.a: S2 (site's own «By air» text, en/de), T1 (sar.com.sa/about-sar/railnetwork/). No direct-flight claim.
- plan.faq.official.a: site text (ui.ts foot.independence de; PlanTripView en).

## Gaps (no official source → nothing written)
- Visa requirement, VOA and passport validity for Swiss citizens. The EDA refers to the Saudi missions and the Saudi portal lists eligibility only.
- Official visa fee amount: none on visa.visitsaudi.com («Pay the Visa fee»), AA or BMEIA. C28 (b) would forbid it anyway.
- Summer-time difference (MESZ): not displayed by BMEIA. AA and EDA state no time difference.
- Direct flights from D-A-CH: no official source.
- Which Swiss mission is responsible for the Eastern Province: not stated. Not written.
- An official Saudi page for HOF (GACA): not found. The arrival FAQ relies on the site's own text.
- Driving licence rules for DE and CH: out of scope, not written.
- visa.visitsaudi.com and kfia.sa refuse plain fetches (403 and connection failure). The portal was read in a browser; kfia.sa was not needed.

## Source defects
- None in the site's ar/en sources for this batch (no counterpart exists except plan.faq.official, where ar and en agree).
- Outdated stage prompt: `de-translation/prompts/04-benchmarker.md` still says the Gulf is «die Golfregion / der Golf — never … Arabischer Golf». This contradicts the binding SKILL rule (O-GULF, C76: «der Arabische Golf»). It was irrelevant to this batch (no Gulf mention), but the prompt should be aligned.

## Length report (new strings only; no title, meta description, H1 or hero is changed)
| id | old de | new de | chars |
|---|---|---|---|
| vg.home.germany.h (new H2) | — | Mit deutschem Reisepass: Visum und Einreise | 43 |
| vg.home.austria.h (new H2) | — | Mit österreichischem Reisepass: Visum und Einreise | 50 |
| vg.home.switzerland.h (new H2) | — | Mit Schweizer Reisepass: Visum und Einreise | 43 |
| vg.faq.dach1.q (new FAQ) | — | Brauchen Deutsche, Österreicher und Schweizer ein Visum für Saudi-Arabien? | 74 |
| em.germany.h (new H2) | — | Deutsche Staatsangehörige: die Botschaft in Riad | 48 |
| em.austria.h (new H2) | — | Österreichische Staatsangehörige: die Botschaft in Riad | 55 |
| em.switzerland.h (new H2) | — | Schweizer Staatsangehörige: die Botschaft in Riad | 49 |
| plan.faq.timecur.q | — | Gibt es einen Zeitunterschied zu Deutschland, Österreich und der Schweiz, und welche Währung gilt in Al-Ahsa? | 109 |
| plan.faq.arrive.q | — | Wie kommt man aus Deutschland, Österreich oder der Schweiz nach Al-Ahsa? | 72 |
| plan.faq.official.q | — | Ist Visit Al-Ahsa eine offizielle Seite? | 40 |
The card paragraphs (p1 = the direct answer, 333–387 chars) sit in body cards, not in the hero. The visa-page hero `lead` is unchanged. The longest word in any new H2 is «Staatsangehörige» (16).

## Termbase / TM
- `termbase-additions.json`: 15 entries with source URL, quote and gender: Auswärtiges Amt; österreichisches Außenministerium (BMEIA); Eidgenössisches Departement für auswärtige Angelegenheiten (EDA); Krisenvorsorgeliste ELEFAND; Auslandsservice-App; Travel Admin; Helpline EDA; Botschaft der Bundesrepublik Deutschland Riad; Österreichische Botschaft Riyadh; Schweizerische Botschaft in Saudi-Arabien; Regional Consular Center Riad; Diplomatic Quarter; mitteleuropäische Zeit (MEZ); Kinderreisepass; „Visa on Arrival“.
- `tm-additions.json`: 47 pairs (every plain-string id; the Rich `src`/advice arrays are not paired).
