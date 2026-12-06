# data-fruits: مراجعة (réviseur)

مراجع مستقل لم يترجم الدفعة. قوبل `fr.json` بـ`ar.json` مفتاحاً مفتاحاً (109)، ثم قُرئ الفرنسي وحده. المرجع: STYLE.md، المسرد، `phase-3/rulings.md` (§2، §8، §9 خصوصاً)، `sample-1/rulings.md`، `memory/flagged.md`.

## التعديلات (7)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `FruitsView.heroSum` | `… et au lomi de l’oasis.` | `… et au lomi de l’oasis (citron vert d’Al-Ahsa).` | terminologie | rulings §9: الشرح عند أول ورود في الصفحة، وفي سياق الثمرة `(citron vert d’Al-Ahsa)` حين لا يشرحه الأصل. هذا أول ورود لـ«لومي الواحة» في المتن، والأصل لا يشرحه في أي موضع (البطاقة تذكر «الحمضيات» تصنيفاً فقط). لا `séché`: السياق ثمرة طازجة. |
| `FruitsView@description` | `melon jaune, figue, kanar` | `melon jaune, figues, kanar` | langue | «التين» اسم جنس؛ التعداد كله بالجمع (`dattes`) و`seoCore` يقول `figues`. الطول 159 (الحد 110–160). |
| `fruits.barhi.pre` | `à ses trois stades, balah, routab (datte fraîche) et tamr (datte mûre)` | `à ses trois stades : balah, routab (datte fraîche) et tamr (datte mûre)` | naturel | «في مراحله الثلاث: بلحاً ورطباً وتمراً». البدل بفاصلة بعد `stades` يُقرأ عنصراً في سلسلة (STYLE §9.10)؛ النقطتان كما في الأصل. |
| `fruits.melon.alt` | `Melons jaunes d’Al-Ahsa et une tranche coupée` | `Melons d’Al-Ahsa et une tranche coupée` | fidélité | «ثمار البطيخ الأحسائي وشريحة مقطوعة»: لا «الأصفر» في النص البديل (الصفة في الاسم وحده). |
| `fruits.fig.pre` | `à côté du lomi et du grenadier` | `à côté des arbres à lomi et des grenadiers` | naturel / terminologie | «تُزرع… بجانب اللومي والرمان»: المقصود الأشجار. الأصل خلط الثمرة (`lomi`) بالشجرة (`grenadier`) في عطف واحد؛ وُحّد على الشجرة بصيغة الدفعة نفسها (`arbres à lomi` في `lomi.pre`). |
| `fruits.pomegranate.pre` | `aux côtés du figuier et du lomi` | `aux côtés des figuiers et des arbres à lomi` | naturel / terminologie | «كان يُزرع… إلى جانب التين واللومي»: العلّة نفسها، والجمع لأن الكلام عن زراعة كثيفة في الواحة. |
| `fruits.mulberry.pre` | `Sa culture compte parmi les cultures économiquement prometteuses de l’oasis.` | `Sa culture figure parmi les productions économiquement prometteuses de l’oasis.` | naturel | «تُعدّ زراعتها من الزراعات الواعدة اقتصادياً»: تكرار `culture… cultures` في جملة واحدة. المعنى محفوظ (لا تفضيل مضاف). |

الحصيلة بالفئة: fidélité 1 · terminologie 1 (+2 مشتركة) · naturel 4 · langue 1 · style-IA 0 · typo 0 · localisation 0.

## ما فُحص وأُبقي (بلا اعتراض)
- **اللومي (§2 و§9):** `Lomi d’Al-Ahsa (Bin Zuhairi)` في `name`، و`lomi d’Al-Ahsa` في `description`، و`Lomis verts d’Al-Ahsa` في `alt`: رسم الأصل «الأحسائي» في المواضع الثلاثة ← `d’Al-Ahsa` (§9 نصاً). `l’Exposition du lomi Hasawi` علم المسرد. لا `citron vert` بدلاً من `lomi`، ولا `séché` في الصفحة إلا `la conservent séchée` للتين («يحفظها… مجففةً»)، ولا وصف بالأسود. `Hasawi` يرد مرة واحدة (المعرض).
- لا ادعاء «أكبر واحة» في الدفعة. `palmiers` في `heroSum` و`stats` عدّ للنخيل لا وصف للواحة.
- `{x1}`/`{x2}` محفوظان. `{x1}` = `OASIS_FACTS.palms.short.fr` = `2,5 millions` ← `plus de 2,5 millions de palmiers` سليم.
- الگلوسات: `dattes fraîches (routab)` و`kanar (fruit du jujubier)` في `heroSum`، و`la mûre (fruit du mûrier)` في `mulberry.pre`، و`majlis, ou salons de réception`، و`sirop de dattes (dibs)`: كلٌّ مرة، بعلاقة مسمّاة.
- الأرقام والمواسم مطابقة في كل البطاقات (15–20 %، 100 000–120 000 t، 200 000 t، 2021، 127، XIXe، 100 000 arbres، 25–30 kg، المواسم كلها).
- `fruits.bambar.pre`/`post`: `pre` ينتهي بمسافة، و`post` يبدأ بـU+00A0 ثم `;`، كما يقتضي الوسم بينهما.
- `kanar.pre` «الكمثري والهندي» ← `les types poire et indien`: قراءة المترجم سائغة (الأصل لم ينصّص الاسمين بخلاف الثلاثة قبلهما، والإنجليزية فهمتها وصفاً). أبقيتها، والبديل `« Kumthari » et « Hindi »` يُحسم بالأصل عند المالك.
- `le Coran` بلا `saint`: أبقيته على قياس STYLE §5 (لا صيغ تعظيم في النص السياحي)، وهو حكم مدير لا مراجع.

## مرفوع (لم يُحسم هنا)
### للمدير / المسرد
1. **تأييد طلب المترجم بفصل مدخل `hasawi-lime`:** المدخل يجمع «اللومي الأحسائي (البن زهيري) / الليمون الحساوي» تحت `le citron vert Hasawi (Bin Zuhairi)`، وهذا يناقض §9 (`lomi` ≠ `citron vert`، والنسبة تتبع الرسم). أقترح مدخلين: «اللومي الأحسائي (البن زهيري)» ← `le lomi d’Al-Ahsa (Bin Zuhairi)`، و«الليمون الحساوي» ← `le citron vert Hasawi`. وكذلك `fr_known` في `context.json`.
2. **گلوس المسرد `lomi` = `citron vert séché`** صالح للطبخ وحده؛ أقترح إضافة گلوس الثمرة `citron vert d’Al-Ahsa` في المدخل نفسه بشرط السياق (كما في §9).
3. أؤيد بقية طلبات المترجم في notes.md (د) كما هي، مع ملاحظة واحدة: `Khunaizi`/`Mijnaz`/`Ghar` بثقة «غير مؤكد» لأن الحركات غير مضبوطة في الأصل.

### لوكيل التكامل
1. **`{x2}` في `heroSum`:** القالب `Cette page présente {x2} saison par saison` يفترض أن `{x2}` يُخرج العدد مع الاسم بالفرنسية (`19 fruits`)، على نسق `arCount(nFruits, AR_NOUNS.fruit)`. يلزم مقابل فرنسي (مفرد `1 fruit`، جمع `n fruits`)؛ العدد وحده يكسر الجملة.
2. **`{x1}`** يجب أن يبقى `palms.short.fr` (`2,5 millions`)؛ لو صار رقماً مجرداً لصارت `plus de 2 500 000 de palmiers` خطأً نحوياً.
3. **`FruitsView.rare` = `Presque disparue`** (مؤنث، للرمان وحده اليوم). إن وُسمت ثمرة مذكّرة لاحقاً يلزم وسم بحسب الجنس من الكود (لا `disparu(e)`).
4. `fruits.pomegranate` بلا `season`: يظهر غالباً `FruitsView.pending` (`En attente de confirmation`)؛ تحقّق من العرض.

### علل المصدر العربي
- **جديدة (من المراجعة):**
  1. `fruits.fig.pre` «تُزرع غالباً… بجانب اللومي والرمان» بصيغة الحاضر، و`fruits.pomegranate.pre` يقول الرمان «بات شبه منقرض من بساتين الواحة… فالعثور عليه اليوم نادر». تناقض داخلي في الصفحة؛ نُقل كما هو.
  2. `fruits.fig.pre` و`fruits.pomegranate.pre`: «بجانب اللومي» يسمّي الثمرة ويريد الشجرة، معطوفاً على «الرمان/التين» (شجرة). وُضّح بالفرنسية (`arbres à lomi`) بلا زيادة معلومة.
  3. `fruits.melon.alt` بلا «الأصفر» بينما الاسم «البطيخ الأحسائي الأصفر»: ليس خطأً، لكن النص البديل أُخذ حرفياً.
- **من ملاحظات المترجم (أؤكدها):** امتداد «الرطب المتأخر» حتى منتصف أغسطس قبل نهاية الخلاص (`bawakir.pre`)؛ عطف «لومي الواحة» الصيفي بعد «كنار الشتاء» في `heroSum`؛ وسم «شبه منقرض» العام.
- **أصل الحساوي:** لا «حساوي» خارج الأعلام في هذه الدفعة (المعرض علم مستثنى). لا علّة §8.

## التحقق الآلي
سكربت node خارج المستودع: 109 مفتاحاً بترتيب `ar.json`، `{x1}` `{x2}` محفوظان، لا حرف عربي، لا شرطة طويلة، لا قيمة فارغة؛ `seoCore` 58 (30–60)، `description` 159 (110–160)؛ شطرا `bambar` سليمان. `normalizeFr` طُبّق على كل قيمة، و`lintFr`: 0 خطأ، 0 تنبيه.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 8.5 |
| المصطلحات واتساقها | 8.5 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 8.5 |

ما يمنع 9 في الطبيعية: بعض النبذ تحتفظ بسلاسل وصف عربية طويلة (`khalas.pre`، `shishi.pre`) سليمة نحوياً لكنها كثيفة؛ لم أعدها لأنها صحيحة. في المصطلحات: تعارض المسرد `hasawi-lime` مع §9 قائم حتى يُفصل المدخل. في التوطين: `{x2}` و`rare` معلّقان على الكود.
