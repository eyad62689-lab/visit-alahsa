# fix-r1 – Stage 5 (Proofreader)

Input `de-04.json` → output `de-05.json`. 0 of 41 ids changed (byte-identical to de-04). `node _measure.mjs de-05.json`: 33 lines `ok`, 0 FAIL, 2 `info` (uqair-beach / palm-village answers: stage 4 measured the spliced answers at 44 tokens each, ≤ 45; wording unchanged since).

## Sentence-context check of substring replacements (read in the worktree around `old`)

- **A2a** summary_de: „… gehört zum kulturellen Erbe der Stadt und wurde im Rahmen der Entwicklung der historischen Innenstadt restauriert. Als Souk …“ – PASS.
- **A2b/A2c** body_de / faq: „Er wurde … restauriert, während der Qaisariyah-Souk wiederaufgebaut wurde; dabei entstand auch der Handwerker-Souk.“ – PASS (Nebensatz mit Komma, Verb am Ende).
- **A3** sahood: previous sentence subject „die Anlage“ → „Die Kommission für Kulturerbe hat sie restauriert; heute ist sie einer der zwölf Bestandteile der Stätte Oase Al-Ahsa, die 2018 …“ – PASS (Bestandteil m. → „einer“; termbase „die Kommission für Kulturerbe“).
- **S-B1b**: „… eine weitere zur Buchungsseite oder zum offiziellen Profil des Chalets; …“ – PASS (das Profil → „zum“).
- **U-B1** renders „Jawatha-Moschee in Al-Ahsa: Besuch kostenlos“ etc. – PASS for mosques, souqs, mountains, beach.
- **P.plan.air.d**: „Alternativ liegt der König-Fahd-Flughafen (auch: Flughafen Dammam) etwa zwei Autostunden entfernt …“ – PASS.
- **P.salwa-beach**: „Salwa gehört zum Gouvernorat Al-Ahsa, dem übergeordneten Verwaltungsbezirk.“ – PASS (Dativ-Apposition; Großschreibung „Al-“ per termbase).
- **P.uqair-beach**: „… und Dünen. Daneben liegt der historische Hafen von Al-Uqair. Der Strand …“ – PASS.
- **P.palm-village**: „… täglich 16:00–24:00 Uhr. Buchen Sie Tickets ab 10 Saudi-Riyal (SAR) im Voraus.“ – PASS.
- **P.stay.hero.tail**: „… jede mit Foto und Standort in Google Maps. Die Liste ist keine Empfehlung und wird laufend ergänzt.“ – PASS.
- **P.events.answerDe.exClause**: renders „Diese Seite stellt N jährliche Veranstaltungen in Al-Ahsa vor, darunter die Veranstaltungen „…“ und „…“, …“ (Sg. „die Veranstaltung „…““). Akkusativ-Apposition, Satzklammer „stellt … vor“ geschlossen, Template-Syntax intakt (nested backticks, single quotes inside `${}`). PASS. Stylistic note only: „Veranstaltungen … die Veranstaltungen“ repeats the noun; not an error, kept.
- **P.fruits.heroSum.lime**: „… bis zur winterlichen Sidr-Frucht namens Kanar (Indische Jujube), dazu die berühmte Limette der Oase.“ – PASS.
- **P.stay.wahat-alezz**: „Ein Resort im Gebiet Ain Al-Khudud („Khudud-Quelle“): …“ – grammatically PASS (see item 5).
- **P.ui.det.nearDining.note**, **P.lemon-farm**, **P.khuzam**, **P.strawberry-farm** (full values) – PASS.

## Checklist

1. **Rechtschreibung** – PASS. ß correct (größte, Straße-Komposita), no Swiss ss; „Anbausaisons“ is the Duden plural; compounds closed or hyphenated (Restaurierungs- und Entwicklungsarbeiten, Kulturerbestätte, Verkostungs- und Einkaufspavillon).
2. **Durchkopplung** – PASS. Jawatha-Moschee, Qaisariyah-Souk, Al-Hamidiyah-Souk, Handwerker-Souk, Sharq-Restaurant, Al-Ahsa-Karte, König-Fahd-Flughafen, König-Abdullah-Straße, Kreativ-Al-Ahsa-Festival, Al-Ahsa-Reitsportanlage. „Al-Sayed Café“ open: published brand form (title_de/body_de/termbase owner entry), kept. No pleonasm.
3. **Grammatik** – PASS. „laut Auswärtigem Amt und österreichischem Außenministerium“ (starke Deklination ohne Artikel) correct; „der Überlieferung zufolge … der erste Ort …, an dem …“ correct; genitives „Al-Ahsas“, „Hofufs“, „des Auswärtigen Amts“ correct; termbase genders (die Kommission, die Jawatha-Moschee, der Qaisariyah-Souk, das Sharq-Restaurant) match.
4. **Anrede** – PASS. Sie/Ihnen/Ihr capitalised (D-B1b, H-B2b, H-B4, U-B2b, P.palm-village); zero du/dein.
5. **Termbase** – PASS with one noted deviation: P.stay.wahat-alezz uses „(„Khudud-Quelle“)“ where the termbase entry is „Ain Al-Khudud (die Khudud-Quelle)“. This change is the purpose of the P item (stage 1–4 kept it: the quoted form marks a name meaning, so the card does not say the resort is at a spring). Not reverted; flag for stage 7 to record it as a ruling/variant in the termbase entry.
6. **Interpunktion** – PASS. „…“ only (no straight double quotes; the only straight apostrophe is the allowed `Al-Mazrou'` in a double-quoted md value); no em dash; parenthetical – with spaces (H-B3, D-B1a/b, U-B2b, DESC events); ranges without spaces (8–24 Uhr, 10–15, 16:00–21:30 Uhr, Januar–Februar); commas before während/an dem/der.
7. **Zahlen/Datum/Währung** – PASS. „2. Dezember 2026“, „16:00–21:30 Uhr“, „10 Saudi-Riyal (SAR)“, „Nr. 1563“, `{total}` placeholder untouched, Latin digits only.
8. **Denglisch** – PASS. None of Spot/Location/Must-see/Hotspot/Guide/Highlight/Feeling/Vibe.
9. **Glossierung** – PASS. Al-Hasa glossed via „(auch: …)“ in lead (not heading); Saudi-Riyal (SAR), eVisa, BMEIA, EDA, MEZ each expanded at their mention. Notes (outside this batch, no change): fruits page – with „(Lomi)“ gone from the hero, „Lomi“ now appears only inside the exhibition name „Hasawi-Lomi-Ausstellung“ in the card body, and the card name „Hasawi-Limette“ still carries an unglossed „Hasawi-“ (pre-existing); DESC.creative-ahsa seoDesc carries „Freej“ unglossed and the place label capitalised („Traditioneller Freej …“) exactly as the published `place` field in events.ts:1128 – kept as label form.
10. **Struktur** – PASS. Code wrappers byte-identical to pack `old` (`site: '…'`, `de: '…'`, `'meta.map.*': '…',`, `title:`/`lead:` with trailing comma, `lang === 'de' ? … : title`, `${deNum(…)}`/`${joinDe(…)}` expressions); no straight apostrophe inside single-quoted JS strings; ameeriah description literal and untouched; A1 sentence 1 and „Der Eintritt ist frei.“ unchanged (measure `A1.desc-literal` ok).
