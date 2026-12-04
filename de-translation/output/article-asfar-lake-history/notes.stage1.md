# Stufe 1 – Notizen zur Charge article-asfar-lake-history (de)

## Struktur (selbst gemessen am Entwurf)
- 12 Überschriften `##` (EN 12), 45 Blöcke (EN 45), 22 Quellenzeilen (EN 22), keine Zeile wortgleich mit EN.
- 44 externe Links, Ziel für Ziel und in derselben Reihenfolge wie EN; 5 interne Links: `/de/attractions/asfar/` (2×), `/de/unesco/`, `/de/blog/tarafa-ibn-al-abd-and-al-ahsa/`, `/de/blog/jabal-al-qarah-guide/`.
- Kein U+00A0, kein U+2014, keine geraden Anführungszeichen im Text. `seoDescription` nicht übernommen.

## Entscheidungen
1. **Al-Asfar-See ohne Gloss „(Gelber See)“.** Der Termbase-Eintrag `der Al-Asfar-See (Gelber See)` verlangt den Gloss; der Brief verbietet ihn für diesen Artikel ausdrücklich (Ursache des Namens ungeklärt, EN sagt nicht „Yellow Lake“). Brief befolgt. Vorschlag: den Termbase-Eintrag um den Vermerk ergänzen, dass der Gloss auf Seiten entfällt, die die Namensherkunft behandeln.
2. **al-Bahrain** nach dem veröffentlichten Präzedenzfall `tarafa-ibn-al-abd-de.md`: Form `al-Bahrain`, Gloss „(der historischen Ostküstenlande)“ einmal bei der ersten Nennung im Fließtext, zusätzlich „die alte Region“ wie in der Quelle. Kein Wort über den heutigen Staat.
3. **Gulf Gazetteer** nach Brief/O-GULF: „Ortslexikon des Arabischen Golfs“ (Gazetteer) in „…“. **Offene Frage für Stufe 4/Eigentümer:** Der tatsächliche Buchtitel lautet „Gazetteer of the Persian Gulf, Oman and Central Arabia“; unsere Form ist eine beschreibende Wiedergabe nach O-GULF, kein Originaltitel. Der Brief schreibt sie vor; falls das als Titelverfälschung gewertet wird, wäre Alternative: nur „Gazetteer“ lateinisch mit beschreibendem Zusatz „Lorimers Ortslexikon“ ohne Golf-Nennung.
4. **sabkha ⇒ `die Salzebene`** (bestehender Termbase-Eintrag, im veröffentlichten `asfar-wildlife.de.ts` verbaut; „Sabcha“ dort bewusst nicht verwendet). Der Erklärsatz der Quelle bleibt („Eine solche Salzebene ist tief liegender, salziger Boden.“). „the sabkha of al-Asfar“ ⇒ „die Salzebene von al-Asfar“ (Muster „Festung von Hajar“). Alternative für Stufe 4: Lehnwort „Sabcha“ (de.wikipedia führt „Sebcha“) mit Gloss – würde aber vom veröffentlichten Nachbarn abweichen.
5. **Bewässerungs- und Entwässerungsprojekt/-netz**: veröffentlichte Wendung in `src/data/trails.de.json` (natural-springs). „drain(s)“ ⇒ `Drainagekanal/-kanäle` (Termbase), „main drain D2“ ⇒ `Hauptdrainagekanal D2` (wie `unesco-components-i18n.ts`).
6. **SPA**: Termbase und veröffentlichtes `qaisariyah-souq-de.md` binden `die Saudi Press Agency (SPA)` / Linktext „Saudi Press Agency“. Der Brief nennt „Saudische Presseagentur“ als Linktext – nicht übernommen, weil Termbase und veröffentlichter Nachbar entgegenstehen. Bitte in Stufe 4 bestätigen.
7. **Al-Jazirah**: Termbase-Revision 2026-12-01: Erstnennung „die saudische Zeitung Al-Jazirah“, danach „die Zeitung“/„Al-Jazirah“, Linktext „Saudische Zeitung Al-Jazirah“. FAQ 4 als losgelöstes Feld mit Erstnennungsform.
8. **Beiname**: Termbase „Kajal des Sommers und Weiß des Winters“ wörtlich (auch Quelle 16/17).
9. **Hidschra**: Erstnennung im Fließtext „1379 nach der Hidschra (1960 n. Chr.)“ nach `qaisariyah-souq-de.md`, danach „n. H.“; Sterbedaten nur hidschri („gest. 370 n. H.“, „gest. um 334 n. H.“). FAQ als losgelöste Felder mit ausgeschriebenem „nach der Hidschra“.
10. **Ortsnamen/Umschrift**: „Calcutta“ ⇒ `Kalkutta` (eingeführtes deutsches Exonym, naming_policy.exception-Logik). Diphthong ay ⇒ ai nach der Regel der Tarafa-Charge: `Ain al-Juraib` (EN „Ayn al-Jurayb“). `Sulaisil-Fluss` mit Durchkopplung. `Al-Uyun-See` (Termbase „Al-Uyun“ für die Stadt).
11. **Lexikograph** mit „ph“ wie der Termbase-Eintrag „der Geograph“.
12. **Rechtsform-/Schutzwörter**: „reserve“ ⇒ `Schutzgebiet`, „nature reserve“ ⇒ `Naturreservat` (veröffentlicht in `trails.de.json`). Verben wie im Brief: „habe begonnen, sich schriftlich … zu wenden“ · „für die Einrichtung eines Naturreservats zugewiesen“ · „beschreibt … im Titel eines ihrer Berichte“. Kein „wurde zum Schutzgebiet erklärt“.
13. **Vorsicht/Hedges** erhalten: „den wir gefunden haben“, „haben keinen alten Text gefunden, der sie belegt“, „Die Gleichsetzung ist möglich“, „ist nicht geklärt“, „wir behaupten deshalb nicht, dass das Gebiet ihn einschließt“, „manchmal“ (zweimal, gleiche Form), „könnte derselbe sein“, „eine Quelle dafür nannte die Zeitung nicht“. Kein „künstlich“/„natürlich“ als eigenes Urteil; „vom Menschen geschaffen“ nur in der FAQ-Frage (EN „man-made“) und als BirdLife-Beschreibung.
14. **„Al-Hasa lagoons“**: lateinisch in „…“; dahinter „also Lagunen von Al-Ahsa“ nach der arabischen Autorität («أي بحيرات الأحساء»), die EN nicht trägt. Bitte in Stufe 4 prüfen (Brief: „mit ihrer Übersetzung wie im Englischen“ – EN hat keine).
15. **„two miles square“**, „Birkat-al-Asfar“ / „Birkat al-Asfar“ lateinisch in „…“; Meilen/Fuß nicht umgerechnet; „drei Meilen“, „drei mal drei Meilen“.
16. **„murr zu'aq“** lateinisch mit Erklärung „bitter und salzig; zu'aq ist sehr salziges Wasser“; al-Azharis «راكد زعاق» ⇒ „stehend und salzig“ (EN „still and briny“). „briny“ bewusst nicht „brackig“ (Brackwasser = Mischwasser, wäre eine Sachaussage).
17. **Interne Linktexte** nach veröffentlichten Titeln: „Oase Al-Ahsa auf der UNESCO-Welterbeliste“ (`unesco-components-i18n.ts`, de.page.title); „Jabal al-Qarah: Reiseführer zu den kühlen Höhlen der Oase“ (`jabal-qarah-de.md`). „Hajar“ als Funktionslink wie EN.
18. **Einstieg**: EN „You reach it …“ beginnt mit einem Pronomen ohne Bezug; deutsch „liegt es vor Ihnen: Wasser …“, damit kein vorgreifendes „ihn“ ohne Bezugswort steht (Regel „Demonstrativum/Pronomen am Abschnittsanfang“).
19. **„He estimates it at three miles“** ⇒ „Er schätzt seine Ausdehnung auf drei Meilen“ – „Ausdehnung“ ist Satzbau, keine neue Angabe (AR «يقدّرها»).
20. **„the documents we opened“** ⇒ „die wir eingesehen haben“.

## Offene Fragen
- (3) Titelwiedergabe des Gazetteer unter O-GULF.
- (6) SPA-Linktext: Termbase vs. Brief.
- (14) Übersetzungszusatz zu „Al-Hasa lagoons“.
- „General Irrigation Organization“ ⇒ vorläufig `die Allgemeine Bewässerungsorganisation`; kein deutscher Beleg gesucht (Stufe 4).
- „Dual“: Die Quelle erklärt nicht, dass „al-Bahrain“ „die zwei Meere“ heißt; deshalb auch keine Erklärung im Deutschen (Faktenzaun). Der Blindleser könnte hier stolpern.
- Abweichungen EN/AR in Fakten: keine gefunden. EN „the most notable being“ = AR «أبرزها»; EN und AR decken sich Satz für Satz.
