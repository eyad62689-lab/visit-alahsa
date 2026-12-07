// Phase 6 (INVENTORY.md §1.1, §1.3): reasoned exclusions for the 20 ui keys no /fr/ page can show, and the
// evidence source of the 11 module units whose French the generic frPattern does not see. Idempotent:
// a second run changes nothing. --check: report, exit 1 when a change is due, no write.
//   node fr-translation/output/phase-6/update-coverage-p6.mjs [--check]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const FILE = path.join(ROOT, 'fr-translation', 'coverage.json');
const check = process.argv.includes('--check');

const INV = 'حصر المرحلة 6 (fr-translation/output/phase-6/INVENTORY.md';
const noConsumer = (evidence) => `مفتاح بلا مستهلك في src وtools وnetlify وscripts (بحث باسمه وبأنماط بناء المفاتيح) — لا يظهر في أي لغة؛ ${evidence}. والتركية تخلو منه. ${INV} §1.1-أ). يُحذف من ui.ts بقرار تقني منفصل لكل اللغات`;
const hybridOnly = `مستهلكه الوحيد src/components/home/HomePaths.astro، ويُصيَّر بشرط isHybrid(lang) (HomeChaptersView.astro) وisHybrid = ar أو en (src/data/home-copy.ts) — لا تبلغه صفحة /fr/. ${INV} §1.1-ب). يُعاد فتحه إن دخلت الفرنسية HYBRID_LANGS`;
const EXCLUDE = [
  ['ui:nav.discover', noConsumer('آخر مستهلك أُزيل في b5beeea، والترويسة تستعمل nav.g.discover')],
  ['ui:lang.switch', noConsumer('آخر مستهلك أُزيل في 6b26da8، والمبدّل يقرأ LANG_META')],
  ...['historic', 'nature', 'taste', 'stay', 'routes'].map((k) => [`ui:foot.l.${k}`, noConsumer('التذييل يبني روابط الفئات بـcatLabel(c, lang) (Footer.astro)، وآخر استعمال أُزيل في e31298d')]),
  ...['cat.crafts.d', 'cat.taste.t', 'cat.taste.d', 'cat.events.t', 'cat.events.d'].map((k) => [`ui:${k}`, noConsumer('HomePaths.astro يستعمل historic/nature/market وحدها')]),
  ...['cat.historic.t', 'cat.historic.d', 'cat.nature.d', 'cat.market.t', 'cat.market.d'].map((k) => [`ui:${k}`, hybridOnly]),
  ['ui:det.openAmap', `للصينية وحدها: يُصيَّر في DetailView.astro داخل {zh && a.location && …} (رابط خرائط 高德 للقارئ في الصين). ${INV} §1.1-ج)`],
  ['ui:det.ar', `للصفحة العربية وحدها: يُصيَّر في DetailView.astro داخل {ar && a.ar && …} (موقع المجسّم بالواقع المعزز عربي). ${INV} §1.1-ج)`],
  ['ui:det.arNote', `للصفحة العربية وحدها: يُصيَّر في DetailView.astro داخل {ar && a.ar && …} (موقع المجسّم بالواقع المعزز عربي). ${INV} §1.1-ج)`],
];

// module id -> evidence of its French: frFile (the built French page of a view whose visitor text is ui keys or a
// data unit checked on its own, precedent view:BlogIndexView / cmp:Header) or frPattern "// @fr\b" on the file
// carrying the @fr-apply block (frIn when that block lives in another file).
const FR_FILE = (f) => ({ frFile: f });
const FR_APPLY = (frIn) => ({ frPattern: '// @fr\\b', ...(frIn ? { frIn } : {}) });
const MODULES = {
  'view:DetailView': FR_FILE('src/pages/fr/attractions/[slug].astro'),
  'view:EmergencyView': FR_FILE('src/pages/fr/emergency/index.astro'),
  'view:FarmersMarketsView': FR_APPLY(),
  'view:HomeChaptersView': FR_FILE('src/pages/fr/index.astro'),
  'view:StoresDirectoryView': FR_FILE('src/pages/fr/online-stores/index.astro'),
  'view:TrailView': FR_FILE('src/pages/fr/trails/[slug].astro'),
  'view:TransportView': FR_FILE('src/pages/fr/getting-around/index.astro'),
  'view:UnescoComponentsView': FR_APPLY('src/data/unesco-components-i18n.ts'),
  'cmp:Search': FR_FILE('src/pages/fr/index.astro'),
  'cmp:LangSuggest': FR_FILE('src/pages/fr/index.astro'),
  'page:404': FR_APPLY(),
};

const raw = readFileSync(FILE, 'utf8');
const conf = JSON.parse(raw);
const changes = [];

for (const [id, why] of EXCLUDE) {
  const cur = conf.exclude.find((e) => e.id === id);
  if (cur) { if (cur.why !== why) { cur.why = why; changes.push(`exclude ${id}: reason updated`); } continue; }
  conf.exclude.push({ id, why });
  changes.push(`exclude ${id}`);
}

for (const [id, evidence] of Object.entries(MODULES)) {
  const i = conf.modules.findIndex((m) => m.id === id);
  if (i < 0) throw new Error(`module ${id} not in coverage.json`);
  const m = conf.modules[i];
  for (const f of [evidence.frFile, evidence.frIn].filter(Boolean)) {
    if (!existsSync(path.join(ROOT, f))) throw new Error(`${id}: ${f} does not exist`);
  }
  const next = { id: m.id, source: m.source, ...(m.arPattern ? { arPattern: m.arPattern } : {}), ...evidence };
  if (JSON.stringify(next) !== JSON.stringify(m)) { conf.modules[i] = next; changes.push(`module ${id}: ${JSON.stringify(evidence)}`); }
}

const out = `${JSON.stringify(conf, null, 1)}\n`;
for (const c of changes) console.log(`  ${c}`);
if (out === raw) { console.log('coverage.json: no change'); process.exit(0); }
if (check) { console.log(`coverage.json: ${changes.length} change(s) due`); process.exit(1); }
writeFileSync(FILE, out);
console.log(`coverage.json: ${changes.length} change(s) written`);
