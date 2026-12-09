# مراجعة — about (phase-2)

المراجع المستقل، مقابل `ar.json` (كتلة `ar` في `src/components/views/AboutView.astro`) مفتاحاً مفتاحاً، ثم قراءة الفرنسية وحدها. 25 مفتاحاً، **5 تعديلات**.

## التعديلات

| المفتاح | قبل | بعد | الفئة | السبب |
|---|---|---|---|---|
| `about:lead` | …consacré au gouvernorat d’Al-Ahsa, dans la Province orientale d’Arabie saoudite, la plus grande oasis du monde, inscrite… depuis 2018. Ce n’est pas un organisme gouvernemental ; il ne représente aucune autorité officielle et ne vend rien. | …consacré au gouvernorat d’Al-Ahsa, la plus grande oasis du monde, inscrite sur la Liste du patrimoine mondial de l’UNESCO depuis 2018 et située dans la Province orientale d’Arabie saoudite. L’initiative n’est pas un organisme gouvernemental, ne représente aucune autorité officielle et ne vend rien. | naturel / langue | (1) بالفرنسية يلتصق البدل «la plus grande oasis du monde» بأقرب اسم قبله فيُقرأ وصفاً لـ«Arabie saoudite» أو «Province orientale». التقديم يعيده إلى ما يعود إليه في العربية (المحافظة) بلا إضافة ولا حذف، ويبقى الالتباس «محافظة/واحة» نفسه للمالك (حكم 1). (2) الفاعل تبدّل في الجملة الثانية من `Ce` إلى `il` (مذكر بلا سابق، والمسنَد إليه «مبادرة» مؤنثة: «ليست… ولا تمثل… ولا تبيع»)، و`Elle` كانت ستعود إلى «Arabie saoudite» (§9.9)، فالاسم صريحاً. |
| `about:sections.1.list.2` | ni prix ni appréciation de qualité | ni prix ni jugement sur la qualité | naturel | «أحكام جودة»: «appréciation de qualité» ليست متلازمة فرنسية. |
| `about:sections.1.list.4` | Les pages des sites indiquent… sont générés automatiquement à partir des données de la page elle-même. | Les pages des lieux indiquent… sont intégrés automatiquement aux données de la page elle-même. | fidélité / terminologie | (1) «مبنيٌّ آلياً **في** بيانات الصفحة نفسها»: المواعيد والرسوم تُدرَج في بيانات الصفحة، والمترجم اتبع الإنجليزية «generated from» فقلب الاتجاه. العربية غير ملتبسة هنا فهي الحاكمة (§2.1). (2) «Les pages des sites» في جملة عن صفحات الموقع تُقرأ «صفحات المواقع الإلكترونية»: حكم 5 ← `lieux`، كما فعل المترجم نفسه في `sections.3.ps.0`. |
| `about:sections.2.ps.0` | après avoir passé une relecture linguistique soumise à un seuil de validation | après avoir réussi une relecture linguistique assortie d’un seuil de validation | fidélité / langue | «تجتاز» = تنجح فيها؛ `passer` (examen) في الفرنسية تعني «تخضع لـ» لا «تجتاز» (faux ami، §9.4). و«بعتبة اعتماد» صفة المراجعة: `soumise à un seuil` تجعل المراجعة هي الخاضعة للعتبة، و`assortie d’un seuil` تقول ما قالته العربية. |
| `about:sections.4.ps.0` | Le contenu est protégé par le droit d’auteur de Visit Al-Ahsa. … l’extraction automatisée en masse n’est pas autorisée sans permission. | Le contenu est protégé par les droits d’auteur de Visit Al-Ahsa. … l’extraction automatisée en masse est interdite sans autorisation. | langue / naturel | «le droit d’auteur» (المفرد) اسم القانون، فلا يُضاف إلى صاحب؛ «les droits d’auteur de X» حقوق X. و«غير مسموح إلا بإذن»: «n’est pas autorisée sans permission» ثقيلة، و«interdite sans autorisation» صيغة الشروط الفرنسية المألوفة بالمعنى نفسه. |

ما سواه سليم. فحصت ولم أغيّر: `seoTitle` (55) و`seoDesc` (152، الحذف المفروض موثَّق في notes ومقيس؛ جرّبت أربع صياغات تفادياً لتقديم البدل و«non gouvernementale» فتجاوزت كلها 155 أو غيّرت المعنى)، وتعداد العناصر العشرة في `sections.0.ps.0` (كاملة)، وأسماء الجهات الثلاث في `sections.0.ps.1`، و`Corrigez-nous`، و`via la page « Signaler une erreur »`.

## مصطلحات المسرد
- `À propos de Visit Al-Ahsa`، `la Province orientale`، `gouvernorat`، `fiches`، `Signaler une erreur`، `Politiques et conditions`، `la plus grande oasis du monde`، `inscrite sur la Liste du patrimoine mondial de l’UNESCO` (حكم 11، متن): مطابقة.
- طلبات المترجم (notes د) أؤيدها، مع تحفظ واحد: **«وكلاء الإجابة» ← `agents conversationnels` غير مؤكد**؛ يعني «روبوتات المحادثة» عموماً، والعربية «وكلاء الإجابة» أقرب إلى «answer engines». البديل `moteurs de réponse` أو `assistants d’IA`. يُحسم في المسرد ويوحَّد مع صفحة السياسات (`LEGAL_SECTIONS_FR`) قبل استعماله هناك.
- طلب جديد: «تجتاز مراجعة بعتبة اعتماد» ← `réussir une relecture assortie d’un seuil de validation` (مرجّح)، لأن العبارة ستتكرر في صفحات منهج الترجمة.

## للمالك
1. **قسم «اللغات» لا يذكر الفرنسية** (`sections.2.ps.0`): ترجم كما هو بحكم المدير 1. الزائر الفرنسي يقرأ قائمة لغات بلا لغته في صفحة معروضة بها. يلزم تعديل الأصل العربي وتوأمه الإنجليزي ثم يُضاف هنا `en français`.
2. **«تاريخ آخر تحقق ومصدره»** (`sections.1.list.4`): يعارض قاعدة «بطاقة الزيارة بلا إسناد منشور» (C12/C13). نُقل كما هو.
3. **`lead`: إسناد «أكبر واحة في العالم وموقع تراث عالمي» إلى «محافظة الأحساء»** والمسجَّل في اليونسكو الواحة لا المحافظة. الفرنسية تحفظ إسناد العربية (التعديل أعلاه يزيل الالتباس الفرنسي الزائد لا هذا).
4. **«فهذه الصفحة أهم ما في الموقع»** (`sections.3.ps.0`): من نحن أم صفحة الإبلاغ؟ نُقلت `cette page`.
5. أسماء غير مؤكدة بصيغة المترجم (حكم 5): `l’Autorité de développement d’Al-Ahsa` (غير مؤكد)، `le ministère du Tourisme` (مرجّح)، `la municipalité d’Al-Ahsa` (مرجّح على سابقة `municipality-fort`). لا خطأ بيّناً فيها.

## أخطاء الأصل العربي
- البنود 1–4 أعلاه، و«بانتظار التأكيد» بلا مفتاح واجهة مطابق (notes ج5).
- تعارض عربي/إنجليزي جديد، يُقترح تسجيله في `flagged.md` (لم أعدّله): `sections.1.list.4` العربية «مبنيٌّ آلياً **في** بيانات الصفحة» والإنجليزية «generated **from** the page’s own data»؛ اتُّبعت العربية.

## تعديلات على sample-1
- لا شيء من هذه الصفحة. (تعديل `ui:fact.palms.l` مسجَّل في `ui-shell/review.md`.)

## ملاحظات للتكامل
1. `contactPre` يحمل مسافة ختامية يليها البريد؛ `fix` يجعل ما قبل النقطتين U+00A0 ويُبقي الختامية عادية.
2. `seoTitle` بلا لاحقة (`Base title={C.seoTitle}`)، والطول المقيس 55.
3. نصا الرابطين `sections.3.report` و`sections.4.legal` يطابقان المذكور بين « » في المتن (`Signaler une erreur`، `Politiques et conditions`) وعنوانَي الصفحتين الفرنسيين في المسرد؛ يُطابَقان مع H1 الصفحتين عند بنائهما (§9.13).
4. الفتات: `crumb.home` من العينة + `title`.

## الدرجات (بعد التصحيح)
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9 |
| الملاءمة الثقافية والأسلوب | 9 |
| سلامة اللغة والطباعة | 9 |
| اكتمال التوطين | 8 |

ما يمنع 9 في التوطين: قسم «اللغات» لا يذكر لغة الصفحة نفسها (علّة مصدر بانتظار المالك). وفي المصطلحات دون 10: «وكلاء الإجابة» وثلاثة أسماء جهات غير مؤكدة.

## 2026-12-09 — إعادة مراجعة `about:sections.2.ps.0` (STALE)

المراجع المستقل، مقابل الأصل العربي الجديد في `ar.json` جملةً جملة، ثم قراءة الفرنسية وحدها. وحدة واحدة، **0 تعديلات**: نص المترجم يُعتمد كما هو في `fr.rev.json`.

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `about:sections.2.ps.0` | (نص `fr.json`) | بلا تغيير | — | انظر المقابلة أدناه |

**المقابلة (الأمانة):**
- «النسخة العربية هي الأصل» ← `La version arabe est l’original`: مطابق.
- «والموقع منشور أيضاً بالإنجليزية والفرنسية والصينية والألمانية والروسية والأردية والتركية» ← `et le site est également publié en anglais, en français, en chinois, en allemand, en russe, en ourdou et en turc`: اللغات السبع بترتيب الأصل، و`en ourdou` على سابقة الدفعة. سقطت أوصاف «كاملة/جزئية/صفحة بصفحة» لأنها سقطت من العربية، وهذا يحلّ بند «للمالك» 1 أعلاه (الفرنسية مذكورة الآن).
- «كل صفحة تُترجم وتجتاز مراجعة لغوية بعتبة اعتماد قبل نشرها» ← `Chaque page est traduite et atteint le seuil de validation d’une relecture linguistique avant d’être publiée`: الوقائع الثلاث (الترجمة، المراجعة بعتبة، قبل النشر) حاضرة بلا زيادة، والإسناد إلى «كل صفحة» محفوظ.
- «ولا تُعرض صفحة بلغةٍ ما لم تكن مترجمة فعلاً إليها» ← `aucune page n’est affichée dans une langue tant qu’elle n’y a pas réellement été traduite`: مطابق، ومعتمد سابقاً حرفياً.

**شكّا المترجم:**
1. `atteint le seuil de validation d’une relecture linguistique` مقابل `réussit une relecture linguistique assortie d’un seuil de validation`: يُحسم بالمسرد لا بالذوق. المدخل `validation-threshold` (قرار phase-2 r1) يفرض `atteindre le seuil de validation d'une relecture linguistique` وينصّ على رفض «réussir une relecture». اقتراحي القديم في هذا الملف (`réussi… assortie d’un seuil`) نُسخ بقرار التقييم الخارجي r1 (`_eval/r1/verdicts.md` بند 16)، فلا أعود إليه. الصيغة المعتمدة مقروءة طبيعياً بالفعل المضارع.
2. ` ; ` مكان فاصلة العربية: يبقى. الفاصلة العربية هنا تفصل جملتين مستقلتين، والجملة الأولى فيها `et` أصلاً (`est traduite et atteint`)، فـ`, et aucune page…` تكدّس عطفين وتُثقل. النقطة-الفاصلة الفرنسية تؤدي الفصل نفسه بلا تغيير في المعنى، وهي صيغة النسخة المعتمدة السابقة لهذا المفتاح (اتساق).

**القراءة العمياء:** لا تعثّر. الفاصلة قبل `et le site` سليمة لاختلاف الفاعل. لا علامة من `markers.json` (لا ثلاثية آلية ولا خاتمة حِكَمية؛ التعداد سباعي من الأصل). الطباعة: الفاصلة العليا ’ موحّدة؛ المسافة قبل `;` يضعها `fr-typo fix` (U+00A0).

**المصطلحات:** `validation-threshold` مطابق حرفياً (مع ’ الطباعية)؛ `relecture linguistique` و`seuil de validation` مطابقان لـ`final.json` والتقييم r1.

**ما رفعته ولم أحسمه:** لا شيء. (بند «للمالك» 1 أعلاه محلول بتعديل الأصل.)

**الدرجات لهذه الوحدة (بعد المراجعة):**
| المعيار | /10 |
|---|---|
| الدقة والأمانة | 10 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 10 |
| الملاءمة الثقافية والأسلوب | 9 |
| سلامة اللغة والطباعة | 9 |
| اكتمال التوطين | 10 |

دون 10 في الطبيعية والأسلوب: `atteint le seuil de validation d’une relecture linguistique` تركيب إداري بعض الشيء لصفحة «من نحن» سياحية، لكنه مفروض بالمسرد ومقروء. وفي الطباعة: 9 حتى تُطبَّق `fix` (المسافة غير المنقسمة قبل `;`).
