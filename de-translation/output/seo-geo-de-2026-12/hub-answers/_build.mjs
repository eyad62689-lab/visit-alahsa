// Writes pack.json and de-01.json from _strings.mjs. Run from this folder: node _build.mjs
import fs from 'node:fs';
import { S, VALUES, NOUNS, GROUP_LABELS, DURATIONS } from './_strings.mjs';

const strings = {};
for (const [k, v] of Object.entries(S)) {
  strings[k] = {
    file: v.file, anchor: v.anchor, renders: v.renders, kind: v.kind,
    en: v.en, ...(v.ar ? { ar: v.ar } : {}), old_de: v.old,
    constraints: v.kind === 'hero' ? 'opening answer; ≤ old German hero +~10%; only facts shown on the page'
      : v.kind === 'desc' ? 'meta description 120–160 chars'
      : v.kind === 'title' ? '<title> core; Base adds " – Visit Al-Ahsa" (16); total ≤ 60 where feasible; no gloss'
      : v.kind === 'H1' ? 'H1; no gloss; segments ≤ 22' : v.kind === 'H2' ? 'question form mirroring en' : '',
  };
}
fs.writeFileSync('pack.json', JSON.stringify({
  lang: 'de', batch: 'seo-geo-de-2026-12/hub-answers', date: '2026-12-02',
  audit_gaps: ['#7 hub meta keys + count leads (hub part)', '#8 hub H1/lead/title/desc', '#9 home', '#10 plan-your-trip', '#11 transport/emergency/food question H2s', '#21 Al-Hasa gloss'],
  placeholder_convention: '{name} = computed at build time. deCount(n,[one,other]) = `${n} ${n===1?one:other}`; joinDe(items) = items.slice(0,-1).join(", ") + " und " + last (no serial comma). Values today: ' + JSON.stringify(VALUES),
  helpers: { nouns: NOUNS, groupLabels: GROUP_LABELS, durations: DURATIONS },
  strings,
}, null, 2));
const de01 = { stage: 1, role: 'prompts/01-translator.md', strings: Object.fromEntries(Object.entries(S).map(([k, v]) => [k, v.de])), nouns: NOUNS, groupLabels: GROUP_LABELS, durations: DURATIONS };
fs.writeFileSync('de-01.json', JSON.stringify(de01, null, 2));
console.log('ok', Object.keys(S).length);
