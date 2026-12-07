# مراجعة concierge-ui (42 مفتاحاً) — المراجع اللغوي المستقل

المرجع: `prompts/02-reviseur.md`، STYLE.md (§1، §4، §7، §9.9، §9.12)، المسرد (`nav-mytrip`، `nav-mytrip-short`، `p3g-etape`، `nav-trails`، `bulbul`، `ask-bulbul`، `p5-le-planificateur-de-voyage`، `p3-ouvrir-dans-google-maps`، `p4b-itineraires-et-programmes`)، `style/markers.json`، `phase-5/RULINGS.md` (4، 8، 9، 10، 12)، والجيران المنشورون في كتلة `fr` من `src/i18n/ui.ts` (`advisor.*`، `plan.*`، `nav.myTrip`).

## التصحيحات (3 مفاتيح)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `ui:trip.empty` | …de vous organiser un voyage et il s’affichera ici. | …de vous organiser un voyage, et le programme s’affichera ici. | naturel | «اطلب من بلبل أن يرتّب لك رحلة وستظهر هنا». فاعل «ستظهر» مؤنث يعود على الخطة أو الرحلة، لا على بلبل. في الفرنسية `il` بعد `Bulbul` و`un voyage` (كلاهما مذكر) يحتمل أن يُقرأ «بلبل سيظهر هنا». STYLE §9.9: ضمير بلا سابق واضح يُستبدل بالاسم. لا واقعة مضافة: الاسم هو نفسه سابق الجملة الأولى («لا خطة بعد») |
| `ui:trip.clearAsk` | Le programme sera effacé de ce navigateur. Voulez-vous continuer ? | Votre programme sera effacé de ce navigateur. Voulez-vous continuer ? | naturel | «ستُمسح الخطة من هذا المتصفح». `Le programme … de ce navigateur` تُقرأ في القراءة العمياء «برنامج حاسوبي يُزال من المتصفح». المحدِّد `Votre` يرفع اللبس، وهو المحدِّد نفسه في `advisor.notice` («خطتك» ← `votre programme`). الخطة خطة الزائر في السياق؛ لا واقعة مضافة |
| `ui:trip.stored` | Le programme est enregistré dans votre navigateur. | Votre programme est enregistré dans votre navigateur. | naturel | «الخطة محفوظة في متصفحك». اللبس نفسه وأشدّ: «البرنامج مسجَّل/مثبَّت في متصفحك». العلاج نفسه |

## الحكم في طلبَي المسرد

- **«لوحة الرحلة» ← `Feuille de route`: تُقبل.** اللفظ مستعمل عند منظّمي الرحلات الفرنسيين لوثيقة السير يوماً بيوم بمحطاتها ومسافاتها، وهو قصير (16 محرفاً) ويصلح عنواناً للوحة ومفعولاً في `Ouvrir la feuille de route` و`Organisation de la feuille de route…`. لا يصطدم بمحجوز: `Mon voyage` (رحلتي)، `le planificateur de voyage` (مخطّط الرحلة)، `Itinéraires` (مسارات)، `Mes lieux enregistrés`. البدائل أضعف: `Tableau de bord du voyage` أطول وتقني، `Carnet de route/voyage` يُقرأ يوميات، `Planning` دخيل إداري. الثقة: متوسطة إلى عالية. قيد واحد يُدوَّن في المدخل: يُستعمل بأداة التعريف وحده (`la feuille de route`) بلا `de voyage`.
- **«الخطة» ← `programme` / `programme de voyage`: تُقبل بقيد.** `plan` تلتبس بالخريطة بجوار زر `Afficher l’itinéraire sur la carte`، و`itinéraire` محجوزة لـ«المسار» في اللوحة نفسها (العربية تفرّق «الخطة» من «المسار»، فلا بد من لفظين). و`programme` سبق نشرها بالمعنى نفسه في تسمية الموضوع `Itinéraires et programmes` (`p4b-itineraires-et-programmes`) لمقالَي 24 و48 ساعة. القيد: مع `navigateur` في الجملة نفسها تُقرأ `le programme` برنامجاً حاسوبياً؛ لذلك تُكتب هناك بمحدِّد الملكية (`votre programme`) كما صُحِّح أعلاه، ويُدوَّن ذلك في ملاحظة المدخل. الاتساق بعد التصحيح: 11 مفتاحاً تحمل `programme`، ولا `plan` ولا `itinéraire` بمعنى الخطة في أي مفتاح.

## ما فحصته وأبقيته

- **المرّة 1 (المقابلة، 42 مفتاحاً):** كل واقعة عربية حاضرة، ولا واقعة زائدة. النوائب `{n}` `{km}` `{min}` مطابقة مفتاحاً مفتاحاً؛ `…` الختامية في المفاتيح الخمسة التي تحملها عربياً (`stSearch`، `stPlace`، `stRoute`، `stPlan`، `trip.updating`) ولا في غيرها؛ `Google` و`Anthropic` و`PDF` و`WhatsApp` في مواضعها؛ أرقام لاتينية؛ لا عربية ولا إنجليزية باقية؛ لا شرطة طويلة؛ الفاصلة العليا طباعية في كل موضع؛ لا ماركداون. (فُحص آلياً ثم يدوياً.)
- `advisor.notice` (حكم 8): `Anthropic` مسمّى؛ «عبر خدمة» ← `via le service d’Anthropic` (§8.1) كما في المنشور؛ «أولاً» ← `d’abord`؛ «موسوماً بمصدره» ← `signalé avec sa source`؛ «محادثتك وخطتك تبقيان في متصفحك» كاملة؛ «ملخصاً بلا بيانات شخصية (المواضيع واللغة)» كاملة بقوسها. تصريح الفاعل `Bulbul` بسابقة `p5-advisor`.
- `advisor.ext` `Hors du site` و`advisor.stSearch` `Recherche hors du site…` و`trip.verify` `de l’extérieur du site`: «خارج الموقع» بمعنى واحد؛ `Hors site` الأقصر تُقرأ «خارج المقرّ» فلا تُفضَّل.
- `advisor.reduced`: «الآن» ← `pour le moment` بسابقة `advisor.resting` المنشورة؛ «من محتوى الموقع وحده» ← `à partir du seul contenu du site` (الحصر باقٍ)؛ «بلا بحث خارجي ولا مسافات» مطابقة.
- سطور الحالة بالصيغة الاسمية (`Recherche…`، `Calcul…`، `Organisation…`، `Mise à jour…`): سليمة في سطر حالة ضيق، ومتسقة فيما بينها. `advisor.thinking` المنشورة `Bulbul écrit…` بفعل، وهي سطر من نوع آخر (فاعل مسمّى)؛ لا تعارض يُلزم.
- `advisor.chip4` `Organisez-moi un voyage de deux jours`: دعوة يوجّهها الزائر إلى بلبل ← أمر بـvous (§1، §9.12)؛ «رحلة» ← `voyage` (المسرد `nav-mytrip-short`)؛ «رتّب» ← `organiser` بسابقة `advisor.intro`.
- `trip.day`، `trip.stops`، `trip.mins`، `trip.drive`، `trip.leg`: صيغ لا يتعلق بها اتفاق عددي (§7، §8.13)؛ `min` و`km` (§4)؛ `Durée` لـ«المدة» بلا `sur place` (العربية حاكمة على «Time there»).
- `trip.up` / `trip.down` `Avancer l’étape` / `Reculer l’étape`: «قدّم/أخّر» بمعناهما الزمني (avancer/reculer un rendez-vous)، زوج متسق وقصير. `Monter/Descendre` مكانيتان وتُسقطان معنى التقديم والتأخير.
- `trip.remove` بسابقة `plan.remove`؛ `trip.gmaps` مطابق حرفياً لـ`plan.route`؛ `trip.share` و`trip.wa` مطابقان لـ`plan.copy` و`plan.share`؛ `trip.copied` بلا ✓ لأن الأصل هنا بلا علامة.
- `trip.google`: «أزمنة القيادة» ← `les temps de trajet en voiture`؛ «بلا حركة السير الحية» ← `sans la circulation en temps réel`؛ `Google Maps` اسم المنتج.
- `trip.verify`: المبني للمجهول «يُراجَع» ← `sont à vérifier`؛ «أوقات» بإطلاق ← `horaires` (لا `horaires d’ouverture`)؛ «قبل الذهاب» ← `avant de vous y rendre`.
- `trip.save` / `trip.saved`: «معالم» ← `lieux` (حكم 12)؛ «محفوظاتي/محفوظاتك» ← `mes/vos lieux enregistrés` (المسرد، ملزم) بسابقة `plan.shared.import`. تكرار `lieux` ثمن صيغة المسرد؛ لا أقصر منها يحفظ الوجهة «في محفوظاتي».
- `trip.shared` بسابقة `plan.shared.d`؛ `trip.useShared` / `trip.keepMine` بضمير المتكلم ← مصدر (§9.12)، زرّان متجاوران بصيغة واحدة.
- `trip.book` `Pour réserver : la page de l’établissement`: «المنشأة» ← `établissement` كما في بقية الموقع؛ النقطتان هنا تسمية لا إسناد (§8.6 لا ينطبق).
- `trip.card`: «رتّبها بلبل» ← `organisé par Bulbul` (العربية حاكمة على «with»).
- قاعدة «دعوة = أمر، إجراء = مصدر»: الأمر في `chip4` و`trip.empty` (`Demandez`)، والمصدر في كل الأزرار الباقية. لا خلط.
- علامات النص المولَّد (`markers.json`): لا ممنوع ولا مقيَّد متجاوز.
- الطول (حكم 9): الأزرار ضمن الحد إلا ما ذكره المترجم (`advisor.stPlan` 36، `trip.save` 54 بالعدّ لا 53، `trip.saved`) ويُضاف `advisor.chip4` (37 مقابل 22). كلها مبرَّرة بصيغ ملزمة أو بمعنى لا يُختصر؛ تُقاس في اللوحة عند التكامل.

## ما رفعته ولم أحسمه

1. **`advisor.stPlace` «يبحث في الخرائط…»** ← `Recherche sur la carte…`. الجمع العربي يُقرأ «خدمة الخرائط» (بحث عن مكان في خرائط Google)، والمفرد الفرنسي المعرَّف قد يُقرأ «خريطة الموقع» أو خريطة اللوحة (زر `Afficher l’itinéraire sur la carte` مجاور). المترجم تبع الإنجليزية «on the map» عند الغموض، وهذا مشروع؛ لكن إن كان المقصود خدمة الخرائط فالأدق `Recherche dans Google Maps…` (يسمّي منتجاً لم يسمّه الأصل، فلا أكتبه) أو `Recherche cartographique…`. علّة مصدر: يُسأل صاحب الأصل أيّ خرائط.
2. **`trip.verify` «مع الجهة»** ← `auprès de l’établissement concerné`. «الجهة» أعمّ من «المنشأة» (التي قابلها `établissement` في `trip.book`)؛ فصار لفظان عربيان بمقابل واحد. أبقيتها لأن `établissement` في الفرنسية يعمّ المتحف والموقع، ولأن البدائل (`organisme`، `lieu`) لا تستقيم مع `vous y rendre` أو مع `auprès de`. يُرفع غموضاً في الأصل.
3. **طول `advisor.chip4`** (37 محرفاً) فوق حد حكم 9: يُقاس في صف الرقاقات.
4. **طلبا المسرد** يُضافان بالقيدين المذكورين أعلاه.

## أخطاء الأصل العربي

لا شيء. (تعارضات ar/en الثلاثة التي دوّنها المترجم في `trip.card` و`trip.saved` و`trip.verify` صحيحة، والفرنسية على العربية فيها.)

## الدرجات (بعد التصحيح)

| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9.5 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9.5 |

**ما يمنعه من أعلى:** لا شيء يمنعه من 9. ما يحدّ الطبيعية والمصطلحات عند 9: `programme` تبقى على مسافة قصيرة من معناها الحاسوبي في لوحة برمجية (عولج في الموضعين الصريحين)، و`sur la carte` في `advisor.stPlace` معلّقة بغموض الأصل، وطول `trip.save` المفروض بصيغة المسرد.

المسافات غير المنقسمة لم تُطبَّع هنا (تُترك لـ`fr-typo fix` بعد المراجعة)؛ `fr.rev.json` بمسافات عادية قبل `: ; ! ?` كما في `fr.json`.
