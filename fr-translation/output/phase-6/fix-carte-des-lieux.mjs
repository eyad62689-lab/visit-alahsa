// Phase 6: jabal-al-qarah body_fr, « carte des sites » -> « carte des lieux » (rulings p4b-carte-des-sites,
// phase-5 RULINGS §12). Exactly-once replace; re-runnable (no-op when already applied). --check: no write.
//   node fr-translation/output/phase-6/fix-carte-des-lieux.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const FILE = path.join(ROOT, 'src', 'content', 'attractions', 'jabal-al-qarah.md');
const OLD = 'figure sur la carte des sites.';
const NEW = 'figure sur la carte des lieux.';
const check = process.argv.includes('--check');

const src = readFileSync(FILE, 'utf8');
const bodyLine = src.split(/\r?\n/).find((l) => l.startsWith('body_fr: '));
if (!bodyLine) throw new Error('body_fr not found');
const nOld = bodyLine.split(OLD).length - 1;
const nNew = bodyLine.split(NEW).length - 1;
if (nOld === 0 && nNew === 1) { console.log('already applied'); process.exit(0); }
if (nOld !== 1 || nNew !== 0) throw new Error(`expected exactly one « ${OLD} » in body_fr, found ${nOld} (and ${nNew} « ${NEW} »)`);
if (src.split(OLD).length - 1 !== 1) throw new Error('phrase occurs outside body_fr');
if (check) { console.log('would change 1 occurrence'); process.exit(1); }
writeFileSync(FILE, src.replace(OLD, NEW));
console.log('changed 1 occurrence');
