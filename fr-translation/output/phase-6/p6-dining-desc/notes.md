# ملاحظات الدفعة p6-dining-desc — أوصاف الصفحة (description) لثماني منشآت طعام

**النطاق:** الحقل `description` العربي في `src/content/dining/{7st,ammo,bait-alkoot,baithana,karak-raslan,lava,sharq-alqaisariah,soulaf}.md`. الترجمة من العربية مباشرة؛ فُتحت `description_en` و`description_de` للمقارنة بعد الترجمة لا قبلها، ولم تُستعمل في أي صياغة.
**الملفات:** `ar.json` (النص العربي حرفاً بحرف) · `fr.json` (الترجمة) · `final.json` (بعد `fr-typo fix`) · `context.json` (`area_fr`/`blurb_fr`/`alt_fr`/`body_fr` المنشورة لكل منشأة + الحدود + أطوال العربي والفرنسي).
**لا `title_fr` في مجموعة dining:** الاسم المعروض بالفرنسية هو `name_en` (مداخل المسرد `dining-*`)، فسُجّل في `context.json` بحقل `name_fr_display`.

## 1. الحدّ المقيس

- المخطط (`src/content.config.ts:19-20`): `DESC_MIN = 120`، `DESC_MAX = 158` نقطة ترميز لحقول `description`/`description_en` في dining (السطران 478-479)، و`description_de` بسقف 160 (`SEO_LIMITS.descMax`، السطر 501). لا حقل `description_fr` في dining بعد (INVENTORY §1.2)، فالحد المتوقع له 120–158 على سابقة الحقول الأخرى.
- `tools/check-seo-meta.mjs` و`src/lib/seo-len.mjs`: تحذير دون 110، وإخفاق فوق 160 (C72).
- `check-consistency.mjs` (C24، السطور 1418 و1499): 120–158 للأوصاف المخصّصة.
- **المعتمد في الدفعة:** 120–155 (STYLE §7 و§8.16)، فكل سلسلة تحت أضيق سقف (155) وفوق أعلى حدّ أدنى (120).

| المفتاح | العربي (نقطة ترميز) | الفرنسي بعد `fix` |
|---|---|---|
| `dining/7st#description` | 152 | 155 |
| `dining/ammo#description` | 134 | 151 |
| `dining/bait-alkoot#description` | 145 | 153 |
| `dining/baithana#description` | 133 | 155 |
| `dining/karak-raslan#description` | 134 | 155 |
| `dining/lava#description` | 132 | 148 |
| `dining/sharq-alqaisariah#description` | 135 | 146 |
| `dining/soulaf#description` | 139 | 150 |

الطباعة: `fr-typo fix` ← 3 حقول طُبّعت (مسافات غير منقسمة قبل `;` وداخل `« »`)، ثم `lint` ← 0 خطأ، 0 تنبيه. لا U+2014 ولا U+202F (تحقق بسكربت).

## 2. ما أُسقط أو ضُغط لأن الحد فرضه (STYLE §9.15)

الترجمة الكاملة لكل وصف تقع بين 182 و222 نقطة ترميز؛ فلم يتسع الحد لكل الوقائع في أي منشأة. القاعدة المتبعة: يبقى الاسم والموقع (المدينة + معلم أو طريق) والواقعة المميِّزة للصفحة، ويسقط ما تحمله حقول الصفحة الأخرى المعروضة (`area_fr`، `blurb_fr`، `body_fr`).

| المنشأة | الساقط أو المضغوط | القياس |
|---|---|---|
| 7st | **أُسقطت جملة الاسم المزدوج** «ويكتب اسمه بالصيغتين معاً «مقهى شارع 7 \| 7st»». الصيغة الكاملة بها 222، وأقصر صيغة تحفظها («qui écrit aussi son nom « Maqha Shari’ 7 »») 163. الواقعة منشورة في `body_fr`. | 155 |
| ammo | كلمة «مطعم» (الفئة) لم تُكتب صراحةً: «sert brunch, déjeuner et dîner» تحملها ضمناً؛ و«حي المزروع بالهفوف» صار «à Al-Mazrou’, Al-Hofuf» بلا «quartier». الصيغة بـ«Le restaurant Ammo» وبالحي معاً 166. | 151 |
| bait-alkoot | **«وسط الهفوف التاريخي» صار «à Al-Hofuf»** (القرب من قصر إبراهيم والقيصرية باقٍ). البديل كان إسقاط «يعرّف نفسه» (تحفّظ الإسناد) فقدّمتُ حفظ التحفّظ؛ و«centre historique» في `area_fr` و`blurb_fr` المعروضين. الصيغة الكاملة 174. | 153 |
| baithana | «في آنٍ واحد» ذاب في «Café et restaurant de petit-déjeuner»؛ «يعرّف موقعه بنفسه بأنه» ← «se dit». | 155 |
| karak-raslan | **«المعروف»** في «إناء القهوة العربية المعروف» أُسقط؛ و«إناء القهوة العربية» نُقل بگلوس المسرد `dallah` حرفياً: «la cafetière arabe». | 155 |
| lava | «في مكان واحد» ذاب في الفعل «réunit»؛ «أكثر من موقع» ← «plusieurs adresses» (المعنى نفسه). | 148 |
| sharq-alqaisariah | **أُسقط «حي الرفعة الشمالية»** (معروض في `area_fr`)؛ وجملة «اسمه الرسمي «مطعم شرق»، و«القيصرية» تسمية فرعه لا جزء من اسمه» ضُغطت إلى «« Al-Qaisariyah » désigne sa succursale, non son nom officiel» (الاسم الرسمي مذكور قبلها فاعلاً: «le Sharq Restaurant»). الصيغة بالحي 168. | 146 |
| soulaf | لم تُذكر الصيغتان «السُّلاف والسُّلافة» (منشورتان في `body_fr`: « sulaf » و« sulafah »)؛ «أوّل ما يُعصر من الشيء» ← «le premier jus d’une chose» («premier jus» يحمل معنى العصر)؛ «وخالصه وصفوته» ← «le plus pur» (اللفظان مدموجان). الصيغة بـ«pressé» و«sa part la plus pure» 159. | 150 |

## 3. اختيارات الصياغة ومطابقة المنشور

- «ويعرّف نفسه بـ…» ← «se présente par…» في أربع منشآت، على صياغة `body_fr` المنشورة لكل منها (تحفّظ الإسناد إلى المنشأة لا إلى الموقع).
- الأعلام كما في `body_fr`/`area_fr` والمسرد: `Qasr Ibrahim` (بلا گلوس «fort Ibrahim»: الگلوس لأول ورود في **المتن** وحده، STYLE §5)، `le souk Al-Qaisariyah`، `le souk Al-Hamidiyah`، `la route du Roi-Abdullah`، `la route Al-Khaleej` (لا «Golfe»: اسم شارع مستثنى)، `la route du Qatar`، `le quartier Al-Rifaa Nord`، `Al-Mazrou’`، `Al-Olaya`، `Al-Rawdah`، `Al-Hofuf`، `la vieille ville d’Al-Hofuf`، `café de spécialité`، `« dallah Al-Raslan »`.
- أسماء المنشآت = `name_en` بايتاً بايتاً: `7st. Speciality Coffee`، `Ammo`، `Bait Al-Koot`، `Baithana`، `Raslan`، `Lava`، `Sharq Restaurant` (بأداة «le» كما في `body_fr`)، `Soulaf Coffee`.
- «مطعم ومقهى» ← `restaurant-café` كما في `body_fr` للافا.
- «الإسبريسو» ← `espresso` كما في `body_fr` لـ7st (لا «expresso»؛ اتساق مع المنشور).
- «بيت أحسائي قديم» ← «une vieille maison d’Al-Ahsa» (قاعدة النسبة: `d’Al-Ahsa`، STYLE §3)، مطابق لـ`body_fr`.
- «طريق قطر» يُعرف «محلياً» ← «dite localement route du Qatar» بين قوسين يسمّيان علاقتهما (STYLE §8.7).
- كل وصف يبدأ بالاسم أو يحمله فاعلاً في الجملة الأولى، ولا رقم فيه غير رقم العربية (2024 لآمو، مايو 2024 لبيت الكوت).

## 4. تعارض العربية مع الإنجليزية/الألمانية (العربية حاكمة؛ للعلم)

- **sharq-alqaisariah:** `description_en` جملتها الثانية «Its Al-Ahsa branch was the brand's first» لا «القيصرية تسمية فرعه»؛ و`description_de` تذكر الأطباق (الرز الحساوي، كيكة التمر) لا التسمية. ثلاث لغات بثلاثة مضامين للجملة الثانية.
- **7st:** `description_de` تذكر الافتتاح 2025، والعربية لا تذكره في الوصف (مذكور في `body_fr`). `description_en` تُسقط «القهوة المختصة والإسبريسو».
- **bait-alkoot:** `description_en` تُسقط «يعرّف نفسه بالقهوة المختصة والشاي والحلويات».
- **ammo:** `description_en` تُسقط «يقدّم البرانش والغداء والعشاء».
- **baithana:** `description_de` تقول «lehmverputzt» و«vor allem mit seinem Frühstück»، والعربية «بيت أحسائي قديم» و«مقهى ومطعم فطور في آنٍ واحد».
- **lava:** `description_en`/`de` تُسقطان «وللعلامة أكثر من موقع في الأحساء».
- **soulaf:** `description_en` تُسقط «طريق الملك عبدالله» و«خالصه وصفوته».

## 5. أخطاء مظنونة في الأصل العربي (لم يُصلح شيء)

- لا خطأ وقائعي ظاهر في الأوصاف الثمانية.
- ملاحظة على baithana: الوصف يقول «في الهفوف القديمة» و`area` يقول «حي الرفعة الشمالية»؛ المتن يوفّق بينهما (العنوان على خرائط قوقل في الرفعة الشمالية، المجاور لحي الكوت). ليس تناقضاً لكنه قد يُقرأ كذلك من الوصف وحده؛ نُقل كما هو.
- ملاحظة على 7st: الصيغة العربية «مقهى شارع 7، ويكتب اسمه…» — الواو قبل «يكتب» بعد الفاصلة اعتراضية؛ سليمة نحواً، لا أثر لها في الترجمة.

## 6. glossary-requests

| الصيغة المستعملة | العربي | المصدر | الثقة |
|---|---|---|---|
| `la « dallah Al-Raslan »` | دلة الرسلان | `body_fr` المنشور لرسلان | مرجّح |
| `restaurant-café` | مطعم ومقهى | `body_fr` المنشور للافا | مرجّح |
| `espresso` | إسبريسو | `body_fr` المنشور لـ7st (لا «expresso») | مرجّح — يحتاج حكماً موحّداً إن ورد في صفحات أخرى |
| `Al-Mazrou’` (U+2019) | المزروع | `area_fr`/`body_fr` المنشوران؛ المسرد `mazrou` يكتبها بـASCII `'`، و`fr-typo` يوحّدها إلى `’` | مؤكد — يُقترح تحديث المسرد بالرمز الطباعي على سابقة `shubah` |

## 7. ما يلزم للنشر (خارج هذه الدفعة)

لا حقل `description_fr` في مخطط dining ولا فرع له في `DiningDetailView.astro:246` (INVENTORY §1.2): إدخال هذه الأوصاف يحتاج قرار المنتج ثم إضافة الحقل على سابقة `description_de` بحدّ 120–158. لم يُعدَّل شيء خارج مجلد الدفعة.
