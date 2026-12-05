// Read-only simulator of attractionTitle(…, 'de') (src/lib/seo-title.ts, de branch as written by the tech
// executor) with candidate de benefit strings, over attractions.json (extract-attractions.mjs).
// Usage: node compose-titles.mjs <attractions.json> <benefits.json> [seoTitles.json] > out.tsv
import fs from 'node:fs';

const [attrFile, benFile, ownFile] = process.argv.slice(2);
const rows = JSON.parse(fs.readFileSync(attrFile, 'utf8'));
const B = JSON.parse(fs.readFileSync(benFile, 'utf8')); // { 'hours-fees': '…', hours, free, unesco, guide }
const own = ownFile ? JSON.parse(fs.readFileSync(ownFile, 'utf8')) : {};
const PLACE_DE = { 'Al-Ahsa': 'Al-Ahsa', Hofuf: 'Hofuf', 'Al-Mubarraz': 'Al-Mubarraz' };
const SUFFIX = ' – Visit Al-Ahsa';
const len = (s) => [...s].length;

const shown = (a) => a.practical.filter((p) => p.verified && p.label_de && p.value_de);
const hasHours = (a) => shown(a).some((p) => /المواعيد|ساعات/.test(p.label));
const hasFees = (a) => shown(a).some((p) => /الرسوم|الدخول/.test(p.label));
const req = {
  'hours-fees': (a) => !a.openSite && hasHours(a) && hasFees(a),
  hours: (a) => hasHours(a),
  free: (a) => Boolean(a.fee && 'free' in a.fee) && hasFees(a),
  unesco: (a) => Boolean(a.unesco),
  guide: () => true,
};

const out = [['id', 'benefit(src)', 'benefit(used)', 'core', 'core_len', 'total_len', 'place_in_title', 'current'].join('\t')];
for (const a of rows) {
  if (!a.deBuilt) continue;
  const title = a.title_de ?? a.title_en ?? a.title;
  let core;
  let used = '';
  if (own[a.id]) { core = own[a.id]; used = 'seoTitle_de'; }
  else if (!a.seo || !a.seo.benefit) { core = title; used = 'none'; }
  else {
    const seo = a.seo;
    const place = seo.place_de ?? (seo.place_en ? PLACE_DE[seo.place_en] : undefined);
    let key;
    if (req[seo.benefit](a)) key = seo.benefit;
    else if (seo.benefit === 'hours-fees' && req.hours(a)) key = 'hours';
    else key = 'guide';
    used = key;
    const benefit = B[key];
    const redundant = seo.benefit === 'unesco' && seo.place_en === 'Al-Ahsa';
    const forms = [...(place && !redundant ? [`${title} in ${place}: ${benefit}`] : []), `${title}: ${benefit}`];
    core = forms.find((f) => len(f) <= 60) ?? title;
  }
  const placeIn = /Al-Ahsa|Hofuf|Al-Mubarraz|Al-Uqair/.test(core) ? 'yes' : 'NO';
  out.push([a.id, a.seo?.benefit ?? '-', used, core, len(core), len(core + SUFFIX), placeIn, a.curTitle].join('\t'));
}
console.log(out.join('\n'));
