# fix-r1 – Stage 4 (Benchmarker + fact fence)

Input `de-03.json` → output `de-04.json`. 2 of 41 ids changed. `node _measure.mjs de-04.json`: every line `ok` (no FAIL). Spliced C24 answers: uqair-beach 44 tokens, palm-village 44 tokens (≤ 45).

## (a) Changed sentences

- **H-B3.unesco.de.page.lead**
  - before: „Sie umfassen die Palmenhaine, Festungen, den Markt, die archäologischen Stätten und den See der Oase – zusammen {total} Hektar.“
  - after: „Dazu gehören die Palmenhaine, Festungen, der Markt, die archäologischen Stätten und der See der Oase – zusammen {total} Hektar.“
  - reason: at sentence start a capitalised „Sie umfassen“ can be read first as the formal address (the page speaks to the reader with Sie). The grammatical subject of the previous sentence is „die Oase“ (sg.), so the plural reference to „Bestandteile“ comes only on second thought. „Dazu gehören“ has the same length (439 chars) and the same list. No fact changed.
- **P.dining.sharq.description_de**
  - before: „… bietet das Sharq Restaurant zeitgenössische Küche aus Al-Ahsa …“
  - after: „… bietet das Sharq-Restaurant zeitgenössische Küche aus Al-Ahsa …“
  - reason: termbase entry „das Sharq-Restaurant“ (durchkopplung). Stage 1 added the article but kept the open spelling. 152 → 153.

## (b) Facts removed by the fence

None at this stage. Facts the batch dropped compared with HEAD (all at stage 1, all allowed: none is in the en/ar source of the string):
- A1: „Tragen Sie bitte bedeckende Kleidung.“ Not in en/ar answer. It is still on the page in the visit-card row „Besuch“.
- P.plan.air.d: „in Dammam“. This was redundant after „(auch: Flughafen Dammam)“, so no information is lost.
- P.fruits.heroSum.lime: „Hasawi-“ / „(Lomi)“ became „der Oase“ (en „the oasis’s famous lime“). This is a name form, not a fact.
- H-B1b: „den Städten“ (cities). Dropped because of the 175 limit (stage 2). Hofuf and Al-Mubarraz are still named.
- H-B1a/H-B2a: „öffnet sich“, „Empfohlene“. These are wording, not facts.

Source facts still not carried (gap, not addition): A1 park fee „per person“ / «للفرد» (+2 tokens → 46 > 45; HEAD lacked it too; the FAQ on the page has „pro Person“). A1 omits «على يد بني عبد القيس» (ar only; en omits it as well).

## (c) Fact trace

| id | fact → where |
|---|---|
| A1 | Al-Kilabiyah, nordöstlich von Hofuf → area_de; älteste Moscheen → body_de; erster Ort nach der Prophetenmoschee in Medina, „Der Überlieferung zufolge“ → body_de + faq[2].a_de (verbatim); Eintritt frei → description_de; 8–24 Uhr → practical value_de; 10–15 Saudi-Riyal (SAR) → practical + faq[0].a_de |
| A2a–c | restauriert → en/ar „restored“/رُمِّم, answer_de already „Restauriert“; Qaisariyah wiederaufgebaut → en „reconstruction“/إعادة بناء; Handwerker-Souk → en/ar „creation“ |
| A3 | Kommission für Kulturerbe → termbase (هيئة التراث); zwölf Bestandteile → sahood body_de |
| S-B1a/b | official account → „Profil“ (no new fact) |
| U-B1 | kostenlos → all 12 cards „kein Eintrittsgeld“; „Besuch“ also fits mosques/souqs/open sites |
| U-B2a | Sehenswürdigkeiten, Museen, Farmen → ar «المعالم والمتاحف والمزارع»; „Farmen“ termbase category |
| U-B2b | Ostprovinz Saudi-Arabiens → en/ar; {n}=59 Orte → render |
| H-B1a/b | größte Oase der Welt (C15 form) → en/ar; Gouvernorat, Ostprovinz, Hofuf, Al-Mubarraz, 2018 UNESCO → en/ar; Al-Hasa gloss → termbase |
| H-B2a/b | 5 Routen, 3 halb-/2 ganztägig → render data; Stationen in Folge, Quelle je Station → en/ar |
| H-B3 | 2018, 12 Bestandteile, Nr. 1563, Palmenhaine/Festungen/Markt/archäologische Stätten/See, 8.544 ha, kein Reiseführer → en lead + HEAD |
| H-B4 | ein Tag Höhepunkte; zwei Tage Hofuf (التراثية → Altstadt), dann Oase und Küste → ar |
| D-B1a | eVisa list DE/AT/CH → visa.visitsaudi.com (HEAD); Visum + Pass 6 Monate DE → AA (section line 21–22), AT → BMEIA (line 37–38); Swiss: „keine eigenen Angaben … Visumpflicht/Mindestgültigkeit“ = brief („it states no own visa or passport-validity rule“); referral to embassies and consulates = EDA quote; Stand 2. Dezember 2026 → HEAD |
| D-B1b | same EDA quote („zugelassene Ausweise, Visum usw.“; „ausländischen“ → Saudi-Arabiens on the Saudi page); identification with passport or a copy that shows the visa → EDA second quote (pack en) |
| DESC events | every element is in TEXT_DE: name, place, season, time, acts (Wettbewerbe = acts[3]), org (horse-racing) |
| DESC koud | König-Abdullah-Straße, Al-Mazrou', Hofuf, Restaurant und Café an einem Ort, vielfältige Gerichte → body_de/area_de |
| DESC ameeriah | both sentences are literal in summary_de / body_de (not touched) |
| P.* | each value traces to its en/ar in pack (times, 10 SAR, BMEIA +2 h, Ain Al-Khudud). alsayed „traditionelle Gerichte“ = body „Volksgerichte“ / en „popular dishes“ (wording, not a new fact) |

## EDA check (D-B1a/b)

The wording states only (1) the EDA referral to the responsible embassies and consulates for entry rules (ID documents, visa), (2) the duty to carry ID, and (3) the absence of any own EDA visa or passport-validity rule, which the brief states explicitly. It contains no exemption, no own rule and no number attributed to the EDA. Kept.

## Names vs termbase

All names match termbase: Jawatha-Moschee, Al-Kilabiyah, Prophetenmoschee, Medina, Qaisariyah-Souk, Al-Hamidiyah-Souk, Handwerker-Souk, Kommission für Kulturerbe, Gouvernorat Al-Ahsa, Ostprovinz, Al-Hasa, Al-Mubarraz, BMEIA, EDA, Kommunalverwaltung von Al-Ahsa, Al-Taraf, König-Abdullah-Straße, Festival der verarbeiteten Datteln, Flughafen Dammam, Salwa, Al-Uqair, Jabal al-Qarah, Qasr Ibrahim, Bischt, Hasawi-Reis, Saudi-Riyal (SAR). The one exception was Sharq-Restaurant, now fixed.

Not in termbase, but published on the page already (I may not edit termbase in this stage, so they are flagged for stage 7):
- Pferderennsaison, Reitsportanlage / Al-Ahsa-Reitsportanlage, Kreativ-Al-Ahsa-Festival, Freej → events.ts TEXT_DE
- Code → koud.md body_de
- Al-Sayed Café → alsayed.md

Deviations to note:
- **sharq-alqaisariah.md:** seoTitle_de and body_de still write „Sharq Restaurant“ without the hyphen. This is pre-existing and outside this batch.
- **wahat-alezz:** the gloss is „(„Khudud-Quelle“)“, while termbase has „(die Khudud-Quelle)“. The quotes mark a name meaning (the resort is in the area, not at a spring). Kept; the name itself is unchanged.
- **koud.md body_de:** still has „seines eigenen Kontos“, the same „Konto“ issue as S-B1. This is outside this batch.
