// Applies the accepted proposals of the blind evaluation r1 (verdicts.md) to final.json of the batch.
// Re-runnable: each edit checks its "before" text; --check reports without writing.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const file = path.join(dir, 'final.json');
const check = process.argv.includes('--check');
const NB = ' ';
const sp = (s) => s.replaceAll(NB, ' ');

// [key, before (ordinary spaces), after (ordinary spaces; NBSP restored by fr-typo rules below)]
const edits = [
  ['ui:advisor.notice', 'ce qui vient de l’extérieur est signalé avec sa source.', 'ce qui vient d’ailleurs est accompagné de la mention de sa source.'],
  ['ui:advisor.reduced', 'fonctionne pour le moment en mode allégé', 'fonctionne actuellement en mode allégé'],
  ['ui:advisor.reduced', 'sans recherche externe ni distances.', 'sans recherche externe ni calcul des distances.'],
  ['ui:advisor.stPlace', 'Recherche sur la carte…', 'Recherche dans les cartes…'],
  ['ui:advisor.stPlan', 'Organisation de la feuille de route…', 'Préparation de la feuille de route…'],
  ['ui:trip.empty', 'organiser un voyage, et le programme s’affichera ici.', 'organiser un voyage : il s’affichera ici.'],
  ['ui:trip.up', 'Avancer l’étape', 'Déplacer l’étape plus tôt'],
  ['ui:trip.down', 'Reculer l’étape', 'Déplacer l’étape plus tard'],
  ['ui:trip.google', 'sans la circulation en temps réel.', 'hors circulation en temps réel.'],
  ['ui:trip.verify', 'Les horaires et les prix qui viennent de l’extérieur du site', 'Les horaires et les prix provenant de l’extérieur du site'],
  ['ui:trip.book', 'Pour réserver : la page de l’établissement', 'Réservation : page de l’établissement'],
  ['ui:trip.card', 'Vous avez un programme de voyage organisé par Bulbul.', 'Bulbul vous a préparé un programme de voyage.'],
];

const data = JSON.parse(readFileSync(file, 'utf8'));
let changed = 0;
for (const [key, before, after] of edits) {
  const cur = sp(data[key]);
  if (cur.includes(after)) continue;
  if (!cur.includes(before)) throw new Error(`apply-r1: anchor not found in ${key}`);
  data[key] = cur.replace(before, after);
  changed++;
}
// typography: non-breaking space before : ; ! ? and between a value (or its placeholder) and its unit
for (const key of Object.keys(data)) {
  const t = sp(data[key])
    .replace(/ ([:;!?])/g, `${NB}$1`)
    .replace(/(\{(?:km|min|n)\}) (km|min)\b/g, `$1${NB}$2`);
  if (t !== data[key]) {
    data[key] = t;
    changed++;
  }
}
console.log(`apply-r1: ${changed} change(s)${check ? ' (check only)' : ''}`);
if (!check) writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
