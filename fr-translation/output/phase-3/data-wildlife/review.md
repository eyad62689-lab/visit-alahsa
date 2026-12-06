# data-wildlife — تقرير المراجع

مراجع مستقل (لم يترجم الدفعة). 97 مفتاحاً قوبلت بـ`ar.json` مفتاحاً مفتاحاً ثم قُرئت الفرنسية وحدها. `fr.rev.json` طُبّع بـ`normalizeFr` وفُحص بـ`lintFr`: 0 خطأ في كل مفتاح؛ المفاتيح بترتيب `ar.json`؛ لا نوائب في الدفعة؛ لا حرف عربي ولا شرطة طويلة. تنبيه واحد على مستوى الصفحة المجمّعة («أقواس تفسيرية متكاثرة»، 5 > 3): الأقواس في حقول مستقلة (`(SPA)` أول ورود، و`(en arabe)` ×3 في المراجع المأذونة بحكم المدير) لا في فقرة واحدة؛ لا يُعدَّل.

## التعديلات (4)

| # | المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|---|
| 1 | `text.facts.2.t` | de la zone humide couverte de roseaux en 2020, selon une étude par satellite | de la zone humide était couverte de roseaux en 2020, selon une étude par satellite | fidélité | «نحو 24% من الأرض الرطبة **غطّاها** القصب»: الشارة مع `Environ 24 %` كانت تُقرأ «24 % من الأرض الرطبة المكسوّة بالقصب» (نسبة من المكسوّ لا نسبة المكسوّ). الفعل يعيد الواقعة. |
| 2 | `text.other.0` | Parmi les poissons du lac étudiés figurent… | Parmi les poissons du lac sur lesquels ont porté des études figurent… | naturel · fidélité | «التي **تناولتها الدراسات**»: `du lac étudiés` يلتبس (اسم المفعول يلي `lac`)، والفاعل «الدراسات» سقط. |
| 3 | `text.other.1` | des métaux lourds au-delà des limites internationales admises, et en ont aussi détecté dans les tissus de ses poissons | des teneurs en métaux lourds supérieures aux limites internationales admises, et ont aussi détecté ces métaux dans les tissus de ses poissons | langue · fidélité | «معادن ثقيلة **تتجاوز الحدود**»: التجاوز للتركيز لا للمعادن (`des métaux… au-delà des limites` غير سليم). و«**ورصدتها** في أنسجة أسماكها» = رصد المعادن نفسها، لا بالضرورة فوق الحد؛ `ces métaux` يحفظ ذلك بعد أن صار السابق `teneurs`. |
| 4 | `birds.pied-kingfisher.name` | Martin-pêcheur pie | Alcyon pie | terminologie | قيد الدفعة: «أسماء الطيور… بأسمائها الفرنسية المعتمدة (CINFO/Avibase)». الاسم المعتمد لـ*Ceryle rudis* عند CINFO هو `Alcyon pie`؛ `Martin-pêcheur pie` اسم شائع غير معتمد. وصف `note` («Martin-pêcheur noir et blanc» لـ«صيّاد سمك أبيض وأسود») يبقى: وصف عائلي لا اسم نوع. |

## أحكام المدير المطبَّقة

- **`(en arabe)`** بعد عناوين المراجع المترجمة (`refs.0/8/9.note`): مقبول، موحّد في المواضع الثلاثة.
- **«درسة الشعير» (`text.listNote`):** لا اسم علمي لها في `context.json` ولا في `src/data/asfar-wildlife.ts` (ترد في `listNote` وحده، بلا بطاقة ولا `sci`). فلا يُثبَت نوع فرنسي معتمد، وتبقى صيغة المترجم `le « dirsat al-sha’ir », un bruant,` **بثقة «غير مؤكد»**. ملاحظة: البدل `un bruant` مأخوذ من الإنجليزية («a bunting») لا من العربية؛ أبقيته لأن حكم المدير أبقى صيغة المترجم، ولأن الجنس (Emberiza) هو المقابل الشائع للاسم العربي. المرجّح `Bruant proyer` (*Emberiza calandra*) ولم يُكتب لأن الأصل لا يحدّد النوع.

## ما أبقيته مع اعتراض

- لا شيء.

## ما أبقيته بلا تعديل بعد فحص (للسجل)

- `belts.*.before` بصيغة `Elle est dominée par…,` + الاسم العلمي بدلاً + `after`: سليم نحوياً مع القالب `{before} <i>{sci}</i>{after}`، و`il couvrait` في `belts.0.after` يعود إلى `le roseau`. `belts.1.after`/`belts.2.after` («.») غائبتان عن الحزمة: للتكامل.
- «الطيور أشهر ما في البحيرة» ← `Les oiseaux font la renommée du lac`: أمين.
- «المستوطنة» ← `sédentaires`: المصطلح الطيوري الصحيح للمقيم.
- `text.photosNote` «تعريفية بالأنواع» ← `servent à identifier les espèces`: مقبول (الصور للتعرّف على شكل النوع).
- `belts.3.after` `cite aussi`: «و» الوصل في الأصل؛ `aussi` لا تضيف واقعة.
- `L’encyclopédie Saudipedia` أول ورود في ترتيب القراءة (`belts.3.after`) ثم `Saudipedia`: مطابق للمسرد.
- أسماء الأنواع الأربعة عشر الأخرى طابقتها بالاسم العلمي في الكود: معتمدة CINFO.

## علل المصدر العربي

- **`text.birds.1`** (سجّلها المترجم وأؤيدها): «مرزات البطائح» جمعاً و«العقاب المنقّط الكبير» مفرداً جنساً في الجملة نفسها؛ نُقلا كما هما.
- **`text.listNote`:** «درسة الشعير» بلا اسم علمي ولا بطاقة، فلا تُعرَّف بنوع في أي لغة إلا بالإنجليزية التي أضافت «a bunting» من عندها. يقترح إضافة `sci` في المصدر إن ثبت النوع في تقرير واس.
- **`text.tips.3.t` × `text.facts.3.t`:** الأولى «أعلنت… تحويل البحيرة إلى محمية» والثانية «خصّصتها… لإقامة محمية» عن الخبر نفسه (2019)؛ صيغتان مختلفتان للواقعة في المصدر، نُقلت كلٌّ كما هي.

## للتكامل

- `asfar-wildlife.fr.ts` يلزمه `"belts.1.after": "."` و`"belts.2.after": "."` (غائبان عن `ar.json`، كما في `de`).
- `P.colon` للفرنسية `' : '` بعد `photoBy` و`source`.
- توحيد `image(s) satellitaire(s)` مع data-unesco (متّسق الآن في الدفعتين).

## glossary-requests (موقف المراجع)

| العربي | صيغة المترجم | موقفي |
|---|---|---|
| وكالة الأنباء السعودية (واس) | `l’Agence de presse saoudienne (SPA)` ثم بلا اختصار | أؤيد (مرجّح). |
| صحيفة عاجل | `le journal Ajel` | أؤيد، على سابقة `journal Al-Yaum`. |
| مراجعة علمية | `une synthèse scientifique` | أؤيد (`revue` تُقرأ مجلة). |
| السبخة | `la sebkha` | أؤيد (مؤكد). |
| الرفراف الأبقع | `Martin-pêcheur pie` | **أعترض** ← `Alcyon pie` (CINFO)، التعديل 4. |
| الشنان | `le shinan` | أؤيد بثقة «غير مؤكد». |
| الأرطى | `l’arta` | أؤيد (مرجّح). |
| نوع من الهرم | `une espèce de zygophylle` | أؤيد (مرجّح). |

## الحصيلة

- التعديلات: 4 (fidélité 1، naturel · fidélité 1، langue · fidélité 1، terminologie 1).
- مُبقى مع اعتراض: 0. علل مصدر: 3. للتكامل: 3.

## الدرجات بعد التصحيح (/10)

| المعيار | الدرجة | ما يمنع 9 |
|---|---|---|
| الدقة والأمانة | 9 | — |
| الطبيعية والسلاسة | 9 | — |
| المصطلحات واتساقها | 9 | «درسة الشعير» غير مؤكدة بطبيعة المصدر. |
| الملاءمة الثقافية والأسلوب | 9 | — |
| سلامة اللغة والطباعة | 9 | — |
| اكتمال التوطين | 8.5 | `belts.1/2.after` و`P.colon` معلّقان على التكامل. |
