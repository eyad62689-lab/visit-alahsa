// fix-r1: builds pack.json from the item list below, checking each `old` against HEAD (exact, counted).
// usage: node _build.mjs   (run from this folder; reads the worktree, writes pack.json and de-01.json)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..', '..');
const rd = (f) => readFileSync(join(root, f), 'utf8');
const field = (f, k) => {
  const line = rd(f).split(/\r?\n/).find((l) => l.startsWith(`${k}: "`));
  return line ? JSON.parse(line.slice(k.length + 2)) : null;
};
const faqField = (f, k, i) => {
  const ls = rd(f).split(/\r?\n/).filter((l) => l.trimStart().startsWith(`${k}: "`));
  const l = ls[i]?.trimStart();
  return l ? JSON.parse(l.slice(k.length + 2)) : null;
};

const A = 'src/content/attractions/';
const items = [
  // ── blockers ──
  { id: 'A1.jawatha-mosque.answer_de', file: `${A}jawatha-mosque.md`, anchor: 'frontmatter answer_de (whole value)', render: 'answer paragraph (C24), FAQ-adjacent; description_de = sentences 1+3',
    old: field(`${A}jawatha-mosque.md`, 'answer_de'), en: field(`${A}jawatha-mosque.md`, 'answer_en'), ar: field(`${A}jawatha-mosque.md`, 'answer'),
    constraints: 'C24 35–45 whitespace tokens (aim ≤44); every number on the page; description_de sentences literal in answer_de; hedge as body_de («der Überlieferung zufolge»)' },
  { id: 'A2a.hamidiyah-souq.summary_de', file: `${A}hamidiyah-souq.md`, anchor: 'summary_de, substring', render: 'hero (.ah-sum)',
    old: 'und wurde im Rahmen der Entwicklung der historischen Innenstadt wiederaufgebaut.', en: field(`${A}hamidiyah-souq.md`, 'summary_en'), ar: field(`${A}hamidiyah-souq.md`, 'summary'), constraints: 'hero not longer than now' },
  { id: 'A2b.hamidiyah-souq.body_de', file: `${A}hamidiyah-souq.md`, anchor: 'body_de, sentence 2 (substring)', render: 'body',
    old: 'Er wurde im Rahmen der Entwicklung der historischen Innenstadt wiederaufgebaut, ebenso wie der Qaisariyah-Souk; dabei entstand auch der Handwerker-Souk.',
    en: 'It was restored as part of the development of historic downtown Hofuf, alongside the reconstruction of Qaisariyah Souq and the creation of the Craftsmen Souq, …', ar: 'see body / faq a: رُمِّم … إلى جانب إعادة بناء سوق القيصرية وإنشاء سوق الحرفيين', constraints: 'minimal edit' },
  { id: 'A2c.hamidiyah-souq.faq.a_de', file: `${A}hamidiyah-souq.md`, anchor: 'faq item whose a_en starts «It was restored as part of the development» (a_de, whole value)', render: 'FAQ answer + FAQPage',
    old: 'Er wurde im Rahmen der Entwicklung der historischen Innenstadt von Hofuf wiederaufgebaut, ebenso wie der Qaisariyah-Souk; dabei entstand auch der Handwerker-Souk.',
    en: 'It was restored as part of the development of historic downtown Hofuf, alongside the reconstruction of Qaisariyah Souq and the creation of the Craftsmen Souq.', ar: 'رُمِّم ضمن تطوير وسط الهفوف التاريخي، إلى جانب إعادة بناء سوق القيصرية وإنشاء سوق الحرفيين.', constraints: 'minimal edit' },
  { id: 'A3.sahood.body_de', file: `${A}sahood.md`, anchor: 'body_de, last sentence (substring)', render: 'body',
    old: 'Von der Heritage Commission restauriert, ist sie heute einer der zwölf Bestandteile', en: 'Restored by the Heritage Commission, it is today one of the twelve components …', ar: '(body) رممتها هيئة التراث', constraints: 'termbase «die Kommission für Kulturerbe»; minimal edit' },
  { id: 'S-B1a.stay.ACT.site', file: 'src/components/views/StayView.astro', anchor: "const ACT, de branch: site: '…'", render: 'button label (chalet cards, non-booking.com/instagram links)',
    old: "site: 'Offizielles Konto'", en: "site: 'Official account'", ar: "site: 'الحساب الرسمي'", constraints: 'button; short' },
  { id: 'S-B1b.stay.faq3.a', file: 'src/components/views/StayView.astro', anchor: 'DE faqs[2].a (substring)', render: 'FAQ answer + FAQPage',
    old: 'zum offiziellen Konto des Chalets', en: '… another for its booking page or official account …', ar: '—', constraints: 'same length class' },
  { id: 'U-B1.seo-benefits.free.de', file: 'src/data/seo-benefits.ts', anchor: "SEO_BENEFITS.free.de", render: '<title> benefit of 12 attraction pages',
    old: "de: 'Eintritt frei'", en: "en: 'Free Entry'", ar: "ar: 'الدخول مجاني'", constraints: 'right for mosques, souqs and open sites; core ≤ 60' },
  { id: 'U-B2a.ui.meta.map.title', file: 'src/i18n/ui.ts (CRLF)', anchor: "de block 'meta.map.title'", render: '<title> /de/map/',
    old: "'meta.map.title': 'Al-Ahsa-Karte mit allen Sehenswürdigkeiten',", en: 'Al-Ahsa Attractions Map: All Sights on One Interactive Map', ar: 'خريطة الأحساء السياحية التفاعلية: المعالم والمتاحف والمزارع', constraints: 'core ≤ 60; no contradiction with 41 on /de/attractions/' },
  { id: 'U-B2b.ui.meta.map.desc', file: 'src/i18n/ui.ts (CRLF)', anchor: "de block 'meta.map.desc'", render: 'meta description /de/map/ ({n}=59)',
    old: "'meta.map.desc': 'Wo liegt die Oase Al-Ahsa? In der Ostprovinz Saudi-Arabiens. {n} Sehenswürdigkeiten auf einer interaktiven Karte – suchen Sie nach Namen oder Kategorie.',",
    en: 'Where Al-Ahsa is: an oasis in Saudi Arabia’s Eastern Province, with {n} sights on one interactive map. Search by name or pick a category to open any card.', ar: 'موقع الأحساء على الخريطة: واحة في المنطقة الشرقية من السعودية، و{n} معلماً على خريطتها التفاعلية — ابحث بالاسم أو اختر فئة لتفتح بطاقة أي معلم.', constraints: '120–160 at n=59' },
  { id: 'H-B1a.home.gate.title', file: 'src/data/home-copy.ts', anchor: 'HOME_COPY.de.gate.title', render: 'H1 /de/',
    old: "title: 'Al-Ahsa: Die größte Oase der Welt öffnet sich Kapitel für Kapitel',", en: 'Al-Ahsa: The world’s largest oasis, unfolding chapter by chapter', ar: 'الأحساء: أكبر واحةٍ في العالم تتكشّف لك، فصلاً بعد فصل', constraints: '≤ 62 chars (baseline H1), no extra line' },
  { id: 'H-B1b.home.gate.lead', file: 'src/data/home-copy.ts', anchor: 'HOME_COPY.de.gate.lead', render: 'hero lead /de/',
    old: "lead: 'Al-Ahsa (auch: Al-Hasa) ist ein Gouvernorat in der Ostprovinz Saudi-Arabiens mit den Städten Hofuf und Al-Mubarraz. Seine Oase ist die größte der Welt und seit 2018 UNESCO-Welterbe.',",
    en: 'Al-Ahsa, a governorate in Saudi Arabia’s Eastern Province, includes the cities of Hofuf and Al-Mubarraz. Its oasis, the world’s largest per Guinness World Records, has been a UNESCO World Heritage Site since 2018.', ar: 'الأحساء (بالإنجليزية: Al-Ahsa) محافظة بالمنطقة الشرقية … تضم الهفوف والمبرز، وواحتها أكبر واحة في العالم بحسب غينيس وتراث عالمي لليونسكو منذ 2018.', constraints: '≤ 175 chars; gloss «(auch: Al-Hasa)» once; self-contained' },
  { id: 'H-B2a.trails.heroTitle.de', file: 'src/components/views/TrailsIndexView.astro', anchor: "heroTitle, lang === 'de' branch", render: 'H1 /de/trails/',
    old: "lang === 'de' ? 'Empfohlene Routen in Al-Ahsa' : title", en: 'Al-Ahsa Trails', ar: 'مسارات الأحساء', constraints: '≤ 17 chars' },
  { id: 'H-B2b.trails.heroLead.de', file: 'src/components/views/TrailsIndexView.astro', anchor: "heroLead, lang === 'de' branch (template literal)", render: 'hero lead /de/trails/ (5 = 3 half + 2 full today)',
    old: 'Diese Seite bietet ${deNum(TRAILS.length, DE_HUB_NOUNS.suggestedTrail)} durch Al-Ahsa: ${joinDe(durCounts.map((x) => DUR_DE[x.d].replace(\'{n}\', String(x.n))))}, jede mit Stationen in fester Reihenfolge und einer Quelle zu jeder Station.',
    en: 'Pick from ${TRAILS.length} suggested trails: ${…}, each with ordered stops and a source for every stop.', ar: 'اختر من … مقترحة: …، بمحطات مرتّبة ومصادر لكل محطة.', constraints: '≤ 146 chars rendered; no «Quelle» = spring reading' },
  { id: 'H-B3.unesco.de.page.lead', file: 'src/data/unesco-components-i18n.ts', anchor: 'de page.lead', render: 'hero lead /de/unesco/ ({total}=8.544)',
    old: 'Die Oase Al-Ahsa (auch: Al-Hasa) wurde 2018 mit zwölf Bestandteilen in die UNESCO-Welterbeliste aufgenommen (Stätte Nr. 1563). Die Bestandteile vereinen die Palmenhaine, Festungen, den Markt, die archäologischen Stätten und den See der Oase und erstrecken sich zusammen über {total} Hektar. Diese Seite stellt die Bestandteile so vor, wie sie aufgenommen wurden. Ein Reiseführer ist sie nicht: Manche Bestandteile sind weite Agrarflächen, andere umzäunte archäologische Areale.',
    en: '(en lead) inscribed 2018, site 1563, twelve components: palm groves, forts, souq, archaeological sites, lake; {total} ha; not a visitor guide', ar: '—', constraints: '≤ 459 chars rendered; gloss kept; no fact lost' },
  { id: 'H-B4.plan.C.de.lead', file: 'src/components/views/PlanTripView.astro', anchor: "C.de.lead (line ~243)", render: 'hero lead /de/plan-your-trip/',
    old: "lead: 'Ein Tag reicht für Al-Ahsas Höhepunkte, zwei für das historische Hofuf, dann die Oase und ihre Küste.',",
    en: 'One day covers Al-Ahsa’s highlights; two days add heritage Hofuf and the oasis.', ar: 'يكفي يومٌ لأبرز معالم الأحساء، ويومان للهفوف التراثية ثم الواحة وساحلها.', constraints: '≤ 104 chars; clear on first reading' },
  { id: 'D-B1a.visa.faq.dach1.a', file: 'src/data/visa-guide.de.ts', anchor: 'faq.items[0].a (q «Brauchen Deutsche, Österreicher und Schweizer ein Visum …»)', render: 'FAQ + FAQPage /de/visa-guide/',
    old: 'Deutsche und Österreicher brauchen ein Visum, so das Auswärtige Amt und das österreichische Außenministerium (BMEIA). Alle drei Länder – Deutschland, Österreich und die Schweiz – stehen auf der offiziellen Plattform visa.visitsaudi.com in der Liste der berechtigten Länder für das elektronische Touristenvisum (eVisa). Für Schweizer Staatsangehörige verweist das Eidgenössische Departement für auswärtige Angelegenheiten (EDA) bei den Einreisevorschriften an die saudischen Botschaften und Konsulate. Deutsche und Österreicher brauchen einen Reisepass, der noch mindestens sechs Monate gültig ist. Nach Angaben des Auswärtigen Amts, des BMEIA, des EDA und der offiziellen Visumplattform, Stand: 2. Dezember 2026.',
    en: '(de-only DACH block; sources: AA, BMEIA, EDA, visa.visitsaudi.com — re-read 2026-12-02)', ar: '—', constraints: 'no Swiss visa exemption reading; only what EDA states; C28 (doubt phrases, money/currency)' },
  { id: 'D-B1b.visa.home.switzerland.p2', file: 'src/data/visa-guide.de.ts', anchor: 'section id "switzerland", parts[1]', render: 'country card /de/visa-guide/',
    old: 'Auskunft über die Einreisevorschriften – zugelassene Ausweise, Visum usw. – erteilen laut EDA die zuständigen saudischen Botschaften und Konsulate. Während Ihres Aufenthalts müssen Sie sich jederzeit ausweisen können – mit Ihrem Reisepass oder mit einer Fotokopie des Passes, auf der auch das Visum zu sehen ist.',
    en: 'EDA: «Auskunft über die Einreisevorschriften (zugelassene Ausweise, Visum etc.) erteilen die zuständigen ausländischen Botschaften und Konsulate.» «Sie sind verpflichtet, sich jederzeit mit dem Reisepass ausweisen zu können (oder mit einer Fotokopie davon, die auch das Visum einschliesst).»', ar: '—', constraints: 'as D-B1a' },
  { id: 'DESC.events.dates-festival.seoDesc', file: 'src/data/events.ts', anchor: "TEXT_DE['dates-festival'] — NEW key seoDesc (after org)", render: 'meta description /de/events/processed-dates-festival/',
    old: '(none; composed: «Festival der verarbeiteten Datteln – Festung der Kommunalverwaltung von Al-Ahsa, Hofuf. Winter · Januar–Februar. Verkostungs- und Einkaufspavillon, Pavillons für verarbeitete Dattelerzeugnisse.» 193)',
    en: 'Processed Dates Festival — Al-Ahsa Municipality Fort, Hofuf. Winter, January – February. Tasting & shopping pavilion, Dates-product pavilions. (composed)', ar: '(composed from TEXT_AR fields)', constraints: '120–160; facts from the page (name, place, season, time, acts)' },
  { id: 'DESC.events.horse-racing.seoDesc', file: 'src/data/events.ts', anchor: "TEXT_DE['horse-racing'] — NEW key seoDesc (after seoTitle)", render: 'meta description /de/events/horse-racing-season/',
    old: '(none; composed: «Pferderennsaison – Reitsportanlage, Al-Taraf. Winter · November–Februar. Pferderennen, Reitsportveranstaltungen.» 112)',
    en: '(composed)', ar: 'TEXT_AR seoDesc: موسم سباقات الخيل — ميدان الفروسية، الطرف. الشتاء، نوفمبر – فبراير. سباقات الخيل، فعاليات الفروسية. ينظّمه ميدان الفروسية بالأحساء.', constraints: '120–160' },
  { id: 'DESC.events.creative-ahsa.seoDesc', file: 'src/data/events.ts', anchor: "TEXT_DE['creative-ahsa'] — NEW key seoDesc (after org)", render: 'meta description /de/events/creative-alahsa-festival/',
    old: '(none; composed: «Kreativ-Al-Ahsa-Festival – Traditioneller Freej innerhalb der Festung der Kommunalverwaltung von Al-Ahsa. Frühling · März–April. Töpferei, Palmwedel-Flechtwaren.» 161)',
    en: '(composed)', ar: 'TEXT_AR seoDesc: مهرجان الأحساء المبدعة — الفريج التراثي داخل قلعة الأمانة. الربيع، مارس – أبريل. صناعة الفخار، الخوصيات، …', constraints: '120–160' },
  { id: 'DESC.dining.koud.description_de', file: 'src/content/dining/koud.md', anchor: 'NEW frontmatter key description_de (after seoTitle_de)', render: 'meta description /de/restaurants-cafes/koud/',
    old: '(none; falls back to blurb_de, 162)', en: '(no description_en; body_en s1–2)', ar: field('src/content/dining/koud.md', 'description'), constraints: '120–160; facts from body_de/area' },
  { id: 'DESC.attractions.ameeriah.description_de', file: `${A}ameeriah.md`, anchor: 'NEW frontmatter key description_de (after description_en)', render: 'meta description /de/attractions/ameeriah/',
    old: '(none; falls back to summary_de, 119)', en: field(`${A}ameeriah.md`, 'description_en'), ar: field(`${A}ameeriah.md`, 'description'), constraints: '120–158; every sentence literal in summary_de/body_de (no answer_de)' },
  // ── polish ──
  { id: 'P.plan.air.d', file: 'src/components/views/PlanTripView.astro', anchor: "DE transport row h 'Mit dem Flugzeug' d (substring)", render: 'card text', old: '(auch: Flughafen Dammam) in Dammam etwa', en: '…King Fahd International Airport in Dammam, about two hours’ drive…', ar: '—', constraints: 'gloss once' },
  { id: 'P.lemon-farm.practical.hours.value_de', file: `${A}lemon-farm.md`, anchor: 'practical row label_de «Öffnungszeiten» value_de', render: 'visit card', old: 'In den Anbauzeiten täglich 16:00–21:30 Uhr', en: 'Daily in the growing seasons, 4:00–9:30 pm', ar: 'يومياً في المواسم الزراعية: 4:00 م - 9:30 م', constraints: 'C24/C83 times unchanged' },
  { id: 'P.khuzam.practical.status.value_de', file: `${A}khuzam.md`, anchor: 'practical row label_de «Aktueller Status» value_de', render: 'visit card', old: 'Derzeit wegen Restaurierung und Aufwertung als Kulturerbestätte geschlossen', en: 'Currently closed for restoration and heritage development', ar: 'مغلق حالياً لأعمال الترميم والتطوير التراثي', constraints: '—' },
  { id: 'P.strawberry-farm.practical.hours.value_de', file: `${A}strawberry-farm.md`, anchor: 'practical row label_de «Öffnungszeiten» value_de', render: 'visit card', old: 'In der Winter- und Frühlingssaison 15:30–21:30 Uhr', en: 'Winter and spring season, 3:30–9:30 pm', ar: 'الموسم الشتوي والربيعي: 3:30 م - 9:30 م', constraints: 'times unchanged' },
  { id: 'P.salwa-beach.body_de', file: `${A}salwa-beach.md`, anchor: 'body_de (substring)', render: 'body', old: 'Salwa gehört zum Gouvernorat al-Ahsa,', en: '… Salwa belongs to Al-Ahsa Governorate …', ar: '—', constraints: 'termbase «das Gouvernorat Al-Ahsa»' },
  { id: 'P.uqair-beach.answer_de', file: `${A}uqair-beach.md`, anchor: 'answer_de, sentence 2 (substring)', render: 'answer (C24)', old: 'Daneben liegt der historische Hafen Al-Uqair.', en: 'next to the historic Al-Uqair port', ar: 'بجوار ميناء العقير التاريخي', constraints: 'C24 ≤45 tokens; description_de unaffected (sentence 1)' },
  { id: 'P.palm-village.answer_de', file: `${A}palm-village.md`, anchor: 'answer_de, last sentence (substring)', render: 'answer (C24)', old: 'Tickets ab 10 Saudi-Riyal (SAR) buchen Sie vorab.', en: 'book tickets ahead, from SAR 10.', ar: 'وتُحجز تذاكرها مسبقاً من 10 ريالات.', constraints: 'C24 ≤45 tokens' },
  { id: 'P.stay.hero.tail', file: 'src/components/views/StayView.astro', anchor: 'stayAnswerDe template, last sentence', render: 'hero lead /de/stay/', old: 'Die Liste beschreibt, ohne zu empfehlen, und wächst weiter.', en: 'The list is descriptive rather than a set of recommendations, and it keeps growing.', ar: 'القائمة وصفية لا ترشيحية، وتنمو تباعاً.', constraints: 'hero not longer' },
  { id: 'P.attractions.list.top.jawatha', file: 'src/components/views/AttractionsView.astro (code) / ui.ts', anchor: 'topSep de, last featured item', render: 'hint line /de/attractions/', old: '(none in one string; rendered: «Besonders sehenswert: Jabal al-Qarah, Qasr Ibrahim, Al-Uqair und Jawatha-Moschee.» from list.top + topSep + titles)', en: 'Top sights: …, Al-Uqair and Jawatha Mosque.', ar: '—', constraints: 'code change needed (article)' },
  { id: 'P.blog.crafts-de.seoTitle', file: 'src/content/blog/crafts-de.md', anchor: 'frontmatter seoTitle', render: '<title>', old: 'Die Handwerke Al-Ahsas: Bischt und Töpferei', en: 'The Living Crafts of Al-Ahsa: Bisht and Pottery', ar: '—', constraints: 'core ≤ 60' },
  { id: 'P.plan.faq.timecur.a', file: 'src/components/views/PlanTripView.astro', anchor: 'DE faq timecur a, sentence 1 (substring)', render: 'FAQ + FAQPage', old: 'Ja: Nach Angaben des österreichischen Außenministeriums (BMEIA) beträgt der Zeitunterschied zur mitteleuropäischen Zeit (MEZ) plus zwei Stunden.', en: '(BMEIA: «Zeitunterschied zu MEZ: +2 h»)', ar: '—', constraints: 'no summer-time claim (gap)' },
  { id: 'P.events.answerDe.exClause', file: 'src/components/views/EventsView.astro', anchor: 'answerDe template, exClause', render: 'hero lead /de/events/', old: ', darunter ${joinDe(exDe.map((n) => `„${n}“`))}', en: '(en: including …)', ar: '—', constraints: 'hero ≤ baseline +10 %' },
  { id: 'P.fruits.heroSum.lime', file: 'src/components/views/FruitsView.astro', anchor: 'DE heroSum, last clause', render: 'hero lead /de/fruits/ (or the fruits hub path)', old: 'dazu die berühmte Hasawi-Limette (Lomi).', en: 'and the oasis’s famous lime.', ar: 'ولومي الواحة.', constraints: 'hero not longer' },
  { id: 'P.dining.koud.seoTitle_de', file: 'src/content/dining/koud.md', anchor: 'seoTitle_de', render: '<title>', old: 'Code: Restaurant und Café in Hofuf', en: '(composed)', ar: '—', constraints: 'core 30–60 (C72)' },
  { id: 'P.dining.alsayed.description_de', file: 'src/content/dining/alsayed.md', anchor: 'description_de', render: 'meta description', old: 'Das Al-Sayed Café im historischen Qaisariyah-Souk von Hofuf wurde im alten Stil errichtet und serviert Volksgerichte, Tee und arabischen Kaffee.', en: '…serves popular dishes … alongside tea and Arabic coffee', ar: '—', constraints: '120–160' },
  { id: 'P.dining.sharq.description_de', file: 'src/content/dining/sharq-alqaisariah.md', anchor: 'description_de', render: 'meta description', old: 'Im Gebäude des historischen Al-Hamidiyah-Souks in Hofuf bietet Sharq Restaurant die Küche Al-Ahsas in zeitgenössischem Stil – von Hasawi-Reis bis Dattelkuchen.', en: 'The kitchen is Hasawi cooking in a contemporary register … Hasawi rice … date cake', ar: '—', constraints: '120–160' },
  { id: 'P.stay.wahat-alezz.blurb_de', file: 'src/content/stay/wahat-alezz-resort.md', anchor: 'blurb_de (substring)', render: 'stay card', old: '(die Khudud-Quelle)', en: 'in the Ain Al-Khudud area', ar: '—', constraints: '—' },
  { id: 'P.ui.det.nearDining.note', file: 'src/i18n/ui.ts (CRLF)', anchor: "de block 'det.nearDining.note'", render: 'attraction page, near-dining block', old: "'det.nearDining.note': 'Im selben Viertel oder laut Quelle in der Nähe.',", en: 'In the same district or listed nearby.', ar: 'في الحيّ نفسه أو مدرجة قربه.', constraints: '—' },
];

const fileOf = (f) => f.replace(/ \(.*\)$/, '').split(' / ')[0];
const report = [];
for (const it of items) {
  if (it.old.startsWith('(none')) { it.oldCount = 0; continue; }
  let txt;
  try { txt = rd(fileOf(it.file)); } catch { report.push(`?? ${it.id}: cannot read ${it.file}`); continue; }
  const n = txt.split(it.old).length - 1;
  it.oldCount = n;
  if (n !== 1) report.push(`${n === 0 ? 'MISSING' : 'MULTI ' + n} ${it.id}`);
}
writeFileSync(join(here, 'pack.json'), JSON.stringify({ batch: 'seo-geo-de-2026-12/fix-r1', base: 'HEAD of feat/de-seo-geo-2026-12 (2777af0)', items }, null, 2) + '\n');
console.log(report.length ? report.join('\n') : `all ${items.length} anchors found (old exact, count 1 or new key)`);
