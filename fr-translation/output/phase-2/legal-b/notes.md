# ملاحظات المترجم — legal-b (phase-2)

المصادر: الأقسام 3-5 من `LEGAL_SECTIONS_AR` (`src/data/legal.ts` 102-159): ملفات تعريف الارتباط، والملكية الفكرية، والروابط الخارجية. 41 مفتاحاً. لا بند مرشدين في هذا النصف. سلاسل `LegalView` والأقسام 0-2 في `../legal-a/`.
`ar.json` مستخرج آلياً من المصدر، فهو حرفي.

## مخطط المفاتيح
مطابق لـ`../legal-a/notes.md`: `legal:sec-<i>.<مسار>`، و`sec-<i>` فهرس القسم في المصفوفة (= مرساة الصفحة `sec-${i}`؛ لا حقل `id` في `LegalSection`). المسارات `n`، `h`، `lead` (غائب في `sec-4` كالمصدر)، `subs.<j>.h`، `subs.<j>.before|list|after.<k>`. البنية مطابقة لـ`LEGAL_SECTIONS_TR` بنداً ببند وطولاً بطول (تحقق آلي). لا HTML ولا روابط داخل السلاسل.

## قرارات
- `n`: `Quatrième partie`، `Cinquième partie`، `Sixième partie` (تنبيه النقطتين في القالب مسجّل في `legal-a`).
- **عنوان القسم 3** «سياسة ملفات تعريف الارتباط (Cookies)» ← `Politique relative aux cookies`: «(Cookies)» شرح للقارئ العربي، والفرنسية تسمّيها `cookies` أصلاً (قرار توطين نظير حكم 3). والإحالة إليه من `sec-0.subs.2.before.0` بالصيغة نفسها بين « ».
- **«الملفات» اختصاراً لملفات تعريف الارتباط** داخل القسم 3 ← `cookies` (`Types de cookies utilisés…`، `Cookies d’analyse`، `certains cookies`)، لأن `fichiers` وحدها مبهمة بالفرنسية. أما «ملفات التتبع» فتبقى `fichiers de suivi` (هنا وفي `sec-0.subs.2`).
- **«Google Analytics Opt-out Browser Add-on»** أبقيته باسمه في الأصل. اسمه الرسمي في صفحة Google الفرنسية (من الذاكرة، لم يُفتح) «Module complémentaire de navigateur pour la désactivation de Google Analytics»؛ يحسمه المدير إن أراد الاسم الفرنسي.
- «أداة إلغاء الاشتراك من Google Analytics» ← `Outil de désactivation de Google Analytics` (opt-out = désactivation؛ «إلغاء الاشتراك» حرفياً `désabonnement` يُقرأ اشتراكاً في نشرة).
- «وضع التصفح الخفي أو الخاص» ← `mode de navigation incognito ou privée`.
- «ملفات … تسويقية» ← `de marketing` (لفظ فرنسي مستقر، لا دخيل تسويقي من قائمة §8.17).
- **عنوان القسم 4** «سياسة حقوق الملكية الفكرية» ← `Politique relative aux droits de propriété intellectuelle` («حقوق» محفوظة؛ الإنجليزية والتركية أسقطتاها).
- «على سبيل المثال لا الحصر» ← `à titre d’exemple et sans s’y limiter`.
- «الصور الفوتوغرافية والمعالجة» ← `les photographies et les images retouchées`؛ «الرسوم والتصاميم» ← `les illustrations et les créations graphiques` (و«تصاميم» = `créations graphiques` في `legal-a` أيضاً).
- **البلبل** «شخصية البلبل أبيض الخدين» ← `le personnage du bulbul à oreillons blancs` (صيغة النوع من گلوس المسرد `bulbul`؛ لم يُضف «mascotte du site» لأن الأصل لا يذكر الاسم العلم «بلبل» بل النوع).
- «اتفاقية برن لحماية المصنفات الأدبية والفنية» ← `la Convention de Berne pour la protection des œuvres littéraires et artistiques` (الاسم الفرنسي الرسمي للاتفاقية، مؤكد).
- «يوجب المساءلة النظامية» ← `engage la responsabilité de son auteur conformément à la réglementation`.
- «وكيله» (مقدم البلاغ) ← `son mandataire`؛ «التفويض بالتصرف نيابة عن مالكه» ← `le mandat d’agir au nom de son titulaire`.
- «خرائط Google» ← `Google Maps` (اسم الخدمة بالفرنسية)؛ «حسابات التواصل الاجتماعي» ← `les comptes sur les réseaux sociaux` (لا `compte officiel`، §8.15).
- «الروابط المعطلة» ← `liens morts`؛ «المخالفة» ← `non conformes` (كـ`contactPre`).
- «لا يتحمل الموقع أي مسؤولية» ← `n’assume aucune responsabilité`، و«لا يتحمل الموقع مسؤولية» (بلا «أي») ← `n’est pas responsable` حفظاً للفرق.
- «تسهيلًا على الزوار وإثراءً للمحتوى فحسب» ← `uniquement pour la commodité des visiteurs et l’enrichissement du contenu`.

## (أ) استشارة الإنجليزية
- لا شيء جوهري.

## (ب) تعارضات العربية/الإنجليزية/التركية
- لا تعارض مضمون بين العربية والتركية في الأقسام 3-5. فروق صياغة: التركية تفكّ الجمل الطويلة، وتسمّي القسم 4 «Fikrî mülkiyet politikası» بلا «حقوق» (والإنجليزية كذلك)؛ اتبعت العربية.
- `sec-3.subs.2.h` وغيره: الإنجليزية «files» للملفات، والفرنسية `cookies` (انظر القرارات)؛ لا تغيير مضمون.

## (ج) ما يبدو خطأً أو التباساً في الأصل (لم يُصلح)
- `sec-3.subs.1.list.2`: البندان الأولان في القائمة يبدآن بتسمية ثم نقطتين («ملفات ضرورية للتشغيل: …»)، والثالث بلا تسمية. أبقيت البنية كالأصل.
- `sec-5.lead` «مواقع الفعاليات والمنشآت السياحية» تحتمل «مواقع الفعاليات ومواقع المنشآت» أو «مواقع الفعاليات، والمنشآت». ترجمتها `les sites des événements et des établissements touristiques` (الأولى، وهي قراءة الإنجليزية والتركية).
- `sec-4.subs.0.before.0` «جميع الحقوق محفوظة © لموقع…» جملة إعلان في متن بند؛ نُقلت كما هي `Tous droits réservés © Visit Al-Ahsa (visit-alahsa.com).`

## (د) glossary-requests
| العربي | المستعمل | الثقة |
|---|---|---|
| ملفات تعريف الارتباط | cookies | مؤكد |
| سياسة ملفات تعريف الارتباط | Politique relative aux cookies | مؤكد |
| ملفات التتبع | fichiers de suivi | مرجّح |
| سياسة حقوق الملكية الفكرية | Politique relative aux droits de propriété intellectuelle | مرجّح |
| سياسة الروابط الخارجية | Politique relative aux liens externes | مؤكد |
| اتفاقية برن لحماية المصنفات الأدبية والفنية | la Convention de Berne pour la protection des œuvres littéraires et artistiques | مؤكد |
| البلبل أبيض الخدين (نوعاً) | le bulbul à oreillons blancs | مرجّح (من گلوس `bulbul`) |
| Google Analytics Opt-out Browser Add-on | يبقى بلفظه (البديل الفرنسي الرسمي في القرارات) | غير مؤكد |
| رابط معطل | lien mort | مرجّح |

## (هـ) صور
لا صور.
