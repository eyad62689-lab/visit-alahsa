# sample-1 / home — مراجعة لغوية (المراجع، الموجّه 02)

المدخلات: `ar.json` (حاكم) · `fr.json` · `notes.md` · `rulings.md` · STYLE.md · termbase.json (346) · markers.json.
المخرج: `fr.rev.json` (130 مفتاحاً، الترتيب نفسه). 12 تصحيحاً. `lintFr(normalizeFr(...))` على كل الحقول: صفر مخالفات.

## التصحيحات

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `HYBRID_COPY.quick.trip.0` | Mes lieux enregistrés | Mon voyage | terminologie | «رحلتي»؛ الحكم 1 ومدخل `nav-mytrip-short` |
| `HYBRID_COPY.quick.trip.1` | Les sites que vous avez enregistrés | Vos lieux enregistrés | terminologie | «معالمك المحفوظة» = اسم الأداة بضمير المخاطب (`nav-mytrip`)؛ أقصر للتسمية (EN «Your saved places») |
| `HOME_COPY.gate.lead` | …de l’Arabie saoudite qui comprend Al-Hofuf… est inscrite au patrimoine mondial de l’UNESCO… | Al-Ahsa, gouvernorat de la Province orientale de l’Arabie saoudite, comprend Al-Hofuf et Al-Mubarraz. … est inscrite sur la Liste du patrimoine mondial de l’UNESCO depuis 2018. | naturel · terminologie | «qui» كان يعود نحوياً على l’Arabie saoudite (المملكة «تضم الهفوف»)؛ فاعل «تضم» هو الأحساء. وفي المتن الصيغة الكاملة (الحكم 11، مدخل `world-heritage-list`). حذف «(بالإنجليزية: Al-Ahsa)» مُقرّ (الحكم 3) |
| `HOME_COPY.gate.skip` | Passer à la préparation du voyage | Passer à la préparation | localisation | «انتقل إلى التخطيط»؛ EN 16 محرفاً والقديم 33 (أكثر من الضعف) لزر تخطٍّ؛ «du voyage» لا يقابله شيء في الأصل |
| `HOME_COPY.map.more` | Page du site | Page du lieu | terminologie | الحكم 5: في جملة تذكر الصفحة/الموقع ← `lieu` (`Page du site` تُقرأ «صفحة الموقع الإلكتروني») |
| `HOME_COPY.finale.title` | Rendez-vous dans l’oasis | L’oasis vous attend | fidélité | «الواحة بانتظارك»؛ الحكم 2 |
| `HOME_COPY.finale.plan` | Organisez votre visite | Préparez votre visite | terminologie | «خطّط زيارتك»: «خطّط» = `Préparez` في كل الصفحة (`gate.plan`، `plan.title`)؛ `Organiser votre visite` محجوز لـ«رتّب زيارتك» (`nav-g-visit`) |
| `HOME_COPY.finale.open` | Ouvrir mes lieux enregistrés | Ouvrir mon voyage | terminologie | «افتح رحلتي»؛ الحكم 1 (لا يُدمج الاسمان) |
| `COMPANION_TIPS.family.family` | Pour la fin de journée, certaines étapes ouvrent l’après-midi : | Pour finir la journée, d’autres étapes ouvrent en fin d’après-midi : | fidélité | «محطات تفتح عصراً»؛ STYLE §8.12: وقت العصر ← `en fin d’après-midi` لا `l’après-midi` بإطلاق. و`certaines` كانت تُفهم تقييداً لبعض المحطات |
| `ui:home.hero.lead` | … Visitez ses sites. | … Ses sites touristiques vous attendent. | fidélité | «وجهات سياحية في الأحساء تنتظر زيارتك» جملة خبرية في الأصل صارت أمراً وسقط «سياحية»؛ `vous attendent` من الأصل لا خاتمة مضافة (قياس الحكم 2) |
| `ui:home.route.time.lateAfternoon` | Fin d’après-midi | En fin d’après-midi | naturel | توازي الشريط: `En journée` / `En soirée` |
| `ui:fact.palms.l` | palmiers, la plus grande oasis du monde | palmiers dans la plus grande oasis du monde | fidélité | «نخلة، أكبر واحةٍ في العالم» بعد رقم: الفاصلة تُقرأ إسناداً (2,5 millions de palmiers = la plus grande oasis) — STYLE §8.6 يطلب حرف جر يصرّح بالعلاقة |

بحسب الفئة: fidélité 4 · terminologie 6 · naturel 1 · localisation 1 · style-IA 0 · langue 0 · typo 0.

## فُحص وأُبقي (لا تبديل بالذوق)
- `HOME_COPY.seo.title` (النواة 59 محرفاً): «دليلك الشامل» ← `guide` بلا `votre … complet` لضيق الحد (بالأداة: 66). اللاحقة ` | Visit Al-Ahsa` تُترك للتكامل (الحكم 10).
- `HOME_COPY.seo.description` (155 محرفاً، على الحد): «دليل» لم يُنقل لفظاً (`Tourisme à Al-Ahsa :` يحمل المعنى)، و`classée par l’UNESCO` مقبولة (الحكم 11). كل صيغة تضيف `Guide` تتجاوز 155.
- `HOME_COPY.gate.title`: «تتكشّف لك» ← `se dévoile` بلا `à vous`، طبيعي ولا واقعة ساقطة.
- `HOME_COPY.qarah.title`: «بيدك» مُضمَّن في `faites défiler`.
- `ui:home.hero.eyebrow`: النقطة الوسطى مسموحة (الحكم 7) وصيغة المدخل `world-heritage-site` حرفياً.
- `ui:home.route.s2.d`: گلوس `bishts, manteaux d’apparat traditionnels` عند أول ورود في المتن (المسرد + الحكم 12).
- `ui:home.route.s5.n/d`: `Ferme du citron vert Hasawi` (علم مستثنى) و`citron vert d’Al-Ahsa` (النسبة العامة) سليمان.
- `TEMPLATES.nature-3.title`: `golfe Arabique` (قرار المالك).
- علامات §6: `au cœur de` مرة واحدة (`water.lead`، معنى مكاني من «في قلب الصحراء»)؛ `vous attend(ent)` مرتان وكلتاهما لفظ الأصل؛ لا شرطة طويلة؛ لا عربية باقية.

## مرفوع بلا حسم
1. **علّة مصدر — «أقدم مساجد الشرق»** (`TEMPLATES.heritage-1.title`): أي شرق؟ مدرجة في قائمة الرفع للمالك. الترجمة الحالية `de l’Est` (بكبيرة) تبقى حتى الحكم؛ ومعها تفاوت الحرف بين `l’Est` (heritage-1) و`l’est` (heritage-2 «القرى الشرقية») يُوحَّد بعد الجواب.
2. **موضع الگلوس في الرئيسية:** `Jabal Al-Qarah` (گلوس `la montagne Al-Qarah`) و`Hasawi` (گلوس « Hasawi » signifie « d’Al-Ahsa ») لا يردان إلا في تسميات قصيرة، فلا گلوس لهما في الصفحة (الحكم 12 يمنعه في التسميات). يحسمه التكامل: إما قبول غيابهما في الرئيسية، أو حمله في `alt`/صفحة المعلم.
3. **طول `HOME_COPY.gate.lead`:** 242 محرفاً مقابل 213 للإنجليزية (+14 %)، والقالب الإنجليزي يعلّق «Length capped by the previous hero: 7 lines at 375 px». يُقاس في القالب قبل الاعتماد (STYLE §8.16).
4. **طول `ui:home.hero.lead`:** 184 محرفاً مقابل 146 للإنجليزية (+26 %) بعد إعادة الجملة الساقطة. العربية حاكمة، والإنجليزية نفسها تُسقط الجملة (تعارض ar/en مسجّل عند المترجم). يُقاس في الهيرو.
5. **طول `HOME_COPY.saved.build`** (`Construire mon voyage avec ces lieux`، 36 محرفاً مقابل 15 بالعربية و32 بالإنجليزية): داخل هامش الإنجليزية، يُقاس في الشريط.
6. **مسرد — `mewa`** (`ministère de l’Environnement, de l’Eau et de l’Agriculture`): «غير مؤكد»، مرفوع للمالك أصلاً؛ النص على المسرد.
7. **`hisy`** (`ui:home.name.body`): نقحرة «حِسْي» ليست في المسرد؛ مقبولة في سياقها (كلمة مشروحة لا علم)، ويُقترح إدخالها للاتساق إن تكررت في صفحة «عن الأحساء».

## الدرجات (للنص بعد التصحيح)

| المعيار | /10 | ما يمنع 9 أو ما فوقها |
|---|---|---|
| الدقة والأمانة | 9 | سقوط «الشامل» و«دليل» في حقلي SEO لضيق الحد (مبرَّر ومقيس). |
| الطبيعية والسلاسة | 8,5 | بعض العبارات المنقولة شعرياً تبقى «مترجمة» الوقع (`imprégnées de parfums et de cuivre`، `Guide complet pour préparer le voyage`) دون أن تكون خطأ. |
| المصطلحات واتساقها | 8,5 | غياب گلوسي `Jabal Al-Qarah` و`Hasawi` من الصفحة، ومسألة `l’Est/l’est` المعلّقة. |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — (سجل محرَّر، بلا كليشيهات مضافة). |
| سلامة اللغة والطباعة | 9 | نظيف بعد `normalizeFr`؛ الحسم النهائي بعد `fix` الآلي. |
| اكتمال التوطين | 8,5 | أطوال الهيرو و`gate.lead` و`saved.build` غير مقيسة في القالب بعد. |
