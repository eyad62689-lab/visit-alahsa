// أطباق المطبخ الأحسائي — كانت محبوسة داخل FoodView.astro فأُخرجت هنا
// (دفعة 3 — 2026-08-29) على سابقة events.ts: مصدر واحد للعرض ولأي صفحات
// مفردة مستقبلاً. الصور مقصوصة من لوحة إياد (2026-07-10) في public/img/food.
//
// قاعدة ملزمة: لا تُختلق معلومة — الأوصاف تعريفية بمكوّنات الأطباق المعروفة،
// بلا مواعيد ولا رسوم ولا ادّعاءات تاريخية غير موثقة. أزيلت عناوين المجموعات
// بطلب إياد (2026-07-13) — التصنيف على بطاقة كل طبق (طبق رئيسي/حلى/خبز).
//
// «الخبز الأحمر» = خبز التمر نفسه، اسمان لطبقٍ واحد (تأكيد إياد 2026-08-30).
// أُثبت مرادفاً على بطاقة خبز التمر لا طبقاً تاسعاً، لأن أسئلة «خطط لرحلتك»
// كانت تذكره فيبدو طبقاً مفقوداً من صفحة الأكلات.

export type Dish = { img: string; alt: string; k: string; name: string; pre: string; };
export type DishGroup = { title: string; dishes: Dish[] };

export const DISH_GROUPS_AR: DishGroup[] = [
  {
    /* أزيلت عناوين المجموعات («أطباق رئيسية» و«حلويات ومعجنات بالتمر») بطلب
       إياد (2026-07-13) — التصنيف يظهر على بطاقة كل طبق (طبق رئيسي/حلى/خبز) */
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'قِدر الأرز الأحسائي يُقلَّب على نار الحطب', k: 'طبق رئيسي', name: 'الأرز الأحسائي',
        pre: 'من أشهر أطباق الأحساء: أرزٌ أحسائي محلي يُطهى مع اللحم أو الدجاج وصلصة الطماطم والبهارات (لومي وقرفة وهيل) حتى يكتسب لونه البني المحمّر ونكهته الغنية. يُقدَّم في المناسبات وموائد الضيافة.' },
      { img: '/img/food/mandi-v2', alt: 'صحن المندي بجوار فوهة التنور المتّقدة', k: 'طبق رئيسي', name: 'المندي',
        pre: 'في الأحساء، المندي لا يُطهى … بل يُستودَع في باطن الأرض كما تُستودَع الأسرار. وبعبارةٍ أوضح: يُنضَج المندي في تنورٍ مدفونٍ في حفرةٍ بالأرض. لحمٌ يتشرّب أنفاس التنور الطيني ساعاتٍ طوال، وأرزٌ يحمل عبق النخيل والدخان، ليقدَّم إليك طبقًا يروي حكاية واحةٍ عرفت الكرم قبل أن تعرفه الكلمات.' },
      { img: '/img/food/harees-v3', alt: 'قِدر الهريس يُقلَّب على نار الحطب', k: 'طبق رئيسي', name: 'الهريس',
        pre: 'حين يمتزج القمح باللحم حتى يصيرا روحًا واحدة، يولد الهريس. طبق الكرم الأول في ولائم الأحساء وأفراحها، ورفيق موائد رمضان منذ القدم.' },
      { img: '/img/food/mufallaq-v2', alt: 'قِدر المفلق بالجريش والتمر يُطهى على نار الحطب في الواحة', k: 'طبق رئيسي', name: 'المفلق',
        pre: 'من الأطباق التراثية الأحسائية: قمحٌ مجروش (جريش) يُطهى بالبهارات ويُنكَّه باللومي، ثم يُزيَّن بالتمر والبيض المسلوق. طبقٌ دسمٌ يجمع نكهات الواحة.' },
      { img: '/img/food/balaleet-v2', alt: 'تحميص شعيرية البلاليط على نار الحطب مع مقلاة العجة', k: 'حلى', name: 'البلاليط بالدبس',
        pre: 'شعيريةٌ ذهبية معطّرة بالزعفران والهيل، تتحلّى على الطريقة الأحسائية بدبس التمر؛ فمن أرضٍ هي عاصمة النخيل، يأتي الحلا من التمر ذاته. وتُقدَّم البلاليط مع عجّة البيض.' },
      { img: '/img/food/date-asida-v2', alt: 'صحن عصيدة التمر وحفرة الدبس في وسطها مع التمر والدلة', k: 'حلى', name: 'عصيدة التمر',
        pre: 'تمرُ الأحساء ذاته يذوب مع دقيق البرّ على نارٍ هادئة، وتُقلَّب العصيدة بصبرٍ حتى تتماسك، ثم تُتوَّج بالسمن الذي يمنحها لمعانها، وبرشّة فلفلٍ أسود تُشعل دفأها. عصيدةٌ ليّنة تُغرَف، وهي حلا الشتاء الأحسائي الذي تلتفّ حوله العائلة في الليالي الباردة.' },
      { img: '/img/food/sago', alt: 'الساقو مزيّناً بالجوز والفستق', k: 'حلى', name: 'الساقو',
        pre: 'حبيباتٌ صغيرة تُطهى بالماء وتُحلّى بالسكر، فتذوب على النار حتى تصير جوهرًا شفافًا يتلألأ بالزعفران والهيل. حلوى الأحساء التي تتصدّر موائد رمضان، رقيقةُ القوام، عريقةُ الحضور، توارث أهل الواحة طريقة إعدادها.' },
      { img: '/img/food/date-bread-v2', alt: 'خبز التمر على الصاج أمام فرن الطين المشتعل', k: 'خبز', name: 'خبز التمر',
        pre: 'خبزٌ محليٌّ يُعجن أو يُحشى بمعجون التمر ويُرشُّ بحبّة البركة (الحبّة السوداء)، فيجمع بين طيّبِ الخبز وحلاوةِ التمر. يُقدَّم مع القهوة العربية. ويُسمّى أيضاً «الخبز الأحمر».' },
    ],
  },
];

export const DISH_GROUPS_EN: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'Hasawi rice stirred in a clay pot over a wood fire', k: 'Main dish', name: 'Hasawi Rice',
        pre: 'One of Al-Ahsa’s best-known dishes: local Hasawi rice cooked with meat or chicken, tomato sauce and spices (dried lime, cinnamon, cardamom) until it takes on its reddish-brown colour and rich flavour. Served at celebrations and on tables of hospitality.' },
      { img: '/img/food/mandi-v2', alt: 'A mandi dish beside a glowing tannour pit', k: 'Main dish', name: 'Mandi',
        pre: 'In Al-Ahsa, mandi is not so much cooked as entrusted to the earth, the way secrets are. Put plainly, it cooks in a tannour buried in a pit in the ground. Meat draws in the breath of the clay tannour for long hours, and rice carries the scent of palm and smoke — a dish that tells the story of an oasis that knew generosity before it had words for it.' },
      { img: '/img/food/harees-v3', alt: 'A pot of harees stirred over a wood fire', k: 'Main dish', name: 'Harees',
        pre: 'When wheat and meat blend for long hours until they become a single soul, harees is born. The foremost dish of generosity at Al-Ahsa’s banquets and weddings, and a long-standing companion of Ramadan tables.' },
      { img: '/img/food/mufallaq-v2', alt: 'A pot of mufallaq — cracked wheat with dates — cooking over a wood fire in the oasis', k: 'Main dish', name: 'Mufallaq',
        pre: 'A traditional Hasawi dish of cracked wheat (jareesh) cooked with spices and dried lime, then garnished with dates and boiled eggs — a hearty plate gathering the flavours of the oasis.' },
      { img: '/img/food/balaleet-v2', alt: 'Balaleet vermicelli toasting over a wood fire beside an omelette pan', k: 'Sweet', name: 'Balaleet with Date Syrup',
        pre: 'Golden vermicelli scented with saffron and cardamom, sweetened the Hasawi way with date syrup; from a land that is the capital of the palm, the sweetness comes from the date itself. Balaleet is served with an egg omelette.' },
      { img: '/img/food/date-asida-v2', alt: 'A plate of date asida with a well of dibs at its centre, with dates and a coffee pot', k: 'Sweet', name: 'Date Asida',
        pre: 'Al-Ahsa’s own dates melt into wheat flour over a gentle flame, stirred patiently until the asida thickens, then crowned with ghee, which gives it its gleam, and a scatter of black pepper that kindles its warmth. A soft porridge eaten by the spoonful, it is the Hasawi winter sweet a family gathers around on cold nights.' },
      { img: '/img/food/sago', alt: 'Sago garnished with walnuts and pistachios', k: 'Sweet', name: 'Sago',
        pre: 'Small grains cooked in water and sweetened with sugar, melting over the flame until they turn into a translucent jewel shimmering with saffron and cardamom. The Al-Ahsa sweet that heads Ramadan tables — delicate in texture, long-established in presence, its preparation handed down among the people of the oasis.' },
      { img: '/img/food/date-bread-v2', alt: 'Date bread on a griddle before a glowing clay oven', k: 'Bread', name: 'Date Bread',
        pre: 'A local bread kneaded or filled with date paste and sprinkled with black seed (nigella), uniting good bread with the sweetness of dates. Served with Arabic coffee. Also known as “red bread”.' },
    ],
  },
];

// النسخة الصينية — خط zh-translation-pipeline حصراً (دفعة food-map 2026-09-02،
// الحاكم 94/100 بعد القارئ الأعمى). الاقتران «红面包»/椰枣面包 على البطاقة نفسها (C5b).
export const DISH_GROUPS_ZH: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: '柴火上翻搅陶锅中的哈萨焖饭', k: '主菜', name: '哈萨焖饭',
        pre: '哈萨最负盛名的菜肴之一：本地哈萨大米配肉类或鸡肉，与番茄酱汁和香料（干青柠、肉桂、小豆蔻）同锅慢火焖煮，直至染上红褐色泽、滋味浓郁。节庆宴席与待客的餐桌上，总少不了它。' },
      { img: '/img/food/mandi-v2', alt: '一盘曼迪，旁边是炭火正旺的泥炉', k: '主菜', name: '曼迪',
        pre: '在哈萨，曼迪（Mandi）与其说是烹煮，不如说是像秘密一样托付给大地。说得直白些：曼迪是在坦努尔泥炉里烹熟的，泥炉就埋在地下的土坑里。肉在坦努尔深处静置数小时，吸足炉火的热气与烟香；米饭则浸染着椰枣树与炊烟交织的气息。端上桌的这一盘，便是这片绿洲自古好客的见证。' },
      { img: '/img/food/harees-v3', alt: '柴火上翻搅的一锅哈里斯', k: '主菜', name: '哈里斯',
        pre: '当小麦与肉经过漫长的文火熬煮，融为一体、难分彼此，哈里斯（Harees）便由此诞生。它是哈萨宴席与婚礼上的待客首选，也是斋月餐桌上相伴已久的老味道。' },
      { img: '/img/food/mufallaq-v2', alt: '绿洲柴火上炖煮的一锅碎麦椰枣穆法拉格', k: '主菜', name: '穆法拉格',
        pre: '哈萨的传统菜式穆法拉格（Mufallaq）：碎麦（jareesh）与香料同煮，以干青柠提味增香，再缀上椰枣与水煮蛋——厚实丰盛的一盘，将绿洲的种种风味收于一处。' },
      { img: '/img/food/balaleet-v2', alt: '柴火上烘炒巴拉利特细面，一旁是煎蛋锅', k: '甜点', name: '椰枣糖浆巴拉利特',
        pre: '巴拉利特（Balaleet）：金黄的细面浸润着藏红花与小豆蔻的芬芳，再按哈萨的传统淋上椰枣糖浆——在这座椰枣之都，甜味本就来自椰枣。巴拉利特与煎蛋饼一同上桌。' },
      { img: '/img/food/date-asida-v2', alt: '一盘椰枣阿西达，中央凹陷处盛着椰枣糖浆，旁边是椰枣与阿拉伯咖啡壶', k: '甜点', name: '椰枣阿西达',
        pre: '哈萨本地的椰枣与小麦面粉在文火上慢慢交融，耐心搅拌至稠滑，最后浇上酥油，泛起油亮的光泽，再撒一撮黑胡椒，暖意顿生。这道椰枣阿西达（Asida）呈柔软的糊状，用勺舀着吃，是哈萨的冬日甜点——寒夜里，一家人围坐着分食一盘。' },
      { img: '/img/food/sago', alt: '缀以核桃与开心果的西米羹', k: '甜点', name: '西米羹',
        pre: '细小的西米加清水和糖，在火上慢慢煮至晶莹剔透，化作透亮的甜羹，透着藏红花的色泽、小豆蔻的清香。这道当地称作“萨古”（Sago）的甜点是哈萨斋月餐桌上的主角——口感细腻、历史悠久，做法在绿洲人家代代相传。' },
      { img: '/img/food/date-bread-v2', alt: '炉火正旺的泥炉前，烤盘上的椰枣面包', k: '面包', name: '椰枣面包',
        pre: '一种本地面包：把椰枣泥揉进面团或作为馅料，再撒上黑种草籽，让面包的麦香与椰枣的甘甜合为一体，配阿拉伯咖啡最是相宜。当地也称它为“红面包”。' },
    ],
  },
];

// النسخة الروسية — خط ru-translation-pipeline حصراً (دفعة ru-food 2026-09-09).
// الاقتران «красный хлеб»/финиковый хлеб على البطاقة نفسها (‏C5b، وزوجه الروسي
// أُضيف إلى SYNONYM_PAIRS في هذه الدفعة — كان الفحص يتخطّى الصفحة صامتاً بدونه).
export const DISH_GROUPS_RU: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'Рис Аль-Ахсы помешивают в глиняном котле на дровяном огне', k: 'Основное блюдо', name: 'Рис Аль-Ахсы',
        pre: 'Одно из самых известных блюд Аль-Ахсы: местный рис Аль-Ахсы, который готовят с мясом или курицей, томатным соусом и специями (сушёный лайм, корица, кардамон), пока он не приобретёт красновато-коричневый цвет и насыщенный вкус. Его подают на торжествах и когда принимают гостей.' },
      { img: '/img/food/mandi-v2', alt: 'Блюдо манди рядом с раскалённой горловиной тандыра', k: 'Основное блюдо', name: 'Манди',
        pre: 'В Аль-Ахсе манди не столько готовят, сколько доверяют земле — так доверяют тайны. Проще говоря, манди готовят в тандыре, закопанном в земляную яму. Мясо часами вбирает дыхание глиняного тандыра, а рис несёт запах пальм и дыма. В этом блюде — история оазиса, который знал щедрость раньше, чем нашёл для неё слова.' },
      { img: '/img/food/harees-v3', alt: 'Харису помешивают в котле на дровяном огне', k: 'Основное блюдо', name: 'Хариса',
        pre: 'Пшеница и мясо часами соединяются, пока не станут единой душой, — так рождается хариса. Это главное угощение на пирах и свадьбах Аль-Ахсы, и с давних пор его подают за столом в Рамадан.' },
      { img: '/img/food/mufallaq-v2', alt: 'Муфаллак из дроблёной пшеницы с финиками готовят в котле на дровяном огне в оазисе', k: 'Основное блюдо', name: 'Муфаллак',
        pre: 'Традиционное блюдо Аль-Ахсы из дроблёной пшеницы (джариш): её готовят со специями и сушёным лаймом, а потом украшают финиками и варёными яйцами. Это сытное кушанье, в котором сошлись вкусы оазиса.' },
      { img: '/img/food/balaleet-v2', alt: 'Вермишель для балалита обжаривают на дровяном огне рядом со сковородой для омлета', k: 'Десерт', name: 'Балалит с финиковой патокой',
        pre: 'Золотистая вермишель с ароматом шафрана и кардамона. Подслащивают её финиковой патокой — так принято в Аль-Ахсе. В краю, который и есть столица пальм, сладость даёт сам финик. Балалит подают с омлетом.' },
      { img: '/img/food/date-asida-v2', alt: 'Тарелка финиковой асиды: в середине лунка финиковой патоки, рядом финики и кофейник', k: 'Десерт', name: 'Финиковая асида',
        pre: 'Финики самой Аль-Ахсы тают в пшеничной муке на тихом огне. Асиду терпеливо помешивают, пока она не загустеет, а потом венчают топлёным маслом, которое даёт ей блеск, и щепоткой чёрного перца — он и придаёт асиде тепла. Это мягкая каша, которую едят ложкой, и зимнее лакомство Аль-Ахсы: вокруг него семья собирается в холодные ночи.' },
      { img: '/img/food/sago', alt: 'Саго, украшенное грецкими орехами и фисташками', k: 'Десерт', name: 'Саго',
        pre: 'Зёрнышки варят в воде и подслащивают сахаром — на огне они тают и превращаются в прозрачную драгоценность, которая мерцает шафраном и кардамоном. Это лакомство Аль-Ахсы царит на столах Рамадана — нежное по консистенции, с давней историей. Способ его приготовления жители оазиса передают из поколения в поколение.' },
      { img: '/img/food/date-bread-v2', alt: 'Финиковый хлеб на сковороде перед пылающей глиняной печью', k: 'Хлеб', name: 'Финиковый хлеб',
        pre: 'Местный хлеб: финиковую пасту вмешивают в тесто или кладут внутрь, а сверху посыпают чёрным тмином (чернушкой) — так соединяются добрый хлеб и сладость фиников. Его подают с арабским кофе. Ещё его называют «красным хлебом».' },
    ],
  },
];

// @de-food:start
// النسخة الألمانية — خط de-translation-pipeline حصراً (دفعة de-food، ج2 من خطة إكمال اللغات).
// الاقتران «rotes Brot»/اسم الطبق على البطاقة نفسها (‏C5b، وزوجه الألماني في SYNONYM_PAIRS).
export const DISH_GROUPS_DE: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'Hasawi-Reis, der in einem Tontopf über dem Holzfeuer gerührt wird', k: 'Hauptgericht', name: 'Hasawi-Reis',
        pre: 'Eines der bekanntesten Gerichte Al-Ahsas: einheimischer Hasawi-Reis, gekocht mit Fleisch oder Hähnchen, Tomatensauce und Gewürzen (Lomi, Zimt, Kardamom), bis er seine rotbraune Farbe und seinen kräftigen Geschmack annimmt. Serviert bei Festen und auf den Tafeln der Gastfreundschaft.' },
      { img: '/img/food/mandi-v2', alt: 'Ein Mandi-Gericht neben einer glühenden Tanur-Grube', k: 'Hauptgericht', name: 'Mandi',
        pre: 'In Al-Ahsa wird Mandi weniger gekocht als der Erde anvertraut – so wie man Geheimnisse anvertraut. Einfach gesagt: Mandi gart in einem Tanur (Lehmofen), der in einer Grube im Boden vergraben ist. Stundenlang nimmt das Fleisch den Atem des tönernen Tanurs in sich auf, und der Reis trägt den Duft von Palmen und Rauch – ein Gericht, das von einer Oase erzählt, die Großzügigkeit kannte, noch bevor sie Worte dafür hatte.' },
      { img: '/img/food/harees-v3', alt: 'Ein Topf Harees, gerührt über dem Holzfeuer', k: 'Hauptgericht', name: 'Harees',
        pre: 'Wenn Weizen und Fleisch stundenlang verschmelzen, bis sie eine einzige Seele werden, entsteht Harees (ein Weizen-Fleisch-Brei – nicht zu verwechseln mit der ähnlich klingenden Gewürzpaste Harissa). Es ist das erste Gericht der Großzügigkeit bei den Festmählern und Hochzeiten Al-Ahsas und seit jeher Begleiter der Ramadan-Tafeln.' },
      { img: '/img/food/mufallaq-v2', alt: 'Ein Topf Mufallaq – Weizenschrot mit Datteln – kocht über dem Holzfeuer in der Oase', k: 'Hauptgericht', name: 'Mufallaq',
        pre: 'Ein traditionelles Gericht aus Al-Ahsa: Weizenschrot (Jareesh), gekocht mit Gewürzen und Lomi, anschließend garniert mit Datteln und gekochten Eiern – ein herzhaftes Gericht, das die Aromen der Oase vereint.' },
      { img: '/img/food/balaleet-v2', alt: 'Balaleet-Fadennudeln rösten über dem Holzfeuer neben einer Omelettpfanne', k: 'Süßspeise', name: 'Balaleet mit Dattelsirup',
        pre: 'Goldene Fadennudeln, parfümiert mit Safran und Kardamom, werden nach Art von Al-Ahsa mit Dattelsirup gesüßt. Aus einem Land, das die Hauptstadt der Dattelpalme ist, kommt die Süße von der Dattel selbst. Balaleet wird mit einem Omelett serviert.' },
      { img: '/img/food/date-asida-v2', alt: 'Ein Teller Dattel-Asida mit einer Mulde aus Dibs (Dattelsirup) in der Mitte, dazu Datteln und eine Kaffeekanne', k: 'Süßspeise', name: 'Dattel-Asida',
        pre: 'Al-Ahsas eigene Datteln zerschmelzen bei sanfter Flamme mit Weizenmehl. Geduldig gerührt, bis die Asida eindickt, wird sie mit Butterschmalz und einer Prise schwarzem Pfeffer gekrönt. Das Butterschmalz verleiht ihr den Glanz, die Prise entfacht ihre Wärme. Die Asida ist ein weicher Brei, den man löffelt – die winterliche Süßspeise aus Al-Ahsa, um die sich die Familie in kalten Nächten versammelt.' },
      { img: '/img/food/sago', alt: 'Sago, garniert mit Walnüssen und Pistazien', k: 'Süßspeise', name: 'Sago',
        pre: 'Kleine Körner, in Wasser gekocht und mit Zucker gesüßt, zerschmelzen über der Flamme, bis sie zu einem durchscheinenden Juwel werden, das im Schimmer von Safran und Kardamom erstrahlt. Al-Ahsas Süßspeise an der Spitze der Ramadan-Tafeln – zart in der Konsistenz, seit langem verwurzelt, ihre Zubereitung wird von den Bewohnern der Oase weitergegeben.' },
      { img: '/img/food/date-bread-v2', alt: 'Dattelbrot auf dem Blech vor einem glühenden Tanur', k: 'Brot', name: 'Dattelbrot',
        pre: 'Dieses Dattelbrot – ein lokales Brot, geknetet oder gefüllt mit Dattelpaste und bestreut mit Schwarzkümmel – vereint gutes Brot mit der Süße der Dattel. Serviert mit arabischem Kaffee. Auch als „rotes Brot“ bekannt.' },
    ],
  },
];
// @de-food:end

// النسخة الأوردية — خط ur-translation-pipeline حصراً (دفعة b19-ui). البنية (الصور) من النسخة
// الإنجليزية نفسها، والنص من الخط.
export const DISH_GROUPS_UR: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'لکڑیوں کی آگ پر مٹی کی ہانڈی میں چلایا جا رہا الاحساء کا پلاؤ', k: 'مرکزی کھانا', name: 'الاحساء کا پلاؤ',
        pre: 'یہ الاحساء کے سب سے مشہور پکوانوں میں سے ایک ہے۔ اس میں الاحساء کے مقامی چاول گوشت یا مرغی، ٹماٹر اور مسالوں (خشک لیموں، دار چینی اور الائچی) کے ساتھ اس وقت تک پکتے ہیں جب تک ان کا رنگ سرخی مائل بھورا اور ذائقہ بھرپور نہ ہو جائے۔ یہ پلاؤ تقریبات میں اور مہمان نوازی کے دسترخوانوں پر پیش کیا جاتا ہے۔' },
      { img: '/img/food/mandi-v2', alt: 'دہکتے تندور کے دہانے کے پاس مندی کا تھال', k: 'مرکزی کھانا', name: 'مندی',
        pre: 'الاحساء میں مندی نامی پکوان کو پکانے سے بڑھ کر زمین کی تہ میں سنبھال کر رکھا جاتا ہے، جیسے راز سنبھال کر رکھے جاتے ہیں۔ سادہ لفظوں میں، یہ پکوان زمین کے ایک گڑھے میں دبے ہوئے تندور میں پکتا ہے۔ گوشت گھنٹوں مٹی کے تندور کی سانسیں اپنے اندر جذب کرتا ہے، اور چاولوں میں کھجور کے درختوں اور دھوئیں کی مہک بس جاتی ہے۔ یہ پکوان ایک ایسے نخلستان کی داستان سناتا ہے جو سخاوت کو اس کا نام رکھنے سے پہلے ہی جانتا تھا۔' },
      { img: '/img/food/harees-v3', alt: 'لکڑیوں کی آگ پر ہانڈی میں چلایا جا رہا ہریس', k: 'مرکزی کھانا', name: 'ہریس',
        pre: 'جب گندم اور گوشت گھنٹوں ایک دوسرے میں گھل مل کر ایک جان ہو جاتے ہیں تو ہریس جنم لیتا ہے۔ یہ الاحساء کی دعوتوں اور شادیوں میں سخاوت کا اولین پکوان ہے، اور مدتوں سے رمضان کے دسترخوانوں کا ساتھی رہا ہے۔' },
      { img: '/img/food/mufallaq-v2', alt: 'نخلستان میں لکڑیوں کی آگ پر ہانڈی میں پکتا مفلق، یعنی کھجوروں کے ساتھ دلی ہوئی گندم', k: 'مرکزی کھانا', name: 'مفلق',
        pre: 'یہ الاحساء کا ایک روایتی پکوان ہے۔ اس میں دلی ہوئی گندم (جریش) مسالوں اور خشک لیموں کے ساتھ پکتی ہے، پھر اس پر کھجوریں اور ابلے ہوئے انڈے سجائے جاتے ہیں۔ یہ ایک بھرپور کھانا ہے جس میں نخلستان کے ذائقے یکجا ہو جاتے ہیں۔' },
      { img: '/img/food/balaleet-v2', alt: 'لکڑیوں کی آگ پر بھونی جا رہی بلالیط کی سویاں، اور پاس ہی خاگینے کی کڑاہی', k: 'میٹھا', name: 'کھجور کے شیرے کے ساتھ بلالیط',
        pre: 'زعفران اور الائچی سے مہکتی سنہری سویاں، جنہیں الاحساء کے انداز میں کھجور کے شیرے سے میٹھا کیا جاتا ہے۔ جو سرزمین کھجور کے درختوں کا دارالحکومت ہے، وہاں مٹھاس خود کھجور سے آتی ہے۔ بلالیط کے ساتھ انڈوں کا خاگینہ پیش کیا جاتا ہے۔' },
      { img: '/img/food/date-asida-v2', alt: 'کھجور کے عصیدے کا تھال، جس کے بیچ میں کھجور کے شیرے سے بھرا گڑھا ہے، اور ساتھ کھجوریں اور قہوے کی کیتلی', k: 'میٹھا', name: 'کھجور کا عصیدہ',
        pre: 'الاحساء کی اپنی کھجوریں ہلکی آنچ پر گندم کے آٹے میں گھل جاتی ہیں۔ عصیدے کو صبر سے اس وقت تک چلاتے ہیں جب تک وہ گاڑھا نہ ہو جائے۔ پھر اسے گھی کا تاج پہناتے ہیں، جس سے اس پر چمک آ جاتی ہے، اور اوپر کالی مرچ چھڑکتے ہیں، جو اس میں گرماہٹ جگا دیتی ہے۔ چمچ سے کھایا جانے والا یہ نرم دلیہ الاحساء کی سردیوں کا وہ میٹھا ہے جس کے گرد ٹھنڈی راتوں میں گھر والے مل بیٹھتے ہیں۔' },
      { img: '/img/food/sago', alt: 'اخروٹ اور پستے سے سجا ساگودانہ', k: 'میٹھا', name: 'ساگودانہ',
        pre: 'چھوٹے چھوٹے ساگودانوں کو پانی میں پکاتے اور چینی سے میٹھا کرتے ہیں۔ آنچ پر گھلتے گھلتے وہ ایک شفاف نگینہ بن جاتے ہیں، جو زعفران اور الائچی سے جھلملاتا ہے۔ یہ الاحساء کا وہ میٹھا ہے جو رمضان کے دسترخوانوں پر سرفہرست رہتا ہے۔ اس کی بناوٹ نازک ہے، دسترخوان پر اس کی جگہ پرانی ہے، اور اسے بنانے کا طریقہ نخلستان کے لوگوں میں نسل در نسل چلا آ رہا ہے۔' },
      { img: '/img/food/date-bread-v2', alt: 'دہکتے ہوئے مٹی کے تندور کے سامنے توے پر کھجور کی روٹی', k: 'روٹی', name: 'کھجور کی روٹی',
        pre: 'یہ ایک مقامی روٹی ہے۔ کھجور کا گودا یا تو اس کے آٹے میں گوندھ دیتے ہیں یا اس کے اندر بھر دیتے ہیں، اور اوپر کلونجی چھڑکتے ہیں۔ یوں اس میں روٹی کی لذت اور کھجور کی مٹھاس یکجا ہو جاتی ہیں۔ اسے عربی قہوے کے ساتھ پیش کیا جاتا ہے۔ یہ “لال روٹی” بھی کہلاتی ہے۔' },
    ],
  },
];

// الكتلة التركية — خط tr-translation-pipeline (دفعة tr-food-1؛ الحاكم 92/100). البنية (الصور) مرآة الكتلة الإنجليزية،
// والنص من الخط.
export const DISH_GROUPS_TR: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: '/img/food/hasawi-rice-v2', alt: 'Odun ateşi üzerinde bir kil tencerede karıştırılan El-Ahsa pilavı', k: 'Ana yemek', name: 'El-Ahsa pilavı',
        pre: 'El-Ahsa\'nın en bilinen yemeklerinden biridir. El-Ahsa pirinci et ya da tavukla, domates sosu ve baharatlarla (kurutulmuş misket limonu, tarçın, kakule) pişirilir; rengi kızılımsı kahverengiye döner, lezzeti zenginleşir. Kutlamalarda ve misafir sofralarında sunulur.' },
      { img: '/img/food/mandi-v2', alt: 'Parlayan bir tandır çukurunun yanında bir tabak mandi', k: 'Ana yemek', name: 'Mandi',
        pre: 'El-Ahsa\'da mandi pişirilmekten ziyade, sırlar gibi toprağa emanet edilir. Kısacası, mandi yerdeki bir çukura gömülmüş tandırda pişer. Et saatlerce kil tandırın soluğunu içine çeker, pirinç ise hurma ağacının ve dumanın kokusunu taşır. Bu yemek bir vahanın hikâyesini anlatır: o vaha, cömertliğin adını koymadan önce de cömertliği bilirdi.' },
      { img: '/img/food/harees-v3', alt: 'Odun ateşi üzerinde karıştırılan bir tencere haris', k: 'Ana yemek', name: 'Haris',
        pre: 'Buğday ve et saatlerce birbirine karışıp tek bir ruh olunca haris adlı yemek doğar. El-Ahsa\'nın ziyafetlerinde ve düğünlerinde cömertliğin başta gelen yemeğidir; ramazan sofralarının da eski bir dostudur.' },
      { img: '/img/food/mufallaq-v2', alt: 'Vahada odun ateşinde pişen bir tencere mufallak: hurmalı yarma buğday', k: 'Ana yemek', name: 'Mufallak',
        pre: 'Yarma buğdaydan (ceriş) yapılan geleneksel bir El-Ahsa yemeğidir. Buğday baharatlarla ve kurutulmuş misket limonuyla pişirilir, sonra hurma ve haşlanmış yumurtayla süslenir. Vahanın lezzetlerini bir araya getiren doyurucu bir tabaktır.' },
      { img: '/img/food/balaleet-v2', alt: 'Omlet tavasının yanında, odun ateşinde kavrulan balalit için tel şehriye', k: 'Tatlı', name: 'Hurma pekmezli balalit',
        pre: 'Altın sarısı tel şehriye safran ve kakuleyle kokulandırılır, El-Ahsa usulünce hurma pekmeziyle tatlandırılır. Hurma ağacının başkenti olan bir toprakta tatlılık hurmanın kendisinden gelir. Balalit omletle birlikte sunulur.' },
      { img: '/img/food/date-asida-v2', alt: 'Ortasında hurma pekmezi çukuru olan bir tabak hurmalı aside; yanında hurma ve bir kahve ibriği', k: 'Tatlı', name: 'Hurmalı aside',
        pre: 'Hurmalı aside, kaşıkla yenen yumuşak bir bulamaçtır ve El-Ahsa\'nın kış tatlısıdır. El-Ahsa\'nın kendi hurması hafif ateşte buğday ununa karışıp erir; tatlı koyulaşana kadar sabırla karıştırılır. Sonra sadeyağ ve bir tutam karabiberle taçlandırılır: sadeyağ tatlıya parlaklık verir, karabiber de tatlının sıcaklığını alevlendirir. Soğuk gecelerde aile bu tatlının etrafında toplanır.' },
      { img: '/img/food/sago', alt: 'Ceviz ve Antep fıstığıyla süslenmiş sagu', k: 'Tatlı', name: 'Sagu',
        pre: 'Küçük sagu taneleri suda pişirilir ve şekerle tatlandırılır. Taneler ateşte eriyerek safran ve kakuleyle ışıldayan saydam bir mücevhere dönüşür. El-Ahsa\'nın bu tatlısı ramazan sofralarının baş köşesindedir. Dokusu narin, geçmişi köklüdür; hazırlanışı vaha halkı arasında elden ele geçer.' },
      { img: '/img/food/date-bread-v2', alt: 'Parlayan bir kil fırının önünde sacda hurma ekmeği', k: 'Ekmek', name: 'Hurma ekmeği',
        pre: 'Yerel bir ekmektir. Hamuru ya hurma ezmesiyle yoğrulur ya da ezmeyle doldurulur; üzerine çörek otu serpilir. Bu ekmekte iyi ekmeğin lezzeti hurmanın tatlılığıyla birleşir. Arap kahvesiyle sunulur. “Kırmızı ekmek” olarak da bilinir.' },
    ],
  },
];
// @fr-apply:begin dishes-fr
// French block (fr-translation phase 4, apply-food.mjs): text from output/sample-1/guide-food/final.json, the
// images and their order those of DISH_GROUPS_AR.
export const DISH_GROUPS_FR: DishGroup[] = [
  {
    title: '',
    dishes: [
      { img: "/img/food/hasawi-rice-v2", alt: "Riz Hasawi remué dans sa marmite sur un feu de bois", k: "Plat principal", name: "Riz Hasawi",
        pre: "L’un des plats les plus connus d’Al-Ahsa : du riz Hasawi local, cuit avec de la viande ou du poulet, une sauce tomate et des épices (lomi, cannelle, cardamome) jusqu’à prendre sa couleur brun rougeâtre et développer sa saveur riche. Il se sert lors des grandes occasions et des repas offerts aux invités." },
      { img: "/img/food/mandi-v2", alt: "Plat de mandi à côté de l’ouverture rougeoyante du tannour", k: "Plat principal", name: "Mandi",
        pre: "À Al-Ahsa, le mandi ne se cuit pas… on le confie aux entrailles de la terre, comme on confie un secret. Plus simplement, il cuit dans un tannour, four traditionnel enterré dans une fosse. La viande s’imprègne pendant de longues heures du souffle du tannour en argile, le riz garde le parfum des palmiers et de la fumée, puis on vous sert un plat qui raconte l’histoire d’une oasis qui connaissait la générosité avant que les mots ne la nomment." },
      { img: "/img/food/harees-v3", alt: "Harees remué dans sa marmite sur un feu de bois", k: "Plat principal", name: "Harees",
        pre: "Quand le blé et la viande se mêlent jusqu’à ne plus faire qu’un, le harees voit le jour. C’est le plat de la générosité par excellence aux banquets et aux fêtes d’Al-Ahsa, et il accompagne depuis fort longtemps les tables du ramadan." },
      { img: "/img/food/mufallaq-v2", alt: "Mufallaq au blé concassé et aux dattes cuisant dans sa marmite sur un feu de bois, dans l’oasis", k: "Plat principal", name: "Mufallaq",
        pre: "Un plat traditionnel d’Al-Ahsa : du blé concassé, le jareesh, cuit avec des épices et parfumé au lomi, puis garni de dattes et d’œufs durs. Un plat riche qui réunit les saveurs de l’oasis." },
      { img: "/img/food/balaleet-v2", alt: "Vermicelles de balaleet que l’on fait dorer sur un feu de bois, à côté de la poêle à omelette", k: "Dessert", name: "Balaleet au sirop de dattes",
        pre: "Des vermicelles dorés parfumés au safran et à la cardamome, sucrés au sirop de dattes à la manière d’Al-Ahsa : sur une terre qui est la capitale du palmier, la douceur vient de la datte elle-même. Le balaleet se sert avec une omelette." },
      { img: "/img/food/date-asida-v2", alt: "Assiette d’asida aux dattes, son creux central rempli de sirop de dattes, avec des dattes et une dallah (cafetière arabe)", k: "Dessert", name: "Asida aux dattes",
        pre: "Les dattes d’Al-Ahsa elles-mêmes fondent avec la farine de blé à feu doux, et l’on remue patiemment l’asida jusqu’à ce qu’elle prenne. On la couronne ensuite de beurre clarifié, qui la fait briller, et d’une pincée de poivre noir qui en réveille la chaleur. Cette asida souple se sert à la louche ; c’est le dessert d’hiver d’Al-Ahsa, autour duquel la famille se réunit par les nuits froides." },
      { img: "/img/food/sago", alt: "Sagou garni de noix et de pistaches", k: "Dessert", name: "Sagou",
        pre: "De petites perles cuites à l’eau et au sucre, qui fondent sur le feu jusqu’à devenir un joyau translucide où scintillent le safran et la cardamome. Dessert d’Al-Ahsa de longue tradition, à la texture délicate, il tient la première place sur les tables du ramadan, et les habitants de l’oasis se transmettent sa préparation." },
      { img: "/img/food/date-bread-v2", alt: "Pain aux dattes sur un saj, plaque de cuisson bombée, devant un four en argile allumé", k: "Pain", name: "Pain aux dattes",
        pre: "Un pain local pétri ou fourré à la pâte de dattes, puis parsemé de graines de nigelle, dites aussi graines noires. Il allie la saveur du pain à la douceur de la datte. Il accompagne le café arabe. On l’appelle aussi « pain rouge »." },
    ],
  },
];
// @fr-apply:end dishes-fr
