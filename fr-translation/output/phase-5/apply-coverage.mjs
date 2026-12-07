// Phase 5, coverage manifest: views whose visitor text lives only in ui.ts keys or in their own data modules
// (tracked as ui:* and module:play* units) carry no inline French block, so frPattern cannot see them.
// As for view:BlogIndexView, such a view is French once its French page exists: frFile points at that page.
// Header, Footer and the advisor render on every French page from ui keys (nav.*, foot.*, advisor.*), so their
// frFile is the French home page. Re-runnable: entries already pointing at frFile are left as they are.
//
//   node fr-translation/output/phase-5/apply-coverage.mjs          write
//   node fr-translation/output/phase-5/apply-coverage.mjs --check  exit 1 if the manifest would change
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const FILE = path.join(ROOT, 'fr-translation', 'coverage.json');
const CHECK = process.argv.includes('--check');

const FR_PAGE = {
  'view:PlanView': 'src/pages/fr/plan/index.astro',
  'view:PlayHubView': 'src/pages/fr/play/index.astro',
  'view:PlayAlwanView': 'src/pages/fr/play/colours-of-al-ahsa/index.astro',
  'view:PlayBlocksView': 'src/pages/fr/play/oasis-blocks/index.astro',
  'view:PlayExplorerView': 'src/pages/fr/play/little-explorer/index.astro',
  'view:PlayMergeView': 'src/pages/fr/play/2048-oasis-journey/index.astro',
  'cmp:Header': 'src/pages/fr/index.astro',
  'cmp:Footer': 'src/pages/fr/index.astro',
  'cmp:Advisor': 'src/pages/fr/index.astro',
};
const DOC_ADD = ' واجهة نصوصها مفاتيح ui أو وحدة بياناتها وحدها (بلا كتلة فرنسية مضمّنة): frFile صفحتها الفرنسية، كسابقة view:BlogIndexView.';

const raw = readFileSync(FILE, 'utf8');
const conf = JSON.parse(raw);
if (JSON.stringify(conf, null, 1) + '\n' !== raw.replace(/\r\n/g, '\n')) throw new Error('coverage.json is not in JSON.stringify(…, null, 1) form; refusing to rewrite it');

for (const [id, page] of Object.entries(FR_PAGE)) {
  if (!existsSync(path.join(ROOT, page))) throw new Error(`missing French page for ${id}: ${page}`);
  const i = conf.modules.findIndex((m) => m.id === id);
  if (i < 0) throw new Error(`module not in coverage.json: ${id}`);
  const m = conf.modules[i];
  conf.modules[i] = { id: m.id, source: m.source, frFile: page };
}
if (!conf._doc.includes(DOC_ADD.trim())) conf._doc += DOC_ADD;

const out = JSON.stringify(conf, null, 1) + '\n';
const changed = out !== raw;
if (CHECK) {
  console.log(`p5-coverage: ${changed ? 1 : 0} file(s) would change`);
  process.exit(changed ? 1 : 0);
}
if (changed) writeFileSync(FILE, out);
console.log(`p5-coverage: ${changed ? 'coverage.json written' : 'nothing to change'}`);
