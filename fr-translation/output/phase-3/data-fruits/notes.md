# data-fruits — ملاحظات المترجم

109 مفتاحاً، من العربية مباشرة. طُبّعت الطباعة بـ`normalizeFr` من `tools/fr-typo.mjs` (U+00A0 والفاصلة العليا ’)، و`node tools/fr-typo.mjs lint phase-3`: 0 خطأ، 0 تنبيه. الطول: `seoCore` 58 نقطة ترميز، `description` 158.

## (أ) مواضع استشارة الإنجليزية
- `fruits.kanar.pre` «إضافة إلى الكمثري والهندي»: لا تنصيص في العربية ولا شرح، بخلاف الأنواع الثلاثة قبلها. الإنجليزية فهمتها وصفاً (pear-like and Indian types)، فنقلتها `les types poire et indien`. إن كانا اسمَي صنفين فالبديل `« Kumthari » et « Hindi »` (غير مؤكد).
- `FruitsView.heroSum`: بنية `{x1}` و`{x2}` من `context.json → exprs` ومن `src/data/oasis-facts.ts` (`palms.short.fr` = «2,5 millions»)، فصيغت `plus de {x1} de palmiers`. **`{x2}` يجب أن يُخرج العدد مع الاسم** (`19 fruits`) على نسق `arCount`، لا العدد وحده. على التكامل توفير ذلك.

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
- `heroSum`: الإنجليزية تضيف «golden» و«famous»، والعربية بلا صفات («رطب الصيف… لومي الواحة»). اتُّبعت العربية.
- `fruits.lomi.name` وكل «اللومي الأحسائي»: الإنجليزية «Hasawi Lime»، والعربية «الأحسائي». انظر (د) بند المسرد.
- `fruits.bambar.post`: الإنجليزية «sebestan, mkheit, hambu»؛ نُقحرت الأسماء من الرسم العربي: `sabastan, mukhait, hambu`.
- `fruits.raziz-tamr.alt`/`pre`: الإنجليزية «sifsif»؛ الرسم العربي «السفسيف» ← `safsif`.

## (ج) ما أظنه خطأ أو التباساً في الأصل العربي (لم يُصلح)
1. `fruits.bawakir.pre`: «يمتد الرطب **المتأخر**… حتى منتصف أغسطس»، بينما رطب الخلاص في بطاقته حتى «أواخر أغسطس»، وسطر موسم البواكير نفسه «حتى أكتوبر». المتأخر ينتهي قبل الخلاص؟ تُرجم كما هو.
2. `FruitsView.heroSum`: «تعرض… {x2} بمواسمها: من رطب الصيف إلى كنار الشتاء **ولومي الواحة**»؛ اللومي صيفي، فعطفه على «كنار الشتاء» بعد «إلى» يوهم أنه في آخر المدى. تُرجم بالترتيب نفسه.
3. `FruitsView.rare` «شبه منقرض» وسم عام، والثمرة الموسومة الوحيدة الرمان (مؤنث بالفرنسية) ← `Presque disparue` (حسب ملاحظة المسرد `ahsa-pomegranate`). إن وُسمت ثمرة مذكّرة لاحقاً فلا يتفق الوسم.
4. `fruits.pomegranate` بلا حقل `season` في الأصل (يظهر وسم «بانتظار التأكيد» غالباً): ليس خطأً، للعلم فقط.
5. `fruits.lomi.pre` يكاد يطابق حرفياً `events:lomi.sections.0.ps.*` في data-events؛ حُفظ الاتساق مع ترجمة تلك الدفعة (`jamid`، `arbres à lomi en production`، `Chambre d’Al-Ahsa`).

## (د) طلبات المسرد (glossary-requests)
| العربي | الصيغة المستعملة | الثقة | المصدر/الأساس |
|---|---|---|---|
| اللومي الأحسائي (البن زهيري) | `Lomi d’Al-Ahsa (Bin Zuhairi)` | مرجّح | **تعارض مع المسرد** `hasawi-lime` و`fr_known` (`le citron vert Hasawi (Bin Zuhairi)`). قدّمت قرار المالك (النسبة «الأحسائي» ← `d’Al-Ahsa`، و«الحساوي» للأعلام المستثناة وحدها) و`phase-3/rulings.md` §2 («الحكم لرسم الأصل العربي في كل موضع») وسابقة data-events (`Le lomi d’Al-Ahsa (Bin Zuhairi)`). المطلوب: فصل المدخل إلى «اللومي الأحسائي» ← `le lomi d’Al-Ahsa` و«الليمون/اللومي الحساوي» ← `citron vert Hasawi`. إن حكم المدير بالمسرد فالتبديل في `name` و`alt` و`description` |
| اللومي (گلوس أول ورود) | بلا گلوس في `heroSum` | — | گلوس المسرد `citron vert séché` خاطئ هنا: الصفحة عن الثمرة الطازجة. اقتراح گلوس سياقي `citron vert` أو تركه (البطاقة تحت «Agrumes») |
| الرطب | `datte(s) fraîche(s)`؛ `routab` گلوساً | مرجّح | المسرد `dates` («les dattes fraîches (routab)» — يُحسم في المعايرة). سطر الموسم «رطباً: … • تمراً: …» ← `Dattes fraîches : … • Dattes mûres : …` |
| التمر (مرحلةً) | `datte mûre`؛ `tamr` گلوساً في `barhi.pre` | مرجّح | مقابل «رطب» |
| البلح (البسر) | `balah (ou bisr)` | مرجّح | الرسم العربي |
| الطيار، المجناز، الغر | `Tayyar`، `Mijnaz`، `Ghar` | مرجّح / غير مؤكد / غير مؤكد | نقحرة من الرسم (المجناز بـj لا g المصرية في الإنجليزية «Mignaz»؛ حركة الميم والغين غير مضبوطة) |
| الخنيزي | `Khunaizi` | غير مؤكد | تصغير «خنيزي» من الرسم؛ الإنجليزية «Khneizi» |
| أم رحيم، الزاملي، الهلالي | `Umm Rahim`، `Zamli`، `Hilali` | مرجّح | الرسم العربي |
| الشبيبي، الشهل، الوصيلي، الحاتمي، الكاسبي | `Shubaibi`، `Shahl`، `Wusaili`، `Hatimi`، `Kasbi` | مرجّح | الرسم العربي |
| التفاحي، أم صليم، الصيني (أنواع الكنار) | `« Tuffahi »`، `« Umm Sulaim »`، `« Sini »` | مرجّح | الرسم العربي، بالتنصيص كالأصل |
| السفسيف | `le « safsif »` | غير مؤكد | الرسم العربي (الإنجليزية sifsif) |
| الجميد (عصير اللومي) | `le « jamid »` | مرجّح | سابقة data-events |
| السبستان، المخيط، الهمبو | `sabastan`، `mukhait`، `hambu` | غير مؤكد | الرسم العربي؛ «sébeste» اسم فرنسي لثمرة Cordia myxa لم أستعمله (يُنقل الاسم العربي لا يُترجم؛ ويُحسم مع ملاحظة المسرد `ahsa-bambar`) |
| السدر | `le sidr, ou jujubier` | مرجّح | Ziziphus spina-christi؛ متسق مع گلوس `ahsa-kanar` |
| وكالة الأنباء السعودية «واس» | `l’Agence de presse saoudienne (SPA)` | مرجّح | الاسم المستعمل في خدمتها الفرنسية؛ الاختصار اللاتيني SPA مقابل «واس» |
| مركز النخيل والتمور بالأحساء | `le Centre des palmiers et des dattes d’Al-Ahsa` | غير مؤكد | ترجمة بالقاعدة |
| غرفة الأحساء | `la Chambre d’Al-Ahsa` | مرجّح | سابقة data-events (`events:lomi.org`) |
| القصيم | `Al-Qassim` | مرجّح | قاعدة `Al-` للأعلام |
| القرآن الكريم | `le Coran` | مرجّح | الصفة التعظيمية لم تُنقل على قياس STYLE §5 (الصيغ الدينية)؛ البديل `le saint Coran` |
| بنوك الأصول الوراثية للنخيل | `banques de ressources génétiques du palmier dattier` | مرجّح | مصطلح FAO الفرنسي |
| بطاقات الثمار (`tables:fruitsCaption`) | `fiches des fruits` | مرجّح | على قياس `fiche de visite` |

## (هـ) الصور
- لا نص بديل يحيل إلى صورة بنص عربي مدموج. `fruits.bambar.pre`/`post` شطران حول الاسم العلمي (وسم في القالب): `pre` ينتهي بمسافة، و`post` يبدأ بمسافة غير منقسمة U+00A0 ثم `;` (لا ينكسر السطر قبل الفاصلة المنقوطة بعد الوسم).

## قرارات توحيد داخل الدفعة
- «رطباً/تمراً» في كل أسطر الموسم ← `Dattes fraîches` / `Dattes mûres`.
- «بساتين» ← `jardins` (ملاحظة المسرد `palm-grove`)، و«مزارع النخيل» ← `palmeraies`، و«مزارع الأحساء» ← `fermes`.
- «العريقة/التراثية» للثمار ← `de longue tradition` / `traditionnel`.
- زرا النبذة إجراء واجهة ← مصدر: `Lire la présentation` / `Masquer la présentation`.
