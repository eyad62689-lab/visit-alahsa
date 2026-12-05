// usage: node _measure.mjs de-0N.json — rendered lengths / tokens / C28 / literal checks for the fix-r1 strings
import { readFileSync } from 'node:fs';
const s = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const cp = (x) => [...x].length;
const wc = (x) => x.trim().split(/\s+/).filter(Boolean).length;
const sentencesOf = (x) => x.split(/[.؟!?。]/).map((y) => y.trim()).filter(Boolean);
const inner = (x) => (x.match(/'([^']*)',?(?: : title)?$/)?.[1] ?? x); // strip `key: '…',`
const SUFFIX = ' – Visit Al-Ahsa';
const out = [];
const add = (id, label, val, rule) => out.push(`${rule(val) ? 'ok  ' : 'FAIL'} ${id.padEnd(44)} ${label}`);

// templates rendered with today's data
const trails = (s['H-B2b.trails.heroLead.de'] ?? '')
  .replace('${deNum(TRAILS.length, DE_HUB_NOUNS.suggestedTrail)}', '5 empfohlene Routen')
  .replace("${joinDe(durCounts.map((x) => DUR_DE[x.d].replace('{n}', String(x.n))))}", '3 halbtägige und 2 ganztägige');
const unesco = (s['H-B3.unesco.de.page.lead'] ?? '').replace('{total}', '8.544');
const mapD = inner(s['U-B2b.ui.meta.map.desc'] ?? '').replace('{n}', '59');
const free = inner(s['U-B1.seo-benefits.free.de'] ?? '');

const v = (k) => s[k] ?? '';
add('A1', `tokens ${wc(v('A1.jawatha-mosque.answer_de'))}`, v('A1.jawatha-mosque.answer_de'), (x) => wc(x) >= 35 && wc(x) <= 45);
const jdesc = 'Die Jawatha-Moschee in Al-Kilabiyah nordöstlich von Hofuf zählt zu den ältesten Moscheen des Islams. Der Eintritt ist frei.';
add('A1.desc-literal', 'description_de sentences in answer', jdesc, (x) => sentencesOf(x).every((y) => v('A1.jawatha-mosque.answer_de').includes(y)));
add('H-B1a', `H1 ${cp(inner(v('H-B1a.home.gate.title')))} (≤62)`, inner(v('H-B1a.home.gate.title')), (x) => cp(x) <= 62);
add('H-B1b', `lead ${cp(inner(v('H-B1b.home.gate.lead')))} (≤175)`, inner(v('H-B1b.home.gate.lead')), (x) => cp(x) <= 175 && (x.match(/\(auch: Al-Hasa\)/g) ?? []).length === 1);
add('H-B2a', `H1 ${cp(inner(v('H-B2a.trails.heroTitle.de')))} (≤17)`, inner(v('H-B2a.trails.heroTitle.de')), (x) => cp(x) <= 17);
add('H-B2b', `lead ${cp(trails)} (≤146) «${trails}»`, trails, (x) => cp(x) <= 146 && !/Quelle(?!nangabe)/.test(x));
add('H-B3', `lead ${cp(unesco)} (≤459)`, unesco, (x) => cp(x) <= 459 && x.includes('(auch: Al-Hasa)') && x.includes('8.544') && x.includes('1563') && x.includes('2018'));
add('H-B4', `lead ${cp(inner(v('H-B4.plan.C.de.lead')))} (≤104)`, inner(v('H-B4.plan.C.de.lead')), (x) => cp(x) <= 104);
add('U-B2a', `core ${cp(inner(v('U-B2a.ui.meta.map.title')))} (≤60)`, inner(v('U-B2a.ui.meta.map.title')), (x) => cp(x) <= 60);
add('U-B2b', `desc ${cp(mapD)} (120–160)`, mapD, (x) => cp(x) >= 120 && cp(x) <= 160);
for (const k of ['DESC.events.dates-festival.seoDesc', 'DESC.events.horse-racing.seoDesc', 'DESC.events.creative-ahsa.seoDesc', 'DESC.dining.koud.description_de', 'P.dining.alsayed.description_de', 'P.dining.sharq.description_de'])
  add(k, `desc ${cp(v(k))} (120–160)`, v(k), (x) => cp(x) >= 120 && cp(x) <= 160);
add('DESC.ameeriah', `desc ${cp(v('DESC.attractions.ameeriah.description_de'))} (120–158)`, v('DESC.attractions.ameeriah.description_de'), (x) => cp(x) >= 120 && cp(x) <= 158);
const titles = [['al-uqair', 'Al-Uqair in Al-Ahsa'], ['arbaa', 'Al-Arba-Berg in Al-Ahsa'], ['dibs', 'Al-Dibs-Moschee in Hofuf'], ['hubaish', 'Al-Hubaish-Moschee in Hofuf'], ['jabri-mosque', 'Al-Jabri-Moschee in Hofuf'], ['jawatha-mosque', 'Jawatha-Moschee in Al-Ahsa'], ['kanzan', 'Kanzan-Berg in Al-Ahsa'], ['salwa-beach', 'Salwa-Strand in Al-Ahsa'], ['shaban', 'Al-Shaban-Berg in Al-Ahsa'], ['thulaim', 'Al-Thulaim-Berg in Al-Ahsa'], ['tuwaither', 'Abu-Husais-Berg in Al-Ahsa'], ['umzurainiq', 'Umm-Zurainiq-Moschee in Hofuf']];
for (const [slug, head] of titles) { const core = `${head}: ${free}`; add(`U-B1 ${slug}`, `core ${cp(core)} total ${cp(core + SUFFIX)} «${core}»`, core, (x) => cp(x) <= 60); }
for (const k of ['P.uqair-beach.answer_de', 'P.palm-village.answer_de']) out.push(`info ${k.padEnd(44)} (token count: see notes; full answer re-measured)`);
for (const k of ['P.dining.koud.seoTitle_de', 'P.blog.crafts-de.seoTitle']) add(k, `core ${cp(v(k))} total ${cp(v(k) + SUFFIX)}`, v(k), (x) => cp(x) >= 30 && cp(x) <= 60);
// C28 on the visa strings
const FORB = ['unverified', 'not verified', 'not confirmed', 'pending confirmation'];
const moneyDe = (t) => t.match(/(?:^|[^a-zäöüß])(?:euro|eur|chf|franken|rappen|ri[ay]al)(?![a-zäöüß])|(?:^|[^a-zäöüß])(?:gebühr(?:en)?|kosten|preis(?:e|es)?)(?![a-zäöüß])(?:\s+[a-zäöüß]+){0,2}\s*[:—–-]?\s*\d/i);
const moneyGen = (t) => t.match(/ريال|دولار|\bSAR\b|\bUSD\b|[$€£]|\d\s*(?:رسم|رسوم)|(?:رسم|رسوم|fee|fees)\s*(?:of|:)?\s*\d/i);
for (const k of ['D-B1a.visa.faq.dach1.a', 'D-B1b.visa.home.switzerland.p2'])
  add(k, `C28 doubt/money ${JSON.stringify(moneyDe(v(k))?.[0] ?? moneyGen(v(k))?.[0] ?? null)}`, v(k), (x) => !FORB.some((p) => x.toLowerCase().includes(p)) && !moneyDe(x) && !moneyGen(x) && !/[٠-٩]/.test(x));
// general
for (const [k, x] of Object.entries(s)) {
  if (/(^|[^a-zäöüß])(du|dich|dir|dein\w*)([^a-zäöüß]|$)/i.test(x.replace(/\$\{[^}]*\}/g, ''))) out.push(`FAIL ${k} du-form`);
  if (/"/.test(x.replace(/\$\{[^}]*\}/g, ''))) out.push(`FAIL ${k} straight double quote`);
  if (/—/.test(x)) out.push(`FAIL ${k} em dash`);
}
console.log(out.join('\n'));
