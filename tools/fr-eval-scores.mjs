#!/usr/bin/env node
// يجمع درجات جولة تقييم خارجي من الردود المحفوظة ويطبع جدول (مقيّم × صفحة × ستة معايير) والمتوسط.
//   node tools/fr-eval-scores.mjs <batch-name> <round>      مثال: sample-1 r2
// يقرأ fr-translation/output/<الدفعة>/_eval/<الجولة>/<المقيّم>-<الصفحة>[.partN].txt
// الصفحة المقسَّمة أجزاءً تُحسب بمتوسط أجزائها. الدرجة المعتمدة = متوسط الدرجات النهائية للمقيّمين.
// --csv يضيف الأسطر إلى fr-translation/memory/scores.csv
import { readFileSync, readdirSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [, , batch = '', round = '', flag = ''] = process.argv;
if (!/^[a-z0-9-]{1,60}$/.test(batch) || !/^r\d{1,2}$/.test(round)) {
  console.error('usage: node tools/fr-eval-scores.mjs <batch-name> r<N> [--csv]');
  process.exit(2);
}
const base = path.join(here, '..', 'fr-translation');
const dir = path.join(base, 'output', path.basename(batch), '_eval', path.basename(round));
const num = (s) => Number(s.replace(',', '.'));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
// one literal per criterion C1..C6 (the first «Cn <name>: x / 10» line of each)
const CRITERIA = [
  /C1 [^:\n]+: *([\d.,]+) *\/ *10/,
  /C2 [^:\n]+: *([\d.,]+) *\/ *10/,
  /C3 [^:\n]+: *([\d.,]+) *\/ *10/,
  /C4 [^:\n]+: *([\d.,]+) *\/ *10/,
  /C5 [^:\n]+: *([\d.,]+) *\/ *10/,
  /C6 [^:\n]+: *([\d.,]+) *\/ *10/,
];
const rows = new Map(); // evaluator|page -> [parts]
for (const f of readdirSync(dir).filter((n) => /^[a-z]+-[a-z0-9-]+(\.part\d+)?\.txt$/.test(n)).sort((a, b) => a.localeCompare(b))) {
  const [, evaluator, page] = f.match(/^([a-z]+)-([a-z0-9-]+?)(?:\.part\d+)?\.txt$/);
  const t = readFileSync(path.join(dir, f), 'utf8');
  const c = CRITERIA.map((re) => t.match(re)?.[1]);
  const fin = t.match(/NOTE FINALE *: *([\d.,]+) *\/ *10/)?.[1];
  if (c.some((x) => !x) || !fin) { console.error(`! ${f}: درجات ناقصة`); continue; }
  const key = `${evaluator}|${page}`;
  rows.set(key, [...(rows.get(key) ?? []), [...c.map(num), num(fin)]]);
}
const out = [];
for (const [key, parts] of rows) {
  const [evaluator, page] = key.split('|');
  out.push({ evaluator, page, parts: parts.length, v: parts[0].map((_, i) => mean(parts.map((p) => p[i]))) });
}
const f1 = (x) => x.toFixed(2).replace(/\.?0+$/, '');
console.log('| المقيّم | الصفحة | C1 | C2 | C3 | C4 | C5 | C6 | النهائية |\n|---|---|---|---|---|---|---|---|---|');
for (const r of out) console.log(`| ${r.evaluator} | ${r.page}${r.parts > 1 ? ` (${r.parts} أجزاء)` : ''} | ${r.v.map(f1).join(' | ')} |`);
const evaluators = [...new Set(out.map((r) => r.evaluator))];
const perEval = evaluators.map((e) => ({ e, m: mean(out.filter((r) => r.evaluator === e).map((r) => r.v[6])), n: out.filter((r) => r.evaluator === e).length }));
for (const p of perEval) console.log(`${p.e}: ${f1(p.m)} (${p.n} صفحة)`);
const pages = [...new Set(out.map((r) => r.page))];
for (const p of pages) console.log(`${p}: ${f1(mean(out.filter((r) => r.page === p).map((r) => r.v[6])))}`);
const adopted = mean(perEval.map((p) => p.m));
console.log(`المتوسط المعتمد: ${f1(adopted)} / 10`);
if (flag === '--csv') {
  const today = new Date().toISOString().slice(0, 10);
  appendFileSync(path.join(base, 'memory', 'scores.csv'), out.map((r) => `${batch},${r.page},${today},${round.slice(1)},${r.evaluator},${r.v.map(f1).join(',')}`).join('\n') + '\n');
}
