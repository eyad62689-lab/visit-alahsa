# Korrekturschleife 2 – asfar-lake-history (de)

Ausgang: `asfar-lake-history.loop1.md` (Richter Runde 2: 92, APPROVE, archiviert in `judge.round2.json`), danach zweiter
Blindleser auf diesem Text (`blind-reader.round2.md`, Lesbarkeit 72, 39 Stellen). Angewandt nur, was die deutsche Sprache selbst
betrifft; Wünsche nach Angaben, die die Quelle nicht trägt, sind Quellenmängel (`judge.json` → `post_judgement_reader`).
Ergebnis: `asfar-lake-history.loop2.md` (= `asfar-lake-history.final.md`, bytegleich). 7 Ersetzungen, jede „before“-Zeichenfolge
genau einmal in `loop1.md`, keine mehr in `loop2.md`, jede „after“-Zeichenfolge vorhanden. Geänderte Zeilen: 22, 24, 44, 78, 90, 94, 99;
Zeilenzahl 136 unverändert.

| ID | Leser 2 | Vorher | Nachher | Anmerkung |
|---|---|---|---|---|
| N1 | 2 | „und Vögel, die zu ihm zurückkehren.“ | „und Vögel, die dorthin zurückkehren.“ | «تعود إليه»; Rückkehr bleibt |
| N2 | 3 | „– jeweils mit Datum und unter dem Namen ihres Verfassers –“ | „– jeweils mit Datum und mit dem Namen ihres Verfassers –“ | Lesart „unter fremdem Namen“ entfällt |
| N3 | 9 | „Al-Ansari. Gemeint ist die erste Auflage von 1379“ | „Al-Ansari. Es handelt sich um die erste Auflage von 1379“ | Bezug auf das Buch |
| N4 | 26 | „al-Bahrain sei [nach seinem Fluss Muhallim“ | „al-Bahrain sei [nach dessen Fluss Muhallim“ | Bezug al-Bahrain, nicht al-Hamdani; Link unverändert |
| N5 | 29 | „[habe begonnen, sich schriftlich an das Ministerium für Umwelt, Wasser und Landwirtschaft zu wenden]“ | „[habe begonnen, an das Ministerium für Umwelt, Wasser und Landwirtschaft zu schreiben]“ | bindendes „begonnen“ (بدأت مخاطبة) bleibt; Link unverändert |
| N6 | 31 | „Ihre Seite nennt den Al-Asfar-See nicht beim Namen;“ | „Ihre Webseite zu dem Gebiet nennt den Al-Asfar-See nicht beim Namen;“ | «وصفحته» |
| N7 | 34 | „Unsere Seite zum See nennt ihn die schönste Zeit dort,“ | „Unsere Seite zum See nennt den Sonnenuntergang die schönste Zeit dort,“ | Fehlbezug „ihn“ → „See“ behoben |

## Prüfung nach dem Ersetzen
- N4: „dessen“ zeigt auf das zuletzt genannte Neutrum/Maskulinum vor dem Relativbezug, al-Bahrain (Neutrum, Termbase); al-Hamdani ist Subjekt des Hauptsatzes und nicht mehr erreichbar.
- N5: Konjunktiv I „habe begonnen … zu schreiben“; Zweck „um den Al-Asfar-See in ein Schutzgebiet umzuwandeln“ unverändert.
- N7: Nach dem fetten Einstieg „Kommen Sie zum Sonnenuntergang.“ steht „Sonnenuntergang“ zweimal – Preis der Eindeutigkeit.
- Faktenzaun: keine Angabe hinzugekommen oder entfallen.
- Mechanik: `node check-final.mjs` (auf final.md) 36/36; `--break` 16/16.
- TM: `tm-additions.json` aus final.md neu erzeugt (81 Paare, 7 geändert). Keine Termbase-Änderung.
