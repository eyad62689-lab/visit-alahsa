# Korrekturschleife 1 – asfar-lake-history (de)

Ausgang: `asfar-lake-history.stage5.md` (Richter Runde 1: 89/100, RETURN an Stufe 2, siehe `judge.json` → `round1`).
Ergebnis: `asfar-lake-history.loop1.md` (= `asfar-lake-history.final.md`, bytegleich).
12 must_fix mit 15 Zeichenfolgen (16 Fundstellen); jede „before“-Zeichenfolge stand in der erwarteten Anzahl in `stage5.md`,
keine steht mehr in `loop1.md`, jede „after“-Zeichenfolge ist vorhanden. Angewandt per Skript (Zählprüfung vor dem Schreiben).
Geänderte Zeilen: 3, 13, 17, 24, 28, 44, 50, 60, 64, 70, 72, 76, 107; Zeilenzahl 136 unverändert.

## 1. must_fix

| ID | Vorher | Nachher | Leser | Anmerkung |
|---|---|---|---|---|
| M1 | description: „Was die Dokumente mit ihren Daten sagen: … und das, was an seinem Namen unbelegt bleibt.“ | „Was die Dokumente sagen, jeweils mit Datum: … und das, was am Namen des Sees unbelegt bleibt.“ | 1 | „Daten“ nicht mehr als „Informationen“ lesbar; Bezug des Namens eindeutig |
| M2 | „…-projekt, das heute in ihn entwässert? Hier legen wir dar, was die Dokumente sagen – mit ihren Daten und jeweils unter dem Namen ihres Verfassers –,“ | „…-projekt, dessen Wasser heute in ihn fließt? Hier legen wir dar, was die Dokumente sagen – jeweils mit Datum und unter dem Namen ihres Verfassers –,“ | 3, 4 | «يصب فيها» / „empties into it“; Zuschreibung bleibt |
| M3 | „[die Al-Ahsa-Oase in seine Liste auf]“ | „[die Al-Ahsa-Oase in die Welterbeliste auf]“ | 5 | Linkziel unverändert |
| M4 | „… Al-Ansari, und zwar in dessen erster Auflage von 1379 nach der Hidschra (n. H.), also 1960 n. Chr. Auf Seite 47 nennt er Flüsse, deren Überschuss [im“ | „… Al-Ansari. Gemeint ist die erste Auflage von 1379 nach der Hidschra (n. H.), also 1960 n. Chr. Auf Seite 47 nennt er Flüsse, deren überschüssiges Wasser [im“ | 10, 11 | Satzteilung; Titel lateinisch und „Al Abdulqadir“ bleiben (brief.md, Termbase) |
| M5 | „durch eine schmale Engstelle ab“ | „durch eine Engstelle ab“ | 16 | „Farmen“ bleibt |
| M6 | „Als das Bewässerungs- und Entwässerungsprojekt in Betrieb ging, wurde der Al-Asfar-See zur Mündung eines seiner Drainagekanäle.“ | „Mit der Inbetriebnahme des Bewässerungs- und Entwässerungsprojekts mündete fortan einer seiner Drainagekanäle in den Al-Asfar-See.“ | 19 | „seiner“ = Projekt |
| M6b | „Und die einzige Messung seines Wassers aus der Zeit vor dem Projekt“ | „Und die einzige Messung des Wassers im See aus der Zeit vor dem Projekt“ | – | Folgeänderung zu M6: „seines“ hätte nach der Umstellung auch auf das Projekt zeigen können |
| M7 | „1971 gingen dann [ein Bewässerungsnetz mit 1.450 Kilometern Betonkanälen](…) und das Entwässerungsnetz in Betrieb – so“ | „1971 ging dann [ein Bewässerungsnetz mit 1.450 Kilometern Betonkanälen](…) in Betrieb, zusammen mit dem Entwässerungsnetz – so“ | 21 | „together with“ / «ومعها»; Link unverändert |
| M8a | FAQ 3: „Als frühesten Autor, der ihn mit dem Al-Asfar-See gleichsetzt, haben wir Al-Ansari im Jahr 1960 gefunden.“ | „Der früheste Autor, den wir gefunden haben und der ihn mit dem Al-Asfar-See gleichsetzt, ist Al-Ansari im Jahr 1960.“ | 24 | Vorbehalt „den wir gefunden haben“ bleibt |
| M8b | „Als frühesten Autor, der ihn mit dem Al-Asfar-See gleichsetzt, haben wir Al-Ansari gefunden, in Tuhfat al-Mustafid von 1960:“ | „Der früheste Autor, den wir gefunden haben und der ihn mit dem Al-Asfar-See gleichsetzt, ist Al-Ansari in Tuhfat al-Mustafid von 1960:“ | 24 | wie M8a |
| M9 | „Aus unserer Zeit zitierte die Zeitung Al-Watan 2014“ | „In jüngerer Zeit zitierte die Zeitung Al-Watan 2014“ | 25 | „among contemporaries“ / «ومن المعاصرين» |
| M10a | „Die Gleichsetzung ist möglich, und wir haben keinen alten Text gefunden, der sie belegt.“ (FAQ 3 und Fließtext, 2 Fundstellen) | „Die Gleichsetzung ist möglich, aber wir haben keinen alten Text gefunden, der sie belegt.“ | 26 | beide Glieder des Vorbehalts bleiben |
| M10b | Fazit: „könnte derselbe sein, und wir haben keinen alten Text gefunden, der das belegt.“ | „könnte derselbe sein, aber wir haben keinen alten Text gefunden, der das belegt.“ | 26 | wie M10a |
| M11 | „den Vorzug vor den anderen und legte“ | „den Vorzug vor den anderen Erklärungen und legte“ | 28 | «على غيره»; keine Vorwegnahme der Erklärungen |
| M12 | FAQ 1: „Eine Antwort in einem Wort geben die Dokumente nicht her.“ | „Mit einem einzigen Wort lässt sich diese Frage anhand der Dokumente nicht beantworten.“ | 39 | keine bündelnde Antwort (Frage bleibt offen, brief.md) |

Bilanz: 12 von 12 must_fix angewandt, 0 offen. `optional` (3 Punkte) nicht angewandt.

## 2. Prüfung nach dem Ersetzen

- Jeder berührte Satz mit seinem Umfeld gelesen (Kasus, Genus, Verbstellung, Konjunktiv I):
  - M4: „Gemeint ist die erste Auflage …“ bezieht sich auf das eben genannte Buch; „deren überschüssiges Wasser … ende“ bleibt Konjunktiv I.
  - M6/M6b: „einer seiner Drainagekanäle“ (Genitiv Plural, Bezug Projekt), „in den Al-Asfar-See“ (Akkusativ); im Folgesatz ist „ihn“ weiter der See (einziges maskulines Bezugswort nach „das Projekt“).
  - M7: Singular „ging“ zum Subjekt „ein Bewässerungsnetz“; „zusammen mit dem Entwässerungsnetz“ Dativ.
  - M8: „Der früheste Autor, den wir gefunden haben und der …, ist Al-Ansari“ – Nominativ, zwei koordinierte Relativsätze.
- Faktenzaun: keine Angabe hinzugekommen oder entfallen; alle Zuschreibungen und Vorbehalte stehen.
- Mechanik: `node check-final.mjs asfar-lake-history.loop1.md` 36/36; `--break` 16/16.

## 3. Termbase / TM

Keine Termbase-Änderung (keine Ersetzung berührt einen Eintrag). TM: `tm-additions.json` aus `final.md` erzeugt (81 Paare).
