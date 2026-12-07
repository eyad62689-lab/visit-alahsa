// Applies the accepted proposals of the blind evaluation r2 (verdicts.md) to final.json, then writes strings.json
// (the flat deliverable: same 42 keys without the "ui:" prefix). Re-runnable; --check reports without writing.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const file = path.join(dir, 'final.json');
const check = process.argv.includes('--check');

// [key, full text after]
const edits = [
  ['ui:advisor.chip4', 'Préparez-moi un voyage de deux jours'],
  ['ui:trip.empty', 'Pas encore de programme. Demandez à Bulbul de vous préparer un voyage : il s’affichera ici.'],
  ['ui:trip.up', 'Avancer l’étape'],
  ['ui:trip.down', 'Reculer l’étape'],
  ['ui:trip.card', 'Vous avez un programme de voyage préparé par Bulbul.'],
];

const data = JSON.parse(readFileSync(file, 'utf8'));
let changed = 0;
for (const [key, after] of edits) {
  if (!(key in data)) throw new Error(`apply-r2: unknown key ${key}`);
  if (data[key] !== after) {
    data[key] = after;
    changed++;
  }
}
const flat = Object.fromEntries(Object.entries(data).map(([k, v]) => [k.replace(/^ui:/, ''), v]));
console.log(`apply-r2: ${changed} change(s)${check ? ' (check only)' : ''}`);
if (!check) {
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  writeFileSync(path.join(dir, 'strings.json'), `${JSON.stringify(flat, null, 2)}\n`);
}
