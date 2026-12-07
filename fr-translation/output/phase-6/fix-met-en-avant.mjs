// Aligns the six published dining body_fr texts on « met en avant » for the
// Arabic formula «يعرّف نفسه بـ» (reviewed form of batch p6-dining-desc).
// Re-runnable; --check exits 1 when a file would change.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const check = process.argv.includes('--check');
const EDITS = [
  ['7st', 'Il se présente par le café de spécialité', 'Il met en avant le café de spécialité'],
  ['alhawi', 'Il se présente d’abord par le petit-déjeuner', 'Il met d’abord en avant le petit-déjeuner'],
  ['ammo', 'Il se présente par une cuisine internationale variée', 'Il met en avant une cuisine internationale variée'],
  ['bait-alkoot', 'Il se présente par le café de spécialité', 'Il met en avant le café de spécialité'],
  ['baithana', 'Le café se présente d’abord par le petit-déjeuner', 'Le café met d’abord en avant le petit-déjeuner'],
  ['sinyar', 'Il se présente par les produits de la mer', 'Il met en avant les produits de la mer'],
];

let changed = 0;
for (const [slug, from, to] of EDITS) {
  const file = path.join(root, 'src', 'content', 'dining', slug + '.md');
  const text = fs.readFileSync(file, 'utf8');
  const before = text.split(from).length - 1;
  const after = text.split(to).length - 1;
  if (before === 0 && after >= 1) continue;
  if (before !== 1) throw new Error(`${slug}: expected 1 occurrence, found ${before}`);
  changed++;
  if (!check) fs.writeFileSync(file, text.split(from).join(to));
}
console.log(`fix-met-en-avant: ${changed} file(s) ${check ? 'would change' : 'written'}`);
process.exit(check && changed ? 1 : 0);
