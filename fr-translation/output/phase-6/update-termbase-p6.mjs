// Phase 6: enters into fr-translation/glossary/termbase.json the terms decided in phases 4 and 5 but missing from
// it (INVENTORY.md §2.3): the names and terms of phase-5/RULINGS.md, the glossary requests of p5-plan-trip and
// p5-play-merge notes.md, the explicit rulings of phase-4/rulings.md (§8, §10, §11), and the phase-4 glossary-request
// rows the phase-4 importer did not enter. Every entry carries the form found in the published text (src/) or in a
// ruling, and the confidence recorded at its source; a ruling or request without one of the three glossary labels is
// entered مرجّح (precedent p4b-torrent) and its recorded label, if any, is quoted in notes. Forms not found in the
// published text and not fixed by a ruling are not entered: they are listed in SKIPPED below and printed.
// «الشام»: the existing p4b-la-syrie is kept; le Levant is added as the context-dependent alternative, and both
// entries carry a tagged usage note, flagged for the owner.
// Re-runnable: an entry whose id exists is not added again, a tagged note is appended once.
//
//   node fr-translation/output/phase-6/update-termbase-p6.mjs            write
//   node fr-translation/output/phase-6/update-termbase-p6.mjs --check    exit 1 if the termbase would change
//
// No argument is a path. Same structure and key order as the existing entries; apostrophes of elision are ASCII as
// in the existing entries (the phase-4 importer rule).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(HERE, '..', '..', 'glossary', 'termbase.json');
const CHECK = process.argv.includes('--check');
const TAG = 'phase-6 (2026-12-07)';
const raw = fs.readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);

const ascii = (s) => s.replaceAll(/(^|[\s(«])(l|d|qu|j|n|s|m|t|c|L|D|Qu|J|N|S|M|T|C)’/g, "$1$2'");
const UNLABELLED = 'no glossary confidence label at the source: مرجّح, as unlabelled rulings (p4b-torrent)';
const R5 = 'phase-5/RULINGS.md';
const R4 = 'phase-4/rulings.md';

/** [id, ar, en, fr, type, confidence, notes] */
const ROWS = [
  // ── phase-5 RULINGS: names of the games and pages ──
  ['p5-couleurs-dal-ahsa', 'ألوان الأحساء', 'Al-Ahsa Colours', 'Couleurs d’Al-Ahsa', 'ui', 'مرجّح', `${R5} names table (game name); published in src/data/play.ts and play-alwan.ts. ${UNLABELLED}.`],
  ['p5-le-petit-explorateur-dal-ahsa', 'مستكشف الأحساء الصغير', null, 'Le Petit Explorateur d’Al-Ahsa', 'ui', 'مرجّح', `${R5} names table (game name); published in src/data/play.ts and play-explorer.ts. ${UNLABELLED}.`],
  ['p5-blocs-de-loasis', 'كتل الواحة', null, 'Blocs de l’oasis', 'ui', 'مرجّح', `${R5} names table (game name); published in src/data/play.ts and play-blocks.ts. ${UNLABELLED}.`],
  ['p5-voyage-de-fusion-2048', 'رحلة الدمج 2048', null, 'Voyage de fusion 2048', 'ui', 'مرجّح', `${R5} names table (game name); without the number («رحلة الدمج») Voyage de fusion (p5-play-merge notes.md). Published in src/data/play.ts and play-merge.ts. ${UNLABELLED}.`],
  ['p5-carte-du-relief', 'الخريطة التضاريسية', 'Terrain map', 'carte du relief', 'ui', 'مرجّح', `${R5} names table; published in src/i18n/ui.ts (fr). ${UNLABELLED}.`],
  ['p5-carte-des-lieux-dal-ahsa', 'خريطة معالم الأحساء', null, 'Carte des lieux d’Al-Ahsa', 'ui', 'مرجّح', `${R5} names table: «lieux», not «sites» (phase-4 ruling, p4b-carte-des-sites; ${R5} §12). Published as map.title in src/i18n/ui.ts (fr). ${UNLABELLED}.`],
  // ── phase-5 RULINGS: game terms ──
  ['p5-passeport-de-lexplorateur', 'جواز المستكشف', null, 'passeport de l’explorateur', 'general', 'مرجّح', `${R5} game terms; published in src/data/play.ts. ${UNLABELLED}.`],
  ['p5-passeport-de-voyage', 'جواز الرحلة', null, 'passeport de voyage', 'general', 'مرجّح', `${R5} game terms; published in src/data/play-merge.ts. ${UNLABELLED}.`],
  ['p5-tampon', 'ختم / أختام (في الألعاب)', null, 'tampon', 'general', 'مرجّح', `${R5} game terms; plural tampons. Published in src/data/play-*.ts. Not the zone tampon of buffer-zone. ${UNLABELLED}.`],
  ['p5-mode-voyage', 'نمط الرحلة', null, 'mode Voyage', 'ui', 'مرجّح', `${R5} game terms; published in src/data/play-blocks.ts. ${UNLABELLED}.`],
  ['p5-mode-classique', 'الكلاسيكي (نمط اللعب)', null, 'mode Classique', 'ui', 'مرجّح', `${R5} game terms; published in src/data/play.ts and play-blocks.ts. ${UNLABELLED}.`],
  ['p5-plateau-de-pieces', 'صينية القطع', null, 'plateau de pièces', 'general', 'مرجّح', `${R5} game terms; published in src/data/play-blocks.ts. ${UNLABELLED}.`],
  // ── phase-5 RULINGS: general rulings ──
  ['p5-chez-nous', 'الديرة (مقدمة المستشار)', null, 'chez nous', 'general', 'مرجّح', `${R5} §4: rendered by meaning («chez nous» or an equivalent), no transliteration; published in the advisor intro, src/i18n/ui.ts (fr). ${UNLABELLED}.`],
  ['p5-palmiers-de-loasis', 'نخيل الواحة (عنوان رسمة)', null, 'Palmiers de l’oasis', 'ui', 'مرجّح', `${R5} §2: title without article, translated by meaning; published in src/data/play-alwan.ts. ${UNLABELLED}.`],
  ['p5-canaux-de-loasis', 'قنوات الواحة (عنوان رسمة)', null, 'Canaux de l’oasis', 'ui', 'مرجّح', `${R5} §2: title without article, translated by meaning; published in src/data/play-alwan.ts. ${UNLABELLED}.`],
  ['p5-oasis-de-palmiers', 'واحة النخيل (اسم محطة)', null, 'Oasis de palmiers', 'ui', 'مرجّح', `${R5} §2: title without article, translated by meaning; published in src/data/play-merge.ts. p5-play-merge notes.md glossary request: «ثقة عالية» (translator); entered مرجّح (no glossary label).`],
  ['p5-fruits-du-lomi', 'ثمار اللومي (عنوان رسمة)', null, 'Fruits du lomi', 'ui', 'مرجّح', `${R5} §2: title without article, translated by meaning; published in src/data/play-alwan.ts. ${UNLABELLED}.`],
  ['p5-premieres-dattes-fraiches', 'بواكير الرطب (عنوان رسمة)', null, 'Premières dattes fraîches', 'ui', 'مرجّح', `${R5} §2: title without article, translated by meaning; published in src/data/play-alwan.ts. ${UNLABELLED}.`],
  ['p5-passeport-du-petit-explorateur', 'LITTLE EXPLORER PASSPORT (نص إنجليزي ثابت في جواز المستكشف)', 'LITTLE EXPLORER PASSPORT', 'PASSEPORT DU PETIT EXPLORATEUR', 'ui', 'مرجّح', `${R5} §6: the fixed English text of the explorer passport; published in src/components/views/PlayExplorerView.astro. ${UNLABELLED}.`],
  ['p5-craie-grasse', 'شمعي (أداة التلوين)', null, 'craie grasse', 'ui', 'مرجّح', `${R5} §13; published in src/data/play.ts and play-alwan.ts. ${UNLABELLED}.`],
  ['p5-crayon-de-couleur', 'خشبي (أداة التلوين)', null, 'crayon de couleur', 'ui', 'مرجّح', `${R5} §13 (amended 2026-12-07 after external evaluation r1): «Crayon» on the button, «crayon de couleur» in descriptions and text; not «crayon de bois» (read in France as a pencil). Published in src/data/play.ts and play-alwan.ts. ${UNLABELLED}.`],
  ['p5-annuler-le-coup', 'التراجع عن حركة (رحلة الدمج)', null, 'Annuler le coup', 'ui', 'مرجّح', `${R5} §14; published in src/data/play-merge.ts. ${UNLABELLED}.`],
  ['p5-annuler', 'الإلغاء (رحلة الدمج)', null, 'Annuler', 'ui', 'مرجّح', `${R5} §14; published in src/data/play-merge.ts. ${UNLABELLED}.`],
  // ── p5-plan-trip notes.md (d) glossary requests ──
  ['p5-le-planificateur-de-voyage', 'مخطّط الرحلة', 'Trip planner', 'le planificateur de voyage', 'ui', 'مرجّح', 'p5-plan-trip notes.md (d): title «Planificateur de voyage»; published in src/components/views/PlanTripView.astro. Recorded «ثقة متوسطة» (translator); entered مرجّح (no glossary label).'],
  ['p5-guide-de-lacces-et-des-deplacements', 'دليل الوصول والتنقل', null, 'Guide de l’accès et des déplacements', 'ui', 'مرجّح', 'p5-plan-trip notes.md (d): built on the page title «Accès et déplacements», parallel to «Guide des visas»; published in src/i18n/ui.ts (fr). Recorded «ثقة متوسطة» (translator); entered مرجّح (no glossary label).'],
  ['p5-la-poste-saoudienne-spl', 'مؤسسة البريد السعودي (سُبل)', null, 'la Poste saoudienne (SPL)', 'org', 'مرجّح', 'p5-plan-trip notes.md (d): «سُبل» is the brand, SPL its Latin acronym (domain splonline); published in src/components/views/PlanTripView.astro. Recorded «ثقة متوسطة» (translator); entered مرجّح (no glossary label).'],
  ['p5-lannuaire-de-ladresse-nationale', 'دليل العنوان الوطني', null, 'l’annuaire de l’Adresse nationale', 'general', 'مرجّح', 'p5-plan-trip notes.md (d); published in src/components/views/PlanTripView.astro. Recorded «ثقة متوسطة» (translator); entered مرجّح (no glossary label).'],
  ['p5-la-compagnie-sar', 'شركة سار (مجردة)', null, 'la compagnie SAR', 'org', 'مرجّح', `p5-plan-trip notes.md (d): the bare «شركة سار»; the full name stays Saudi Arabia Railways (SAR). Published in src/components/views/PlanTripView.astro. ${UNLABELLED}.`],
  ['p5-le-festival-des-dattes', 'مهرجان التمور', null, 'le Festival des dattes', 'event', 'مرجّح', `p5-plan-trip notes.md (d) and (c)-3: the Arabic says «مهرجان التمور» without «المصنّعة»; if it is the same event as processed-dates-festival the name should be unified. Flagged for the owner. Published in src/components/views/PlanTripView.astro. ${UNLABELLED}.`],
  ['p5-le-balaleet', 'البلاليط (بلا دبس)', null, 'le balaleet', 'food', 'مرجّح', `p5-plan-trip notes.md (d): the Arabic has no date syrup here; balaleet is the entry with syrup. Published in src/components/views/PlanTripView.astro. ${UNLABELLED}.`],
  // ── p5-play-merge notes.md glossary requests ──
  ['p5-tuile', 'بلاطة (في لعبة الدمج)', null, 'tuile', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests; published in src/data/play-merge.ts. Recorded «ثقة عالية» (translator); entered مرجّح (no glossary label).'],
  ['p5-plateau', 'لوحة اللعب', null, 'plateau', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests; published in src/data/play-merge.ts. Not plateau de pièces (p5-plateau-de-pieces). Recorded «ثقة عالية» (translator); entered مرجّح (no glossary label).'],
  ['p5-coup', 'حركة (في لعبة الدمج)', null, 'coup', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests: «{n} coups» / «1 coup»; published in src/data/play-merge.ts. Recorded «ثقة عالية» (translator); entered مرجّح (no glossary label).'],
  ['p5-annulation', 'تراجع (عدد مرات التراجع)', null, 'annulation', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests: annulation(s) for the count; the buttons follow p5-annuler-le-coup / p5-annuler. Published in src/data/play-merge.ts. Recorded «ثقة عالية» (translator); entered مرجّح (no glossary label).'],
  ['p5-minuteur', 'مؤقت', null, 'minuteur', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests; published in src/data/play-merge.ts. Recorded «ثقة عالية» (translator); entered مرجّح (no glossary label).'],
  ['p5-etape-niveau-de-fusion', 'المرحلة (في لعبة الدمج)', null, 'étape', 'general', 'مرجّح', 'p5-play-merge notes.md glossary requests: the stage of the merge game is the station itself (p3g-etape); «niveau» is taken by «المستوى». Published in src/data/play-merge.ts. Recorded «ثقة متوسطة» (translator); entered مرجّح (no glossary label).'],
  // ── phase-4 rulings ──
  ['p4b-pourquoi-al-ahsa', 'لماذا الأحساء (fm.topic)', null, 'Pourquoi Al-Ahsa', 'general', 'مرجّح', `${R4} §8 (topic labels); published in the topic of worth-visiting-fr.md. ${UNLABELLED}.`],
  ['p4b-itineraires-et-programmes', 'خطط وبرامج (fm.topic)', null, 'Itinéraires et programmes', 'general', 'مرجّح', `${R4} §8 (topic labels); published in the topic of 24-hours-fr.md and 48-hours-fr.md. ${UNLABELLED}.`],
  ['p4b-culture-et-artisanat', 'ثقافة وحرف (fm.topic)', null, 'Culture et artisanat', 'general', 'مرجّح', `${R4} §8 (topic labels); published in the topic of crafts-fr.md and tarafa-ibn-al-abd-fr.md. ${UNLABELLED}.`],
  ['p4b-achats-et-cadeaux', 'تسوق وهدايا (fm.topic)', null, 'Achats et cadeaux', 'general', 'مرجّح', `${R4} §8 (topic labels); published in the topic of souvenirs-fr.md. ${UNLABELLED}.`],
  ['p4b-bezoard', 'bezoar (في الأصل العربي)', 'bezoar', 'bézoard', 'general', 'مرجّح', `${R4} §8 (French spelling); published in hasawi-lomi-history-fr.md. ${UNLABELLED}.`],
  ['p4b-riz-hasawi-rouge', 'الأرز الأحسائي الأحمر', null, 'riz Hasawi rouge', 'food', 'مرجّح', `${R4} §10: the glossary name (hasawi-rice) plus the adjective the Arabic writes; hasawi-rice notes that the colour comes from cooking. Flagged for the owner. Published in qaisariyah-souq-fr.md and PlanTripView.astro. ${UNLABELLED}.`],
  ['p4b-ble-concasse', 'جريش (وصفاً)', null, 'blé concassé', 'food', 'مرجّح', `${R4} §11: describing the dish; as its name, le jareesh (jareesh). Published in FoodView.astro and hasawi-lomi-fr.md. ${UNLABELLED}.`],
  ['p4b-al-jawhariyah', 'الجوهرية (بلا «عين»)', null, 'Al-Jawhariyah', 'place', 'مرجّح', `${R4} §11: where the Arabic writes «الجوهرية» without «عين»; with it, ain-jawhariyah. Published in ahsa-irrigation-project-fr.md. ${UNLABELLED}.`],
  // ── phase-4 glossary-request rows the phase-4 importer did not enter ──
  ['p4b-la-perse', 'بلاد فارس', null, 'la Perse', 'place', 'مؤكد', 'phase-4 blog-b notes.md row «بلاد فارس والشام / القدس → la Perse, le Levant / Jérusalem» (مؤكد); published in hasawi-lomi-history-fr.md («par la Perse et le Levant»).'],
  ['p4b-le-levant', 'الشام (طريق هجرة النبات، تاريخ الليمون)', null, 'le Levant', 'place', 'مؤكد', 'phase-4 blog-b notes.md row «بلاد فارس والشام → la Perse, le Levant» (مؤكد); published in hasawi-lomi-history-fr.md («par la Perse et le Levant», the westward migration of the citron). Context-dependent alternative of p4b-la-syrie: le Levant for the region as a route or area (botany, trade, history of a plant); la Syrie where the text names the land a person flees to or lives in (tarafa-ibn-al-abd-fr.md, «s’enfuit en Syrie»). Flagged for the owner (one Arabic name, two French forms).'],
  ['p4b-la-pierre-de-theriaque', 'حجر الترياق', null, 'la pierre de thériaque', 'general', 'مرجّح', 'phase-4 blog-b notes.md row «حجر الترياق / bezoar» (مرجّح); the bezoar half is p4b-bezoard. Published in hasawi-lomi-history-fr.md.'],
  ['p4b-le-citron-vert-lime', 'الليمون الحامض / اللايم', 'lime', 'le citron vert', 'food', 'مؤكد', 'phase-4 blog-b notes.md row «الليمون الحامض / اللايم → le citron vert (lime)» (مؤكد, Larousse «lime ou citron vert»); the published text (hasawi-lomi-history-fr.md) writes «citron vert» without the «(lime)» gloss. «الليمون» as Citrus limon is p4b-le-citron.'],
  ['p4b-qaisariyah-nom-commun', 'قيصرية (اسم جنس)', null, 'qaisariyah', 'general', 'مرجّح', 'phase-4 blog-c notes.md row «قيصرية (nom commun) → qaisariyah, pluriel qaisariyahs» (مرجّح); published in qaisariyah-souq-fr.md (« qaisariyah », «les qaisariyahs du Caire et de Fès»). The souk itself is qaisariyah (le souk Al-Qaisariyah).'],
  ['p4b-les-transmetteurs', 'الرواة', null, 'les transmetteurs', 'general', 'مرجّح', 'phase-4 blog-c notes.md row «الرواة → les transmetteurs / les rapporteurs» (مرجّح); the published text (tarafa-ibn-al-abd-fr.md) uses «les transmetteurs» only.'],
  ['p4b-les-chroniqueurs', 'الأخباريون / أهل الأخبار', null, 'les chroniqueurs', 'general', 'مرجّح', 'phase-4 blog-c notes.md row (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-le-drain-principal', 'المصرف (الرئيس) D2 / D1', null, 'le drain principal', 'general', 'مرجّح', 'phase-4 blog-d notes.md row «المصرف (الرئيس) D2 / D1 → le drain (principal) D2 / D1» (مرجّح); published «le drain principal D2» in ahsa-irrigation-project-fr.md and asfar-lake-history-fr.md.'],
  ['p4b-irrigation-par-gravite', 'الري بالراحة', null, 'irrigation par gravité', 'general', 'مرجّح', 'phase-4 blog-d notes.md row «الري بالراحة / بالرفع → irrigation par gravité / par élévation» (مرجّح); published in ahsa-irrigation-project-fr.md. The «بالرفع» half is not entered: the published text says «par pompage», not «par élévation».'],
  ['p4b-lusine-delements-prefabriques-de-canaux', 'مصنع القوالب', null, 'l’usine d’éléments (préfabriqués) de canaux', 'general', 'مرجّح', 'phase-4 blog-d notes.md row (مرجّح); published in ahsa-irrigation-project-fr.md as «l’usine d’éléments préfabriqués» (body) and «l’usine d’éléments de canaux» (sources).'],
  ['p4b-lorimer-gazetteer', 'لوريمر', null, 'J. G. Lorimer, « Gazetteer » (répertoire géographique)', 'name', 'مؤكد', `phase-4 blog-d notes.md row (مؤكد) and ${R4} §9 (no mention of the Gulf in the title, C76; «Birkat-al-Asfar» in his citation only). Published in asfar-lake-history-fr.md.`],
  // ── Arabic book titles: « » and (en arabe) in the source lists (${R4} §3, §9) ──
  ['p4b-les-classes-des-maitres-poetes', 'طبقات فحول الشعراء', null, 'Les Classes des maîtres poètes', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-le-tresor-de-la-litterature', 'خزانة الأدب', null, 'Le Trésor de la littérature', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-la-poesie-et-les-poetes', 'الشعر والشعراء', null, 'La Poésie et les poètes', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-commentaire-des-sept-longues-odes-preislamiques', 'شرح القصائد السبع الطوال الجاهليات', null, 'Commentaire des sept longues odes préislamiques', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-histoire-detaillee-des-arabes-avant-lislam', 'المفصل في تاريخ العرب قبل الإسلام', null, 'Histoire détaillée des Arabes avant l’islam', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md.'],
  ['p4b-le-dictionnaire-des-pays', 'معجم البلدان', null, 'Le Dictionnaire des pays', 'general', 'مرجّح', 'phase-4 blog-c notes.md titles (مرجّح); published in tarafa-ibn-al-abd-fr.md. asfar-lake-history-fr.md publishes « Dictionnaire des pays » without the article (blog-d notes.md row, غير مؤكد): two published forms, flagged for the owner.'],
  ['p4b-lepuration-de-la-langue', 'تهذيب اللغة', null, 'L’Épuration de la langue', 'general', 'غير مؤكد', 'phase-4 blog-d notes.md titles row (غير مؤكد); published in asfar-lake-history-fr.md.'],
  ['p4b-laube-de-celui-qui-voit-mal-la-nuit', 'صبح الأعشى في صناعة الإنشا', null, 'L’Aube de celui qui voit mal la nuit, dans l’art de la rédaction', 'general', 'غير مؤكد', 'phase-4 blog-d notes.md titles row (غير مؤكد), form changed by phase-4-eval r1 verdicts.md (« L’Aube du nyctalope » read as one who sees at night, the opposite of «الأعشى»); published in asfar-lake-history-fr.md.'],
  ['p4b-description-de-la-peninsule-arabique', 'صفة جزيرة العرب', null, 'Description de la péninsule Arabique', 'general', 'غير مؤكد', 'phase-4 blog-d notes.md titles row (غير مؤكد); published in asfar-lake-history-fr.md.'],
  ['p4b-les-lieux', 'الأماكن (كتاب الحازمي)', null, 'Les Lieux', 'general', 'غير مؤكد', 'phase-4 blog-d notes.md titles row (غير مؤكد); published in asfar-lake-history-fr.md.'],
  ['p4b-le-present-de-qui-sinstruit', 'تحفة المستفيد بتاريخ الأحساء في القديم والجديد', null, 'Le Présent de qui s’instruit, sur l’histoire d’Al-Ahsa d’hier et d’aujourd’hui', 'general', 'غير مؤكد', 'phase-4 blog-d notes.md titles row (غير مؤكد); short form «Le Présent de qui s’instruit» for «تحفة المستفيد». Published in asfar-lake-history-fr.md.'],
];

/** Decided forms not entered, with the reason (printed on every run). */
const SKIPPED = [
  'كهف المهيوب → la grotte Mahyoub (blog-b, مرجّح): the published text only enumerates «les grottes Naqa, Eid et Mahyoub»; the singular form is not published',
  'ينادم → être le commensal de (blog-c, مرجّح): the published text says «sa place de commensal auprès d’Amr ibn Hind», not this form',
  'الرواة → les rapporteurs (blog-c, the second form of the row): not published; les transmetteurs entered',
  'الري بالرفع → irrigation par élévation (blog-d, مرجّح): the published text says «par pompage»',
  'خطّط لرحلتك (page) → Planifiez votre voyage (blog-b): superseded by rulings §11 (nav-plan, Préparer votre voyage)',
  'خريطة المعالم → carte des sites (blog-a): superseded by p4b-carte-des-sites (carte des lieux)',
  'محطة / محطات → étape (phase-5 rulings): already p3g-etape',
];

const SYRIE_NOTE = `${TAG}: «الشام» has two published forms. la Syrie (here, tarafa-ibn-al-abd-fr.md: «s’enfuit en Syrie») where the text names the land a person goes to; le Levant (p4b-le-levant, hasawi-lomi-history-fr.md: «par la Perse et le Levant») for the region as a route or area. Flagged for the owner.`;

const KEYS = ['id', 'ar', 'en', 'fr', 'type', 'gender', 'article', 'elision', 'source', 'source_url', 'confidence', 'first_mention_gloss', 'notes'];
const CONF = new Set(['مؤكد', 'مرجّح', 'غير مؤكد']);
const terms = tb.terms.map((e) => ({ ...e }));
const ids = new Set(terms.map((e) => e.id));
const added = [];
for (const [id, ar, en, fr, type, confidence, notes] of ROWS) {
  if (!CONF.has(confidence)) throw new Error(`${id}: confidence ${confidence}`);
  if (ids.has(id)) continue;
  const dupAr = terms.find((e) => e.ar === ar);
  if (dupAr) throw new Error(`${id}: Arabic already entered as ${dupAr.id}`);
  const entry = { id, ar, en, fr: ascii(fr), type, gender: null, article: null, elision: null, source: 'decision', source_url: null, confidence, first_mention_gloss: null, notes: `${TAG}: ${notes}` };
  if (Object.keys(entry).join() !== KEYS.join()) throw new Error('key order');
  terms.push(entry);
  ids.add(id);
  added.push(`${ar} → ${entry.fr} (${id}, ${confidence})`);
}
const syrie = terms.find((e) => e.id === 'p4b-la-syrie');
if (!syrie) throw new Error('p4b-la-syrie not found');
let noted = false;
if (!syrie.notes.includes(TAG)) { syrie.notes = `${syrie.notes} ${SYRIE_NOTE}`; noted = true; }

const out = `${JSON.stringify({ ...tb, terms }, null, 2)}\n`;
for (const a of added) console.log(`  + ${a}`);
if (noted) console.log('  note p4b-la-syrie: context-dependent alternative p4b-le-levant');
console.log('not entered:');
for (const s of SKIPPED) console.log(`  - ${s}`);
if (out === raw) { console.log('termbase: no change'); process.exit(0); }
if (CHECK) { console.log(`termbase: ${added.length} entr(ies) and ${noted ? 1 : 0} note due`); process.exit(1); }
fs.writeFileSync(FILE, out);
console.log(`termbase: ${added.length} entr(ies) added${noted ? ', 1 note' : ''} (${terms.length} terms)`);
