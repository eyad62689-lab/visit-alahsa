# مراجعة legal-a (phase-2): المقدمة والخصوصية وشروط الاستخدام وإخلاء المسؤولية

76 مفتاحاً، قوبلت كلها بـ`ar.json` مفتاحاً مفتاحاً ثم قُرئت الفرنسية وحدها. **9 مفاتيح عُدّلت.** الترجمة أمينة في جملتها: لم تسقط واقعة، ولم يُلطَّف التزام ولا إخلاء مسؤولية، والأرقام والتاريخان (`10 juillet 2026`، `9/2/1443 de l’hégire` = `16 septembre 2021`) و`n° M/19` مطابقة. التعديلات كلها في الطبيعية والاتساق، وواحد في الإسناد النحوي.

## التعديلات

| المفتاح | قبل | بعد | الفئة | السبب والدليل |
|---|---|---|---|---|
| `legalview:closing.0` | Avec ses six parties, le présent document constitue… | Le présent document, composé de six parties, constitue… | naturel | محاكاة «بأقسامها الستة» في صدر الجملة. |
| `legal:sec-1.subs.0.before.0` | des contenus culturels et d’orientation | des contenus pratiques et culturels | naturel · terminologie | «محتوى إرشادي وثقافي للزوار»: هنا الإرشاد إرشاد الزائر في رحلته، و`contenu d’orientation` غير مستعمل بالفرنسية (يُفهم توجيهاً مهنياً أو دراسياً). أُعيد ترتيب الأصل (إرشادي ثم ثقافي). |
| `legal:sec-1.subs.2.list.1` | Partager les liens des pages du site | Partager des liens vers les pages du site | naturel | «روابط صفحات الموقع»: الرابط يكون `vers` الصفحة. |
| `legal:sec-1.subs.2.list.2` | …de façon limitée…, dans les limites autorisées par la réglementation, en attribuant clairement le contenu au site. | …de façon limitée…, dans la mesure permise par la réglementation, en l’attribuant clairement au site. | naturel | تكرار `limitée / limites`، وتكرار `le contenu`. المعنى نفسه: «وفق ما تجيزه الأنظمة، مع نسبة المحتوى إلى الموقع بوضوح». |
| `legal:sec-1.subs.3.list.0` | Copier les contenus ou les images, ou les republier en tout ou en partie, à des fins commerciales | Copier ou republier, en tout ou en partie, les contenus ou les images à des fins commerciales | fidélité | «نسخ المحتوى أو الصور أو إعادة نشرها كليًا أو جزئيًا»: الحال «كليًا أو جزئيًا» تقع على الفعلين في القراءة الطبيعية للبند، والصيغة السابقة قصرتها على إعادة النشر فضيّقت الحظر في النسخ. |
| `legal:sec-2.subs.0.before.0` | à titre d’orientation générale … par les entités qui les exploitent | à titre indicatif et général … par les exploitants concernés | naturel · fidélité | «على سبيل الإرشاد العام» يقابلها في السياسات الفرنسية `à titre indicatif` (و«العام» محفوظة). و`les entités qui les exploitent` يعود ضميرها نحوياً على `les informations` (جهات «تشغّل المعلومات»)؛ المقصود مشغّلو المعالم والفعاليات، كما في آخر الفقرة. |
| (المفتاح نفسه) | Le site ne garantit donc pas en permanence leur exactitude, leur exhaustivité ni leur actualité | Le site ne garantit donc pas qu’elles soient exactes, complètes et à jour à tout moment | naturel | `ne garantit pas en permanence` تجعل الظرف قيداً على الضمان لا على الحال؛ «لا يضمن دقتها… في كل حين». |
| `legal:sec-2.subs.1.before.0` | n’assument la moindre responsabilité quant à : | n’assument aucune responsabilité quant à : | terminologie | «أي مسؤولية» نُقلت `aucune responsabilité` في legal-b (`sec-5.subs.0.list.1`)؛ مقابل واحد في الصفحة (§9.8). `aucune` الصيغة القانونية المحايدة، و`la moindre` أشدّ نبرة. |
| `legal:sec-2.subs.2.h` | 3. Contenu d’orientation et non de conseil | 3. Contenu indicatif, sans valeur de conseil | naturel · terminologie | «المحتوى الإرشادي لا الاستشاري». `sans valeur de conseil` صيغة الإخلاء المعتادة بالفرنسية، و`conseil` باقٍ مقابلاً لـ«استشاري». |
| `legal:sec-2.subs.2.before.0` | est un contenu général de présentation et d’orientation, et ne constitue pas… | est un contenu général de présentation, fourni à titre indicatif, qui ne constitue pas… | naturel · terminologie | «محتوى تعريفي وإرشادي عام»: «إرشادي» = `à titre indicatif` في سياق الإخلاء، اتساقاً مع `sec-2.subs.0`. |

**قاعدة «إرشادي» بعد المراجعة:** في سياق إخلاء المسؤولية (المعلومات تُقدَّم للاسترشاد) ← `à titre indicatif` / `indicatif` (ثلاثة مواضع)؛ وفي وصف رسالة الموقع للزائر ← `pratique` (موضع واحد). السياق يفرض المقابلين (§9.8: «ما لم يفرض السياق غيره»).

## أحكام مدير المشروع: التطبيق
1. اسم إضافة Google: في legal-b، باقٍ بلفظه.
2. أسماء الأنظمة وصفية بحرف صغير: مطبَّق (`la loi sur la protection des données personnelles`، `la loi saoudienne sur la protection du droit d’auteur`، `la loi sur la lutte contre la cybercriminalité`). لا RGPD ولا CNIL ولا `Mentions légales`.
3. **«المجمعة عبر خدمة Google Analytics»** (`sec-0.subs.0.list.1`): **`collectées` مُقرّة.** السبب من الجملة العربية: (أ) «عبر خدمة» أداة الفعل، وما يُفعل «عبر» أداة تحليلية هو الجمع، أما التجميع الإحصائي فوصف للبيانات لا لقناتها؛ (ب) البند واقع تحت عنوان «البيانات التي نجمعها» وتمهيده «قد نجمع الفئات التالية»، والبند السابق له «تُجمع تلقائيًا»، فالقائمة كلها تعدّد ما يُجمع وكيف؛ (ج) معنى التجميع لا يضيع، لأن الجملة نفسها تقول «بيانات إحصائية مجهولة الهوية في الغالب» (`données statistiques le plus souvent anonymes`). التعارض مع الإنجليزية («aggregated») مسجَّل أدناه.
4. `Politiques et conditions légales`، و`Première partie…`، و`© 2026 Visit Al-Ahsa. Tous droits réservés. | visit-alahsa.com`: معتمدة، لا خطأ فيها.
5. أخطاء الأصل مسجّلة لا مصحَّحة (أدناه).

## مصطلحات المسرد (طلبات المترجم)
**معتمدة كما هي:** `Politiques et conditions légales` · `Politique de confidentialité` · `Conditions d’utilisation` · `Clause de non-responsabilité` · `la loi sur la protection des données personnelles` (+ `son règlement d’application`) · `la loi sur la protection du droit d’auteur` · `la loi sur la lutte contre la cybercriminalité` · `la réglementation en vigueur` · `décret royal n° M/19` · `Première partie … Sixième partie` · `les canaux de contact officiels` · `le représentant légal` · `non conforme`.
**مصحَّحة:** «إرشادي» ← لا `d’orientation`؛ بل `indicatif` / `à titre indicatif` في الإخلاء، و`pratique` في وصف محتوى الزائر (انظر القاعدة أعلاه).
**مقترحة للإضافة من المراجعة:** «أي مسؤولية» (في نفي المسؤولية) ← `aucune responsabilité`، و«لا يتحمل مسؤولية» (بلا «أي») ← `n’est pas responsable` (فرق حفظه المترجم في legal-b). «انتهاك (الحقوق)» ← `atteinte` في الصفحتين.

## تعارض عربي/إنجليزي (للتسجيل في `memory/flagged.md`)
| الموضع | العربية | الإنجليزية | ما اتُّبع |
|---|---|---|---|
| `legal:sec-0.subs.0.list.1` | «المجمعة عبر خدمة Google Analytics» (جُمعت) | «aggregated through Google Analytics» | العربية: `collectées` (السبب في الحكم 3) |
| `legal:sec-1.subs.3.list.3` | «وكلاء الإجابة والمساعدات الذكية» | «answer engines or AI assistants» | العربية: `agents de réponse`، `assistants intelligents` |

## للمالك
- لا شيء يمنع النشر. وملاحظة واحدة للعلم: `agents de réponse` نقل أمين لـ«وكلاء الإجابة» لكنه ليس مصطلحاً فرنسياً مستقراً؛ المستقر `moteurs de réponse` (مقابل الإنجليزية «answer engines»). أُبقيت العربية لأنها حاكمة؛ إن أراد المالك المصطلح الشائع فالتبديل `moteurs de réponse`.

## أخطاء الأصل العربي أو التباساته (لا تُصلَح)
- `sec-0.subs.3.list.0`: «حق العلم: أن تعرفوا…» بفعل، وبقية البنود بمصدر. الفرنسية بمصادر متجانسة.
- `sec-0.subs.0.list.2`: «نماذج الاتصال» والموقع لا يعرض نموذجاً بهذا الاسم (نموذج «أبلغ عن خطأ» وحده).
- `sec-2.subs.0.before.0`: «الجهات المشغلة لها» يحتمل عود الضمير على «المعلومات» نحوياً؛ المقصود المشغّلون، وهكذا نُقل.
- `sec-2.subs.1.list.2`: «توصية ملزمة» تعبير غريب (التوصية لا تُلزم)؛ نُقل حرفياً `recommandation contraignante`.
- `sec-2.subs.1.list.3`: «خارجة عن السيطرة المعقولة» تحتمل وصف البنود الثلاثة أو الأخير؛ الفرنسية تحفظ الالتباس.

## ملاحظات للتكامل
- **`contactPre`**: ينتهي بـ`du site : ` بمسافة ختامية مقصودة (البريد يُلحقه القالب رابطاً). تحقق بعد `fix` (أدناه).
- **`n° M/19`**: `fr-typo` يضع U+00A0 بعد `n°` قبل رقم فقط (`/\b(n°|p\.) (?=\d)/`)، فيبقى بين `n°` و`M/19` مسافة عادية قابلة للانقسام. المحتوى سليم؛ يُقترح توسيع القاعدة إلى `n° [A-Z]` في الأداة لا يدوياً.
- **النقطتان بعد `{s.n}`** في `LegalView.astro:184` (`Première partie:` بلا مسافة): يُحسم في القالب (تنبيه المترجم قائم).
- **بند دليل المرشدين** (القسم 2، البند 4) ساقط بأمر الموجز كما في التركية؛ «بأقسامها الستة» لا تتأثر.
- عنوان القسم 3 المُحال إليه من `sec-0.subs.2.before.0` (`« Politique relative aux cookies »`) يطابق `legal-b:sec-3.h` حرفاً.

## الدرجات (بعد التصحيح، /10)
| المعيار | الدرجة | ما يمنع 9+ |
|---|---|---|
| الدقة والأمانة | 9.5 | — |
| الطبيعية والسلاسة | 9 | بقايا سجل منقول طبيعي في هذا النوع (`la confiance accordée à ses informations`). |
| المصطلحات واتساقها | 9 | `agents de réponse` غير مستقر (للمالك). |
| الملاءمة الثقافية والأسلوب | 9 | — |
| سلامة اللغة والطباعة | 9.5 | — |
| اكتمال التوطين | 9 | النقطتان بعد `n` في القالب. |
