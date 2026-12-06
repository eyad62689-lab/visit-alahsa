// Measured constraints for sample-1 after round 2 (reads final.json, falls back to fr.rev.json).
// answer <= 45 words (split on whitespace incl. NBSP), description <= 155 chars and made of answer fragments,
// SEO title core <= 60 chars, no em dash, no markdown in attraction body.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const batchDir = path.join(here, '..', '..');
const words = (s) => s.trim().split(/[\s  ]+/).filter(Boolean).length;
const core = (s) => s.replace(/\s*\|\s*Visit Al-Ahsa$/, '');
let bad = 0;
const fail = (m) => { bad++; console.log('FAIL', m); };

for (const page of readdirSync(batchDir)) {
  const dir = path.join(batchDir, page);
  const f = ['final.json', 'fr.rev.json'].map((x) => path.join(dir, x)).find((p) => existsSync(p));
  if (!f) continue;
  const fr = JSON.parse(readFileSync(f, 'utf8'));
  for (const [k, v] of Object.entries(fr)) {
    if (v.includes('—')) fail(`${page} ${k}: em dash`);
    if (/(^|\.)seo\.?title$|seoTitle$|^fm\.title$/i.test(k)) {
      const c = core(v).length;
      console.log(`${page} ${k}: title core ${c}`);
      if (c > 60) fail(`${page} ${k}: title core ${c} > 60`);
    }
    if (/description$/i.test(k)) {
      console.log(`${page} ${k}: description ${v.length}`);
      if (v.length > 155) fail(`${page} ${k}: description ${v.length} > 155`);
    }
    if (page.startsWith('attraction-') && k.startsWith('body.') && /\*\*|\]\(|^#|_[^_]+_/.test(v)) fail(`${page} ${k}: markdown in attraction body`);
  }
  if (fr['fm.answer']) {
    const w = words(fr['fm.answer']);
    console.log(`${page} fm.answer: ${w} words`);
    if (w > 45) fail(`${page} answer ${w} words > 45`);
    if (fr['fm.description']) {
      const ans = fr['fm.answer'];
      for (const part of fr['fm.description'].split(/(?<=\.)\s+/)) {
        const frag = part.replace(/\.$/, '');
        if (!ans.includes(frag)) fail(`${page} description fragment not in answer: ${frag}`);
      }
    }
  }
}
console.log(bad ? `${bad} failure(s)` : 'all constraints hold');
process.exitCode = bad ? 1 : 0;
