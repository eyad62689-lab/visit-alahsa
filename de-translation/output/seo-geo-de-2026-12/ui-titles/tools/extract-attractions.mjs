// Read-only extractor: attraction fields needed for the de composed <title> (writes JSON next to this file).
// Usage: node extract-attractions.mjs <worktree> <dist-base> <out.json>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const [wt, dist, out] = process.argv.slice(2);
const require = createRequire(path.join(wt, 'package.json'));
const YAML = require('yaml');
const dir = path.join(wt, 'src', 'content', 'attractions');
const rows = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const txt = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) continue;
  const d = YAML.parse(m[1]);
  const id = f.replace(/\.md$/, '');
  let curTitle = null;
  const html = path.join(dist, 'de', 'attractions', id, 'index.html');
  if (fs.existsSync(html)) {
    const h = fs.readFileSync(html, 'utf8');
    const t = h.match(/<title>([^<]*)<\/title>/);
    curTitle = t ? t[1] : null;
  }
  rows.push({
    id,
    title: d.title,
    title_en: d.title_en,
    title_de: d.title_de,
    title_ru: d.title_ru,
    area_de: d.area_de,
    seo: d.seo,
    seoTitle_en: d.seoTitle_en,
    seoTitle_ru: d.seoTitle_ru,
    unesco: d.unesco,
    fee: d.fee,
    openSite: d.openSite,
    practical: (d.practical || []).map((p) => ({ label: p.label, verified: p.verified, label_en: p.label_en, value_en: p.value_en, label_de: p.label_de, value_de: p.value_de })),
    deBuilt: fs.existsSync(html),
    curTitle,
  });
}
fs.writeFileSync(out, JSON.stringify(rows, null, 1));
console.log(rows.length, rows.filter((r) => r.deBuilt).length);
