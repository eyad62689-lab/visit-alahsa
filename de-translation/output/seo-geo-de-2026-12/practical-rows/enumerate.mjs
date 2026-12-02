// Enumerate practical rows lacking label_de/value_de in src/content/attractions/*.md.
// Usage (from worktree root): node de-translation/output/seo-geo-de-2026-12/practical-rows/enumerate.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = process.cwd();
const dir = join(root, 'src/content/attractions');
const outDir = join(root, 'de-translation/output/seo-geo-de-2026-12/practical-rows');
const EXCLUDE = new Set();
for (const b of ['drift-a', 'drift-b']) {
  const p = JSON.parse(readFileSync(join(root, 'ru-translation/output/seo-geo-ru-2026-12', b, 'pack.json'), 'utf8'));
  for (const it of p.items || []) if (it.file && it.file.startsWith('src/content/attractions/')) EXCLUDE.add(it.file.replace(/^.*\//, '').replace(/\.md$/, ''));
}
const missing = [], existing = [], excluded = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const slug = f.replace(/\.md$/, '');
  const txt = readFileSync(join(dir, f), 'utf8');
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) continue;
  const fm = parse(m[1]);
  const rows = fm.practical || [];
  rows.forEach((r, i) => {
    const rec = {
      slug, file: `src/content/attractions/${f}`, index: i, verified: r.verified === true,
      hasTitleDe: !!fm.title_de, openSite: fm.openSite === true,
      label: r.label, value: r.value, label_en: r.label_en, value_en: r.value_en,
      label_de: r.label_de, value_de: r.value_de, label_ru: r.label_ru, value_ru: r.value_ru,
      label_zh: r.label_zh, value_zh: r.value_zh,
      siblings: rows.map((s) => ({ label: s.label, value_en: s.value_en, de: !!(s.label_de && s.value_de), ru: !!(s.label_ru && s.value_ru), verified: s.verified === true })),
    };
    if (r.label_de && r.value_de) { existing.push(rec); return; }
    if (EXCLUDE.has(slug)) { excluded.push(rec); return; }
    missing.push(rec);
  });
}
writeFileSync(join(outDir, 'rows-missing-de.json'), JSON.stringify({ excludedSlugs: [...EXCLUDE], missing, excluded }, null, 2));
writeFileSync(join(outDir, 'rows-existing-de.json'), JSON.stringify(existing.map(({ siblings, ...r }) => r), null, 2));
console.log(JSON.stringify({
  excludedSlugs: EXCLUDE.size, missing: missing.length,
  missingVerified: missing.filter((r) => r.verified).length,
  missingVerifiedWithEn: missing.filter((r) => r.verified && r.label_en && r.value_en).length,
  missingVerifiedWithEnTitleDe: missing.filter((r) => r.verified && r.label_en && r.value_en && r.hasTitleDe).length,
  pages: new Set(missing.filter((r) => r.verified && r.label_en && r.value_en && r.hasTitleDe).map((r) => r.slug)).size,
  existing: existing.length, excluded: excluded.length,
}));
