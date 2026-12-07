// «مستكشف الأحساء الصغير» — لعبة ذاكرة بثلاثة مستويات (3 و4 و6 أزواج) من ست صور منشورة في الموقع (عربي/إنجليزي).
// كل مكان يحمل صورته (photo: مسار /img بلا امتداد) وصفحته (ref): معلم بمعرّفه في مجموعة attractions
// أو صفحة الثمار — تُحل الروابط وقت البناء. السطر القصير (fact) مطابق لنص المعلم في الموقع.

export type ExplorerLang = 'ar' | 'en' | 'fr';
export type ExplorerKind = 'nature' | 'heritage' | 'fruits';
export type ExplorerRef = { attraction: string } | 'fruits';

/** الأماكن الستة بترتيب المستويات: الأول يأخذ أول 3، والثاني أول 4، والثالث الستة. */
export const EXPLORER_PLACES: readonly {
  id: string;
  kind: ExplorerKind;
  photo: string;
  ref: ExplorerRef;
  ar: { title: string; fact: string };
  en: { title: string; fact: string };
  fr: { title: string; fact: string };
}[] = [
  {
    id: 'jabal-al-qarah', kind: 'nature', photo: '/img/jabal-al-qarah', ref: { attraction: 'jabal-al-qarah' },
    ar: { title: 'جبل القارة', fact: 'تأمّل جبل القارة وسط نخيل الواحة. بين صخوره ممرات وكهوف تستحق الاكتشاف.' },
    en: { title: 'Jabal Al-Qarah', fact: 'Look at Jabal Al-Qarah rising among the oasis palms. Passages and caves hide between its rocks.' },
    fr: { title: "Jabal Al-Qarah", fact: "Observez le Jabal Al-Qarah au milieu des palmiers de l’oasis. Entre ses rochers, des passages et des grottes méritent d’être explorés." },
  },
  {
    id: 'qasr-ibrahim', kind: 'heritage', photo: '/img/qasr-ibrahim', ref: { attraction: 'qasr-ibrahim' },
    ar: { title: 'قصر إبراهيم', fact: 'في قلب الهفوف يقف قصر إبراهيم بسوره وأبراجه وقبّة مسجده. هل تستطيع تمييز برج دائري في الصورة؟' },
    en: { title: 'Qasr Ibrahim', fact: 'Qasr Ibrahim stands in the heart of Hofuf with its walls, towers and the dome of its mosque. Can you spot a round tower in the photo?' },
    fr: { title: "Qasr Ibrahim", fact: "Au cœur d’Al-Hofuf se dresse le Qasr Ibrahim, avec son enceinte, ses tours et la coupole de sa mosquée. Pouvez-vous repérer une tour ronde sur la photo ?" },
  },
  {
    id: 'qaisariyah', kind: 'heritage', photo: '/img/qaisariyah', ref: { attraction: 'qaisariyah' },
    ar: { title: 'سوق القيصرية', fact: 'سوق تراثي في الهفوف يعود لأكثر من قرنين. انظر إلى أقواسه وأبوابه وتفاصيل واجهته في الصورة.' },
    en: { title: 'Qaisariyah Souq', fact: 'A heritage souq in Hofuf that goes back more than two centuries. Look at its arches, doors and façade in the photo.' },
    fr: { title: "Souk Al-Qaisariyah", fact: "Un souk patrimonial d’Al-Hofuf, dont l’histoire remonte à plus de deux siècles. Regardez ses arcs, ses portes et les détails de sa façade sur la photo." },
  },
  {
    id: 'khalas', kind: 'fruits', photo: '/img/fruits/khalas-v2', ref: 'fruits',
    ar: { title: 'تمور الخلاص', fact: 'الخلاص من أصناف النخيل المشهورة في الأحساء. ترى في الصورة رطبه الذهبي وتمره بلونه الكهرماني.' },
    en: { title: 'Khalas dates', fact: 'Khalas is a well-known date variety in Al-Ahsa. This photo shows golden rutab and amber-coloured ripe dates.' },
    fr: { title: "Dattes Khalas", fact: "Khalas est l’une des variétés de palmiers dattiers réputées d’Al-Ahsa. Sur la photo, vous voyez ses dattes fraîches dorées et ses dattes mûres couleur d’ambre." },
  },
  {
    id: 'asfar', kind: 'nature', photo: '/img/asfar', ref: { attraction: 'asfar' },
    ar: { title: 'بحيرة الأصفر', fact: 'بحيرة الأصفر مسطّح مائي نادر وسط الصحراء، تعبرها الطيور المهاجرة. تأمّل الماء والرمال في الصورة.' },
    en: { title: 'Al-Asfar Lake', fact: 'Al-Asfar Lake is a rare stretch of water in the middle of the desert, visited by migratory birds. Look at the water and sand in the photo.' },
    fr: { title: "Lac Al-Asfar", fact: "Le lac Al-Asfar est une étendue d’eau rare au milieu du désert, que traversent les oiseaux migrateurs. Observez l’eau et le sable sur la photo." },
  },
  {
    id: 'jawatha-mosque', kind: 'heritage', photo: '/img/jawatha-mosque', ref: { attraction: 'jawatha-mosque' },
    ar: { title: 'مسجد جواثا', fact: 'مسجد جواثا من أقدم المساجد في الإسلام. لاحظ بساطة بنائه الطيني.' },
    en: { title: 'Jawatha Mosque', fact: 'Jawatha Mosque is among the oldest mosques in Islam. Notice its simple mud building.' },
    fr: { title: "Mosquée Jawatha", fact: "La mosquée Jawatha compte parmi les plus anciennes mosquées de l’islam. Remarquez la simplicité de sa construction en terre." },
  },
];

/** أزواج كل مستوى (المستوى 1 = 3 أزواج). */
export const EXPLORER_LEVELS = [3, 4, 6] as const;

export const EXPLORER_PAGE = {
  ar: {
    seoTitle: 'مستكشف الأحساء الصغير: لعبة ذاكرة للأطفال بصور المعالم',
    seoDesc: 'لعبة ذاكرة مجانية للأطفال بثلاثة مستويات: طابق صور جبل القارة وقصر إبراهيم وسوق القيصرية وغيرها، واكتشف حكاية كل معلم، واجمع أختام جواز المستكشف.',
    eyebrow: 'العب · اكتشف · احفظ الحكاية',
    title: 'مستكشف الأحساء الصغير',
    lead: 'كل بطاقة… حكاية من الأحساء. جولة صغيرة بين الجبل والقصر والسوق: طابق الصور، واكتشف الحكايات، واجمع أختام الأحساء في جوازك. على مهلك، لا يوجد وقت محدد.',
    noscript: 'تحتاج اللعبة إلى متصفح يعمل فيه JavaScript.',
    realPhotos: 'صور من زوروا الأحساء', threeLevels: '3 مستويات من الاكتشاف', collectStamps: 'اجمع أختام جوازك',
    playTitle: 'افتح أبواب الاكتشاف', playDesc: 'اختر مستواك، ثم اعثر على الصور المتشابهة.',
    levelsLabel: 'مستويات اللعبة',
    levels: [['مستكشف', '3 أزواج'], ['مغامر', '4 أزواج'], ['سفير الواحة', '6 أزواج']],
    matches: 'المكتشفة', moves: 'المحاولات', time: 'الوقت',
    ready: 'خذ نظرة… ثم اختبر ذاكرتك!', startHelp: 'تأمّل الصور الآن. عند البدء ستُخلط البطاقات ثم تُقلب.', start: 'ابدأ التحدي',
    board: 'بطاقات اللعبة',
    hint: 'تلميح واحد', restart: 'جولة جديدة', won: 'أحسنت! اكتملت جولتك.',
    passport: 'جواز المستكشف', passportIntro: 'طابق الصور وافتح حكايات الأحساء الست.', stamps: 'أختامك',
    saveNote: 'تُحفظ أختامك وأفضل نتائجك في هذا المتصفح.',
    tipTitle: 'نصيحة بُلْبُل', tip: 'ابدأ بصورة واحدة، وتذكّر مكانها. الخطأ جزء من الاكتشاف!',
    lakeTitle: 'بحيرة الأصفر', lakeTeaser: 'بين الماء والرمال، تنتظرك حكاية أخرى في المستوى الثالث.',
    galleryTitle: 'الأحساء… كما ستكتشفها', galleryDesc: 'جبل وقصر وسوق وثمار وبحيرة ومسجد؛ لكل صورة حكايتها.',
    beyondTitle: 'تبدأ باللعب… وتستمر بالاستكشاف.', beyondDesc: 'تعرّف على المعالم، وخطّط لرحلتك القادمة إلى الأحساء.', visitSite: 'اكتشف زوروا الأحساء',
    kinds: { nature: 'طبيعة الواحة', heritage: 'ذاكرة الأحساء', fruits: 'ثمار الواحة' },
    close: 'إغلاق', readMore: 'اكتشف المزيد في زوروا الأحساء', keepExploring: 'واصل الاستكشاف', nextLevel: 'انتقل إلى المستوى التالي',
  },
  en: {
    seoTitle: 'Little Al-Ahsa Explorer: A Memory Game of Oasis Landmarks',
    seoDesc: 'A free memory game for children in three levels: match photos of Jabal Al-Qarah, Qasr Ibrahim, Qaisariyah Souq and more, and collect your explorer stamps.',
    eyebrow: 'Play · Discover · Remember',
    title: 'Little Al-Ahsa Explorer',
    lead: 'Every card tells a story of Al-Ahsa. Turn the cards and find matching photos: every pair reveals another story, and a stamp for your explorer passport. Take your time, there is no time limit.',
    noscript: 'The game needs a browser with JavaScript enabled.',
    realPhotos: 'Photos from Visit Al-Ahsa', threeLevels: '3 levels of discovery', collectStamps: 'Collect passport stamps',
    playTitle: 'A journey in pictures', playDesc: 'Choose your level, then find the matching photos.',
    levelsLabel: 'Game levels',
    levels: [['Explorer', '3 pairs'], ['Adventurer', '4 pairs'], ['Oasis ambassador', '6 pairs']],
    matches: 'Discovered', moves: 'Moves', time: 'Time',
    ready: 'Take a look, then test your memory!', startHelp: 'Study the photos. Starting will shuffle and turn the cards.', start: 'Start the challenge',
    board: 'Game cards',
    hint: 'One hint', restart: 'New round', won: 'Well done! Round complete.',
    passport: 'Explorer passport', passportIntro: 'Six discoveries await. Match the photos to collect your stamps.', stamps: 'Your stamps',
    saveNote: 'Your stamps and best results are saved in this browser.',
    tipTitle: 'Bulbul’s tip', tip: 'Start with one photo and remember its place. Mistakes are part of discovery!',
    lakeTitle: 'Al-Asfar Lake', lakeTeaser: 'Between water and sand, another story awaits in level three.',
    galleryTitle: 'Stories behind the photos', galleryDesc: 'Photos from Al-Ahsa. Tap a picture to discover its story.',
    beyondTitle: 'Play today. Explore tomorrow.', beyondDesc: 'Discover the landmarks and plan your next visit to Al-Ahsa.', visitSite: 'Explore Visit Al-Ahsa',
    kinds: { nature: 'Oasis nature', heritage: 'Al-Ahsa heritage', fruits: 'Oasis fruits' },
    close: 'Close', readMore: 'Explore more on Visit Al-Ahsa', keepExploring: 'Keep exploring', nextLevel: 'Advance to the next level',
  },
  // @fr-apply:begin EXPLORER_PAGE-fr
  // fr-translation phase 5 (apply-games.mjs)
  fr: {
    seoTitle: "Le Petit Explorateur d’Al-Ahsa : jeu de mémoire pour enfants",
    seoDesc: "Jeu de mémoire gratuit pour enfants, 3 niveaux : associez les photos du Jabal Al-Qarah, du Qasr Ibrahim…, découvrez leur histoire et gagnez des tampons.",
    eyebrow: "Jouez · Découvrez · Retenez l’histoire",
    title: "Le Petit Explorateur d’Al-Ahsa",
    lead: "Chaque carte… une histoire d’Al-Ahsa. Une petite balade entre la montagne, le palais et le souk : associez les photos, découvrez les histoires et collectionnez les tampons d’Al-Ahsa dans votre passeport. Prenez votre temps, la partie n’a pas de durée limite.",
    noscript: "Le jeu nécessite un navigateur où JavaScript est activé.",
    realPhotos: "Photos de Visit Al-Ahsa",
    threeLevels: "3 niveaux de découverte",
    collectStamps: "Collectionnez vos tampons",
    playTitle: "Ouvrez les portes de la découverte",
    playDesc: "Choisissez votre niveau, puis retrouvez les photos identiques.",
    levelsLabel: "Niveaux du jeu",
    levels: [["Explorateur", "3 paires"], ["Aventurier", "4 paires"], ["Ambassadeur de l’oasis", "6 paires"]],
    matches: "Découvertes",
    moves: "Essais",
    time: "Temps",
    ready: "Regardez bien… puis testez votre mémoire !",
    startHelp: "Observez les photos maintenant. Dès que vous commencerez, les cartes seront mélangées puis retournées.",
    start: "Relevez le défi",
    board: "Cartes du jeu",
    hint: "Un indice",
    restart: "Nouvelle partie",
    won: "Bravo ! Vous avez terminé votre partie.",
    passport: "Passeport de l’explorateur",
    passportIntro: "Associez les photos et dévoilez les six histoires d’Al-Ahsa.",
    stamps: "Vos tampons",
    saveNote: "Vos tampons et vos meilleurs résultats sont enregistrés dans ce navigateur.",
    tipTitle: "Conseil de Bulbul",
    tip: "Commencez par une seule photo et retenez sa place. L’erreur fait partie de la découverte !",
    lakeTitle: "Lac Al-Asfar",
    lakeTeaser: "Entre l’eau et le sable, une autre histoire vous attend au troisième niveau.",
    galleryTitle: "Al-Ahsa… telle que vous la découvrirez",
    galleryDesc: "Une montagne, un palais, un souk, des fruits, un lac et une mosquée : chaque photo a son histoire.",
    beyondTitle: "Vous commencez en jouant… et continuez en explorant",
    beyondDesc: "Découvrez les lieux et préparez votre prochain voyage à Al-Ahsa.",
    visitSite: "Découvrez Visit Al-Ahsa",
    kinds: { nature: "Nature de l’oasis", heritage: "Mémoire d’Al-Ahsa", fruits: "Fruits de l’oasis" },
    close: "Fermer",
    readMore: "Découvrez-en plus sur Visit Al-Ahsa",
    keepExploring: "Continuez à explorer",
    nextLevel: "Passez au niveau suivant",
  },
  // @fr-apply:end EXPLORER_PAGE-fr
} as const;

/** نصوص يحتاجها السكربت وقت التشغيل (الحالة والبطاقات والأختام ونافذة الاكتشاف). */
export const EXPLORER_RUNTIME = {
  ar: {
    soundOn: 'الصوت يعمل', soundOff: 'الصوت مغلق',
    saveNote: 'تُحفظ أختامك وأفضل نتائجك في هذا المتصفح.',
    sessionOnly: 'أختامك متاحة لهذه الجلسة؛ الحفظ غير متاح في هذا المتصفح.',
    bestLabel: 'أفضل نتيجة · محاولات:',
    cardBackHint: 'اضغط للكشف', matched: 'تمت المطابقة', hiddenCard: 'بطاقة مخفية', lockedStamp: 'ختم لم يُكتشف بعد',
    memorize: 'تأمّل الصور وتذكّر أماكنها…', findPair: 'اختر بطاقتين متشابهتين.', pairFound: 'رائع! اكتشفت زوجًا جديدًا.', tryAgain: 'ليستا متشابهتين… حاول مرة أخرى.',
    stampAdded: 'ختم جديد في جوازك', levelComplete: 'اكتمل المستوى بنجاح!', galleryTag: 'الأحساء… كما ستكتشفها',
    keepExploring: 'واصل الاستكشاف', close: 'إغلاق', nextLevel: 'انتقل إلى المستوى التالي', restart: 'جولة جديدة',
    wmAr: 'الأحساء', wmEn: 'VISIT AL-AHSA',
  },
  en: {
    soundOn: 'Sound on', soundOff: 'Sound off',
    saveNote: 'Your stamps and best results are saved in this browser.',
    sessionOnly: 'Stamps last for this session; saving is unavailable in this browser.',
    bestLabel: 'Best · moves:',
    cardBackHint: 'Tap to reveal', matched: 'Matched', hiddenCard: 'Hidden card', lockedStamp: 'Undiscovered stamp',
    memorize: 'Look closely and remember the photos…', findPair: 'Choose two matching cards.', pairFound: 'Great! You found a pair.', tryAgain: 'Not a match… try again.',
    stampAdded: 'A new passport stamp', levelComplete: 'Level complete!', galleryTag: 'Stories behind the photos',
    keepExploring: 'Keep exploring', close: 'Close', nextLevel: 'Advance to the next level', restart: 'New round',
    wmAr: 'الأحساء', wmEn: 'VISIT AL-AHSA',
  },
  // @fr-apply:begin EXPLORER_RUNTIME-fr
  // fr-translation phase 5 (apply-games.mjs)
  fr: {
    soundOn: "Son activé",
    soundOff: "Son coupé",
    saveNote: "Vos tampons et vos meilleurs résultats sont enregistrés dans ce navigateur.",
    sessionOnly: "Vos tampons sont disponibles pour cette session ; l’enregistrement n’est pas possible dans ce navigateur.",
    bestLabel: "Record · essais :",
    cardBackHint: "Appuyez pour voir",
    matched: "Paire trouvée",
    hiddenCard: "Carte cachée",
    lockedStamp: "Tampon encore à découvrir",
    memorize: "Observez les photos et retenez leur place…",
    findPair: "Choisissez deux cartes identiques.",
    pairFound: "Excellent ! Vous avez trouvé une nouvelle paire.",
    tryAgain: "Pas identiques… réessayez.",
    stampAdded: "Nouveau tampon dans votre passeport",
    levelComplete: "Niveau réussi !",
    galleryTag: "Al-Ahsa… telle que vous la découvrirez",
    keepExploring: "Continuez à explorer",
    close: "Fermer",
    nextLevel: "Passez au niveau suivant",
    restart: "Nouvelle partie",
    wmAr: "الأحساء",
    wmEn: "VISIT AL-AHSA",
  },
  // @fr-apply:end EXPLORER_RUNTIME-fr
} as const;
export type ExplorerRuntime = (typeof EXPLORER_RUNTIME)[ExplorerLang];
