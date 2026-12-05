// Self-test for the German money guard of C28 (moneyDeMatch in tools/check-visa-guide.mjs).
//   node tools/test-visa-money-de.mjs
// Fixed cases only (no file reads): each "hit" must match, each "pass" must not.
import { moneyDeMatch } from './check-visa-guide.mjs';

const failures = []; let passed = 0;
const ok = (cond, label) => {
  if (cond) { passed++; console.log(`  ✓ ${label}`); }
  else { failures.push(label); console.log(`  ✗ ${label}`); }
};
const HIT = [
  '480 Rial', '480 Riyal', 'Das Visum kostet 480 Riyal.', '50 Euro', 'EUR 80', 'CHF 120', '20 Franken', '50 Rappen',
  'Visumgebühr: 535', 'Visagebühren 300', 'Bearbeitungsgebühr 100', 'Gesamtkosten 480', 'Visumkosten: 480',
  'Eintrittspreis 50', 'kostet 480', 'Das Visum kostet pro Person 480', 'Gebühr: 300', 'Die Gebühren betragen 300',
  'Kosten – 480', 'Preise ab 50',
];
const PASS = [
  'Europa', 'Der Eintritt ist kostenlos.', 'Kostenlos 24 Stunden erreichbar', 'Preisgabe 2024', 'Die Riyadh-Route 12',
  'Die Gebühren nennt die offizielle Plattform.', 'Die Kosten nennt die Plattform.', 'Euroraum', 'Visum bei der Ankunft',
  'Gültig am: 01.12.2026', 'mindestens 6 Monate gültig',
];
for (const s of HIT) ok(moneyDeMatch(s) !== null, `hit  «${s}»`);
for (const s of PASS) ok(moneyDeMatch(s) === null, `pass «${s}»`);
console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
