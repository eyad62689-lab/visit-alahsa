# data-emergency — ملاحظات المترجم

173 مفتاحاً، بالترتيب نفسه. التطبيع بـ`normalizeFr` (‏U+00A0، ’). الفحص: صفر قيم فارغة، صفر حروف عربية، كل رقم في العربي موجود في الفرنسي، والنائبان `{n}` و`{who}` محفوظان. `fr-typo lint phase-3`: صفر مخالفات في هذه الدفعة.

## (أ) مواضع استُشيرت فيها الإنجليزية
- `emergency:phrasesNote` «دون افتراض توافر كل لغة في جميع القنوات»: الصيغة العربية لا تحدد من الذي لا يفترض. اتبعت الإنجليزية فجعلتها نهياً للزائر: `mais ne supposez pas que chaque langue soit disponible sur tous les canaux`.
- `emergency:sections.0.steps.0.text` «على الطرق»: الإنجليزية «On highways»، والعربية أعمّ. ترجمتها `Sur les routes` اتباعاً للعربية.
- `emergency:core.5.when` و`sections.3.subs.1.paras.0.text` «الطرق الخارجية»: ترجمتها `routes hors agglomération`، وهي توافق الإنجليزية «outside the cities».
- `emergency:callAria` «اتصل بـ{n} — {who}»: الشرطة الطويلة ممنوعة، فجاءت `Appeler le {n} ({who})`. استعملت القوسين بدل الفاصلة الإنجليزية ليتضح أن `{who}` هي الجهة التي يُتصل بها.

## (ب) تعارض عربي/إنجليزي (العربية حاكمة)
- `emergency:seoTitle`: العربية «أرقام الإسعاف والأمن». الصيغة الكاملة `numéros d’ambulance et de sécurité` تتجاوز حدّ 60، فأسقطت «numéros» مأذوناً (rulings §7). العنوان `Urgences et assistance à Al-Ahsa : ambulance et sécurité` = 56 نقطة ترميز، والأرقام باقية في المتن والوصف.
- `emergency:seoDesc`: 147 نقطة ترميز. أُسقط منه «زوّار» و«أثناء الرحلة»، وكلاهما باقٍ في `lead`.
- `emergency:phraseGloss.7` «بالإنجليزية»: بقيت `en anglais` على العربية وعلى سابقة de/tr، ولم أجعلها `en français`. العبارة العربية المعروضة نفسها تطلب الإنجليزية، والشرح يطابقها. **للمدير:** هل يلزم الزائر الفرنكوفوني عبارة تطلب الفرنسية؟ هذا تغيير في `PHRASES` لا في الترجمة.

## (ج) ما يُظن خطأً في الأصل العربي
- لا خطأ واقعي. ملاحظة واحدة: `emergency:lead` يكرر `emergency:seoDesc` حرفاً بحرف في العربية. تُرجم `lead` كاملاً، واختُصر الوصف وحده.

## (د) glossary-requests: أعلام ومصطلحات ليست في المسرد

| العربي | الصيغة المستعملة | الثقة | المصدر/الحجة |
|---|---|---|---|
| العمليات الأمنية الموحدة (911) | `Opérations de sécurité unifiées de la Province orientale` | غير مؤكد | ترجمة بالقاعدة عن «Unified Security Operations»، ولم يُفتح اسم فرنسي رسمي |
| مركز 911 | `le centre 911` | مرجّح | ترجمة وصفية |
| الهلال الأحمر السعودي | `Croissant-Rouge saoudien` | مرجّح | الرسم الفرنسي المستقر للحركة الدولية (Croissant-Rouge بشرطة وكبيرتين) |
| الدفاع المدني | `Défense civile` | مرجّح | ترجمة حرفية للاسم السعودي. لم أستعمل `Sécurité civile` (فرنسا) ولا `Protection civile` (المغرب العربي) لأنهما اسما جهتين في بلدين آخرين |
| المرور | `Police de la circulation` | غير مؤكد | «المرور» جهة لا ظاهرة؛ ترجمة وظيفية |
| أمن الطرق | `Sécurité des routes` | غير مؤكد | تجنّبت `Sécurité routière` لأنها في فرنسا اسم جهة التوعية بالسلامة المرورية |
| حرس الحدود | `Gardes-frontières` | مرجّح | الاسم الفرنسي الشائع |
| المنصة الوطنية الموحدة / المنصة الوطنية | `la Plateforme nationale unifiée` / `la Plateforme nationale` | غير مؤكد | ترجمة «Unified National Platform» (my.gov.sa). نُقلت الصيغتان كما وردتا في العربية |
| المنصة الوطنية لأرقام الطوارئ (تسمية مصدر) | `Plateforme nationale des numéros d’urgence` | مرجّح | — |
| واس | `Agence de presse saoudienne (SPA)` في أول ورود، ثم `SPA` | مرجّح | الاسم الفرنسي الشائع للوكالة واختصارها الدولي |
| نجم / شركة نجم لخدمات التأمين | `Najm` / `la société Najm for Insurance Services` | مرجّح | اسم الشركة اللاتيني كما تعلنه (قاعدة المنشآت) |
| بلدي | `Balady` | مرجّح | الاسم اللاتيني الرسمي للمنصة |
| المركز الموحد للسياحة | `Centre unifié du tourisme` | غير مؤكد | ترجمة بالقاعدة |
| وزارة الصحة | `le ministère de la Santé` | مرجّح | على نمط `ministère du Tourisme` في المسرد |
| وزارة التجارة | `le ministère du Commerce` | مرجّح | — |
| الشؤون الصحية بوزارة الحرس الوطني | `Affaires de santé du ministère de la Garde nationale` | غير مؤكد | — |
| المياه الوطنية | `Compagnie nationale de l’eau` | غير مؤكد | ترجمة «National Water Company». بديل محتمل: إبقاء الاسم الإنجليزي |
| المركز الوطني للأرصاد | `Centre national de météorologie` | مرجّح | — |
| مستشفى الملك فهد بالهفوف | `Hôpital Roi-Fahd d’Al-Hofuf` | مرجّح | عرف التسمية في المسرد (`Roi-Abdullah`). كتبت `Fahd` لأنه الرسم الفرنسي المستقر لاسم الملك (le roi Fahd)، والإنجليزية «Fahad». يُحسم |
| مستشفى الأمير سعود بن جلوي | `Hôpital Prince-Saud-bin-Jalawi` | غير مؤكد | العرف نفسه، و`Saud` و`bin` على rulings §5. `Jalawi` من الإنجليزية، ويوافق الرسم العربي |
| مستشفى الولادة والأطفال بالأحساء | `Hôpital de la maternité et des enfants d’Al-Ahsa` | غير مؤكد | ترجمة وصفية للاسم |
| مستشفى الملك عبدالعزيز بالأحساء | `Hôpital Roi-Abdulaziz d’Al-Ahsa` | مرجّح | المسرد `king-abdulaziz` + عرف الشرطة |
| موظف الطوارئ / الموظف | `l’opérateur des urgences` / `l’opérateur` | مرجّح | مقابل واحد في الصفحة كلها |
| تعليمات الإسعاف | `les instructions du service d’ambulance` | مرجّح | مقابل واحد في الموضعين |
| للحالات غير الإسعافية / غير الإسعافية | `pour les cas ne nécessitant pas d’ambulance` | مرجّح | حرفي المعنى. تجنّبت `hors urgence vitale` لأنها تضيف معياراً طبياً |
| ضربة الشمس / الإجهاد الحراري | `coup de chaleur` / `épuisement dû à la chaleur` | مرجّح | المصطلحان الطبيان الفرنسيان |
| السيول / مجاري السيول | `crues` / `lits de crue` | مرجّح | — |
| استمارة المركبة | `le certificat d’immatriculation` | مرجّح | الاسم المعياري، لا `carte grise` الخاصة بفرنسا |
| وثيقة التأمين | `contrat d’assurance` | مرجّح | تجنّبت `police d’assurance` لئلا تلتبس بالشرطة في الصفحة نفسها |
| خريطة محفوظة | `une carte hors ligne` | مرجّح | المعنى (خريطة محمّلة للعمل بلا شبكة) |

## (هـ) قرارات توطين أخرى
- **Bulbul** (`alertP.1`): كتبت `l’assistant Bulbul` بلا گلوس المسرد («le bulbul à oreillons blancs, mascotte du site»). الگلوس يعرّف التميمة الطائر، والنص هنا يذكر المساعد الآلي قناةً للتواصل ولا يبني على الطائر شيئاً، فإضافته معلومة زائدة (rulings §6 وحكم 12). **للمراجع:** إن عُدّ الموضع أول ورود ملزم فيُضاف.
- **Province orientale**: بلا الگلوس «Ach-Charqiya»، فالمسرد يقيّده بـ«إن لزم».
- «المملكة» ← `le royaume` بحرف صغير (STYLE §9.13).
- `emergency:call` ← `Appeler`: إجراء واجهة (زر اتصال)، فجاء مصدراً، وتسمية aria `Appeler le {n}` على الصيغة نفسها.
- `emergency:coreHead.2` «الجهة» ← `Organisme`، لأن العمود يضم هيئات وشركة (Najm). `Service` تلتبس بـ«الخدمات» في الصفحة نفسها.
- «لا تقد السيارة بنفسك» ← `Ne prenez pas le volant vous-même`.
- «لا تربط الطرف» ← `ne posez pas de garrot sur le membre`: الربط هنا هو العاصبة بمعناها الإسعافي.
- «أوقف البطاقة عبر البنك» ← `faites immédiatement bloquer la carte via votre banque`، و«عبر» = `via` في كل المواضع (§9.8).
- «قدّم بلاغاً للشرطة» ← `faites une déclaration à la police`، لا `déposez plainte` لأنها إجراء قضائي محدد لم يقله الأصل.
- `emergency:sections.4.h` «التسمم واللدغات» ← `Intoxications, morsures et piqûres`. «اللدغات» العربية تشمل لدغة الثعبان ولسعة العقرب، والفرنسية تفرّق بينهما، والمتن تحت العنوان يذكر الاثنين.
- قائمة `PHRASES` العربية لم تُمسّ. المترجَم هو `phraseGloss.0–7` وحده، بالترتيب نفسه.
- الأرقام 911، 997، 998، 999، 937، 993، 994، 933، 112، 199033، 920000560، +966 محفوظة حرفياً.
