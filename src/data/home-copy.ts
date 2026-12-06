// نصوص واجهة الرئيسية «الواحة تتكشّف» لكل لغة — مصدر واحد تقرؤه مكوّنات src/components/home.
// العربية والإنجليزية منقولتان كما اعتمدهما إياد (مواصفات الإصدار 2)، وكل لغة أخرى تُضاف هنا
// من خط ترجمتها حصراً ثم تُضمّ إلى HOME_LANGS. أوصاف الأماكن ليست هنا: تأتي من مجموعاتها.
import type { Lang } from '../i18n/ui';

export const HOME_LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const;
export type HomeLang = (typeof HOME_LANGS)[number];

type Pair = readonly [string, string];

export type HomeCopy = {
  /** عنوان الصفحة ووصفها واسما الوجهة والدولة في JSON-LD — منقولة من HomeView كما مرّت بخطوطها */
  seo: { title: string; description: string; place: string; country: string };
  /** سهم الروابط بحسب اتجاه الكتابة */
  arrow: string;
  /** فاصل جملتين متتاليتين في فقرة واحدة (لا مسافة في الصينية) */
  sep: string;
  paths: { attractions: string; map: string; plan: string; myTrip: string; trails: string };
  gate: { title: string; lead: string; begin: string; skip: string };
  rail: { label: string; items: readonly Pair[] };
  water: { title: string; lead: string; springsL: string; srcLabel: string; srcGuinness: string; srcMid: string; srcUnesco: string; srcEnd: string; link: string };
  qarah: { title: string; drag: string; timeLabel: string; times: readonly string[]; link: string };
  map: { title: string; lead: string; svgLabel: string; km: string; legend: string; empty: string; more: string; link: string };
  memory: { title: string; lead: string; track: string; link: string };
  plan: {
    title: string; lead: string; link: string;
    int: { legend: string; opts: readonly Pair[] };
    dur: { legend: string; opts: readonly Pair[] };
    com: { legend: string; opts: readonly Pair[] };
    L: { wait: string; title: string; days: readonly string[]; trail: string; place: string; saved: string };
  };
  finale: { title: string; lead: string; plan: string; open: string; replay: string };
  saved: { count: string; build: string };
};

/** الترتيب الهجين (المهمة أولاً ثم الحكاية): عربي/إنجليزي فقط، وبقية اللغات على ترتيبها حتى تمرّ نصوصه بخطوطها. */
export const HYBRID_LANGS = ['ar', 'en'] as const;
export type HybridLang = (typeof HYBRID_LANGS)[number];
export const isHybrid = (lang: HomeLang): lang is HybridLang => lang === 'ar' || lang === 'en';
/** رقم الفصل بحسب فهرسه الأصلي في rail.items: المخطِّط (الفهرس 5) في صفحة «خطّط لرحلتك» لا في الرئيسية، في كل اللغات. */
const CHAPTER_NO = [1, 2, 3, 4, 5, 0, 6] as const;
/** نقاط الشريط الجانبي (فهارس rail.items): الفصول الستة التي في الرئيسية. */
export const RAIL_ORDER = [0, 1, 2, 3, 4, 6] as const;

export const HYBRID_COPY: Record<HybridLang, {
  quick: { label: string; first: Pair; arrive: Pair; trip: Pair };
  taste: { title: string; lead: string };
  /** زرّا البطل: وجهتان خارج الصفحة (فهرس المعالم والخريطة)، لا قفزتان داخلها */
  gate: { explore: string; plan: string };
}> = {
  ar: {
    quick: {
      label: 'مداخل سريعة',
      first: ['أول زيارة؟', 'جدول 48 ساعة جاهز'],
      arrive: ['كيف تصل؟', 'دليل الوصول إلى الأحساء'],
      trip: ['رحلتي', 'معالمك المحفوظة'],
    },
    taste: { title: 'تذوّق وأقم', lead: 'المطبخ الأحسائي ومطاعمه ومقاهيه، وأماكن الإقامة، وما يُقام من فعاليات.' },
    gate: { explore: 'اكتشف معالم الأحساء', plan: 'خطّط رحلتك' },
  },
  en: {
    quick: {
      label: 'Quick links',
      first: ['First visit?', 'Your 48-hour itinerary'],
      arrive: ['Getting there', 'How to reach Al-Ahsa'],
      trip: ['My trip', 'Your saved places'],
    },
    taste: { title: 'Taste and stay', lead: 'Al-Ahsa’s cuisine, restaurants and cafés, places to stay, and what’s on.' },
    gate: { explore: 'Explore the attractions', plan: 'Plan your trip' },
  },
};

export const HOME_COPY: Record<HomeLang, HomeCopy> = {
  ar: {
    seo: {
      title: 'السياحة في الأحساء: دليلك الشامل لأكبر واحة في العالم | زوروا الأحساء',
      description: 'دليل السياحة في الأحساء: جبل القارة وقصر إبراهيم وسوق القيصرية والعقير، مع خرائط ومسارات وفعاليات ومطاعم؛ واحة مسجلة في تراث اليونسكو العالمي.',
      place: 'الأحساء',
      country: 'المملكة العربية السعودية',
    },
    arrow: '←',
    sep: ' ',
    paths: { attractions: '/معالم/', map: '/خريطة/', plan: '/خطط/', myTrip: '/رحلتي/', trails: '/trails/' },
    gate: {
      title: 'الأحساء: أكبر واحةٍ في العالم تتكشّف لك، فصلاً بعد فصل',
      // الموضع في أول البطل (2026-10-20): القارئ الأعمى الصيني لم يعرف أين الأحساء حتى الفصل الرابع
      // definition first (quotable): place, main cities, the two distinctions — facts from oasis-facts.ts and llms.txt key facts.
      // Length capped by the previous hero: 5 lines at 375 px, 2 lines at 1280 px — shorten the text rather than grow the hero.
      lead: 'الأحساء (بالإنجليزية: Al-Ahsa) محافظة بالمنطقة الشرقية من المملكة العربية السعودية تضم الهفوف والمبرز، وواحتها أكبر واحة في العالم بحسب غينيس وتراث عالمي لليونسكو منذ 2018.',
      begin: 'ابدأ الحكاية',
      skip: 'انتقل إلى التخطيط',
    },
    rail: {
      label: 'فصول الصفحة',
      items: [['ch-gate', 'البوابة'], ['ch-water', 'الماء تحت الرمل'], ['ch-qarah', 'جبل القارة'], ['ch-map', 'الخريطة الحيّة'], ['ch-memory', 'ذاكرة الطين والسوق'], ['ch-plan', 'خطّط رحلتك'], ['ch-finale', 'الختام']],
    },
    water: {
      title: 'الماء تحت الرمل',
      lead: 'خزانٌ جوفيٌّ هائل يغذّي الواحة، فتخضرّ في قلب الصحراء.',
      springsL: 'عيناً ارتوازية تروي الواحة',
      srcLabel: 'المصادر: ',
      srcGuinness: 'موسوعة غينيس للأرقام القياسية، سجل «أكبر واحة»',
      srcMid: ' (النخيل والعيون)؛ وإحصاءات وزارة البيئة والمياه والزراعة (النخيل)؛ و',
      srcUnesco: 'قائمة التراث العالمي لليونسكو',
      srcEnd: ' (2018).',
      link: 'اكتشف معالم الطبيعة',
    },
    qarah: {
      title: 'جبل القارة: حرّك اليوم بيدك',
      drag: 'اسحب الشريط من الفجر إلى الغروب.',
      timeLabel: 'وقت اليوم',
      times: ['الفجر', 'الضحى', 'الأصيل', 'الغروب'],
      link: 'صفحة جبل القارة',
    },
    map: {
      title: 'اختر وجهتك',
      lead: 'المعالم في مواضعها الحقيقية. اضغط على معلمٍ لتراه، واحفظه لرحلتك.',
      svgLabel: 'خريطة الأحساء التفاعلية بمواضع المعالم',
      km: '10 كم',
      legend: 'معالم الخريطة',
      empty: 'اختر معلماً من الخريطة لترى صورته ووصفه.',
      more: 'صفحة المعلم',
      link: 'الخريطة الكاملة',
    },
    memory: {
      title: 'ذاكرة الطين والسوق',
      lead: 'حصونٌ من طين، ومساجد من أوائل الإسلام، وأسواقٌ تعاقبت عليها الأجيال.',
      track: 'معالم التراث، تمرير أفقي',
      link: 'المعالم التراثية',
    },
    plan: {
      title: 'خطّط رحلتك في ثلاثة أسئلة',
      lead: 'أجب، فيظهر مسارك فوراً، ويدخل فيه ما حفظته من الخريطة.',
      link: 'دليل التخطيط الكامل',
      int: { legend: 'ما الذي يشدّك؟', opts: [['heritage', 'التراث والتاريخ'], ['nature', 'الطبيعة والماء'], ['markets', 'الأسواق والحِرف']] },
      dur: { legend: 'كم يوماً معك؟', opts: [['1', 'يوم'], ['2', 'يومان'], ['3', 'ثلاثة أيام']] },
      com: { legend: 'مع من تسافر؟', opts: [['family', 'العائلة'], ['friends', 'الأصدقاء'], ['solo', 'وحدي']] },
      L: { wait: 'أجب عن الأسئلة الثلاثة ليظهر مسارك هنا.', title: 'مسارك', days: ['اليوم الأول', 'اليوم الثاني', 'اليوم الثالث'], trail: 'مسار', place: 'معلم', saved: 'من محفوظاتك' },
    },
    finale: {
      title: 'الواحة بانتظارك',
      lead: 'من رمال الأصفر إلى ظلال النخيل، رحلتك تبدأ من هنا.',
      plan: 'خطّط زيارتك',
      open: 'افتح رحلتي',
      replay: 'أعِد الحكاية',
    },
    saved: { count: 'معالمي:', build: 'ابنِ رحلتي منها' },
  },
  en: {
    seo: {
      title: 'Al-Ahsa Travel Guide: Things to Do, World’s Largest Oasis — Visit Al-Ahsa',
      description: 'Things to do in Al-Ahsa: sights from Jabal Al-Qarah to Qaisariyah Souq, with maps, events and itineraries across the Al-Ahsa Oasis UNESCO World Heritage Site.',
      place: 'Al-Ahsa',
      country: 'Saudi Arabia',
    },
    arrow: '→',
    sep: ' ',
    paths: { attractions: '/en/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/en/trails/' },
    gate: {
      title: 'Al-Ahsa: The world’s largest oasis, unfolding chapter by chapter',
      // no Arabic script here: it made /en/ request the Arabic font faces.
      // Length capped by the previous hero: 7 lines at 375 px, 3 lines at 1280 px.
      lead: 'Al-Ahsa, a governorate in Saudi Arabia’s Eastern Province, includes the cities of Hofuf and Al-Mubarraz. Its oasis, the world’s largest per Guinness World Records, has been a UNESCO World Heritage Site since 2018.',
      begin: 'Begin the story',
      skip: 'Skip to planning',
    },
    rail: {
      label: 'Page chapters',
      items: [['ch-gate', 'The Gate'], ['ch-water', 'Water beneath the sand'], ['ch-qarah', 'Jabal Al-Qarah'], ['ch-map', 'The living map'], ['ch-memory', 'Memory of clay and souq'], ['ch-plan', 'Plan your trip'], ['ch-finale', 'Finale']],
    },
    water: {
      title: 'Water beneath the sand',
      lead: 'A vast underground aquifer feeds the oasis, keeping it green in the heart of the desert.',
      springsL: 'artesian springs water the oasis',
      srcLabel: 'Sources: ',
      srcGuinness: 'Guinness World Records, “Largest oasis”',
      srcMid: ' (palms and springs); Ministry of Environment, Water and Agriculture statistics (palms); ',
      srcUnesco: 'UNESCO World Heritage List',
      srcEnd: ' (2018).',
      link: 'Explore nature sites',
    },
    qarah: {
      title: 'Jabal Al-Qarah from dawn to sunset',
      drag: 'Drag the slider from dawn to sunset.',
      timeLabel: 'Time of day',
      times: ['Dawn', 'Mid-morning', 'Late afternoon', 'Sunset'],
      link: 'Jabal Al-Qarah page',
    },
    map: {
      title: 'Choose your destination',
      lead: 'Each landmark is shown at its real location. Select one to see its details or save it for your trip.',
      svgLabel: 'Interactive map of Al-Ahsa with landmark locations',
      km: '10 km',
      legend: 'Map landmarks',
      empty: 'Pick a landmark on the map to see its photo and description.',
      more: 'Landmark page',
      link: 'Full map',
    },
    memory: {
      title: 'Memory of clay and souq',
      lead: 'Clay fortresses, some of Islam’s earliest mosques, and souqs passed down through generations.',
      track: 'Heritage landmarks, scroll sideways',
      link: 'Heritage sites',
    },
    plan: {
      title: 'Plan your trip in three questions',
      lead: 'Answer, and your route appears at once, with the places you saved from the map.',
      link: 'Full trip-planning guide',
      int: { legend: 'What draws you?', opts: [['heritage', 'Heritage & history'], ['nature', 'Nature & water'], ['markets', 'Souqs & crafts']] },
      dur: { legend: 'How many days do you have?', opts: [['1', 'One day'], ['2', 'Two days'], ['3', 'Three days']] },
      com: { legend: 'Who are you travelling with?', opts: [['family', 'Family'], ['friends', 'Friends'], ['solo', 'On my own']] },
      L: { wait: 'Answer the three questions to see your route here.', title: 'Your route', days: ['Day one', 'Day two', 'Day three'], trail: 'Trail', place: 'Landmark', saved: 'From your saved places' },
    },
    finale: {
      title: 'The oasis awaits',
      lead: 'From the sands of Al-Asfar to the shade of the palms, your journey starts here.',
      plan: 'Plan your visit',
      open: 'Open my trip',
      replay: 'Replay the story',
    },
    saved: { count: 'My places:', build: 'Plan a trip with my saved places' },
  },
  // الصينية من خط zh-translation-pipeline (دفعة zh-home-1، 2026-10-20)؛ seo منقول من HomeView (misc.seo.*، 2026-08-29)
  zh: {
    seo: {
      title: '哈萨旅游指南——全球最大的绿洲',
      description: '沙特阿拉伯哈萨旅游指南：卡拉山、易卜拉欣宫、凯撒利亚集市、乌盖尔（Al-Uqair）。在这片列入联合国教科文组织世界遗产名录的绿洲，查看地图与行程，了解活动与美食。',
      place: '哈萨',
      country: '沙特阿拉伯',
    },
    arrow: '→',
    sep: '',
    paths: { attractions: '/zh/attractions/', map: '/zh/map/', plan: '/zh/plan-your-trip/', myTrip: '/zh/plan/', trails: '/zh/trails/' },
    gate: {
      title: '全球最大的绿洲，在您眼前一章章展开',
      lead: '在沙特阿拉伯东部省，沙下藏水，山中洞穴密布，集市世代相传。向下滑动，开启这段故事。',
      begin: '开启故事',
      skip: '直接前往行程规划',
    },
    rail: {
      label: '页面章节',
      items: [['ch-gate', '入口'], ['ch-water', '沙下之水'], ['ch-qarah', '卡拉山'], ['ch-map', '互动地图'], ['ch-memory', '泥土与集市的记忆'], ['ch-plan', '行程规划'], ['ch-finale', '尾声']],
    },
    water: {
      title: '沙下之水',
      lead: '一片巨大的地下含水层滋养着绿洲，让它在大漠腹地保持葱绿。',
      springsL: '处自流泉，灌溉着这片绿洲',
      srcLabel: '资料来源：',
      srcGuinness: '吉尼斯世界纪录“最大的绿洲”',
      srcMid: '（椰枣树与泉眼）；沙特环境水务与农业部统计数据（椰枣树）；',
      srcUnesco: '联合国教科文组织《世界遗产名录》',
      srcEnd: '（2018）。',
      link: '探索自然风光',
    },
    qarah: {
      title: '卡拉山：亲手拨转一天的时光',
      drag: '拖动滑块，从黎明到日落。',
      timeLabel: '一天中的时段',
      times: ['黎明', '上午', '下午', '日落'],
      link: '卡拉山页面',
    },
    map: {
      title: '选择您的目的地',
      lead: '每个景点都标在真实位置上。点击即可查看，还能把它收进“我的收藏”。',
      svgLabel: '哈萨景点互动地图',
      km: '10 公里',
      legend: '地图上的景点',
      empty: '在地图上选一处景点，即可查看它的照片与介绍。',
      more: '景点页面',
      link: '查看完整地图',
    },
    memory: {
      title: '泥土与集市的记忆',
      lead: '泥筑的城堡、伊斯兰教早期兴建的清真寺，还有世代相传的传统集市。',
      track: '历史古迹列表，可左右滑动',
      link: '浏览历史古迹',
    },
    plan: {
      title: '行程规划，只需三个问题',
      lead: '答完问题，路线随即出现，您在地图上收藏的景点也会一并排入。',
      link: '完整行程规划指南',
      int: { legend: '什么最吸引您？', opts: [['heritage', '古迹与历史'], ['nature', '自然与水'], ['markets', '集市与手工艺']] },
      dur: { legend: '您有几天时间？', opts: [['1', '一天'], ['2', '两天'], ['3', '三天']] },
      com: { legend: '您和谁同行？', opts: [['family', '家人'], ['friends', '朋友'], ['solo', '独自出行']] },
      L: { wait: '回答这三个问题，您的路线将显示在这里。', title: '您的路线', days: ['第 1 天', '第 2 天', '第 3 天'], trail: '路线', place: '景点', saved: '来自我的收藏' },
    },
    finale: {
      title: '绿洲静候您的到来',
      lead: '从阿斯法湖畔的黄沙，到椰枣林的绿荫，您的旅程由此开始。',
      plan: '行程规划',
      open: '打开我的收藏',
      replay: '从头再读',
    },
    saved: { count: '我的收藏：', build: '用收藏的景点规划行程' },
  },
  // seo منقول من HomeView (دفعة الواجهة الألمانية) — نصوص الفصول من خط de-translation-pipeline (دفعة de-home-1)
  de: {
    seo: {
      title: 'Al-Ahsa-Reiseführer – die größte Oase der Welt',
      description: 'Ihr Al-Ahsa-Reiseführer: Jabal al-Qarah, Qasr Ibrahim, Qaisariyah-Souk und Al-Uqair – Karten, Routen, Veranstaltungen und Restaurants im UNESCO-Welterbe.',
      place: 'Al-Ahsa',
      country: 'Saudi-Arabien',
    },
    arrow: '→',
    sep: ' ',
    paths: { attractions: '/de/attractions/', map: '/de/map/', plan: '/de/plan-your-trip/', myTrip: '/de/plan/', trails: '/de/trails/' },
    gate: {
      title: 'Al-Ahsa: die größte Oase der Welt, Kapitel für Kapitel',
      lead: 'Al-Ahsa (auch: Al-Hasa) ist ein Gouvernorat in der Ostprovinz Saudi-Arabiens mit Hofuf und Al-Mubarraz. Seine Oase ist die größte der Welt und seit 2018 UNESCO-Welterbe.',
      begin: 'Die Geschichte beginnen',
      skip: 'Zur Planung springen',
    },
    rail: {
      label: 'Kapitel dieser Seite',
      items: [['ch-gate', 'Das Tor'], ['ch-water', 'Wasser unter dem Sand'], ['ch-qarah', 'Jabal al-Qarah'], ['ch-map', 'Die interaktive Karte'], ['ch-memory', 'Was Lehm und Souk bewahren'], ['ch-plan', 'Reise planen'], ['ch-finale', 'Ausklang']],
    },
    water: {
      title: 'Wasser unter dem Sand',
      lead: 'Ein gewaltiges Grundwasservorkommen speist die Oase und lässt sie mitten in der Wüste ergrünen.',
      springsL: 'artesische Quellen bewässern die Oase',
      srcLabel: 'Quellen: ',
      srcGuinness: 'Guinness World Records, Eintrag „Largest oasis“',
      srcMid: ' (Palmen und Quellen); Statistiken des Ministeriums für Umwelt, Wasser und Landwirtschaft (Palmen); ',
      srcUnesco: 'UNESCO-Welterbeliste',
      srcEnd: ' (2018).',
      link: 'Natur entdecken',
    },
    qarah: {
      title: 'Jabal al-Qarah: Der Tag liegt in Ihrer Hand',
      drag: 'Ziehen Sie den Regler vom Morgengrauen bis zum Sonnenuntergang.',
      timeLabel: 'Tageszeit',
      times: ['Morgengrauen', 'Vormittag', 'Spätnachmittag', 'Sonnenuntergang'],
      link: 'Mehr über den Jabal al-Qarah',
    },
    map: {
      title: 'Wählen Sie Ihr Reiseziel',
      lead: 'Die Sehenswürdigkeiten sind dort eingezeichnet, wo sie tatsächlich liegen. Öffnen Sie eine, um mehr zu sehen, und setzen Sie sie auf Ihre Merkliste.',
      svgLabel: 'Interaktive Karte von Al-Ahsa mit den Standorten der Sehenswürdigkeiten',
      km: '10 km',
      legend: 'Sehenswürdigkeiten auf der Karte',
      empty: 'Wählen Sie auf der Karte eine Sehenswürdigkeit, um Foto und Beschreibung zu sehen.',
      more: 'Zur Sehenswürdigkeit',
      link: 'Zur vollständigen Karte',
    },
    memory: {
      title: 'Was Lehm und Souk bewahren',
      lead: 'Festungen aus Lehm, einige der frühesten Moscheen des Islams und Souks, in denen seit Generationen gehandelt wird.',
      track: 'Historische Stätten – seitlich scrollen',
      link: 'Zu den historischen Stätten',
    },
    plan: {
      title: 'Ihre Reise planen – in drei Fragen',
      lead: 'Antworten Sie, und Ihre Route erscheint sofort – was Sie auf der Karte gemerkt haben, fließt mit ein.',
      link: 'Ausführlicher Ratgeber zur Reiseplanung',
      int: { legend: 'Was zieht Sie an?', opts: [['heritage', 'Kulturerbe und Geschichte'], ['nature', 'Natur und Wasser'], ['markets', 'Souks und Handwerk']] },
      dur: { legend: 'Wie viele Tage haben Sie?', opts: [['1', 'Ein Tag'], ['2', 'Zwei Tage'], ['3', 'Drei Tage']] },
      com: { legend: 'Mit wem reisen Sie?', opts: [['family', 'Familie'], ['friends', 'Freunde'], ['solo', 'Allein']] },
      L: { wait: 'Beantworten Sie die drei Fragen, dann erscheint hier Ihre Route.', title: 'Ihre Route', days: ['Tag 1', 'Tag 2', 'Tag 3'], trail: 'Route', place: 'Sehenswürdigkeit', saved: 'Aus Ihrer Merkliste' },
    },
    finale: {
      title: 'Die Oase erwartet Sie',
      lead: 'Vom Sand am Al-Asfar-See bis in den Schatten der Palmen – hier beginnt Ihre Reise.',
      plan: 'Reise planen',
      open: 'Meine Merkliste öffnen',
      replay: 'Zurück zum Anfang',
    },
    saved: { count: 'Meine Merkliste:', build: 'Reise daraus planen' },
  },
  // seo منقول من HomeView (دفعة الواجهة الروسية) — نصوص الفصول من خط ru-translation-pipeline (دفعة ru-home-1)
  ru: {
    seo: {
      title: 'Аль-Ахса — путеводитель по крупнейшему оазису в мире',
      description: 'Путеводитель по Аль-Ахсе, оазису из списка ЮНЕСКО: Джабаль-эль-Кара, Каср-Ибрахим, рынок Эль-Кайсария и Эль-Укайр — карты, маршруты, события и рестораны.',
      place: 'Аль-Ахса',
      country: 'Саудовская Аравия',
    },
    arrow: '→',
    sep: ' ',
    paths: { attractions: '/ru/attractions/', map: '/ru/map/', plan: '/ru/plan-your-trip/', myTrip: '/ru/plan/', trails: '/ru/trails/' },
    gate: {
      title: 'Аль-Ахса: крупнейший оазис в мире раскрывается глава за главой',
      lead: 'Аль-Ахса (или Эль-Хаса) — округ Восточной провинции Саудовской Аравии с городами Эль-Хуфуф и Эль-Мубарраз. Ее оазис — крупнейший в мире и с 2018 года в Списке ЮНЕСКО.',
      begin: 'Начать историю',
      skip: 'Сразу к планированию',
    },
    rail: {
      label: 'Главы страницы',
      items: [['ch-gate', 'Врата'], ['ch-water', 'Вода под песком'], ['ch-qarah', 'Джабаль-эль-Кара'], ['ch-map', 'Интерактивная карта'], ['ch-memory', 'Память глины и рынков'], ['ch-plan', 'План поездки'], ['ch-finale', 'Эпилог']],
    },
    water: {
      title: 'Вода под песком',
      lead: 'Огромные запасы подземной воды питают оазис — и он зеленеет в самом сердце пустыни.',
      springsL: 'артезианских источников орошают оазис',
      srcLabel: 'Источники: ',
      srcGuinness: 'Книга рекордов Гиннесса, запись «Крупнейший оазис»',
      srcMid: ' (пальмы и источники); статистика Министерства окружающей среды, водных ресурсов и сельского хозяйства (пальмы); ',
      srcUnesco: 'Список всемирного наследия ЮНЕСКО',
      srcEnd: ' (2018 г.).',
      link: 'Природные достопримечательности',
    },
    qarah: {
      title: 'Джабаль-эль-Кара: день в ваших руках',
      drag: 'Передвиньте ползунок от рассвета до заката.',
      timeLabel: 'Время суток',
      times: ['Рассвет', 'Утро', 'После полудня', 'Закат'],
      link: 'Джабаль-эль-Кара — подробнее',
    },
    map: {
      title: 'Выберите, куда отправиться',
      lead: 'Достопримечательности отмечены там, где они находятся на самом деле. Нажмите на любую, чтобы увидеть её, и добавьте в сохранённые места.',
      svgLabel: 'Интерактивная карта Аль-Ахсы с отмеченными достопримечательностями',
      km: '10 км',
      legend: 'Достопримечательности на карте',
      empty: 'Выберите достопримечательность на карте, чтобы увидеть её фото и описание.',
      more: 'Страница достопримечательности',
      link: 'Полная карта',
    },
    memory: {
      title: 'Память глины и рынков',
      lead: 'Глиняные крепости, одни из первых мечетей в истории ислама и рынки, видевшие смену многих поколений.',
      track: 'Памятники наследия, горизонтальная прокрутка',
      link: 'Исторические достопримечательности',
    },
    plan: {
      title: 'План поездки за три вопроса',
      lead: 'Ответьте — и маршрут сразу появится, а в него войдут места, которые вы сохранили на карте.',
      link: 'Полное руководство по планированию поездки',
      int: { legend: 'Что вас привлекает?', opts: [['heritage', 'Наследие и история'], ['nature', 'Природа и вода'], ['markets', 'Рынки и ремёсла']] },
      dur: { legend: 'Сколько у вас дней?', opts: [['1', 'Один день'], ['2', 'Два дня'], ['3', 'Три дня']] },
      com: { legend: 'С кем вы путешествуете?', opts: [['family', 'С семьёй'], ['friends', 'С друзьями'], ['solo', 'В одиночку']] },
      L: { wait: 'Ответьте на три вопроса, и здесь появится ваш маршрут.', title: 'Ваш маршрут', days: ['День 1', 'День 2', 'День 3'], trail: 'Маршрут', place: 'Достопримечательность', saved: 'Из сохранённых мест' },
    },
    finale: {
      title: 'Оазис ждёт вас',
      lead: 'От песков у озера Эль-Асфар до тени пальм — ваше путешествие начинается здесь.',
      plan: 'Спланировать поездку',
      open: 'Открыть сохранённые места',
      replay: 'Начать историю заново',
    },
    saved: { count: 'Сохранённые места:', build: 'Составить маршрут из них' },
  },
  // seo منقول من HomeView (دفعة الواجهة الأوردية b12-ui) — نصوص الفصول من خط ur-translation-pipeline (دفعة ur-home-1)
  ur: {
    seo: {
      title: 'الاحساء: دنیا کے سب سے بڑے نخلستان کا سیاحتی رہنما',
      description: 'الاحساء کا سیاحتی رہنما: جبل القارہ، قصر ابراہیم، سوق القیصریہ اور العقیر۔ یونیسکو کے عالمی ورثے میں شامل اس نخلستان کے نقشے، سیر کے راستے، تقریبات اور کھانا پینا۔',
      place: 'الاحساء',
      country: 'سعودی عرب',
    },
    arrow: '←',
    sep: ' ',
    paths: { attractions: '/ur/attractions/', map: '/ur/map/', plan: '/ur/plan-your-trip/', myTrip: '/en/plan/', trails: '/ur/trails/' },
    gate: {
      title: 'دنیا کا سب سے بڑا نخلستان، جو باب بہ باب آپ کے سامنے کھلتا ہے',
      lead: 'سعودی عرب کے مشرقی صوبے میں: ریت کے نیچے پانی، غاروں سے بھرا ایک پہاڑ اور نسلوں سے چلے آ رہے بازار۔ داستان شروع کرنے کے لیے صفحہ نیچے سرکائیں۔',
      begin: 'داستان شروع کریں',
      skip: 'سفر کی منصوبہ بندی پر سیدھے جائیں',
    },
    rail: {
      label: 'صفحے کے ابواب',
      items: [['ch-gate', 'دروازہ'], ['ch-water', 'ریت کے نیچے پانی'], ['ch-qarah', 'جبل القارہ'], ['ch-map', 'نقشہ'], ['ch-memory', 'مٹی اور بازار کی یادیں'], ['ch-plan', 'سفر کا منصوبہ بنائیں'], ['ch-finale', 'اختتام']],
    },
    water: {
      title: 'ریت کے نیچے پانی',
      lead: 'زیر زمین پانی کا وسیع ذخیرہ نخلستان کی پرورش کرتا ہے اور صحرا کے بیچوں بیچ اسے سرسبز رکھتا ہے۔',
      springsL: 'زمین سے پھوٹتے چشمے نخلستان کو سیراب کرتے ہیں',
      srcLabel: 'ماخذ: ',
      srcGuinness: 'گنیز ورلڈ ریکارڈز کا اندراج “سب سے بڑا نخلستان”',
      srcMid: ' (کھجور کے درخت اور چشمے)، نیز ماحولیات، پانی اور زراعت کی وزارت کے اعداد و شمار (کھجور کے درخت) اور ',
      srcUnesco: 'یونیسکو کی عالمی ورثے کی فہرست',
      srcEnd: ' (2018)۔',
      link: 'قدرتی مقامات دیکھیں',
    },
    qarah: {
      title: 'جبل القارہ: دن کا وقت اپنے ہاتھ سے بدلیں',
      drag: 'تصویر پر لگی پٹی کو فجر سے غروب آفتاب تک سرکائیں۔',
      timeLabel: 'دن کا وقت',
      times: ['فجر', 'چاشت', 'ڈھلتی سہ پہر', 'غروب آفتاب'],
      link: 'جبل القارہ کا صفحہ',
    },
    map: {
      title: 'اپنی منزل چنیں',
      lead: 'نقشے پر سیاحتی مقامات اپنی اصل جگہوں پر دکھائے گئے ہیں۔ کسی مقام کو کھول کر اسے دیکھیں اور اپنے سفر کے لیے محفوظ کریں۔',
      svgLabel: 'الاحساء کا تعاملی نقشہ، سیاحتی مقامات کی نشاندہی کے ساتھ',
      km: '10 کلومیٹر',
      legend: 'نقشے کے سیاحتی مقامات',
      empty: 'نقشے پر کوئی مقام چنیں تو اس کی تصویر اور تعارف سامنے آ جائے گا۔',
      more: 'سیاحتی مقام کا صفحہ دیکھیں',
      link: 'پورا نقشہ',
    },
    memory: {
      title: 'مٹی اور بازار کی یادیں',
      lead: 'مٹی کے قلعے، اسلام کی اولین مساجد میں سے چند، اور نسلوں سے چلے آ رہے بازار۔',
      track: 'تاریخی مقامات، دائیں بائیں سرکائیں',
      link: 'تاریخی مقامات',
    },
    plan: {
      title: 'تین سوالوں میں سفر کا منصوبہ بنائیں',
      lead: 'جواب دیں اور آپ کا سفری منصوبہ فوراً سامنے آ جائے گا۔ اس میں وہ مقامات بھی شامل ہوں گے جو آپ نے نقشے سے محفوظ کیے ہیں۔',
      link: 'سفر کی منصوبہ بندی کی مکمل رہنمائی',
      int: { legend: 'آپ کی دلچسپی کس میں ہے؟', opts: [['heritage', 'ورثہ اور تاریخ'], ['nature', 'فطرت اور پانی'], ['markets', 'بازار اور دستکاری']] },
      dur: { legend: 'آپ کے پاس کتنے دن ہیں؟', opts: [['1', 'ایک دن'], ['2', 'دو دن'], ['3', 'تین دن']] },
      com: { legend: 'آپ کس کے ساتھ سفر کر رہے ہیں؟', opts: [['family', 'خاندان'], ['friends', 'دوست'], ['solo', 'اکیلے']] },
      L: { wait: 'اپنا سفری منصوبہ یہاں دیکھنے کے لیے تینوں سوالوں کے جواب دیں۔', title: 'آپ کا سفری منصوبہ', days: ['دن 1', 'دن 2', 'دن 3'], trail: 'سیر کا راستہ', place: 'سیاحتی مقام', saved: 'آپ کے محفوظ کردہ مقامات سے' },
    },
    finale: {
      title: 'نخلستان آپ کا منتظر ہے',
      lead: 'جھیل الاصفر کے آس پاس کی ریت سے کھجور کے درختوں کی چھاؤں تک، آپ کا سفر یہیں سے شروع ہوتا ہے۔',
      plan: 'سفر کا منصوبہ بنائیں',
      open: 'میرے محفوظ کردہ مقامات کھولیں',
      replay: 'داستان دوبارہ شروع کریں',
    },
    saved: { count: 'میرے محفوظ کردہ مقامات:', build: 'ان سے اپنا سفر ترتیب دیں' },
  },
  // التركية من خط tr-translation-pipeline (دفعة tr-home-1): seo من الدفعة نفسها (لا HomeView تركية)؛ الخريطة والتخطيط و«رحلتي» غير مبنية بالتركية فمساراتها إلى الإنجليزية (نمط builtLang)
  tr: {
    seo: {
      title: 'El-Ahsa gezi rehberi: dünyanın en büyük vahasında yapılacaklar — Visit Al-Ahsa',
      description: 'El-Ahsa\'da yapılacaklar: Cebel el-Kare\'den El-Kaysariye Çarşısı\'na gezilecek yerler. UNESCO Dünya Mirası Listesi\'ndeki El-Ahsa Vahası için haritalar, etkinlikler ve gezi planları.',
      place: 'El-Ahsa',
      country: 'Suudi Arabistan',
    },
    arrow: '→',
    sep: ' ',
    paths: { attractions: '/tr/attractions/', map: '/tr/map/', plan: '/tr/plan-your-trip/', myTrip: '/tr/plan/', trails: '/tr/trails/' },
    gate: {
      title: 'El-Ahsa: Dünyanın en büyük vahasını bölüm bölüm keşfedin',
      lead: 'Suudi Arabistan\'ın Doğu Bölgesi\'nde: kumun altında su, mağaralarla dolu bir dağ ve nesillerdir süregelen çarşılar. El-Ahsa\'da gezilecek yerler ve yapılacaklar için rehberiniz burada. Başlamak için sayfayı kaydırın.',
      begin: 'Hikâyeye başlayın',
      skip: 'Planlamaya geçin',
    },
    rail: {
      label: 'Sayfanın bölümleri',
      items: [['ch-gate', 'Giriş'], ['ch-water', 'Kumun altındaki su'], ['ch-qarah', 'Cebel el-Kare'], ['ch-map', 'Etkileşimli harita'], ['ch-memory', 'Toprağın ve çarşının hafızası'], ['ch-plan', 'Gezinizi planlayın'], ['ch-finale', 'Kapanış']],
    },
    water: {
      title: 'Kumun altındaki su',
      lead: 'Geniş bir yeraltı su katmanı vahayı besler ve çölün ortasında yemyeşil tutar.',
      springsL: 'artezyen kaynağı vahayı sular',
      srcLabel: 'Kaynaklar: ',
      srcGuinness: 'Guinness Dünya Rekorları, “En büyük vaha”',
      srcMid: ' (hurma ağaçları ve pınarlar); Suudi Arabistan\'ın Çevre, Su ve Tarım Bakanlığı istatistikleri (hurma ağaçları); ',
      srcUnesco: 'UNESCO Dünya Mirası Listesi',
      srcEnd: ' (2018).',
      link: 'Doğada gezilecek yerleri keşfedin',
    },
    qarah: {
      title: 'Cebel el-Kare: Günün saatini siz seçin',
      drag: 'Kaydırıcıyı şafaktan gün batımına sürükleyin.',
      timeLabel: 'Günün saati',
      times: ['Şafak', 'Sabah', 'Öğleden sonra', 'Gün batımı'],
      link: 'Cebel el-Kare sayfası',
    },
    map: {
      title: 'Gideceğiniz yeri seçin',
      lead: 'Gezilecek yerler haritada gerçek konumlarında gösterilir. Birini açıp inceleyin ve geziniz için kaydedin.',
      svgLabel: 'El-Ahsa\'daki gezilecek yerlerin konumlarını gösteren etkileşimli harita',
      km: '10 km',
      legend: 'Haritadaki gezilecek yerler',
      empty: 'Fotoğrafını ve tanıtımını görmek için haritadan bir yer seçin.',
      more: 'Gezilecek yer sayfası',
      link: 'Haritanın tamamı',
    },
    memory: {
      title: 'Toprağın ve çarşının hafızası',
      lead: 'Toprak kaleler, İslam tarihinin ilk camilerinden bazıları ve nesillerdir süregelen çarşılar.',
      track: 'Tarihî yerler, yana kaydırın',
      link: 'Tarihî yerler',
    },
    plan: {
      title: 'Gezinizi üç soruda planlayın',
      lead: 'Soruları yanıtlayın; rotanız hemen belirir. Haritadan kaydettiğiniz yerler de rotaya eklenir.',
      link: 'Kapsamlı gezi planlama rehberi',
      int: { legend: 'Sizi ne çekiyor?', opts: [['heritage', 'Miras ve tarih'], ['nature', 'Doğa ve su'], ['markets', 'Çarşılar ve el sanatları']] },
      dur: { legend: 'Kaç gününüz var?', opts: [['1', 'Bir gün'], ['2', 'İki gün'], ['3', 'Üç gün']] },
      com: { legend: 'Kiminle seyahat ediyorsunuz?', opts: [['family', 'Ailemle'], ['friends', 'Arkadaşlarımla'], ['solo', 'Tek başıma']] },
      L: { wait: 'Rotanızı burada görmek için üç soruyu yanıtlayın.', title: 'Rotanız', days: ['Birinci gün', 'İkinci gün', 'Üçüncü gün'], trail: 'Rota', place: 'Gezilecek yer', saved: 'Kayıtlı yerlerinizden' },
    },
    finale: {
      title: 'Vaha sizi bekliyor',
      lead: 'El-Asfar Gölü\'nün kumullarından hurma ağaçlarının gölgesine, yolculuğunuz burada başlıyor.',
      plan: 'Gezinizi planlayın',
      open: 'Kayıtlı yerleri açın',
      replay: 'Hikâyeyi yeniden başlatın',
    },
    saved: { count: 'Kayıtlı yerleriniz:', build: 'Bu yerlerden rota oluşturun' },
  },
  // @fr-apply:begin home-copy
  fr: {
    seo: {
      title: "Tourisme à Al-Ahsa : guide de la plus grande oasis du monde | Visit Al-Ahsa",
      description: "Tourisme à Al-Ahsa : Jabal Al-Qarah, Qasr Ibrahim, souk Al-Qaisariyah, Al-Uqair. Cartes, itinéraires, événements, restaurants ; oasis classée par l’UNESCO.",
      place: "Al-Ahsa",
      country: "Arabie saoudite",
    },
    arrow: '→',
    sep: ' ',
    // built under /fr/ in phase 2: the attractions index; the rest goes to English until its batch lands
    paths: { attractions: '/fr/attractions/', map: '/en/map/', plan: '/en/plan-your-trip/', myTrip: '/en/plan/', trails: '/en/trails/' },
    gate: {
      title: "Al-Ahsa : la plus grande oasis du monde se dévoile à vous, chapitre après chapitre",
      lead: "Al-Ahsa, gouvernorat de la Province orientale d’Arabie saoudite, comprend Al-Hofuf et Al-Mubarraz. Son oasis, la plus grande du monde selon le Guinness World Records, est inscrite sur la Liste du patrimoine mondial de l’UNESCO depuis 2018.",
      begin: "Commencez le récit",
      skip: "Passez à la préparation",
    },
    rail: {
      label: "Chapitres de la page",
      items: [['ch-gate', "La porte"], ['ch-water', "L’eau sous le sable"], ['ch-qarah', "Jabal Al-Qarah"], ['ch-map', "La carte vivante"], ['ch-memory', "Mémoire de la terre crue et du souk"], ['ch-plan', "Préparez votre voyage"], ['ch-finale', "Épilogue"]],
    },
    water: {
      title: "L’eau sous le sable",
      lead: "Une immense nappe souterraine alimente l’oasis, qui verdit au cœur du désert.",
      springsL: "sources artésiennes irriguent l’oasis",
      srcLabel: "Sources : ",
      srcGuinness: "Guinness World Records, record de la « plus grande oasis »",
      srcMid: " (palmiers et sources) ; statistiques du ministère de l’Environnement, de l’Eau et de l’Agriculture (palmiers) ; et la ",
      srcUnesco: "Liste du patrimoine mondial de l’UNESCO",
      srcEnd: " (2018).",
      link: "Découvrez les sites naturels",
    },
    qarah: {
      title: "Jabal Al-Qarah : faites défiler la journée",
      drag: "Faites glisser le curseur de l’aube au coucher du soleil.",
      timeLabel: "Moment de la journée",
      times: ["Aube", "Milieu de matinée", "Fin d’après-midi", "Coucher du soleil"],
      link: "Page du Jabal Al-Qarah",
    },
    map: {
      title: "Choisissez votre destination",
      lead: "Les sites apparaissent à leur emplacement réel. Sélectionnez-en un pour le voir et enregistrez-le pour votre voyage.",
      svgLabel: "Carte interactive d’Al-Ahsa avec l’emplacement des sites",
      km: "10 km",
      legend: "Sites de la carte",
      empty: "Choisissez un site sur la carte pour voir sa photo et sa description.",
      more: "Page du lieu",
      link: "Carte complète",
    },
    memory: {
      title: "Mémoire de la terre crue et du souk",
      lead: "Des forts en terre crue, des mosquées des premiers temps de l’islam et des souks où se sont succédé les générations.",
      track: "Sites du patrimoine, défilement horizontal",
      link: "Sites du patrimoine",
    },
    plan: {
      title: "Préparez votre voyage en trois questions",
      lead: "Répondez, et votre itinéraire s’affiche aussitôt, avec les lieux que vous avez enregistrés sur la carte.",
      link: "Guide complet pour préparer votre voyage",
      int: { legend: "Qu’est-ce qui vous attire ?", opts: [['heritage', "Patrimoine et histoire"], ['nature', "Nature et eau"], ['markets', "Souks et artisanat"]] },
      dur: { legend: "De combien de jours disposez-vous ?", opts: [['1', "Un jour"], ['2', "Deux jours"], ['3', "Trois jours"]] },
      com: { legend: "Avec qui voyagez-vous ?", opts: [['family', "En famille"], ['friends', "Entre amis"], ['solo', "En solo"]] },
      L: { wait: "Répondez aux trois questions pour voir votre itinéraire ici.", title: "Votre itinéraire", days: ["Premier jour", "Deuxième jour", "Troisième jour"], trail: "Itinéraire", place: "Site", saved: "Parmi vos lieux enregistrés" },
    },
    finale: {
      title: "L’oasis vous attend",
      lead: "Des sables d’Al-Asfar à l’ombre des palmiers, votre voyage commence ici.",
      plan: "Préparez votre visite",
      open: "Ouvrir mon voyage",
      replay: "Revoir le récit",
    },
    saved: { count: "Mes lieux :", build: "Créer mon voyage à partir de ces lieux" },
  },
  // @fr-apply:end home-copy
};

export const isHomeLang = (l: Lang): l is HomeLang => (HOME_LANGS as readonly string[]).includes(l);

/** العنوان الصغير فوق الفصل: «01 · The Gate» في الإنجليزية، وفي كل لغة أخرى — ومنها العربية — اسم الفصل
 *  كما في شريط الفصول (rail.items)، فلا يظهر نصّ لاتيني في صفحة غير لاتينية (يحسبه فحص سلامة اللغة C22
 *  غير مترجم في الصينية). */
export const chapterEyebrow = (lang: HomeLang, i: number, latin: string) => {
  const no = String(CHAPTER_NO[i]).padStart(2, '0');
  return { text: `${no} · ${lang === 'en' ? latin : HOME_COPY[lang].rail.items[i][1]}` };
};
