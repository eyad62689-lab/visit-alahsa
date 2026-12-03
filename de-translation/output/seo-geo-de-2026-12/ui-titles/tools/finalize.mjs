// Writes de-final.json and tm-additions.json from de-05.json + pack.json (run from the batch folder).
import fs from 'node:fs';
const s5 = JSON.parse(fs.readFileSync('de-05.json', 'utf8')).strings;
const pack = JSON.parse(fs.readFileSync('pack.json', 'utf8')).strings;
const final = {};
const tm = [];
for (const p of pack) {
  const v = s5[p.id];
  const de = typeof v === 'string' ? v : v.de;
  if (!de) throw new Error(`missing ${p.id}`);
  final[p.id] = de;
  tm.push({ id: `seo-geo-de-2026-12/ui-titles/${p.id}`, en: p.en, de, date: '2026-12-02', note: p.target });
}
fs.writeFileSync('de-final.json', JSON.stringify(final, null, 1) + '\n');
fs.writeFileSync('tm-additions.json', JSON.stringify(tm, null, 1) + '\n');
console.log(Object.keys(final).length, tm.length);
