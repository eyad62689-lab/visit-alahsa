// Renders every de template at today's values and prints old/new char counts + rule checks.
// Usage: node _render.mjs [stage-file.json]   (default: the stage-1 strings in _strings.mjs)
import fs from 'node:fs';
import { S, VALUES as V, NOUNS, GROUP_LABELS, DURATIONS, deCount, joinDe } from './_strings.mjs';

const file = process.argv[2];
const de = {};
for (const [k, v] of Object.entries(S)) de[k] = v.de;
if (file) Object.assign(de, JSON.parse(fs.readFileSync(file, 'utf8')).strings ?? {});

const towns = (de['dining.towns']).replace('{townList}', V.towns.join(', '));
const fill = (s, map) => Object.entries(map).reduce((a, [k, v]) => a.split(`{${k}}`).join(v), s);
export function render(de) {
  const r = {};
  for (const k of Object.keys(de)) r[k] = de[k];
  r['events.lead'] = fill(de['events.lead'], {
    annualEvents: deCount(V.nEvents, NOUNS.annualEvent),
    exClause: fill(de['events.lead.exClause'], { examples: joinDe(V.evEx.map((n) => `„${n}“`)) }),
    oneOffClause: '',
  });
  const counts = { restaurants: deCount(V.nRest, NOUNS.restaurant), cafes: deCount(V.nCafe, NOUNS.cafe), bakeries: deCount(V.nBak, NOUNS.bakery), towns, places: deCount(V.nPlaces, NOUNS.place) };
  r['dining.heroSum'] = fill(de['dining.heroSum'], counts);
  r['dining.description'] = fill(de['dining.description'], counts);
  r['souqs.lead'] = fill(de['souqs.lead'], { places: deCount(V.nLeisure, NOUNS.place), groups: joinDe(V.leisureGroups.map(([c, n]) => `${GROUP_LABELS[c]} (${n})`)) });
  r['fruits.heroSum'] = fill(de['fruits.heroSum'], { palmsMillion: V.palmsMillion, fruits: deCount(V.nFruits, NOUNS.fruit) });
  r['trails.heroLead'] = fill(de['trails.heroLead'], { trails: deCount(V.nTrails, NOUNS.suggestedTrail), durations: joinDe(V.durations.map(([d, n]) => DURATIONS[d].replace('{n}', n))) });
  r['map.loc'] = fill(de['map.loc'], { n: V.nMap, word: V.nMap === 1 ? NOUNS.place[0] : NOUNS.place[1], link: de['map.loc.link'] });
  for (const k of ['attractions.list.countLead', 'attractions.meta.desc']) r[k] = de[k].replace('{n}', V.nAttr);
  r['trails.meta.desc'] = de['trails.meta.desc'].replace('{n}', V.nTrails);
  r['map.meta.desc'] = de['map.meta.desc'].replace('{n}', V.nMap);
  r['unesco.page.lead'] = de['unesco.page.lead'].replace('{total}', '8.544');
  return r;
}

const r = render(de);
const oldR = (k) => {
  const o = S[k].old; if (!o) return null;
  return o.replace('{n}', k.startsWith('map') ? V.nMap : V.nAttr).replace('{total}', '8.544');
};
const BRAND = ' – Visit Al-Ahsa';
const issues = [];
for (const k of Object.keys(S)) {
  const s = r[k]; const o = oldR(k); const kind = S[k].kind;
  let line = `${k} [${kind}] ${o ? o.length : '-'} -> ${s.length}`;
  if (kind === 'title') line += ` (total ${s.length + BRAND.length})`;
  if (kind === 'hero' && o) { const pct = ((s.length - o.length) / o.length * 100).toFixed(1); line += ` (${pct}%)`; if (s.length > o.length * 1.1) issues.push(`${k}: hero +${pct}%`); }
  if (kind === 'desc' && (s.length < 120 || s.length > 160)) issues.push(`${k}: desc ${s.length}`);
  if (/—/.test(s)) issues.push(`${k}: U+2014`);
  if (/\b(du|dein|dich|dir)\b/i.test(s)) issues.push(`${k}: du`);
  if (/"/.test(s)) issues.push(`${k}: straight quote`);
  if (/Golf/.test(s) && !/Arabischen Golf/.test(s)) issues.push(`${k}: bare Golf`);
  if (/Souq/.test(s)) issues.push(`${k}: Souq`);
  if (/Palmen?[- ]?Oase|natürlich/.test(s)) issues.push(`${k}: C15 qualifier`);
  for (const w of s.split(/[\s–/()„“:;,.?]+/)) for (const seg of w.split('-')) if (seg.length > 22) issues.push(`${k}: long segment ${seg}`);
  console.log(line);
  console.log('   ' + s);
}
const hasa = Object.entries(r).filter(([, s]) => /Al-Hasa(?![a-z])/.test(s)).map(([k]) => k);
console.log('\nAl-Hasa mentions:', hasa.join(', '));
console.log('ISSUES:', issues.length ? '\n - ' + issues.join('\n - ') : 'none');
