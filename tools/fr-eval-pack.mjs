#!/usr/bin/env node
// يجهّز رسائل التقييم الخارجي لدفعة: الموجّه الفرنسي + أزواج (الأصل العربي / الترجمة الفرنسية) لكل صفحة.
//   node tools/fr-eval-pack.mjs <batch-name>
// يقرأ fr-translation/output/<الدفعة>/<الصفحة>/ar.json و final.json (أو fr.rev.json أو fr.json)
// ويكتب fr-translation/output/<الدفعة>/_eval/<الصفحة>.txt . الوسيط اسم دفعة لا مسار.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const batch = process.argv[2] ?? '';
if (!/^[a-z0-9-]{1,60}$/.test(batch)) {
  console.error('usage: node tools/fr-eval-pack.mjs <batch-name>');
  process.exit(2);
}
const base = path.join(here, '..', 'fr-translation');
const root = path.join(base, 'output', path.basename(batch));
// نص الموجّه هو ما بين أول سطرَي «---» في الملف (الترويسة والتعليق الختامي خارج الإرسال).
const prompt = readFileSync(path.join(base, 'prompts', 'eval-externe.md'), 'utf8').split(/^---\s*$/m)[1].trim();
const outDir = path.join(root, '_eval');
mkdirSync(outDir, { recursive: true });

const pages = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
  .map((d) => d.name)
  .sort((a, b) => a.localeCompare(b));

for (const page of pages) {
  const frFile = ['final.json', 'fr.rev.json', 'fr.json'].map((n) => path.join(root, page, n)).find((f) => existsSync(f));
  const arFile = path.join(root, page, 'ar.json');
  if (!frFile || !existsSync(arFile)) continue;
  const ar = JSON.parse(readFileSync(arFile, 'utf8'));
  const fr = JSON.parse(readFileSync(frFile, 'utf8'));
  const keys = Object.keys(ar).filter((k) => typeof ar[k] === 'string' && typeof fr[k] === 'string');
  const block = (o) => keys.map((k, i) => `[${i + 1}] ${o[k]}`).join('\n');
  const text = `${prompt}\n\n=== PAGE : ${page} ===\n--- ORIGINAL ARABE ---\n${block(ar)}\n\n--- TRADUCTION FRANÇAISE ---\n${block(fr)}\n`;
  writeFileSync(path.join(outDir, `${page}.txt`), text);
  // أجزاء قصيرة لمقيّم يرفض الرسائل الطويلة: كل جزء أزواج متتالية ≤ ~4500 محرف، بترقيم المقاطع الأصلي.
  const parts = [];
  let cur = [], size = 0;
  keys.forEach((k, i) => {
    const s = ar[k].length + fr[k].length + 16;
    if (cur.length && size + s > 3200) { parts.push(cur); cur = []; size = 0; }
    cur.push(i); size += s;
  });
  if (cur.length) parts.push(cur);
  parts.forEach((idx, p) => {
    const blk = (o) => idx.map((i) => `[${i + 1}] ${o[keys[i]]}`).join('\n');
    const head = prompt;
    writeFileSync(path.join(outDir, `${page}.part${p + 1}.txt`), `${head}\n\n=== PAGE : ${page} (partie ${p + 1}/${parts.length}) ===\n--- ORIGINAL ARABE ---\n${blk(ar)}\n\n--- TRADUCTION FRANÇAISE ---\n${blk(fr)}\n`);
  });
  console.log(`${page}: ${keys.length} segments · ${text.length} caractères · ${path.basename(frFile)}`);
}
