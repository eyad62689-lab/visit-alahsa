# مراجعة data-events (المرحلة 3)

المراجَع: `fr.json` (239 مفتاحاً) مقابل `ar.json`. المخرج: `fr.rev.json` (المفاتيح نفسها بالترتيب نفسه). طُبِّع بـ`normalizeFr`، و`lintFr` على كل قيمة: **صفر خطأ**. التنبيهان على مستوى الصفحة المجمّعة (الثلاثيات، الأقواس) قائمان في `fr.json` أصلاً ومصدرهما قوائم الأنشطة في الأصل؛ الأقواس نقصت واحداً (11 ← 10).
التحقق بسكربت node: المفاتيح متطابقة ترتيباً (239)، النوائب (`{n}`، `{x1}`، `{count}`، `{examples}`، `{oneOff}`) محفوظة في كل مفتاح كما في `fr.json`، كل العناوين 30–60 وكل الأوصاف 110–160 (المعدَّلة: `bisht.seoDesc` 157، `palm-village.after.seoDesc` 154، `creative-ahsa.seoDesc` 155)، ولا حرف عربي ولا شرطة طويلة خارج القالب المركّب.

## التعديلات

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `EventsView.nowBadge` | `Nous sommes ici maintenant` | `Nous en sommes ici` | naturel | «نحن الآن هنا» شارة على الروزنامة تعلّم موضع اليوم. الصيغة الحرفية تقرير مكاني ثقيل؛ «en être ici» تحمل «الآن» (المرحلة الزمنية) وتحفظ ضمير المتكلم العربي (لا `Vous êtes ici` الإنجليزية). لا مفتاح فرنسي قائم في `ui.ts` لهذا المعنى يُلزم بغيرها. |
| 2 | `EventsView.cd.last` | `Dernier jour aujourd’hui` | `Aujourd’hui, dernier jour` | naturel | «آخر يوم اليوم» = اليوم هو الأخير؛ الترتيب السابق لا يُقال بالفرنسية. |
| 3 | `EventDetailView.cd.last` | كسابقه | كسابقه | naturel | المفتاح التوأم؛ صيغة واحدة. |
| 4 | `EventsView@answerAr` (قالب مركّب) | `Cette page présente {count} à Al-Ahsa, qui reviennent chaque année à leur saison{examples}{oneOff} ; chacun a sa saison…` | `Cette page présente {count} à Al-Ahsa{examples}, de retour chaque année à la même saison{oneOff} ; chaque événement a sa saison, son lieu et ses organisateurs.` | langue · localisation | rulings §10 (فحص القالب مع كل قيمة): مع `{count}`=`un événement annuel` كان يخرج «un événement… qui reviennent… leur saison» (اتفاق خاطئ)؛ و`{examples}` (`, dont « A » et « B »`) بعد «saison» كانت تعود نحوياً على «الموسم». الآن: «de retour» لا تتصرّف، و«à la même saison» بلا ضمير جمع، والأمثلة بعد «Al-Ahsa» مباشرة. فُحص بالقيم الأربع (1/عدة × أمثلة/بلا × مؤقتة/بلا). المعاملات وتعريفاتها في notes.md (هـ) بلا تغيير. |
| 5 | `events:kafu-nights.acts.3` | `Dîner de la « ghubqa »` | `Dîner de la « ghabqa »` | terminologie | rulings §10: الغبقة ← `« ghabqa »` (رسم الموقع اللاتيني). بلا شرح: الأصل لا يشرحها والموضع تسمية نشاط (حكم 12). |
| 6 | `events:qaisariyah-nights.place` | `Souk Al-Qaisariyah historique, Al-Hofuf` | `Souk historique Al-Qaisariyah, Al-Hofuf` | naturel | الصفة بعد العلم لا تُقال؛ موضعها بعد اسم الجنس (`le souk historique Al-Qaisariyah`)، والاسم `souk Al-Qaisariyah` كما في المسرد. |
| 7 | `events:bisht.time` | `Décembre environ` | `Vers décembre` | naturel | «ديسمبر تقريباً»: «environ» بعد اسم شهر منفرد غير فرنسي؛ مع المدى (`Novembre – février environ`) مقبولة فأُبقيت. |
| 8 | `events:bisht.seoDesc` | `Hiver, décembre environ.` | `Hiver, vers décembre.` | naturel | كسابقه (157). |
| 9 | `events:lomi.hours` | `Tous les jours, de 17 h à 23 h` | `Tous les jours, 17 h – 23 h` | typo | STYLE §4: في البطاقة `17 h – 23 h`؛ ونظيرها في البطاقة نفسها `palm-village.hours` «Tous les jours, 16 h – minuit». |
| 10 | `events:horse-racing.sections.0.ps.0` | `La saison des courses hippiques de l’arène équestre d’Al-Ahsa a débuté le 31 octobre 2026 ;` | `La Saison des courses hippiques a débuté le 31 octobre 2026 à l’arène équestre d’Al-Ahsa ;` | fidélité · terminologie | «انطلق موسم سباقات الخيل **في** ميدان الفروسية»: «في» مكان لا إضافة (STYLE §8.1)، و`de l’arène` تجعل الميدان مالك الموسم. والاسم بصيغة المسرد `la Saison des courses hippiques` (S كبيرة، اسم فعالية). |
| 11 | `events:palm-village.after.seoDesc` | `…Hiver. Boutiques de dattes, restaurants et cafés locaux, artisans (vannerie de palme), produits ruraux.` | `…Boutiques de dattes, restaurants et cafés locaux, vannerie en feuilles de palmier, produits ruraux.` | terminologie | «الخوصيات» ← مدخل المسرد `khoos` `la vannerie en feuilles de palmier` (ملزم 100 %)، وهي صيغة `acts.2` في الصفحة نفسها؛ «vannerie de palme» صيغة ثانية للمصطلح. الطول فرض حذف «Hiver» و«artisans» (حكم §7: باقيان في `season` و`acts.2`). 154. |
| 12 | `events:creative-ahsa.seoDesc` | `…: freej traditionnel, forteresse de la municipalité. Mars – avril. Poterie, vannerie, menuiserie traditionnelle, arts plastiques.` | `…: freej de la forteresse de la municipalité. Mars – avril. Poterie, vannerie en feuilles de palmier, menuiserie, arts plastiques.` | terminologie | كسابقه: «vannerie» وحدها بترٌ للمصطلح. الطول فرض حذف «traditionnel(le)» مرتين (باقيتان في `place` و`acts.2`). «الفريج… داخل قلعة» ← `freej de la forteresse` (155). |
| 13 | `events:lomi.related.1.label` | `Préparez votre voyage à Al-Ahsa` | `Préparer votre voyage à Al-Ahsa` | terminologie | «خطّط لرحلتك» ← مدخل المسرد `nav-plan` و`ui.ts` (`nav.plan`، `nav.planVisit`) `Préparer votre voyage`. الرابط يقود إلى صفحة التخطيط نفسها التي يسمّيها رأس الصفحة بهذه الصيغة (STYLE §9.8). |

## ما أُبقي مع اعتراض أو تعليق

- **أزرار الدعوة** `EventsView.ctaBrowse` `Parcourir les sites` + `ctaPlan` `Préparer votre voyage`: الأصل أمران («تصفّح»، «خطّط»)، لكن `ctaPlan` مقيّد بالمسرد/`ui.ts` بالمصدر، والقاعدة §9.12 توحّد صيغة الزرين المتجاورين، و`ui.ts` يستعمل المصدر لزر مشابه (`home.feat.all` «Voir tous les sites»). أُقرّ اختيار المترجم. `ticketK` «Réservez votre billet» زر منفرد دعوة ← أمر: موافق.
- `EventsView.ctaH` `Faites de votre saison un voyage complet`: حرفية قليلاً لكنها أمينة ومفهومة؛ لم تُمس.
- `events:qaisariyah-nights.seoDesc` `Fin d’hiver` و`season` `Fin de l’hiver`: الصيغة الكاملة تتجاوز 160 (162)؛ «fin d’hiver» فرنسية سليمة. أُبقيت.
- `events:palm-village.seoDesc` `Réservez via la page.` لـ«واحجز تذكرتك من رابط الحجز في الصفحة»: مقتضبة؛ أي صيغة أتمّ تتجاوز 160 (قيس `Billets via le lien de la page` 167). أُبقيت.
- `events:bisht.place` `Qasr Ibrahim historique`: الصفة بعد العلم كما في القيصرية، لكن لا اسم جنس فرنسياً متاحاً (المسرد يمنع `palais Ibrahim`، والگلوس `le fort Ibrahim` للمتن). أُبقيت ويُعرض: `Qasr Ibrahim, Al-Hofuf` بإسقاط «التاريخي»؟
- `events:wafrah-winter.acts.0` `(food trucks)`: الدخيل الإنجليزي مقرون في الأصل نفسه («(فود ترك)»)، فالأمانة تقدَّم على STYLE §8.17. موافق.
- `events:lomi.related.0.label` `« Fruits d’Al-Ahsa »`: الأصل «ثمار الأحساء» والصفحة في التنقل «ثمار الواحة» (`Fruits de l’oasis`). علّة مصدر؛ يطابقه التكامل بالعنوان النهائي (STYLE §9.13).
- `EventsView.seoTitle`: سقط «على مدار العام» (حكم §7؛ الدوام السنوي في `notice` و`notes.0.d`).

## تطبيق rulings.md
- §9: «اللومي الأحسائي» ← `lomi d’Al-Ahsa`؛ «الليمون الأحسائي» ← `citron vert d’Al-Ahsa`؛ «معرض الليمون الحساوي» ← `Exposition du citron vert Hasawi`؛ `séché` حيث يقول الأصل «مجففاً» وحده (`ps.1`، `faq.4.a`). لا گلوس `citron vert séché` في صفحة المعرض: سياق الثمرة الطازجة، والأصل يشرح اللومي بنفسه (`intro` باسمه الثاني ثم `sections.0.ps.0`). لا «noir».
- §10: `« ghabqa »` (تعديل 5)؛ «أمانة الأحساء» ← `municipalité d’Al-Ahsa` في كل المواضع؛ `Université Roi-Faisal`؛ القالب المركّب `answerAr` فُحص وأُصلح (تعديل 4).
- §1: `Horaires` لـ«ساعات العمل».
- §8: صيغ العدد `one` مفرد، و`two/few/many/other` بالجمع `{n} jours`.

## مقترحات المسرد (من notes.md)
- **أؤيد:** `la Chambre d’Al-Ahsa`، `l’université Roi-Faisal`، `la rue Al-Salam`، `la route d’Ain Najm`، `le « jamid »`، `Evento`، `les familles productrices`، `espaces de convivialité` (و`rencontres communautaires` للقيصرية: التفريق بالأصل سليم)، `les calendriers hégirien et grégorien`.
- **أعترض:** `la « ghubqa »` ← `la « ghabqa »` بحكم §10 (طُبّق).
- **للمدير:** `l’arène équestre` (غير مؤكد) أم `l’hippodrome`؟ «ميدان الفروسية» ميدان سباق فعلاً، و`hippodrome` المصطلح الفرنسي لموضع سباقات الخيل؛ أميل إلى `hippodrome` إن لم يكن «ميدان الفروسية» اسماً علماً، ولم أغيّر لأن المسرد (`horse-racing-season`) ينصّ على `arène équestre`.
- مدخل `lomi`: تقييد `first_mention_gloss` بسياق الطبخ (يوافق ملاحظة المترجم و§9).
- `camion-restaurant (food truck)`: أؤيد ما دام الأصل يقرن الدخيل.

## للمدير
1. `Qasr Ibrahim historique` في `bisht.place`.
2. `arène équestre` / `hippodrome`.
3. صيغة المفرد في `answerAr` صارت سليمة؛ لكن تعبير `{count}` نفسه (`un événement annuel` / `N événements annuels`) يكتبه المطبِّق، ويُفحص بعد التكامل.

## الحصيلة
- التعديلات: **13** — naturel 5، terminologie 4 (منها 1 مع fidélité)، fidélité 1، langue/localisation 1، typo 1، والتوأم `cd.last` 1.
- المعترَض عليه بلا تعديل: 4؛ المرفوع للمدير: 3.

## الدرجات بعد التصحيح (/10)
| المعيار | الدرجة | ما يمنعه من 9 |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 8.5 | بقايا حرفية في `ctaH` و`Qasr Ibrahim historique` |
| المصطلحات واتساقها | 9 | — |
| الملاءمة الثقافية والأسلوب | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 8.5 | `answerAr` و`{count}` ينتظران التطبيق؛ عنوان صفحة الثمار يطابَق في التكامل |
