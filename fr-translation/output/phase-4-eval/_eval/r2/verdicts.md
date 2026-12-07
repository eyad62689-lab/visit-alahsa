# أحكام المراجع — phase-4-eval / r2 (2026-12-06)

إعادة تقييم ChatGPT لثلاثة مقالات بعد r1/1ب/1ج: hasawi-lomi (8,3)، tarafa-ibn-al-abd (7,9)، asfar-lake-history (8,4). أرقام [n] بحسب الحزم المعاد توليدها `_eval/blog-<article>.txt` (= ترتيب مفاتيح `ar.json`). العربية حاكمة، والمراجع كما في r1 (STYLE، المسرد، أحكام phase-3 وphase-4، أوامر `eval-externe.md`). المعيار في هذه الجولة: ما كرّر رفضاً سابقاً يبقى مرفوضاً ما لم يظهر عيب حقيقي؛ وحيث الفرنسية محاكاة أو ثقيلة وثمة صياغة طبيعية تحفظ المعنى العربي بعينه تُقبل (خصوصاً C1/C2 في مقال طرفة).

التعديلات في `edits.json` (44 مدخلاً) ويطبّقها `apply-r2.mjs` (`--check`: صفر معلّق). ولأن ثلاثة مدخلات سابقة صار نصها الجديد متجاوَزاً (`r1/edits.json`: tarafa `body.09.p` وasfar `fm.faq.0.a`، و`r1/edits-b.json`: tarafa `body.55.li`) حُدّث `new` فيها إلى الصيغة النهائية (ومُدّ `old` في asfar إلى أول الجملة، وهو قائم حرفياً في نص HEAD)، فبقي `--check` نظيفاً للسكربتات الأربعة. إعادة تشغيل الجولات الأربع بالترتيب على `fr.rev.json` من HEAD تعطي الملفات الحالية حرفاً بحرف (صفر فرق). `lintFr` على المقاطع الـ38 المعدّلة: صفر.

## أ. تصحيح C88 (جولة 1ج)
- `ahsa-irrigation-project::body.32.p`: أُعيد نص الرابط إلى «Al-Dakheel et ses collègues, 2009»، وحُذف مدخله من `r1/edits-c.json` (5 مدخلات باقية). الحارس محقّ: كتلة نصّ مطابقة حرفياً للنظيرة الإنجليزية في نثر فرنسي. لا استثناء أُضيف.
- مقال الأصفر: «Al-Dakheel et al., 2009.» في `body.57.ol` نص في عقدة واحدة مع جملة فرنسية قبله، فلا يكوّن كتلة مستقلة؛ ولم يُبلغ عنه C88 على dist. ولا «et al.» في نثره الجاري. لم يُمسّ.
- C88 وحده على dist القائم (بلا بناء): مشكلة واحدة، هي هذه نفسها؛ وعلى نسخة في الذاكرة بالنص المُعاد: صفر.

## ب. hasawi-lomi — 32 ملاحظة: قُبل 1، رُفض 31

| [n] | الملاحظة | الحكم | السبب |
|---|---|---|---|
| 24 | «accueille en saison ceux qui viennent y cueillir» | قُبل | ← «il y a la [ferme du citron vert Hasawi](…), où l’on vient, en saison, cueillir…» («فثمة مزرعة… يُقصد فيها قطف… في موسمه»). |
| 30 | «principal événement» ← «l’un des principaux» (majeure) | رُفض | الأصل «أبرز الفعاليات» بلا «من»: صيغة تفضيل مفردة؛ المقترح يُضعفها. |
| 1، 3، 10، 14، 16/30، 19، 20، 22، 22/24/34، 24، 24/28، 25، 26، 28، 30، 32، 34، 36 | تكرار ملاحظات r1 و1ب (العنوان، الوصف، écorce، vieilli، Chambre d’Al-Ahsa، jardins، limettiers، marmite، familles productrices، cuisine en direct، fait référence، meilleures choses، sites، Faites sa connaissance، ne manquez pas) | رُفض | الأسباب نفسها في `r1/verdicts.md` (المسرد، السوابق، STYLE §6، الإيجاز المأذون، ذوق). |
| 16/18 | «la page que ce site consacre à l’exposition» | رُفض | سليمة، و«ce site» هنا الموقع الإلكتروني فعلاً. |
| 19 | «on le célèbre au point de lui avoir consacré…» | رُفض | تؤدي «بلغ الاحتفاء بها أن أُفرد لها» بلا ثقل. |
| 24 | «La saison du lomi est estivale» / «dattes fraîches» | رُفض | «موسم اللومي صيفي»؛ ذوق. |
| 26 | الفاصلة قبل «et séché» | رُفض | مقصودة: تحصر «pour parfumer» في المجفف. |
| 28 | «cuit avec ses épices…» بلا فعل مصرَّف | رُفض | بند في تعداد اسمي بعد نقطتين؛ سليم. |
| 30 | «coin enfants»، «stands» | رُفض | ذوق. |
| 34 | «séché toute l’année» | رُفض | يقابل «مجففاً على مدار العام» ويوازي «frais en saison». |
| 36 | «a mérité une exposition à son nom» | رُفض | حرفية «استحقت معرضاً باسمها» وسليمة. |

## ج. tarafa-ibn-al-abd — 83 ملاحظة: قُبل 30، رُفض 53

المقبول (القديم ← الجديد):

| [n] | القديم | الجديد |
|---|---|---|
| 11 | ne nomment pas le lieu de naissance | n’indiquent pas le lieu de naissance |
| 11 | …, c’est Saudipedia qui la mentionne. | …, elle figure dans Saudipedia. |
| 15 | une lettre à son gouverneur d’Al-Bahreïn | une lettre adressée à son gouverneur d’Al-Bahreïn |
| 17 | à Hajar, sur une terre de Hajar appartenant aux | à Hajar, sur une terre appartenant aux |
| 17 | …2023, et aujourd’hui terminé. | …2023. Il est aujourd’hui terminé. |
| 18 | placent à Hajar le terme du chemin de ce poète | situent à Hajar la fin du parcours de ce poète |
| 22 | ; c’est pour sa Mu’allaqa, son long poème, que les critiques anciens l’ont distingué. | ; les critiques anciens l’ont distingué pour sa Mu’allaqa, son long poème. |
| 26 | Son rang, en revanche, est élevé, bien qu’il reste peu de sa poésie. | Quant à son rang, il est élevé, bien que peu de ses vers nous soient parvenus. |
| 26، 66، 81 | il est le plus grand poète de tous pour un seul poème | il surpasse tous les poètes par un seul poème |
| 28 | aucun texte qui nomme son lieu de naissance / qui tient à sa fin et non à sa naissance | aucun texte qui indique son lieu de naissance / qui concerne la fin de sa vie, non sa naissance |
| 30 | le gouverneur étant celui qu’il avait placé à leur tête | le gouverneur étant celui qu’il y avait placé |
| 32 | Les Banu Qays ibn Tha’laba sont les siens | …sont sa tribu |
| 34 | L’affirmation explicite sur sa naissance est, elle, contemporaine : | Quant à l’affirmation explicite de son lieu de naissance, elle est contemporaine : |
| 36 | la lettre scellée que portaient l’un et l’autre | la lettre scellée que portait chacun des deux («حمله كل من»: رسالة لكلٍّ) |
| 38 | [il n’oserait pas s’en prendre à lui]( | [il n’oserait pas s’en prendre à Tarafa]( |
| 42 | et il existe deux versions de son âge. | et les récits divergent sur son âge. |
| 46، 87 | en énumérer les lieux / ses lieux | en énumérer les localités / ses localités |
| 51 | Ce qui, dans la Mu’allaqa…, se rapproche le plus de Hajar est une image maritime | Dans la Mu’allaqa…, le passage le plus proche de Hajar est une image maritime |
| 52 | tantôt remet sur sa route | tantôt remet sur leur route (السفن جمع) |
| 53 | à un peuple qui s’établissait à Hajar | à un peuple qui séjournait à Hajar («كانوا ينزلون») |
| 54 | est compté par [Ibn Qutayba](…) parmi | [Ibn Qutayba](…) le range parmi |
| 59 | Ce qui vous reste : | Ce qu’il vous reste à voir : |
| 61 | en l’un ou l’autre de ces lieux | dans l’un ou l’autre de ces lieux |
| 67 | ne nomment pas… ; l’affirmation selon laquelle il est né à Al-Ahsa est mentionnée par Saudipedia. | n’indiquent pas… ; Saudipedia indique qu’il est né à Al-Ahsa. |
| 71 | une image qu’il a trouvée le premier | une image qu’il a été le premier à employer |
| 72 | aucun lieu permanent à son nom | aucun lieu permanent portant son nom |
| 73 | sur lesquels le poète a pleuré / où son chemin a pris fin selon les livres, est chez Yaqut un nom ancien | devant lesquels («بكى عندها») / où s’est achevé son parcours selon les livres, est chez Yaqut un ancien nom |

المرفوض (بالأسباب):
- **أحكام وقواعد:** [2] `seoTitle` و[3] طول الوصف (إيجاز مأذون، و`fm.seoDescription` قائمة؛ phase-4 §5)؛ [18] «Si vous avez étudié…» (§10)؛ [19] شرح Al-Bahreïn (majeure؛ أول ورود في المتن، §10)؛ [38]/[89] «la Syrie» (majeure؛ §10 يقبلها صيغة راسخة)؛ [64] نص الرابط (§9)؛ [76–81] «Les Classes des maîtres poètes» (عنوان موحّد؛ «طبقات» = classes)؛ [75] Al-Maktaba Al-Shamela بلا شرح (اسم مكتبة)؛ زمن السرد (phase-4 §6: passé composé لا passé simple).
- **استشهادات حرفية:** [23] (تكرار «Tarafa» و«ses biens» يحفظان التباس الأصل)، [26] «rareté… a fait reculer»، «le meilleur d’entre eux pour le long poème» (المقترح «la meilleure des longues odes» يغيّر المقول)، [33] «établie dans son désert»، [37] «hardi à les satiriser»، [41] «récits enjolivés et apprêtés»، [47] «l’avis juste»، [48] «l’eau que la terre absorbe»، «dans la contrée de ses villages».
- **أمين وسليم أو ذوق:** [3] «Sa fin»، [13] «dont on a fait la ville principale» (قصبة ≠ قاعدة/chef-lieu)، [15] «Sur son âge…»، [19] «que reste-t-il…» و«nous disons où ils se taisent»، [20]، [22] «de la tribu»، [26] «L’homme de vingt ans» («jeune» زيادة)، [34] «mettons en regard»، [35–36] sahifa (حكم §11)، [36] «de sa propre main»، [37] «commensal»، [39]، [41] «récit rapporté»، [46] «une autre terre»، [48] «bâtie» (ياقوت: أول من عمّرها وحصّنها)، [52] «des navires adawlis, ou de ceux…»، [53] «au-dessous d’Awal»، [55]، [58] (×3)، [60]، [61] «Nous relions un nom à un nom»، [62]/[63] «Pour qui…» (STYLE §9.6) و«lien de paysage»، [77]/[78] «la version des vingt(-six) ans»، [91]، [99]، والملاحظة العامة عن التكرار (بلا موضع).
- **[52] شرح «fiyal» (majeure):** رُفض: لا شرح في الأصل العربي ولا في المسرد، والزيادة داخل ترجمة البيت؛ و«le joueur de… partage de la main le tas de terre» يدل على لعبة. **معروض** للمدير إن أراد شرحاً قصيراً بعد البيت (مثل «le fiyal, jeu où l’on cache un objet dans un tas de terre») قراراً تحريرياً.

## د. asfar-lake-history — 66 ملاحظة: قُبل 10، رُفض 56

المقبول (القديم ← الجديد):

| [n] | القديم | الجديد |
|---|---|---|
| 11 | Le nom « étang d’Al-Asfar » figure dans l’ouvrage de Lorimer de 1908, qui le désigne comme le lieu où aboutit | Dans son ouvrage de 1908, Lorimer mentionne l’« étang d’Al-Asfar » comme le lieu où aboutit |
| 11، 62 | , qui est, dans le tableau des éléments constitutifs, le lac Al-Asfar. | , qui correspond au lac Al-Asfar dans le tableau des éléments constitutifs. |
| 13، 29 | dans sa première édition de 1379 de l’hégire (1960) | dans sa première édition, parue en 1379 de l’hégire (1960) |
| 18 | entouré de sable | le sable tout autour de vous («والرمل من حولك»، بلا تذكير) |
| 32 | [appelées étang d’Al-Asfar]( | [appelées « étang d’Al-Asfar »]( |
| 33 | atteignait parfois ce qu’il décrit | atteignait parfois une étendue qu’il décrit |
| 46 | Hajar se trouvant sur l’une et Al-Qatif sur l’autre | …près de l’une… près de l’autre (عينان) |
| 47 | telles qu’elles nous sont parvenues | telles qu’elles figurent dans les sources («كما وردت») |
| 61 | Le livre d’Al-Ansari, en 1379 de l’hégire (1960), l’appelle | Dans son livre de 1379 de l’hégire (1960), Al-Ansari l’appelle |
| 68 | de l’élément du lac Al-Asfar | de l’élément correspondant au lac Al-Asfar |

المرفوض (بالأسباب):
- **أحكام وقواعد:** [3] `seoDescription` (majeure؛ إيجاز مأذون، 160 محرفاً)؛ [13/25/69] العنوان الكامل لـ«Gazetteer» (§9، C76)؛ [17] شرح «jaune» (§9)؛ [29/70] عنوان «Le Présent de qui s’instruit…» (موحّد مع قائمة المصادر، §9)؛ [53] اسم المركز (المسرد)؛ [56] «4x4» (صيغة الموقع)؛ [58] نص الرابط (majeure؛ §9: العنوان الفرنسي للمقال الهدف)؛ [70] Matabi’ Al-Riyadh (§3)؛ [74] «et coll.» («et al.» مقبولة وموحّدة مع مقال الري).
- **حكم r1 قائم:** [2]، [11] «d’un mot» و«surplus»، [15/42] «Parmi les auteurs…»، [19]، [25]، [26]، [30] (×3)، [33] «le sable qui avançait…» و«deux milles sur deux milles»، [34/72] «mise en valeur» (تسمية الجبر)، [35] «les termes» («لفظ واحد»)، [37] (×2)، [41] (×3)، [42] «Chez les contemporains»، [45] qasaba والمثنى، [45/78] الفاصلة في عنوان «L’Aube…» (بلاها يتعلق «dans l’art de la rédaction» بـ«voit mal»)، [52/86] «le terrain»، [54] (×4)، [57] (×2)، [58] «site naturel»، [60]، [61] «a bouché l’issue»، [65]، [73].
- **أمين وسليم أو ذوق:** [21]، [26] «naît»، [32] تعريف السبخة، [35] «où aboutit l’eau…»، [38]، [39]، [50] (×2)، [52/85] (لا تصحيح مقترح)، [67]، [89].

## الحصيلة

| المقال | الملاحظات | قُبل | رُفض |
|---|---|---|---|
| hasawi-lomi | 32 | 1 | 31 |
| tarafa-ibn-al-abd | 83 | 30 | 53 |
| asfar-lake-history | 66 | 10 | 56 |
| **المجموع (ChatGPT r2)** | **181** | **41** | **140** |

مدخلات `edits.json`: 44 (بعض الملاحظات تمسّ أكثر من مفتاح، وبعض المفاتيح يحمل تعديلين).
