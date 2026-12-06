// Applies glossary-proposals.md (sample-1), the review.md term corrections of phase-2 and the round-1 rulings of phase-2
// to fr-translation/glossary/termbase.json. Same structure and key order; ASCII apostrophe in values as in existing entries.
// A missing id for an update, or an existing id for a new entry, aborts the run before writing.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(here, '..', '..', '..', '..', 'glossary', 'termbase.json');
const raw = readFileSync(FILE, 'utf8');
const tb = JSON.parse(raw);
const byId = new Map(tb.terms.map((e) => [e.id, e]));
const D = '2026-12-06';

function entry(id, ar, en, fr, type, gender, article, elision, source, confidence, gloss, notes) {
  return { id, ar, en, fr, type, gender, article, elision, source, source_url: null, confidence, first_mention_gloss: gloss, notes };
}
function addNote(e, s) { e.notes = e.notes ? `${e.notes} ${s}` : s; }

// ---------- updates of existing entries ----------
const UPDATES = {
  // glossary-proposals.md (sample-1), approved
  'jawatha-park': (e) => { e.fr = 'le parc touristique de Jawatha'; e.confidence = 'غير مؤكد'; addNote(e, `عُدّل ${D} (حكم مدير المشروع): الصيغة السابقة «le parc Jawatha» أسقطت «السياحي» من العلم؛ اعترض بها CG وGemini في تقييم sample-1. العنوان: «Parc touristique de Jawatha». غير مؤكد للمالك.`); },
  nigella: (e) => { e.first_mention_gloss = 'graines de nigelle, dites aussi graines noires'; addNote(e, `لا «cumin noir» (نبات آخر) ولا «habbat al-baraka» (تقييم sample-1 r1 وr2). الگلوس في المتن عند أول ورود (${D}).`); },
  riyal: (e) => { addNote(e, `الاسم الكامل عند أول ذكر في **المتن** وحده؛ الإجابة والوصف والبطاقة والسؤال مقيّدة الطول فتبقى «SAR» (${D}).`); },
  'comp-1563-001': (e) => { addNote(e, `«l'oasis orientale» اقترحها CG مرتين في تقييم sample-1 ورُفضت؛ STYLE §3 عُدّل ليطابق المدخل (${D}).`); },
  'palm-grove': (e) => { addNote(e, `«vergers» و«palmeraies» لـ«البساتين» اعتراض متكرر (CG في جولتي sample-1 وفي phase-2 r1) مرفوض: المرجع اليونسكو الفرنسية «des jardins» (${D}).`); },
  guinness: (e) => { addNote(e, `«Livre Guinness des records» مرفوض عمداً (اعترض به CG في جولتي sample-1 وفي phase-2 r1). «وفق تسجيل موسوعة غينيس» ← «Selon l'homologation du Guinness World Records» (phase-2 r1، ${D}).`); },
  'jabal-al-qarah': (e) => { e.first_mention_gloss = 'ou montagne Al-Qarah'; addNote(e, `الگلوس بصيغة «, ou montagne Al-Qarah,» (STYLE §8.7 و§9.10)؛ رُفض «(mont Al-Qarah)» وحذفه في تقييم sample-1 (${D}).`); },
  'nav-mytrip': (e) => { addNote(e, `«Mes sites enregistrés / Mes sites favoris» أكثر الاعتراضات تكراراً في التقييم الخارجي (sample-1 وphase-2): مرفوض بحكم 1. الزر «احفظ المعلم» ← «Enregistrer ce lieu» و«محفوظ ✓» ← «Enregistré ✓» (fav-add) (${D}).`); },
  harees: (e) => { addNote(e, `الگلوس لا يلزم في صفحة تحمل بطاقة الطبق، لأن البطاقة تعرّفه بلفظ الأصل (تقييم sample-1 r2، ${D}).`); },
  'al-yaum': (e) => { addNote(e, `بلا مائل في متن المعلم (نص خام)؛ طلب Gemini المائل في تقييم sample-1 r2 فرُفض (${D}).`); },
  'saudi-arabia': (e) => { addNote(e, `«المملكة» منفردة ← «le royaume» بحرف صغير (Lexique de l'Imprimerie nationale؛ اليونسكو الفرنسية «royaume d'Arabie saoudite»). و«Royaume» بكبيرة اعتراض متكرر في phase-2 r1 مرفوض (${D}).`); },
  // phase-2 review.md corrections
  'dhafar-museum': (e) => { e.fr = 'le musée Saleh Abdullatif Al-Dhafar'; addNote(e, `عُدّل ${D}: العنوان العربي «متحف صالح عبد اللطيف الظفر» حاكم (حكم مدير المشروع)، وtitle_en أسقط اسم الأب؛ المتن الإنجليزي «Saleh bin Abdullatif Al-Dhafar». بلا «bin» كالعنوان العربي.`); },
  'kanzan-park': (e) => { e.fr = "le parc de la montagne Kanzan (Al-Shu'bah)"; addNote(e, `عُدّل ${D}: العربية «منتزه جبل كنزان (الشعبة)» بلا «مغامرة» (من title_en «Adventure»)؛ جبل ← la montagne. العين ’ في المخرج (fr-typo يوحّدها). «تزلج جبلي» ← «glisse en montagne» (المدخل skiing-mountain).`); },
  mushaqar: (e) => { e.fr = 'Al-Mushaqar'; addNote(e, `عُدّل ${D}: العنوان «Al-Mushaqar» وحده (العنوان العربي «المشقر»؛ «Al-Shaibani» و«Parc» من title_en). في الجملة: «le parc Al-Mushaqar». هل يُذكر «الشيباني» في المتن؟ للمالك.`); },
  ameeriah: (e) => { addNote(e, `الملخص العربي يقولها نكرة «بيت للثقافة» ← «une maison de la culture» حتى يُحسم أهي علم. «مدرسة حكومية نظامية» ← «école publique d'enseignement formel». «Al-Amiriah» (Le Chat، phase-2 r1) مرفوض: «الأميرية» صفة، ويُعرض مع أداة delfoon/najm (${D}).`); },
  'najm-park': (e) => { addNote(e, `لا «la source Ain Najm» (الجنس مرتين، قاعدة النقل 5): «Ain Najm, source historique…». العنوان العربي «عين النجم» بالتعريف والمسرد بلا Al-: للمالك مع delfoon-lake (${D}).`); },
  'delfoon-lake': (e) => { addNote(e, `العنوان العربي «بحيرة الديلفوون» بالتعريف والمسرد بلا Al- (من title_en)؛ للمالك: حكم «العنوان يتبع العربية» يخص عناصر الاسم لا أداة التعريف (${D}).`); },
  'dining-sharq-alqaisariah': (e) => { addNote(e, `في الجملة: «le Sharq Restaurant» (أداة فرنسية والاسم كما هو)، لا «le restaurant Sharq» (اقترحه CG وLe Chat في phase-2 r1 فرُفض: الموقع يسمّي المنشآت كما تسمّي نفسها) (${D}).`); },
  'foot-unesco': (e) => { addNote(e, `العربية «واحة الأحساء في اليونسكو» أوسع: «L'oasis d'Al-Ahsa au patrimoine mondial de l'UNESCO» (CG، phase-2 r1) مرفوضة لأن اللغات الست كلها على «UNESCO World Heritage»؛ النقص مرفوع للمالك (${D}).`); },
  'nav-stores': (e) => { addNote(e, `«en ligne» ليست في العربية «المتاجر» لكن القسم متاجر إلكترونية (الإنجليزية Online Stores). حذفها (CG، phase-2 r1) مرفوض (${D}).`); },
  'foot-privacy': (e) => { addNote(e, `نص رابط التذييل. عنوان الصفحة «السياسات والشروط القانونية» ← «Politiques et conditions légales» (legal-title) (${D}).`); },
  jami: (e) => { addNote(e, `«Grande mosquée Al-Jabri» (CG، phase-2 r1) مرفوضة بهذه الملاحظة (${D}).`); },
  'women-souq': (e) => { addNote(e, `«شعبي» ← populaire، لا traditionnel (المحجوزة لـ«تراثي») (${D}).`); },
};

// ---------- new entries ----------
const NEW = [
  // glossary-proposals.md (sample-1)
  entry('adapted-to', 'مناسب لـ (تسمية بطاقة الزيارة)', 'Suitable for', 'Adapté à', 'ui', null, null, null, 'decision', 'مرجّح', null, 'لا «Convient pour» (ركيكة) ولا «Idéal pour» (تفضيل مضاف). التسمية مشتركة بين بطاقات المعالم (تقييم sample-1 r2).'),
  entry('hours-may-extend', 'قد تُمدّد في العطلات (بطاقة المواعيد)', 'may be extended during holidays', 'horaires pouvant être prolongés pendant les vacances', 'ui', null, null, null, 'decision', 'مرجّح', null, '«قد» إمكان لا تكرار: لا «parfois» (تقييم sample-1 r2).'),
  entry('via', 'عبر (جهة بيع التذاكر، قناة)', 'via / through', 'via', 'general', null, null, null, 'decision', 'مرجّح', null, 'STYLE §8.1 يجيز «par l\'intermédiaire de» و«via»؛ «via» أقصر وتسع الإجابة والبطاقة معاً. مقابل واحد في الصفحة (§9.8). استثناء طبيعي: «par e-mail».'),
  entry('peak-summer', 'ذروة القيظ', 'the height of summer', "au plus fort de l'été", 'general', null, null, null, 'decision', 'مرجّح', null, 'لا «canicule» (حدث جوي محدد) (تقييم sample-1 r1).'),
  entry('ride-hailing-apps', 'تطبيقات النقل', 'ride-hailing apps', 'les applications de transport', 'general', 'f', 'les', 'des', 'decision', 'مرجّح', null, 'لا «VTC» (فرنسي-فرنسي، §1)؛ ورُفضت «applications de réservation de trajets» مرتين.'),
  entry('pottery-houses', 'بيوت الفخار', 'pottery houses', 'les ateliers de poterie', 'heritage', 'm', 'les', 'des', 'decision', 'مرجّح', null, 'يعدّل مقترح r1 «maisons de poterie» (محاكاة لـ«بيوت»)؛ و«maisons de potiers» تُقرأ مساكن.'),
  entry('hospitality-tables', 'موائد الضيافة', 'hospitality tables', 'les repas offerts aux invités', 'food', 'm', 'les', 'des', 'decision', 'مرجّح', null, 'رُفض «repas de réception / tables d\'hospitalité» في sample-1 r2.'),
  entry('occasions', 'المناسبات (موضع الطبق)', 'special occasions', 'les grandes occasions', 'food', 'f', 'les', 'des', 'decision', 'مرجّح', null, 'المتلازمة الفرنسية لـ«المناسبات»؛ اعتراض «grandes إضافة» مرفوض (sample-1 r2).'),
  entry('clay-oven', 'طيني (فرن، تنور)', 'clay (oven)', 'en argile', 'general', null, null, null, 'decision', 'مرجّح', null, 'لا «terre cuite» (مشويّ). «الطين» عمارةً يبقى «terre crue» (terre-crue).'),
  entry('in-short', 'الإجابة المختصرة / الخلاصة', 'The short answer', 'En un mot / En bref', 'ui', null, null, null, 'decision', 'مرجّح', null, 'لا «La réponse courte» (محاكاة).'),
  entry('cave-microclimate', 'أجواء الكهوف', 'the caves\' climate', 'le microclimat des grottes', 'general', 'm', 'le', 'du', 'decision', 'مرجّح', null, '«climat» لا يقال لجوف كهف، و«températures agréables» إضافة (sample-1 r2).'),
  entry('weathering', 'التجوية', 'weathering', "l'altération", 'general', 'f', "l'", "de l'", 'decision', 'مرجّح', null, 'تمييزاً من «التعرية» = l\'érosion في الصفحة نفسها؛ «érosion» للتجوية مرفوضة (sample-1 r2).'),
  entry('speleologist', 'باحث في الكهوف', 'cave researcher', 'un spéléologue', 'general', 'm', 'le', 'du', 'decision', 'مرجّح', null, '«chercheur spécialiste des grottes» ثقيلة، وحذف «باحث» مرفوض (sample-1 r1/r2).'),
  entry('media-coverage', 'تغطية (صحفية) عام X', 'press coverage', 'une couverture médiatique de X', 'general', 'f', 'la', 'de la', 'decision', 'مرجّح', null, 'التغطية لا تحدد الصحافة المكتوبة؛ «des articles» مرفوضة (sample-1).'),
  entry('mid-morning', 'الضحى (تسمية وقت)', 'mid-morning', 'Milieu de matinée', 'ui', null, null, null, 'decision', 'مرجّح', null, '«Matinée» الصباح كله. يقابل «الأصيل» = Fin d\'après-midi.'),
  entry('whs-badge', 'موقع تراث عالمي (شارة)', 'World Heritage Site', 'Site du patrimoine mondial', 'heritage', 'm', 'le', 'du', 'decision', 'مرجّح', null, '«موقع» لا تسقط (sample-1 r2).'),
  entry('staged-show', 'عرض تمثيلي', 'staged performance', 'une mise en scène', 'general', 'f', 'la', 'de la', 'decision', 'مرجّح', null, 'لا «reconstitution» (إحياء ممارسة تاريخية).'),
  entry('to-toast', 'تحميص (الشعيرية)', 'to toast', 'faire dorer', 'food', null, null, null, 'decision', 'مرجّح', null, 'لا «grillés» (توحي بالشواية) (STYLE §9.4).'),
  entry('rich-dish', 'دسم (وصف طبق)', 'rich', 'riche', 'food', null, null, null, 'decision', 'مرجّح', null, 'لا «consistant» (= مشبع) (STYLE §9.4).'),
  entry('wheat-flour', 'دقيق البرّ', 'wheat flour', 'la farine de blé', 'food', 'f', 'la', 'de la', 'decision', 'غير مؤكد', null, 'CG وGemini اقترحا «farine de blé complet» (عرف الخليج: دقيق البُرّ كثيراً ما يكون أسمر). الأصل لا يصرّح به فتبقى «farine de blé» حتى يؤكد المالك (§8.2).'),
  // phase-2 ui-shell
  entry('fav-add', 'احفظ المعلم / محفوظ ✓', 'Save this place / Saved', 'Enregistrer ce lieu / Enregistré ✓', 'ui', null, null, null, 'decision', 'مرجّح', null, 'استثناء موثّق من حكم 5 (site): «Enregistrer ce site» تُقرأ حفظاً للموقع الإلكتروني، ويتسق مع «Mes lieux enregistrés». «Ajouter aux favoris» (CG، phase-2 r1) مرفوضة.'),
  entry('foot-getthere', 'كيف تصل (رابط)', 'How to get there', 'Comment venir', 'ui', null, null, null, 'rule', 'مرجّح', null, 'من الذاكرة («كيف تصل؟» = «Comment venir ?»). يُميَّز من foot-transport «Accès et déplacements». «Comment s\'y rendre» (CG) ذوقي مرفوض.'),
  entry('visit-guide-eyebrow', 'دليل الزيارة', 'Visit guide', 'Guide de visite', 'ui', 'm', 'le', 'du', 'rule', 'مرجّح', null, ''),
  entry('independent-guide', 'موقع إرشادي مستقل', 'independent guide website', 'un guide en ligne indépendant', 'general', 'm', 'le', 'du', 'rule', 'مرجّح', null, 'يتكرر في ORG_DESC وصفحة من نحن (foot.independence = ORG_DESC.fr). «دليل سياحي رقمي» ← «un guide touristique numérique».'),
  entry('gov-body', 'جهة حكومية / هيئة رسمية', 'government body / official authority', 'organisme gouvernemental / autorité officielle', 'general', 'm', "l'", "de l'", 'rule', 'مرجّح', null, '«ليست جهة حكومية» ← «n\'est pas un organisme gouvernemental» (لا «ne relève d\'aucun»: يغيّر المعنى). في الوصف الضيق: «non gouvernementale».'),
  entry('oasis-node-name', 'واحة الأحساء (اسم عقدة مستقل، JSON-LD)', 'Al-Ahsa Oasis', "Oasis d'Al-Ahsa", 'heritage', 'f', null, null, 'unesco_fr', 'مرجّح', null, 'اسم عقدة JSON-LD مستقلة بلا أداة وبكبيرة، على رسم عنوان اليونسكو الفرنسي. صيغة الجملة al-ahsa-oasis.'),
  entry('friday-word', 'الجمعة (مفتاح مطابقة)', 'Friday', 'vendredi', 'ui', 'm', 'le', 'du', 'decision', 'مؤكد', null, 'حرف صغير شرطاً (plan-data.ts: includes حساس للحالة). مقدمة trail-historic-hofuf تحمل «vendredi» بحرف صغير.'),
  entry('guinness-homologation', 'تسجيل (رقم قياسي لدى غينيس)', 'record certification', "l'homologation", 'general', 'f', "l'", "de l'", 'decision', 'مرجّح', null, '«وفق تسجيل موسوعة غينيس» ← «Selon l\'homologation du Guinness World Records» (phase-2 r1): يحفظ «تسجيل» بلا تكرار record/Records.'),
  // phase-2 about
  entry('initiative', 'مبادرة (وصف الموقع)', 'initiative', 'une initiative', 'general', 'f', "l'", "de l'", 'rule', 'مؤكد', null, ''),
  entry('ministry-tourism', 'وزارة السياحة', 'Ministry of Tourism', 'le ministère du Tourisme', 'org', 'm', 'le', 'du', 'rule', 'مرجّح', null, 'الاسم الفرنسي الشائع؛ لم يُفتح مصدر رسمي فرنسي.'),
  entry('ahsa-dev-authority', 'هيئة تطوير الأحساء', 'Al-Ahsa Development Authority', "l'Autorité de développement d'Al-Ahsa", 'org', 'f', "l'", "de l'", 'rule', 'غير مؤكد', null, 'ترجمة بالقاعدة على نسق saudi-tourism-authority. للمالك.'),
  entry('ahsa-municipality', 'أمانة الأحساء', 'Al-Ahsa Municipality', "la municipalité d'Al-Ahsa", 'org', 'f', 'la', 'de la', 'rule', 'مرجّح', null, 'سابقة municipality-fort (أمانة ← municipalité).'),
  entry('answer-engines', 'وكلاء الإجابة', 'answer engines', 'les moteurs de réponse', 'general', 'm', 'les', 'des', 'decision', 'مؤكد', null, 'حكم مدير المشروع 2026-12-06 (about وسياسات legal). «agents de réponse» و«agents conversationnels» مرفوضة، ومنها اعتراض CG وLe Chat في phase-2 r1. «المساعدات الذكية» ← «les assistants intelligents».'),
  entry('bulk-scraping', 'الاستخراج الآلي بالجملة', 'bulk automated extraction', "l'extraction automatisée en masse", 'general', 'f', "l'", "de l'", 'rule', 'مرجّح', null, 'موحّد بين about وصفحة السياسات.'),
  entry('pending-confirmation', 'بانتظار التأكيد (وسم)', 'awaiting confirmation', 'en attente de confirmation', 'ui', null, null, null, 'rule', 'مرجّح', null, 'لا مفتاح واجهة مطابق بعد؛ يوحَّد مع أي تسمية فرنسية تظهر في البطاقات.'),
  entry('attested-names', 'الأسماء الموثقة / الشائعة', 'attested / common names', "noms attestés / noms d'usage courant", 'general', 'm', 'les', 'des', 'rule', 'مرجّح', null, ''),
  entry('validation-threshold', 'تجتاز مراجعة لغوية بعتبة اعتماد', 'pass a language review with an approval threshold', "atteindre le seuil de validation d'une relecture linguistique", 'general', null, null, null, 'decision', 'مرجّح', null, 'phase-2 r1: لا «réussir une relecture» (لا تقال) ولا «soumise à un seuil». تتكرر في صفحات منهج الترجمة.'),
  entry('font-foi', 'القرار الأخير يعود إلى (إعلانات الجهة)', 'the final word belongs to', 'font foi', 'general', null, null, null, 'decision', 'مرجّح', null, '«les annonces de l\'organisateur lui-même font foi» (phase-2 r1) بدل «le dernier mot revient aux annonces».'),
  // phase-2 legal
  entry('legal-title', 'السياسات والشروط القانونية (عنوان الصفحة)', 'Legal Policies and Terms', 'Politiques et conditions légales', 'ui', 'f', 'les', 'des', 'decision', 'مرجّح', null, 'لا «Mentions légales» (مفهوم LCEN فرنسي) ولا «juridiques» (CG، phase-2 r1). رابط التذييل foot-privacy.'),
  entry('privacy-policy', 'سياسة الخصوصية', 'Privacy Policy', 'Politique de confidentialité', 'ui', 'f', 'la', 'de la', 'rule', 'مؤكد', null, ''),
  entry('terms-of-use', 'شروط الاستخدام', 'Terms of Use', "Conditions d'utilisation", 'ui', 'f', 'les', 'des', 'rule', 'مؤكد', null, ''),
  entry('disclaimer', 'إخلاء المسؤولية', 'Disclaimer', 'Clause de non-responsabilité', 'ui', 'f', 'la', 'de la', 'rule', 'مرجّح', null, ''),
  entry('pdpl', 'نظام حماية البيانات الشخصية (السعودي)', 'Personal Data Protection Law', 'la loi sur la protection des données personnelles', 'admin', 'f', 'la', 'de la', 'rule', 'مرجّح', null, '+ «son règlement d\'application». ترجمة وصفية بحرف صغير؛ لا RGPD ولا CNIL (حكم المدير: لا مصطلحات قانون بلد بعينه).'),
  entry('copyright-law', 'نظام حماية حقوق المؤلف', 'Copyright Law', "la loi sur la protection du droit d'auteur", 'admin', 'f', 'la', 'de la', 'rule', 'مرجّح', null, ''),
  entry('cybercrime-law', 'نظام مكافحة الجرائم المعلوماتية', 'Anti-Cyber Crime Law', 'la loi sur la lutte contre la cybercriminalité', 'admin', 'f', 'la', 'de la', 'rule', 'مرجّح', null, ''),
  entry('regulations-in-force', 'الأنظمة المعمول بها / النظام', 'applicable laws', 'la réglementation en vigueur / la loi', 'admin', 'f', 'la', 'de la', 'rule', 'مرجّح', null, 'النظام المسمّى أو المطلق ← la loi؛ «الأنظمة المعمول بها» ← la réglementation en vigueur. «la réglementation applicable» لـ«النظام» (CG) مرفوضة.'),
  entry('royal-decree', 'مرسوم ملكي رقم (م/19)', 'Royal Decree No. M/19', 'décret royal n° M/19', 'admin', 'm', 'le', 'du', 'rule', 'مرجّح', null, 'بلا قوسين. التاريخ الهجري كاملاً «du 9/2/1443 de l\'hégire» (لا «1443 H» عند أول ذكر).'),
  entry('legal-part-ordinals', 'أولًا … سادسًا (ترقيم الأقسام)', 'Part One … Part Six', 'Première partie … Sixième partie', 'ui', 'f', 'la', 'de la', 'rule', 'مرجّح', null, 'و«القسم الرابع» ← «quatrième partie».'),
  entry('official-channels', 'قنوات التواصل/الاتصال الرسمية', 'official contact channels', 'les canaux de contact officiels', 'general', 'm', 'les', 'des', 'rule', 'مرجّح', null, '«les moyens de contact» (CG، phase-2 r1) مرفوضة.'),
  entry('legal-guardian', 'ولي الأمر (للقاصر)', 'parent or guardian', 'le représentant légal', 'admin', 'm', 'le', 'du', 'rule', 'مرجّح', null, ''),
  entry('non-compliant', 'مخالف (رابط/محتوى)', 'non-compliant', 'non conforme', 'general', null, null, null, 'rule', 'مرجّح', null, ''),
  entry('indicative', 'إرشادي (محتوى، معلومات)', 'for guidance', 'à titre indicatif / indicatif; pratique', 'general', null, null, null, 'decision', 'مرجّح', null, 'في سياق إخلاء المسؤولية ← «à titre indicatif / indicatif» («Contenu indicatif, sans valeur de conseil»)؛ وفي وصف محتوى الزائر ← «pratique». لا «d\'orientation» (يُفهم توجيهاً مهنياً). «الاستشاري» ← conseil.'),
  entry('no-liability', 'أي مسؤولية (في نفي المسؤولية)', 'any liability', 'aucune responsabilité', 'admin', 'f', 'la', 'de la', 'decision', 'مرجّح', null, '«لا يتحمل أي مسؤولية» ← «n\'assume(nt) aucune responsabilité»؛ «لا يتحمل مسؤولية» بلا «أي» ← «n\'est pas responsable». لا «Ni… ni… n\'assument aucune» (phase-2 r1).'),
  entry('infringement', 'انتهاك (الحقوق)', 'infringement', 'une atteinte', 'admin', 'f', "l'", "de l'", 'decision', 'مرجّح', null, 'في legal-a وlegal-b: «une atteinte à des droits»، «l\'atteinte alléguée».'),
  entry('tracking-files', 'ملفات التتبع', 'tracking files', 'les fichiers de suivi', 'general', 'm', 'les', 'des', 'decision', 'مرجّح', null, 'العربية «ملفات». «traceurs» (CG، phase-2 r1) مرفوضة: مصطلح CNIL (قانون بلد بعينه). «وسائل تتبع مشابهة» ← «moyens de suivi similaires».'),
  entry('traffic-source', 'مصدر/مصادر الوصول (إلى الموقع)', 'traffic source', 'la source du trafic / les sources de trafic', 'general', 'f', 'la', 'de la', 'decision', 'مرجّح', null, 'phase-2 r1: لا «source d\'accès» (محاكاة). legal-a «la source du trafic vers le site»، legal-b «les sources de trafic».'),
  entry('we-will-hasten', 'سنبادر إلى (حذف، معالجة)', 'we will promptly', 'nous nous empresserons de', 'general', null, null, null, 'decision', 'مرجّح', null, 'حرف «سنبادر» في legal-a وlegal-b. «procéderons à» (سجل إداري §8.18) و«veillerons… sans délai» مرفوضتان (phase-2 r1).'),
  entry('dead-link', 'رابط معطل', 'broken link', 'un lien mort', 'ui', 'm', 'le', 'du', 'rule', 'مرجّح', null, '«lien brisé» (CG) مرفوضة: محاكاة broken link.'),
  entry('cookie-policy', 'سياسة ملفات تعريف الارتباط (Cookies)', 'Cookie Policy', 'Politique relative aux cookies', 'ui', 'f', 'la', 'de la', 'rule', 'مرجّح', null, '«(Cookies)» تسقط: المصطلح الفرنسي نفسه cookies. والأقسام: «Politique relative aux droits de propriété intellectuelle»، «Politique relative aux liens externes».'),
  entry('berne-convention', 'اتفاقية برن لحماية المصنفات الأدبية والفنية', 'Berne Convention', 'la Convention de Berne pour la protection des œuvres littéraires et artistiques', 'admin', 'f', 'la', 'de la', 'convention', 'مؤكد', null, ''),
  entry('non-exhaustive', 'على سبيل المثال لا الحصر', 'including but not limited to', "à titre d'exemple et de façon non exhaustive", 'admin', null, null, null, 'decision', 'مرجّح', null, 'phase-2 r1: لا «sans s\'y limiter» (محاكاة without limitation).'),
  // phase-2 cards
  entry('naathil-museum', 'متحف «النعاثل» (اسم متحف البيت الأحسائي)', "Al-Na'athil Museum", "le musée « Al-Na'athil »", 'attraction', 'm', 'le', 'du', 'rule', 'مرجّح', null, 'الملخص يسمّي المتحف «النعاثل» بين علامتي تنصيص؛ مدخل naathil للحي وحده.'),
  entry('cadi', 'قاضٍ (تاريخي)', 'qadi', 'le cadi', 'general', 'm', 'le', 'du', 'Larousse', 'مرجّح', null, 'بلا گلوس في البطاقة (حكم 12).'),
  entry('jabrids', 'دولة الجبور', 'Jabrid state', 'les Jabrides', 'general', 'm', 'les', 'des', 'rule', 'مرجّح', null, '«de l\'époque des Jabrides».'),
  entry('uyunids', 'الدولة العيونية', 'Uyunid state', 'les Uyunides', 'general', 'm', 'les', 'des', 'rule', 'مرجّح', null, ''),
  entry('battle-kanzan', 'معركة كنزان', 'Battle of Kanzan', 'la bataille de Kanzan', 'event', 'f', 'la', 'de la', 'rule', 'مرجّح', null, '1915.'),
  entry('fatih-mosque', 'مسجد الفاتح (مسجد الدبس)', 'Al-Fatih Mosque', 'la mosquée Al-Fatih', 'religious', 'f', 'la', 'de la', 'rule', 'مرجّح', null, ''),
  entry('alji', 'الشيخ عبدالعزيز العلجي', 'Sheikh Abdulaziz Al-Alji', 'le cheikh Abdulaziz Al-Alji', 'general', 'm', 'le', 'du', 'site_en', 'غير مؤكد', null, 'من summary_en؛ للمالك.'),
  entry('majed', 'سليمان الماجد', 'Sulaiman Al-Majed', 'Sulaiman Al-Majed', 'general', 'm', null, 'de', 'site_en', 'غير مؤكد', null, 'من summary_en؛ للمالك.'),
  entry('formal-school', 'مدرسة حكومية نظامية', 'first regular government school', "école publique d'enseignement formel", 'general', 'f', "l'", "de l'", 'decision', 'مرجّح', null, 'لا «école régulière» (كيبيكية). اصطلاح اليونسكو الفرنسي formel/non formel. «structuré» (CG) مرفوضة. بديل إن كان المقصود «رسمية» فحسب: «école publique officielle».'),
  entry('humanising-cities', 'مشروع «أنسنة المدن»', 'Humanising Cities project', 'le projet « Humanisation des villes »', 'event', 'm', 'le', 'du', 'rule', 'غير مؤكد', null, 'لا صيغة فرنسية رسمية؛ للمالك.'),
  entry('lets-play-together', 'مبادرة «نلعب معاً»', 'Let\'s Play Together initiative', "l'initiative « Jouons ensemble »", 'event', 'f', "l'", "de l'", 'rule', 'غير مؤكد', null, 'لا صيغة فرنسية رسمية؛ للمالك.'),
  entry('palm-museum', 'متحف النخلة', 'Palm Museum', 'le musée du Palmier', 'attraction', 'm', 'le', 'du', 'rule', 'مرجّح', null, 'كبيرة P على عرف أسماء المتاحف (musée de la Marine).'),
  entry('sand-fixation', 'حجز الرمال', 'sand fixation', 'la fixation des sables', 'nature', 'f', 'la', 'de la', 'rule', 'مرجّح', null, '«le projet de fixation des sables de 1962». «forêt artificielle» تبقى (اصطلاح حرجي).'),
  entry('tamarisk', 'الأثل', 'tamarisk', 'le tamaris', 'nature', 'm', 'le', 'du', 'Larousse', 'مؤكد', null, ''),
  entry('aba-alkabari', 'أبا الكباري (اسم جبل الشبعان)', 'Aba Al-Kabari', '« Aba Al-Kabari »', 'place', 'm', null, "d'", 'rule', 'مرجّح', null, ''),
  entry('uqair-road', 'طريق العقير', 'Al-Uqair road', "la route d'Al-Uqair", 'place', 'f', 'la', 'de la', 'rule', 'مرجّح', null, ''),
  entry('historic-mosques-project', 'مشروع المساجد التاريخية', 'historic mosques project', 'le projet des mosquées historiques', 'event', 'm', 'le', 'du', 'rule', 'غير مؤكد', null, '«رُمم ضمن مشروع…» ← «restaurée grâce au projet…» (لا «dans le cadre de»، §8.18).'),
  entry('forty-mosques-village', 'قرية الأربعين مسجداً (لقب التهيمية)', 'village of forty mosques', '« village des quarante mosquées »', 'heritage', 'm', 'le', 'du', 'rule', 'مرجّح', null, '«autrefois connu sous le nom de « village des quarante mosquées »».'),
  entry('athari', 'أثري (وصف مسجد أو مبنى)', 'ancient / archaeological', 'ancien(ne) — بعد الاسم', 'general', null, null, null, 'decision', 'مرجّح', null, 'phase-2 r1: الصفة بعد الاسم «une mosquée ancienne»؛ قبله «une ancienne mosquée» = مسجد سابق (faux ami، STYLE §9.4). «historique» محجوزة لـ«تاريخي».'),
  entry('watch-fort', 'حصن مراقبة', 'watch fort', 'un fort de guet', 'heritage', 'm', 'le', 'du', 'decision', 'مرجّح', null, 'phase-2 r1: لا «fort de surveillance».'),
  entry('skiing-mountain', 'تزلج جبلي (منتزه الشعبة)', 'mountain slides', 'glisse en montagne', 'general', 'f', 'la', 'de la', 'decision', 'غير مؤكد', null, 'المتن الإنجليزي «mountain slide arenas». «luge de montagne» تحدد أداة لم يقلها الأصل، و«ski» يدّعي ثلجاً: «glisse» أقل ادعاءً. للمالك (phase-2 r1).'),
  entry('summer-resort', 'وجهات الاصطياف', 'summer destinations', 'lieux de villégiature estivale', 'general', 'm', 'les', 'des', 'decision', 'مرجّح', null, 'phase-2 r1 (uqair-beach).'),
  entry('town-locality', 'بلدة', 'town', 'la localité', 'place', 'f', 'la', 'de la', 'decision', 'مرجّح', null, 'تمييزاً من «قرية» = le village (generic_nouns تجمعهما): «à Salwa, localité de…»، «dans la localité d\'Al-Taraf».'),
];

for (const [id, fn] of Object.entries(UPDATES)) {
  const e = byId.get(id);
  if (!e) throw new Error(`update: no entry ${id}`);
  fn(e);
}
for (const e of NEW) {
  if (byId.has(e.id)) throw new Error(`new: id exists ${e.id}`);
  tb.terms.push(e);
  byId.set(e.id, e);
}
// generic_nouns: town vs village
tb._meta.generic_nouns['قرية / بلدة'].note += ` «بلدة» ← «la localité» حيث يفرّق الأصل (مدخل town-locality، ${D}).`;
tb._meta.version = '0.2+s1+p2';
tb._meta.date = D;
writeFileSync(FILE, JSON.stringify(tb, null, 2) + '\n');
console.log(`updated ${Object.keys(UPDATES).length}, added ${NEW.length}, total ${tb.terms.length}`);
