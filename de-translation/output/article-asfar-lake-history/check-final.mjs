// Mechanical checks for the German final file against the English source.
// Usage: node check-final.mjs [file] [--break]   (default file: asfar-lake-history.final.md)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const arg = process.argv.slice(2).find((a) => !a.startsWith('--'));
const DE_FILE = path.join(here, arg || 'asfar-lake-history.final.md');
const EN_FILE = path.join(root, 'src/content/blog/asfar-lake-history-en.md');

const en = fs.readFileSync(EN_FILE, 'utf8');
const deOrig = fs.readFileSync(DE_FILE, 'utf8');

function split(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('no frontmatter');
  return { fm: m[1], body: m[2] };
}
const fmVal = (fm, k) => { const l = fm.split(String.fromCharCode(10)).find((s) => s.startsWith(k + ':')); return l === undefined ? null : l.slice(k.length + 1).trim(); };
const extLinks = (s) => [...s.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((x) => x[1]);
const intLinks = (s) => [...s.matchAll(/\]\((\/[^)\s]*)\)/g)].map((x) => x[1]);
const blocks = (body) => body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
const sourceLines = (body) => { const i = body.indexOf('## Quellen') >= 0 ? body.indexOf('## Quellen') : body.indexOf('## Sources'); return body.slice(i).split('\n').filter((l) => /^\d+\. /.test(l)); };

function run(de) {
  const E = split(en), D = split(de);
  const res = [];
  const t = (name, ok, info = '') => res.push({ name, ok: !!ok, info });
  const h2d = (D.body.match(/^## /gm) || []).length, h2e = (E.body.match(/^## /gm) || []).length;
  t('12 ## headings', h2d === 12 && h2e === 12, `${h2d}/${h2e}`);
  const xd = extLinks(de), xe = extLinks(en);
  t('48 external links', xd.length === 48 && xe.length === 48, `${xd.length}/${xe.length}`);
  t('external links identical in order', xd.length === xe.length && xd.every((u, i) => u === xe[i]));
  const il = intLinks(D.body);
  t('5 internal links', il.length === 5, il.length);
  t('internal links under /de/ with trailing slash', il.every((u) => u.startsWith('/de/') && u.endsWith('/')));
  const want = ['/de/attractions/asfar/', '/de/unesco/', '/de/blog/tarafa-ibn-al-abd-and-al-ahsa/', '/de/attractions/asfar/', '/de/blog/jabal-al-qarah-guide/'];
  t('internal link targets', JSON.stringify(il) === JSON.stringify(want), il.join(' '));
  const sd = sourceLines(D.body), se = sourceLines(E.body);
  t('23 source lines', sd.length === 23 && se.length === 23, `${sd.length}/${se.length}`);
  t('no source line identical to EN', sd.every((l) => !se.includes(l)));
  for (const k of ['key', 'slug', 'pubDate', 'heroImage']) t(`frontmatter ${k} copied`, fmVal(D.fm, k) !== null && fmVal(D.fm, k) === fmVal(E.fm, k), fmVal(D.fm, k));
  t('lang: de', fmVal(D.fm, 'lang') === 'de');
  // C72 (de): seoTitle is the <title> core (30-60 code points), seoDescription the meta description (110-160)
  const cp = (v) => (v ? [...JSON.parse(v)].length : -1);
  const stl = cp(fmVal(D.fm, 'seoTitle')), sdl = cp(fmVal(D.fm, 'seoDescription'));
  t('C72: seoTitle present, 30-60 code points', stl >= 30 && stl <= 60, stl);
  t('C72: seoDescription present, 110-160 code points', sdl >= 110 && sdl <= 160, sdl);
  t('topic', fmVal(D.fm, 'topic') === '"Sehenswürdigkeiten Al-Ahsas"');
  t('4 FAQ items', (D.fm.match(/^ {2}- q:/gm) || []).length === 4);
  t('no U+00A0', !de.includes('\u00A0'));
  t('no Arabic-Indic digits', !/[\u0660-\u0669\u06F0-\u06F9]/.test(de));
  t('no U+2014', !de.includes('\u2014'));
  t('no CR', !de.includes('\r'));
  const bd = blocks(D.body).length, be = blocks(E.body).length;
  t('paragraph/block count equals source', bd === be, `${bd}/${be}`);
  const deTxt = D.body + D.fm;
  t('no straight double quotes in prose', !/"/.test(D.body));
  const lo = (deTxt.match(/„/g) || []).length, lc = (deTxt.match(/“/g) || []).length;
  t('German quotes balanced', lo === lc, `${lo}/${lc}`);
  t('no Persischer Golf / Golfregion', !/Persisch|Golfregion|Golfküste/.test(de));
  t('no Gelber See', !/Gelbe[rn]? See/i.test(de));
  t('colour Gelb named exactly once (round-4 sentence)', (de.match(/\bgelb/gi) || []).length === 1);
  t('no künstlich / natürlicher See / größte natürliche', !/künstlich|natürliche[rn]? See|größte natürliche/i.test(de));
  t('no osman/ottoman', !/osman|ottoman/i.test(de));
  t('no du/dein', !/\b(du|dein|deine|dich|dir)\b/.test(de));
  t('no banned Denglisch', !/\b(Spot|Location|Must-see|Hotspot|Guide|Highlight)\b/.test(de));
  t('no UNESCO-Welterbekomitee', !de.includes('UNESCO-Welterbekomitee'));
  t('Al-Asfar-See without space form', !/Al-Asfar See|Al Asfar/.test(de));
  t('stage-4 fence: no "Planen Sie die Anfahrt"', !de.includes('Planen Sie die Anfahrt'));
  t('stage-4 fence: no causal weil in epithet', !/dunkler, weil/.test(de));
  t('removed gloss Ostküstenlande absent (rev5)', !/Ostküstenland/.test(de));
  t('old descriptive Lorimer title absent (rev5)', !/Ortslexikon des/.test(de));
  t('Gazetteer (Ortslexikon) exactly 3 times (rev5)', (de.match(/Gazetteer \(Ortslexikon\)/g) || []).length === 3);
  t('every Golf carries Arabisch (C76)', !/(?<!Arabischen |Arabische |Arabischem )Golf/.test(de));
  t('Kingdom of Bahrain sentence once (rev5)', (de.match(/heutige Königreich Bahrain/g) || []).length === 1);
  t('Yaqut quote literal, not modernised (rev5)', (de.match(/Küste des Indischen Meeres zwischen Basra und Oman/g) || []).length === 1 && !/Indische[nr]? Ozean/.test(de));
  t('gloss asch-Scharqiyya once', (de.match(/asch-Scharqiyya/g) || []).length === 1);
  t('Dual gloss once', (de.match(/grammatischen Zweizahl/g) || []).length === 1);
  t('judge rev5: knapp südlich, not nahe südlich', !/nahe südlich/.test(de) && (de.match(/knapp südlich am Qarah-Berg/g) || []).length === 1);
  t('judge rev5: Tracy date sentence stands alone', de.includes('sagt Tracy nicht. Ihm zufolge') && !/sagt Tracy nicht;/.test(de));
  t('rev6: no Sulaisil-Fluss left', !/Sulaisil-Fluss/.test(de));
  t('rev6: branch named in 4 places', (de.match(/eines Arms des Sulaisil|eines seiner Arme/g) || []).length === 4);
  t('rev7: Yaqut relates one view, Hajar qasaba of al-Bahrain, no Hauptstadt/Hauptort', de.includes('Yaqut überliefert eine Ansicht: [„Hajar ist die Qasaba von al-Bahrain“](https://shamela.ws/book/23735/342); Qasaba') && !/Hauptstadt|Hauptort/.test(de));
  t('rev7: first qasaba view and two-views wording gone', !/Manche sagen|zwei Ansichten|beiden Ansichten|Qasaba von Hajar/.test(de));
  t('rev7: both descriptions named (Tracy, Al-Jabr)', (de.match(/Die Beschreibungen von Tracy und Al-Jabr nennen beide eine Salzebene/g) || []).length === 1 && !/Beide Beschreibungen/.test(de));
  t('rev7: source 10 single view', /^10. Yaquts Definition von al-Bahrain, die Ansicht, Hajar sei die Qasaba von al-Bahrain, und sein Vorzug/m.test(de));
  t('judge rev7: no subjunctive inside the Yaqut quote', !/„Hajar die Qasaba von al-Bahrain sei“/.test(de));
  t('rev6: Qasaba glossed once', (de.match(/Qasaba bezeichnet die wichtigste Stadt/g) || []).length === 1);
  return res;
}

const results = run(deOrig);
let fail = 0;
for (const r of results) { if (!r.ok) fail++; console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.info !== '' ? '  [' + r.info + ']' : ''}`); }
console.log(`\n${results.length - fail}/${results.length} passed`);

if (process.argv.includes('--break')) {
  // Mutations applied in memory only; each must make at least one check fail.
  const muts = [
    ['drop a heading', (s) => s.replace('\n## Fazit\n', '\nFazit\n')],
    ['reorder external link', (s) => s.replace('https://shamela.ws/book/122/815', 'https://shamela.ws/book/122/816')],
    ['internal link without /de/', (s) => s.replace('(/de/unesco/)', '(/unesco/)')],
    ['internal link no trailing slash', (s) => s.replace('(/de/unesco/)', '(/de/unesco)')],
    ['source line copied from EN', (s) => s.replace(/^1\. .*$/m, en.match(/^1\. .*$/m)[0])],
    ['slug changed', (s) => s.replace('slug: "asfar-lake-history"', 'slug: "asfar-see"')],
    ['lang en', (s) => s.replace('lang: de', 'lang: en')],
    ['seoDescription dropped', (s) => s.replace(/^seoDescription: .*\n/m, '')],
    ['seoTitle too long', (s) => s.replace('seoTitle: "Geschichte', 'seoTitle: "Die ganze Geschichte')],
    ['seoDescription too long', (s) => s.replace('und der Name des Sees."\nlang', 'und der Name des Sees und seine Geschichte."\nlang')],
    ['NBSP inserted', (s) => s.replace('2.170 Hektar', '2.170\u00A0Hektar')],
    ['Arabic-Indic digit', (s) => s.replace('2.170 Hektar', '٢.170 Hektar')],
    ['merge two paragraphs', (s) => s.replace('Beschluss.\n\n## Der älteste', 'Beschluss.\n## Der älteste')],
    ['Persischer Golf', (s) => s.replace('Gazetteer (Ortslexikon) erschien', 'Gazetteer (Ortslexikon des Persischen Golfs) erschien')],
    ['old Lorimer title back', (s) => s.replace('Lorimers Gazetteer (Ortslexikon), erschienen', 'Lorimers „Ortslexikon des Arabischen Golfs“ (Gazetteer), erschienen')],
    ['bare Golf in Yaqut quote', (s) => s.replace('Küste des Indischen Meeres', 'Küste des Golfs')],
    ['Indischer Ozean', (s) => s.replace('Küste des Indischen Meeres', 'Küste des Indischen Ozeans')],
    ['drop Kingdom of Bahrain sentence', (s) => s.replace('Al-Bahrain ist hier nicht das heutige Königreich Bahrain: ', '')],
    ['UNESCO- prefix back', (s) => s.replace('nahm das Welterbekomitee', 'nahm das UNESCO-Welterbekomitee')],
    ['du', (s) => s.replace('Kommen Sie zum', 'Komm du zum')],
    ['straight quote', (s) => s.replace('„Birkat-al-Asfar“ sei', '"Birkat-al-Asfar" sei')],
    ['Gelber See added', (s) => s.replace('[Al-Asfar-See](/de/attractions/asfar/) östlich', '[Al-Asfar-See](/de/attractions/asfar/) (Gelber See) östlich')],
    ['drop source 23', (s) => s.replace(/\n23\. .*$/m, '')],
    ['removed gloss back', (s) => s.replace('der alten Region al-Bahrain, [', 'der alten Region al-Bahrain (der historischen Ostküstenlande), [')],
    ['nahe südlich back', (s) => s.replace('knapp südlich am Qarah-Berg', 'nahe südlich am Qarah-Berg')],
    ['Tracy semicolon back', (s) => s.replace('sagt Tracy nicht. Ihm zufolge', 'sagt Tracy nicht; ihm zufolge')],
    ['Sulaisil-Fluss back', (s) => s.replace('eines Arms des Sulaisil –', 'des Sulaisil-Flusses –')],
    ['first qasaba view back', (s) => s.replace('eine Ansicht: [„Hajar', 'zwei Ansichten: [„Hajar')],
    ['source 10 two views back', (s) => s.replace('die Ansicht, Hajar sei die Qasaba von al-Bahrain, und', 'die beiden Ansichten zur Qasaba von al-Bahrain und Hajar und')],
    ['Beide Beschreibungen back', (s) => s.replace('Die Beschreibungen von Tracy und Al-Jabr nennen beide', 'Beide Beschreibungen nennen')],
    ['qasaba as Hauptstadt', (s) => s.replace('Qasaba bezeichnet die wichtigste Stadt', 'Qasaba bezeichnet die Hauptstadt')],
    ['drop third Yaqut link', (s) => s.replace('[„Hajar ist die Qasaba', '„Hajar ist die Qasaba').replace('al-Bahrain“](https://shamela.ws/book/23735/342); Qasaba', 'al-Bahrain“; Qasaba')],
    ['subjunctive quote back', (s) => s.replace('eine Ansicht: [„Hajar ist die Qasaba von al-Bahrain“]', 'eine Ansicht, wonach [„Hajar die Qasaba von al-Bahrain sei“]')],
    ['second gloss', (s) => s.replace('der alten Region al-Bahrain zu erklären', 'der alten Region al-Bahrain (der historischen Ostküstenlande) zu erklären')],
  ];
  let caught = 0;
  for (const [name, f] of muts) {
    const m = f(deOrig);
    if (m === deOrig) { console.log(`MUTATION NOT APPLIED: ${name}`); continue; }
    const r = run(m);
    const hit = r.some((x) => !x.ok);
    if (hit) caught++;
    console.log(`${hit ? 'CAUGHT' : 'MISSED'}  ${name}`);
  }
  console.log(`\n${caught}/${muts.length} mutations caught`);
  if (caught !== muts.length) process.exitCode = 1;
}
if (fail) process.exitCode = 1;
