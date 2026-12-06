// صفحة «أسواق المزارعين» — عربي/إنجليزي فقط كأدوات السفر (src/lib/routes.ts MARKETS_ALT).
//
// الأسواق الستة هنا وحدها ثبت قيامها عند المراجعة (2026-11-08): قائمة حيّة على خرائط قوقل
// بأوقات عمل أو مراجعات حديثة، ولسوق الأربعاء أخبار تطويره من الأمانة. استُبعد ما لم يثبت:
// سوقا الخميس والسبت (متحدث البلدية: لا جدول زمني ثابت حالياً — الوطن 2026-11-07)، وسوق
// الأحد بالقارة (بلا أوقات ولا مصدر)، وسوق الحليلة (مغلق نهائياً على قوقل)، ومجمع أسواق
// القرى الشرقية (تنظيم سابق)، والمواقع القديمة في ملف المصدر.
//
// لا مواعيد مكتوبة هنا: الأوقات والتقييم من بيانات قوقل الحية (place-ids.json) وتسقط حين
// تغيب. ولا صور: صور ملف المصدر لمصوّرين آخرين ومعدّلة، وتنتظر إذن النشر.
export type MarketsLang = 'ar' | 'en' | 'fr';
export type MarketKind = 'farmers' | 'seasonal' | 'wholesale' | 'souq' | 'haraj';

type Market = {
  /** مفتاح بيانات قوقل الحية في place-ids.json/place-seeds.json */
  slug: string;
  kind: MarketKind;
  placeId: string;
  /** اسم السوق كما يظهر في قائمة قوقل — استعلام رابط الخريطة */
  query: string;
  name: Record<MarketsLang, string>;
  area: Record<MarketsLang, string>;
  blurb: Record<MarketsLang, string>;
};

export const MARKETS: Market[] = [
  {
    slug: 'farmers-market-luwaimi', kind: 'farmers', placeId: 'ChIJoSUr8WqVNz4R-g8yZ8clIkQ', query: 'سوق المزارعين',
    name: { ar: 'سوق المزارعين بعين اللويمي', en: 'Farmers’ Market, Ain Al-Luwaimi', fr: "Marché de producteurs d’Ain Al-Luwaimi" },
    area: { ar: 'النطاق الزراعي، الهفوف', en: 'Farmland belt, Hofuf', fr: "Ceinture agricole, Al-Hofuf" },
    blurb: {
      ar: 'بسطاتٌ قرب المزارع يبيع فيها المزارعون محصول الواحة: الرطب والتمور واللومي الأحسائي والخضار الموسمية.',
      en: 'Stalls beside the farms where growers sell the oasis harvest: fresh and dried dates, Hasawi dried lime and seasonal vegetables.', fr: "Des étals près des fermes, où les producteurs vendent la récolte de l’oasis : dattes fraîches et dattes sèches, lomi d’Al-Ahsa (citron vert) et légumes de saison.",
    },
  },
  {
    slug: 'farmers-market-umm-sabaa', kind: 'farmers', placeId: 'ChIJx0O1DTa9Nz4RrLuJrtjIWs8', query: 'سوق المزارعين عين ام سبعة',
    name: { ar: 'سوق المزارعين بعين أم سبعة', en: 'Farmers’ Market, Ain Umm Sab‘a', fr: "Marché de producteurs d’Ain Umm Sab’ah" },
    area: { ar: 'أم سبعة، المبرز', en: 'Umm Sab‘a, Al-Mubarraz', fr: "Umm Sab’ah, Al-Mubarraz" },
    blurb: {
      ar: 'بسطاتٌ لمحاصيل مزارع شمال الواحة، تتبدّل بين الورقيات والخضار، والرطب في موسمه.',
      en: 'Stalls of produce from the farms of the northern oasis, shifting between leafy greens and vegetables, with fresh dates in season.', fr: "Des étals de produits des fermes du nord de l’oasis, dont l’offre alterne entre légumes-feuilles et légumes, avec les dattes fraîches en saison.",
    },
  },
  {
    slug: 'seasonal-market-mazrouiya', kind: 'seasonal', placeId: 'ChIJzy8dGDGXNz4RA0-NnTWfXQU', query: 'سوق الرطب و الفواكة والخضار الموسمية بالهفوف',
    name: { ar: 'سوق الرطب والفواكه والخضار الموسمية', en: 'Seasonal Dates, Fruit and Vegetable Market', fr: "Marché des dattes fraîches, fruits et légumes de saison" },
    area: { ar: 'المزروعية، الهفوف، طريق الأمير محمد بن عبدالعزيز', en: 'Al-Mazrouiya, Hofuf — Prince Mohammed bin Abdulaziz Road', fr: "Al-Mazrouiyah, Al-Hofuf, route du Prince-Mohammed-bin-Abdulaziz" },
    blurb: {
      ar: 'بسطاتٌ للرطب والفواكه والخضار الموسمية داخل الهفوف، يتبدّل معروضها بتبدّل المواسم.',
      en: 'Stalls of fresh dates, fruit and seasonal vegetables inside Hofuf; what is on sale changes with the season.', fr: "Des étals de dattes fraîches, de fruits et de légumes de saison, dans Al-Hofuf même ; l’offre change avec les saisons.",
    },
  },
  {
    slug: 'vegetable-market-ain-najm', kind: 'wholesale', placeId: 'ChIJmfgTHaGXNz4RZZj1TZAFDRk', query: 'سوق الخضار',
    name: { ar: 'سوق الخضار المركزي', en: 'Central Vegetable Market', fr: "Marché central des légumes" },
    area: { ar: 'عين نجم، المبرز، شارع خالد بن الوليد', en: 'Ain Najm, Al-Mubarraz — Khalid bin Al-Walid Street', fr: "Ain Najm, Al-Mubarraz, rue Khalid-bin-Al-Walid" },
    blurb: {
      ar: 'سوقٌ للجملة والتجزئة يجمع الخضار والفواكه المحلية والواردة في مكان واحد.',
      en: 'A wholesale and retail market bringing local and imported vegetables and fruit together in one place.', fr: "Un marché de gros et de détail qui réunit en un seul lieu les légumes et les fruits locaux et importés.",
    },
  },
  {
    slug: 'wednesday-market-mubarraz', kind: 'souq', placeId: 'ChIJtQlyjBiXNz4RGd8Rn43OIgI', query: 'سوق الاربعاء',
    name: { ar: 'سوق الأربعاء بالمبرز', en: 'Wednesday Market, Al-Mubarraz', fr: "Souk du mercredi d’Al-Mubarraz" },
    area: { ar: 'الشعبة، المبرز', en: 'Al-Shu‘bah, Al-Mubarraz', fr: "Al-Shu’bah, Al-Mubarraz" },
    blurb: {
      ar: 'سوقٌ شعبي قديم في المبرز طُوّر مقرّه بممرات ومظلات وساحات، ويجمع الباعة بالمنتجات الزراعية والأكلات الشعبية والملابس والأدوات.',
      en: 'An old popular souq in Al-Mubarraz, its grounds redeveloped with walkways, shades and open squares, where vendors sell farm produce, traditional food, clothing and tools.', fr: "Un vieux souk populaire d’Al-Mubarraz, dont le site a été réaménagé avec des allées, des ombrières et des places ; il réunit les vendeurs de produits agricoles, de plats populaires, de vêtements et d’outils.",
    },
  },
  {
    slug: 'haraj-al-ahsa', kind: 'haraj', placeId: 'ChIJ2UZV94uWNz4RAG3KMfOBMsI', query: 'حراج الاحساء',
    name: { ar: 'حراج الأحساء', en: 'Al-Ahsa Haraj', fr: "Haraj d’Al-Ahsa" },
    area: { ar: 'المسعودي، المبرز', en: 'Al-Mas‘oudi, Al-Mubarraz', fr: "Al-Mas’oudi, Al-Mubarraz" },
    blurb: {
      ar: 'سوقٌ للسلع المستعملة والأدوات والمقتنيات الشعبية والطيور، يختلف بطابعه عن أسواق المحاصيل.',
      en: 'A market for second-hand goods, tools, old household pieces and birds, quite unlike the produce markets in character.', fr: "Un marché de biens d’occasion, d’outils, d’objets populaires de collection et d’oiseaux, d’un caractère différent de celui des marchés de produits agricoles.",
    },
  },
];

/** رابط خرائط قوقل الرسمي بمعرّف المكان (Maps URLs API). */
export const mapsUrl = (m: Market): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.query)}&query_place_id=${m.placeId}`;

const WATAN = 'https://www.alwatan.com.sa/article/1188731';

export const PAGE = {
  ar: {
    seoTitle: 'أسواق المزارعين في الأحساء: الرطب والخضار والحراج الشعبي',
    seoDesc: 'ستة أسواق قائمة في الأحساء: سوقا المزارعين بعين اللويمي وأم سبعة، وسوق الرطب الموسمي، وسوق الخضار المركزي، وسوق الأربعاء، والحراج، بمواقعها في خرائط قوقل.',
    eyebrow: 'من المزرعة إلى السلّة',
    lead: 'أسواقٌ يبيع فيها المزارعون محصول الواحة، وأسواقٌ يومية وشعبية يقصدها أهل الأحساء. ستة أسواق ثبت قيامها، بمواقعها في خرائط قوقل.',
    listH: 'الأسواق في هذا الدليل',
    hoursNote: 'الأوقات والتقييمات من خرائط قوقل وقد تتغيّر، فتأكّد منها قبل الزيارة.',
    kinds: { farmers: 'سوق مزارعين', seasonal: 'سوق يومي وموسمي', wholesale: 'جملة وتجزئة', souq: 'سوق شعبي', haraj: 'حراج' } as Record<MarketKind, string>,
    hoursSum: 'أوقات العمل',
    openMaps: 'الموقع في خرائط قوقل',
    newWindow: '(يفتح في نافذة جديدة)',
    ratingLabel: 'التقييم في خرائط قوقل',
    closedPerm: 'مغلق نهائياً بحسب خرائط قوقل',
    closedTemp: 'مغلق مؤقتاً بحسب خرائط قوقل',
    fetched: (d: string) => `بيانات قوقل محدَّثة في ${d}.`,
    tipsH: 'قبل أن تذهب',
    tips: [
      ['ابدأ بالصباح', 'في الأسواق الصباحية يمنحك الوصول المبكر وقتاً أهدأ للاختيار.'],
      ['اسأل عن الموسم', 'الرطب واللومي والورقيات لا تتوفر بالقدر نفسه طوال العام، فاسأل عن محصول اليوم ومنشئه.'],
      ['جهّز سلّتك', 'كيسٌ يُعاد استعماله وحافظة باردة للمشتريات الحساسة يكملان الجولة براحة.'],
      ['راجع الوجهة', 'انتقل بعض الأسواق من الشوارع إلى مقرات منظَّمة، فراجع اسم السوق وموقعه في خرائط قوقل.'],
    ] as [string, string][],
    faqH: 'أسئلة شائعة',
    faqs: [
      { q: 'لماذا لا تظهر أسواق الخميس والسبت الشعبية؟',
        a: 'لأن موعدها غير ثابت الآن: أفاد متحدث بلدية الأحساء في نوفمبر 2026 بعدم وجود جدول زمني ثابت حالياً لأسواق الخميس والجمعة والسبت في مدن الأحساء، فلا نُدرج سوقاً لا يُعرف يومه.',
        linkText: 'الخبر في صحيفة الوطن', linkHref: WATAN, external: true },
      { q: 'أين أجد سوق القيصرية والأسواق التراثية؟',
        a: 'الأسواق التراثية كالقيصرية وسوق الحرفيين في صفحة الأسواق والمنتزهات والمزارع.',
        linkText: 'الأسواق والمنتزهات والمزارع ←', linkHref: '/أسواق-ومنتزهات-ومزارع/#cat-market' },
    ],
    methodH: 'عن هذه الصفحة',
    methodP: 'راجعنا كل سوق في نوفمبر 2026 على خرائط قوقل وفي أخبار البلدية، وأبقينا ما ثبت قيامه فقط. لا نكتب مواعيد ثابتة ولا أسعاراً، وترتيب البطاقات لا يفاضل بين الأسواق.',
  },
  en: {
    seoTitle: 'Farmers’ Markets in Al-Ahsa: Dates, Produce and the Haraj',
    seoDesc: 'Six working markets in Al-Ahsa: two farmers’ markets, a seasonal dates market, the central vegetable market, the Wednesday souq and the haraj, with map links.',
    eyebrow: 'From farm to basket',
    lead: 'Markets where growers sell the oasis harvest, and the daily and popular souqs Al-Ahsa’s people shop at. Six markets confirmed as running, each with its Google Maps location.',
    listH: 'The markets in this guide',
    hoursNote: 'Hours and ratings come from Google Maps and may change, so check them before you go.',
    kinds: { farmers: 'Farmers’ market', seasonal: 'Daily & seasonal', wholesale: 'Wholesale & retail', souq: 'Popular souq', haraj: 'Haraj' } as Record<MarketKind, string>,
    hoursSum: 'Opening hours',
    openMaps: 'Location on Google Maps',
    newWindow: '(opens in a new window)',
    ratingLabel: 'Rating on Google Maps',
    closedPerm: 'Permanently closed, according to Google Maps',
    closedTemp: 'Temporarily closed, according to Google Maps',
    fetched: (d: string) => `Google data updated ${d}.`,
    tipsH: 'Before you go',
    tips: [
      ['Start early', 'At the morning markets, arriving early gives you a calmer time to choose.'],
      ['Ask about the season', 'Fresh dates, dried lime and leafy greens are not equally available all year, so ask what came in today and where it was grown.'],
      ['Bring a bag', 'A reusable bag and a cool box for delicate produce make the round easier.'],
      ['Check the location', 'Some markets have moved from the street into organised grounds, so check the market’s name and pin on Google Maps.'],
    ] as [string, string][],
    faqH: 'Frequently asked questions',
    faqs: [
      { q: 'Why are the Thursday and Saturday popular markets not listed?',
        a: 'Because their days are not fixed at the moment: in November 2026 the Al-Ahsa municipality spokesman said there is currently no fixed schedule for the Thursday, Friday and Saturday markets in the region’s towns, and we do not list a market whose day is unknown.',
        linkText: 'Al-Watan report (Arabic)', linkHref: WATAN, external: true },
      { q: 'Where are Qaisariyah Souq and the other heritage souqs?',
        a: 'Heritage souqs such as Qaisariyah Souq and the Craftsmen’s Souq are on the Souqs, Parks and Farms page.',
        linkText: 'Souqs, Parks and Farms →', linkHref: '/en/souqs-parks-farms/#cat-market' },
    ],
    methodH: 'About this page',
    methodP: 'We checked each market in November 2026 on Google Maps and in municipal news, and kept only those confirmed as running. We list no fixed hours or prices, and the order of the cards does not rank the markets.',
  },
  // @fr-apply:begin markets-page
  // French: generated by fr-translation/output/phase-3/apply-data.mjs from data-markets-tools/fr.rev.json
  fr: {
    "seoTitle": "Marchés de producteurs à Al-Ahsa : dattes, légumes et haraj",
    "seoDesc": "Six marchés en activité à Al-Ahsa : deux de producteurs (Ain Al-Luwaimi, Umm Sab’ah), ceux des dattes de saison et des légumes, le souk du mercredi et le haraj.",
    "eyebrow": "De la ferme au panier",
    "lead": "Des marchés où les producteurs vendent la récolte de l’oasis, et des marchés quotidiens et populaires que fréquentent les habitants d’Al-Ahsa. Six marchés dont l’activité est confirmée, avec leur emplacement sur Google Maps.",
    "listH": "Les marchés de ce guide",
    "hoursNote": "Les horaires et les notes proviennent de Google Maps et peuvent changer : vérifiez-les avant votre visite.",
    "kinds": {
      "farmers": "Marché de producteurs",
      "seasonal": "Marché quotidien et saisonnier",
      "wholesale": "Gros et détail",
      "souq": "Souk populaire",
      "haraj": "Haraj"
    },
    "hoursSum": "Horaires d’ouverture",
    "openMaps": "Emplacement sur Google Maps",
    "newWindow": "(s’ouvre dans une nouvelle fenêtre)",
    "ratingLabel": "Note sur Google Maps",
    "closedPerm": "Fermé définitivement selon Google Maps",
    "closedTemp": "Fermé temporairement selon Google Maps",
    "fetched": (d: string) => `Données Google mises à jour le ${d}.`,
    "tipsH": "Avant de partir",
    "tips": [
      [
        "Commencez par le matin",
        "Dans les marchés du matin, arriver tôt vous laisse un moment plus calme pour choisir."
      ],
      [
        "Renseignez-vous sur la saison",
        "Les dattes fraîches, le lomi et les légumes-feuilles ne se trouvent pas en même quantité toute l’année : demandez quelle est la récolte du jour et d’où elle vient."
      ],
      [
        "Préparez votre panier",
        "Un sac réutilisable et une glacière pour les achats délicats vous permettent de finir la tournée en tout confort."
      ],
      [
        "Vérifiez la destination",
        "Certains marchés ont quitté la rue pour des sites aménagés : vérifiez le nom du marché et son emplacement sur Google Maps."
      ]
    ],
    "faqH": "Questions fréquentes",
    "faqs": [
      {
        "q": "Pourquoi les souks populaires du jeudi et du samedi n’apparaissent-ils pas ?",
        "a": "Parce que leur calendrier n’est pas fixe pour le moment : en novembre 2026, le porte-parole de la municipalité d’Al-Ahsa a indiqué qu’il n’existait pas actuellement de calendrier fixe pour les souks du jeudi, du vendredi et du samedi dans les villes d’Al-Ahsa. Nous ne répertorions donc pas un souk dont le jour n’est pas connu.",
        "linkText": "L’article du journal Al-Watan",
        "linkHref": "https://www.alwatan.com.sa/article/1188731",
        "external": true
      },
      {
        "q": "Où trouver le souk Al-Qaisariyah et les souks traditionnels ?",
        "a": "Les souks traditionnels, comme le souk Al-Qaisariyah et le souk des artisans, figurent sur la page « Souks, parcs et fermes ».",
        "linkText": "Souks, parcs et fermes →",
        "linkHref": "/fr/souqs-parks-farms/#cat-market"
      }
    ],
    "methodH": "À propos de cette page",
    "methodP": "Nous avons vérifié chaque marché en novembre 2026 sur Google Maps et dans les actualités de la municipalité, et n’avons gardé que ceux dont l’activité est confirmée. Nous n’indiquons ni horaires fixes ni prix, et l’ordre des fiches n’établit aucun classement entre les marchés."
  },
  // @fr-apply:end markets-page
} as const;
