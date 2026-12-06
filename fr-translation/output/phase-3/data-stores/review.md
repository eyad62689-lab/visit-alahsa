# data-stores — مراجعة (réviseur)

158 مفتاحاً (مفاتيح `stores.*` في `ui.ts`، وقالب `seoCore`، ودليل المتاجر: SEO والأقسام و39 متجراً و10 أسئلة). المقابلة مفتاحاً مفتاحاً مع `ar.json`، ثم قراءة عمياء للفرنسية وحدها. المرجع: STYLE.md (§8 و§9)، `phase-3/rulings.md` (§8–§10 خصوصاً)، `sample-1/rulings.md`، المسرد، `memory/flagged.md`.

## 1. التعديلات

| # | المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|---|
| 1 | store-04.description | du citron vert Hasawi séché. | du lomi Hasawi (citron vert d’Al-Ahsa). | terminologie (حكم المدير) | rulings §9: «اللومي الحساوي» ← `lomi Hasawi` (لا يُبدَّل اللومي بالليمون)، و`séché` لا تُضاف بلا «مجفف» في الأصل؛ وهذا أول ورود للومي في الصفحة، وسياقه متجر لا طبخ ← الگلوس `(citron vert d’Al-Ahsa)` (§9، الفقرة 4). |
| 2 | store-08.description | du lomi (citron vert séché) | du lomi | terminologie (حكم المدير) | الأصل «اللومي» بلا «مجفف»؛ والگلوس انتقل إلى أول ورود (#1) فلا يتكرر (STYLE §5). |
| 3 | store-26.description | transforme le citron vert Hasawi séché en | transforme le lomi Hasawi en | terminologie (حكم المدير) | «تحوّل اللومي الحساوي» ← `lomi Hasawi` (§9)؛ ويتسق مع اسم العلامة `Lomi Hasawi` و`lomi moulu` في الجملة نفسها. |
| 4 | faq.6.q | le citron vert Hasawi séché | le lomi Hasawi | terminologie (حكم المدير) | «كيف يُستخدم اللومي الحساوي» (§9). |
| 5 | faq.6.a | Le citron vert Hasawi séché est | Le lomi Hasawi est | terminologie (حكم المدير) | «يُستخدم اللومي الحساوي» (§9). الجملة التالية `Les citrons verts sont séchés au soleil` باقية: الأصل «يُجفف الليمون» (التجفيف في الأصل، و«الليمون» ← `citron vert`)، وهي التي تشرح اللومي داخل الإجابة. |
| 6 | store-09.description | des produits au citron. | des produits au citron vert. | terminologie (حكم المدير) | rulings §9: «الليمون» (ليمون الأحساء الأخضر) ← `citron vert`؛ والمسرد `lemon-farm`: «لا citron مجرداً = lemon». المترجم اتبع الإنجليزية lemon، والعربية حاكمة. |
| 7 | faq.2.a | Un bisht original est cousu à la main | Un bisht original est tissé à la main | fidélité | «البشت الأصلي **يُحاك** يدوياً باستخدام خيوط الزري»: الحياكة نسج لا خياطة. والصفحة تفرّق: «مخيطة يدوياً» (store-15) ← `cousus à la main` باقية، و«يفصّل» (store-17) ← `Confectionne`. |
| 8 | store-16.description | faits main, brodés de fils « zari » de plusieurs types | faits main, aux fils « zari » de plusieurs types | fidélité | «بأنواع زري متعددة»: لا «تطريز» في الأصل؛ `brodés` تضيف تقنية لم يقلها (§8.2). |
| 9 | store-18.description | brodés de zari argenté et doré | aux fils « zari » argentés et dorés | fidélité / typo | «بزري فضي وذهبي»: كسابقه بلا `brodés`؛ و`« zari »` بمزدوجتين ومع `fils` كما في store-16 وfaq.2.a (اتساق العلم الطباعي في الصفحة، §9.13). |
| 10 | faq.1.q | Où acheter de véritables dattes d’Al-Ahsa en ligne ? | Où acheter en ligne des dattes d’Al-Ahsa d’origine ? | terminologie | «تمور الأحساء الأصلية» في السؤال والجواب لفظ واحد: الجواب `d’origine` والسؤال `véritables` (§9.8: كلمة عربية واحدة = مقابل واحد). وحُذف بذلك مقيَّد (`véritable`). |
| 11 | seo.meta_description | …riz Hasawi, dans un annuaire qui vous mène à chacune. | …riz Hasawi. Un seul annuaire vous mène droit à chacune. | fidélité | «في دليل **واحد** يوصلك إلى كل متجر **مباشرة**»: سقط «واحد» و«مباشرة». الطول بعد التعديل 152 (110–160). |

**حكم المدير لتوحيد الطرق والمنشآت والفروع والجلسات (dining-a/dining-b/data-stores):** فُحص على الدفعة: لا «طريق» ولا «شارع» ولا «فرع» ولا «جلسات» في `ar.json` (صفر ورود)، ولا منشأة بلقب ملكي؛ فلا تعديل يلزم منه.

**الحصيلة:** 11 تعديلاً في 11 مفتاحاً من 158: terminologie 7 (منها 6 بحكم rulings §9) · fidélité 4 (منها #9 مع typo). لا تعديل في مفاتيح الواجهة `ui:stores.*` ولا في الأسماء والمنصات.

## 2. ما أبقيته مع اعتراض أو ملاحظة

| المفتاح | الصيغة الباقية | الملاحظة | لماذا بقيت |
|---|---|---|---|
| store-15.description | des mashalih (autre nom de ces manteaux) | الأصل يقرن «بشوتاً ومشالح» كأنهما صنفان، والگلوس يجعلهما اسمين لشيء واحد. | لغوياً المشلح هو البشت (اسمه في نجد والحجاز)، فالگلوس صحيح؛ والبديل `(manteaux traditionnels)` يكرر گلوس bisht قبله مباشرة. للمدير إن رأى الاقتران صنفين. |
| store-36.description | faturan (résine)، yusr (corail noir) | الگلوسان من الإنجليزية لا من الأصل. | گلوس الدخيل الباقي بلفظه مطلوب (STYLE §5) والإنجليزية تُستشار عند الغموض؛ **طلب مسرد** (غير مؤكد). |
| store-24.description | un livreur attitré | «مندوب خاص»: مندوب توصيل (الاستعمال السعودي) أم ممثل مبيعات (الإنجليزية representative)؟ | السياق «داخل الأحساء» في متجر مؤونة يرجّح التوصيل؛ الغموض مسجّل. |
| store-09 / store-23 | `citron vert` (منتجات الليمون) / `citron vert Hasawi pressé` | المترجم: «ليمون مطلق بلا حساوي». | §9 يحسمه (#6). |
| alsheraa.description | « shaabiyat » | المدلول غامض («شعبيات»: أصناف تمر شعبية؟). | لا يُرقَّع؛ للمدير. |
| store-26.description | maaboj | بلا گلوس، والمدلول مجهول. | لا يُخترع شرح؛ للمدير. |
| ui:stores.logoAlt | Logo {name} | `Logo de {name}` أطبع، لكن `{name}` قد يبدأ بـ`Al-` فيلزم إدغام لا يملكه القالب. | الصيغة سليمة لكل قيمة ممكنة (rulings §10، القوالب). |
| meta_description | produits authentiques | «الأصلية» بثلاثة مقابلات في الصفحة: `authentiques` (الوصف)، `d’origine` (faq.1). | حقل SEO منفصل؛ `d’origine` في الوصف (`produits d’origine d’Al-Ahsa`) ثقيلة. أوحّد إن أراد المدير. |
| faq.2.a | inscrit sur la liste du patrimoine culturel immatériel de l’UNESCO depuis 2025 | واقعة في الأصل لم تُتحقق. | علّة مصدر محتملة (مدقق الحقائق)؛ لا تُصلح في الترجمة. |

## 3. أحكام في ملاحظات المترجم (notes.md)

- **(أ) أسماء المتاجر:** rulings §10 يحسمها: الصيغة اللاتينية المعروضة في نسخ الموقع الأخرى، كي لا يظهر المتجر باسمين، بثقة «غير مؤكد». السكربت يثبت تطابق الأسماء الـ39 بايتاً بايتاً مع `context.json → en`. تنبيه المترجم (أسماء تبدو ترجمة إنجليزية من الموقع) في محله، ويبقى للمالك على كل اللغات لا للفرنسية وحدها.
- **(ب) «الحساوي» خارج الأعلام** ← `d’Al-Ahsa` (store-03، 04، 06، 11، 24): صحيح (rulings §8)؛ علل مصدر.
- **(ج) اللومي:** `citron vert Hasawi séché` مخالف لـrulings §9 من جهتين (اللومي ← `lomi`، و`séché` بلا «مجفف»): صُحّح في خمسة مفاتيح (#1–#5). «اللومي المجفف» (store-23) ← `lomi séché` صحيح (الأصل يقول «المجفف»).
- **(ج) `le riz Hasawi rouge`** (faq.0.a): صحيح؛ اللون في الأصل («الأرز الحساوي الأحمر») وحكم العينة 8 يخص الگلوس.
- **(ج) `authentique/véritable`:** بعد #10 لم يبقَ `véritable`؛ `authentiques` (الوصف) و`authenticité` (faq.0.a) في حقلين منفصلين، كلٌّ مرة واحدة.
- **(ج) الاتفاقية الخليجية** ← `l’accord économique entre les pays du golfe Arabique`: مقبول (قرار الخليج العربي، ولا اسم رسمي في الأصل).
- **(ج) «يُنصح» ← أمر بـvous:** مقبول؛ الأصل يخاطب الزائر بالنصح، وفاعله القارئ.
- **(هـ) «يُحاك»:** المترجم `cousu` (يُخاط/يُنسج) ← `tissé` (#7).
- **(هـ) store-30 «والطباعة الحرارية»** والتباسها، و**store-11 «يدوي»**: الالتباس باقٍ كما في الأصل، صواب.
- **(هـ) store-34 «مفارش طاولات» ← `nappes`:** صحيح بالعربية (المفرش أعمّ من runner).

## 4. ما يُرفع للمدير

1. **المسرد `hasawi-needlework`** («الحياكة الحساوية» ← `la couture Hasawi`، غير مؤكد) يعارض قراءة «الحياكة» نسجاً (#7). أقترح للمدخل `le tissage Hasawi` أو `les travaux d’aiguille Hasawi` بعد حكم المالك؛ لم أغيّر شيئاً مبنياً عليه في هذه الدفعة (لا ورود للعلم فيها).
2. **مدخل المسرد `lomi` وگلوسه `citron vert séché`:** rulings §9 يقصره على سياق الطبخ. أقترح إضافة ملاحظة الگلوسين إلى المدخل نفسه، كي لا يتكرر الخطأ في data-markets-tools وغيرها. وكذلك `fr_known` في context.json لهذه الدفعة لا يذكر `lomi Hasawi`.
3. **طلبات المسرد** (من notes، أؤيدها كلها): maamoul، loukoum aux dattes، أصناف التمر (Saqai، Sukkari، Ajwa، Halibi، Ghar)، mashalih، fil « zari »، chapelet (de prière)، poil de chèvre (المرعز: غير مؤكد)، poil de chameau، huile de oud، brûlerie، Mahally، le Centre national des palmiers et des dattes، faturan، yusr. وأضيف: `lomi Hasawi` (rulings §9) وصيغة «يُحاك» `tissé à la main`.
4. **علل مصدر** (من notes §و، أؤيدها): دعاوى faq.2 (اليونسكو 2025)، faq.4 (الاتفاقية)، faq.9 (معايير المركز)؛ تعارض «موثقة/معتمدة/أصالة مضمونة» مع `ui:stores.disclaimer`؛ «يُجفف الليمون تحت أشعة الشمس» (faq.6).

## 5. الفحص الآلي (بعد التعديل)

سكربت node خارج المستودع: المفاتيح 158 بالترتيب نفسه، بلا قيمة فارغة · النوائب `{n}` `{name}` `{x1}` محفوظة حرفياً في كل مفتاح · `seo.title_tag` = 39 نقطة ترميز (30–60) · `seo.meta_description` = 152 (110–160) · أسماء المتاجر الـ39 مطابقة لـ`context.json` بايتاً بايتاً · لا `séché` في مفتاح لا يحمل أصله التجفيف (التقط faq.6.a «يُجفف» فأُقرّ) · `Hasawi` في الأعلام المعتمدة وحدها · لا «يُحاك» مترجمة خياطةً · `normalizeFr` مطبَّقة · `lintFr`: 0 خطأ، 0 تنبيه. ترتيب ورود اللومي: store-04 أولاً، والگلوس فيه وحده.

## 6. الدرجات بعد التصحيح (/10)

| المعيار | الدرجة | ما يمنعه من 9 / 10 |
|---|---|---|
| الدقة والأمانة | 9 | گلوسا faturan وyusr من الإنجليزية. |
| الطبيعية والسلاسة | 9 | — |
| المصطلحات واتساقها | 8,5 | الأصناف والحرف خارج المسرد، و«الأصلية» بمقابلين بين الوصف والأسئلة. |
| الملاءمة الثقافية والأسلوب السياحي | 9 | — |
| سلامة اللغة والطباعة | 9,5 | — |
| اكتمال التوطين | 8,5 | أسماء متاجر تبدو ترجمة إنجليزية لا اسماً معلناً (للمالك)، و`shaabiyat`/`maaboj` بلا مدلول. |
