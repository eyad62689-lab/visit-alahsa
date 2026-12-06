# أحكام المراجع على ملاحظات المقيّمين — phase-2 / r2 (2026-12-06)

المقيّمون: **CG** = ChatGPT (الصفحات الست)، **GM** = Gemini (الصفحات الست، 23 جزءاً). أرقام [n] = ترتيب المفتاح في `ar.json` للصفحة (أرقام GM بلا رقم أُسندت بالمطابقة).
الدرجات: المتوسط 8.97 (CG 8.92، GM 9.02). أضعف المعايير: المصطلحات في ui-shell (CG 7.8، GM 7 ثم 9) والطبيعية في البطاقات.
المعيار في هذه الجولة أضيق من r1: **لا يُطبَّق إلا ما يثبت خطؤه** على الأصل العربي أو على قواعد الفرنسية (أمانة، نحو، إملاء، تناقض مصطلحي بيّن). الذوق والمحسوم في r1 (`../r1/verdicts.md`) وفي STYLE §9.1 والمسرد والأحكام يُرفض بلا إعادة فتح ما لم يأتِ دليل جديد.
التطبيق: `apply-r2.mjs` (استبدالات حرفية مؤكَّدة المرساة في `fr.rev.json`، المفاتيح والترتيب كما هي) ثم `fr-typo fix phase-2` و`lint phase-2`: صفر خطأ، صفر تنبيه. القيود بعد التطبيق بلا تغيير: `about:seoDesc` 155، `legalview:SEO_DESC` 154، `about:seoTitle` 55، `legalview:title` 32؛ المسافة الختامية في `contactPre` (about وlegal-a) محفوظة؛ لا شرطة طويلة. **لم يُمسّ أي مفتاح `ui:nav.*`.** المسرد بـ`update-termbase.mjs` (تحديثان ومدخل جديد، 431)، والذاكرة بـ`fr-tm-add phase-2`.

**الحصيلة** (الصف = مقترح؛ المقترح المتطابق أو المتقارب عند المقيّمَين صف واحد):

| الصفحة | قُبل | قُبل بصياغة أخرى أو جزئياً | رُفض |
|---|---|---|---|
| ui-shell | 0 | 0 | 18 |
| about | 1 | 0 | 31 |
| legal-a | 2 | 3 | 47 |
| legal-b | 0 | 2 | 31 |
| cards-a | 0 | 0 | 37 |
| cards-b | 1 | 0 | 34 |
| **المجموع** | **4** | **5** | **198** |

نحو ثلثي المرفوض إعادة لمقترح رُدّ في r1 بالحجة نفسها (Boutiques، Saveurs، Planifier، lieu/site، agents de réponse، traceurs/dispositifs، canaux de contact، Royaume، historique لـ«أثري»، Sharq Restaurant، exploitations، ski). والجديد المرفوض أغلبه ذوق، أو ترقيم قوائم بنظام النص الجاري (minuscule + point-virgule) لا يناسب بنوداً منفصلة بعضها جملتان. والمقبول التسعة كلها أخطاء قابلة للبرهان: حرف جر يقلب المعنى (`louer auprès de` = استأجر من)، وإسقاط حرف أو كلمة من الأصل (`من قاصر`، `أداء`، `و`)، ومرجع منطقي معكوس (`tant que ce n’est pas le cas`)، وتركيب قانوني غير مستقيم (`régies… conformément à`)، وصديق مخادع قانوني (`transaction`)، ومخالفة حكم 5 (`fermeture de sites` بعد `contenu du site`).

**ترويسة الواجهة:** فُحص اتهام «التناقض المصطلحي» في ui-shell (أشدّه [43–45] عند المقيّمَين): ليس تناقضاً. `lieu` في [14] و[36] حكم 1 واستثناء `fav-add` الموثّق، و`site` في [39] و[43–46] و[48] حكم 5 والمسرد (`nav-attractions`)، وحقل البحث له سابقة في sample-1: `ui:search.placeholder` = «Rechercher un site, une expérience ou un lieu…» حيث `site` = «معلم» و`lieu` = «مكان»؛ فتحويل [44] إلى `lieu` يكسر هذا التمييز. لا تعديل.

## ui-shell

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG+GM | Gastronomie et shopping / Saveurs et shopping | رُفض | r1 والمسرد `nav-g-taste`؛ `shopping` دخيل (§8.17). |
| 4 | CG | Organiser → Organisez votre visite | رُفض | المصدر مع الملكية في تسمية قسم عرف فرنسي مستقر (`Préparer votre visite`)؛ المسرد `nav-g-visit`. لا خطأ. |
| 12 | CG+GM | Boutiques en ligne → Boutiques (majeure) | رُفض | r1 والمسرد `nav-stores` (القسم متاجر إلكترونية فعلاً). |
| 13, 18 | CG | Où séjourner à Al-Ahsa | رُفض | r1، `nav-stay`، وسطر الترويسة. |
| 15 | CG | Préparez votre voyage | رُفض | المسرد `nav-plan`. |
| 20 | CG | une histoire à raconter | رُفض | r1: «à raconter» زيادة. |
| 20 | CG | vergers | رُفض | r1 و`palm-grove`. |
| 21 | CG+GM | جملتان / فاصلة منقوطة | رُفض | r1؛ الموصولة التفسيرية بعد فاصلة سليمة. |
| 23 | CG | Planifier | رُفض | r1، §9.8. |
| 27 | CG+GM | L’oasis d’Al-Ahsa à l’UNESCO | رُفض | r1؛ مرفوع للمالك لكل اللغات (`flagged.md`). |
| 38 | CG | Guide du visiteur | رُفض | CG نفسه يعدّه تفضيلاً. |
| 39 | CG | Lieux à découvrir | رُفض | المسرد `nav-attractions`؛ حكم 5. |
| 40 | CG | lieux historiques | رُفض | r1: «التراثية» ليست «تاريخية». |
| 40 | CG | commencez votre exploration | رُفض | `partir à la découverte` متلازمة لازمة تامة، لا مفعول معلّق. |
| 43–45 | CG+GM | site → lieu (GM majeure) | رُفض | حكم 5 وسابقة `search.placeholder` (انظر أعلاه)؛ صفحة المعالم تحسم السياق (notes). |
| 46, 48 | CG | Lieux historiques / lieux religieux | رُفض | حكم 5؛ CG نفسه يقرّ أن «Sites historiques» سليمة. |
| 60 | CG | D’après le record homologué par | رُفض | r1 (`guinness-homologation`)؛ ذوقي. |
| 62 | CG+GM | catégories / collections | رُفض | r1: «المجموعات» لا «الفئات»، والتمييز مقصود. |

## about

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG | guide touristique numérique | رُفض | الحد المقيس: الوصف 155، و«touristique» تبلغه 167؛ الحذف موثّق في r1. |
| 3 | CG | sans représentation officielle | رُفض | `sans mandat officiel` مكافئ في وصف مقيّد، والصيغة الكاملة في [4]. |
| 4 | CG | فصل المحافظة عن الواحة (majeure) | رُفض | r1: الإسناد في الأصل نفسه، علّة مصدر مرفوعة (§8.2). |
| 4 | CG | province orientale | رُفض | المسرد `eastern-province`. |
| 4 | CG | ne propose rien à la vente | رُفض | ذوقي. |
| 6 | CG+GM | lieux à découvrir / lieux incontournables | رُفض | التعداد بأسماء أقسام الموقع (`nav-attractions`)؛ «incontournables» تفضيل (§8.3). |
| 6 | CG | temps forts saisonniers | رُفض | r1. |
| 6 | CG | suggestions d’itinéraires | رُفض | r1. |
| 6 | CG | préparation de votre voyage | رُفض | r1، §9.6. |
| 7 | CG+GM | ne s’exprime pas en leur nom | رُفض | ذوقي. |
| 7 | CG | Lorsque le site s’appuie… | رُفض | r1 (صياغة المراجع)؛ الموصولة تحمل «حيث اعتُمد عليها». |
| 8 | CG | Comment vérifions-nous… ? | رُفض | ذوقي؛ r1. |
| 10 | GM | source officielle / vérifiée | رُفض | «معتمد» = reconnue؛ «officielle» تضيّق. |
| 10 | CG+GM | tant que ce n’est pas le cas → jusqu’à confirmation | قُبل (صيغة GM) | دليل جديد: «le cas» يستعيد المسند المنفي («n’est pas confirmé») فيُقرأ منطقياً معكوساً؛ «jusqu’à confirmation» = «حتى يتأكد» حرفاً. ورُفضت صيغة CG («jusqu’à sa validation»: «يتأكد» ≠ «يُعتمد»). |
| 11 | CG | après confirmation officielle / Nous indiquons… non confirmée | رُفض | `hasarder une date` متلازمة؛ «on» يقابل المبني للمجهول العربي، و«non confirmée» زيادة (r1). |
| 12 | CG | Les noms… sont repris tels que… | رُفض | r1. |
| 12 | CG | appréciation qualitative | رُفض | r1. |
| 13 | CG | Les appellations courantes figurent… | رُفض | r1. |
| 13 | CG | Pour une même donnée chiffrée… | رُفض | r1 (صياغة المراجع لمطابقة الأصل حرفاً). |
| 14 | CG | générés à partir des données (majeure) | رُفض | r1: العربية «مبنيٌّ آلياً في بيانات الصفحة» حاكمة؛ CG نفسه يعلّقه على تأكيد. |
| 16 | CG | constitue la version originale / également disponible | رُفض | r1. |
| 16 | CG | seuil de qualité requis | رُفض | r1. |
| 16 | CG+GM | y → dans cette langue | رُفض | r1: `y traduire` سليمة. |
| 17 | CG+GM | Aidez-nous à corriger | رُفض | r1. |
| 18 | CG | Signalez-nous ces changements | رُفض | r1. |
| 18 | CG | nous corrigeons l’information et indiquons la date | رُفض | r1. |
| 21 | CG | protégé par le droit d’auteur de Visit Al-Ahsa (majeure) | رُفض | الصيغة الحالية مقترح CG نفسه في r1؛ الملكية في «de Visit Al-Ahsa». |
| 21 | CG | accompagnées d’une mention de la source et d’un lien | رُفض | r1. |
| 21 | CG+GM | agents de réponse | رُفض | حكم المدير `answer-engines`. |
| 21 | CG | répondent aux besoins | رُفض | r1. |
| 21 | CG | leur facilite l’accès | رُفض | r1 (مقترح CG نفسه)؛ «يخدمها» = mis à leur disposition. |
| 25 | GM | حذف النقطة قبل « \| » | رُفض | النقطة تختم الجملة والخط العمودي فاصل؛ ذوقي. |

## legal-a

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 1, 4, 8 | CG | juridiques | رُفض | r1 (`legal-title`). |
| 4 | CG+GM | consacré / dédié à la découverte | رُفض | ذوقي. |
| 5 | GM | et acceptez de vous y conformer | رُفض | «reconnaissez avoir lu, compris et accepté» صيغة الشروط الفرنسية؛ الماضي يطابق «ووافقتم». |
| 7 | CG | coordonnées | رُفض | r1. |
| 8 | CG | demeurent valides et applicables | رُفض | r1 (صيغة بند الفصل). |
| 9 | CG | nous vous invitons à nous écrire | رُفض | r1. |
| 9 | GM | relative / relatifs | رُفض | تكرار أسلوبي لا خطأ. |
| 9, 19 | GM | adresse électronique / courriel | رُفض | `e-mail` مقبول ومتسق في الموقع كله (about، legal-b، المسرد `via`). |
| 11 | CG | Politiques juridiques de… | رُفض | r1 (طول وjuridiques). |
| 14 | CG | bonnes pratiques les plus rigoureuses | رُفض | r1؛ «rigoureuses» زيادة. |
| 14 | GM | vos droits en la matière | رُفض | ذوقي. |
| 17 | CG | le système d’exploitation utilisé | رُفض | r1. |
| 17 | CG+GM | provenance des visites / source d’accès | رُفض | r1 (`traffic-source`)؛ «source d’accès» محاكاة رُدّت في r1. |
| 18 | CG | ces données statistiques sont… | رُفض | `soit` تفسيرية سليمة. |
| 26 | CG+GM | auprès de → à quelque tiers que ce soit | قُبل جزئياً | `louer auprès de` = استأجر **من** (يقلب المعنى)، و`vendre/louer à`؛ «à» تصلح للأفعال الثلاثة. ورُفضت الفاصلة بعد «En aucun cas» (اختيارية) وإعادة CG («auprès de tiers» تُبقي الخطأ). |
| 27, 28 | CG | dispositifs de suivi | رُفض | r1 (`tracking-files`)؛ العربية «ملفات». |
| 28 | CG | Vous pouvez consulter les modalités | رُفض | r1. |
| 28 | GM | pour en analyser l’utilisation | رُفض | تكرار «site» في الأصل نفسه؛ ذوقي. |
| 32 | GM | que nous détenons à votre sujet | رُفض | ذوقي. |
| 34 | CG | Droit à la suppression | رُفض | `droit à l’effacement` الاسم الفرنسي العام للحق (notes)، والإتلاف بين قوسين كالأصل. |
| 35 | CG | Droit de retrait du consentement | رُفض | r1. |
| 35 | CG | retirer à tout moment | رُفض | r1. |
| 36 | CG+GM | moyens de communication / canaux officiels | رُفض | r1 (`official-channels`). |
| 38 | GM | حذف (security headers) | رُفض | الأصل يذكرها بين قوسين. |
| 40 | CG | des données auprès d’un mineur | قُبل بصياغة أخرى | «جمعنا بيانات **من** قاصر» = auprès de، و«concernant» توسّع (بيانات عن قاصر قد يقدّمها راشد)؛ وتطابق «auprès de personnes» في الجملة الأولى. ورُفض «Si nous constatons» («تبيّن لنا» = s’il apparaît). |
| 40 | GM | ne vise pas / intentionnellement | رُفض | r1. |
| 40 | CG+GM | nous les supprimerons / procéderons | رُفض | r1 (`we-will-hasten`، §8.18). |
| 43 | CG | qu’il propose | رُفض | r1. |
| 45 | CG | lieux d’intérêt patrimonial | رُفض | ذوقي. |
| 47 | CG | relative à la protection | رُفض | r1. |
| 47 | GM | conventions applicables | رُفض | `conventions internationales pertinentes` صيغة النصوص الدولية الفرنسية. |
| 54–59 | GM | minuscule أولى + point-virgule | رُفض | بنود قائمة منفصلة (عناصر HTML)، و[57] جملتان؛ صيغة النص الجاري لا تنطبق. |
| 57 | CG+GM | robots logiciels / outils d’extraction | رُفض | r1: الأصل يذكرهما بلفظهما. |
| 57 | GM | sans autorisation / consentement | رُفض | «موافقة» = accord؛ «autorisation» تغيّر. |
| 57 | CG | agents de réponse | رُفض | حكم المدير. |
| 58 | CG+GM | dûment établi / formel / écrit | رُفض | r1؛ «écrit» زيادة. |
| 60, 61 | CG | cessation / mettre fin (majeure) | رُفض | r1: «إيقاف» لا يحدد الدوام. |
| 63 | GM | régies par… et interprétées conformément à celle-ci | قُبل | `régir` يُبنى للمجهول بـ`par`؛ «régies… conformément à» تركيب لا يستقيم (صيغة بند القانون الواجب الفرنسية). |
| 66 | CG | apporter les précisions suivantes | رُفض | ذوقي. |
| 68 | CG+GM | monuments | رُفض | r1؛ «horaires d’ouverture» تنفي التباس الموقع الإلكتروني. |
| 68 | CG | les tarifs d’entrée et des services | رُفض | r1. |
| 68 | CG+GM | à titre d’information générale / purement indicatif | رُفض | r1 (`indicative`)؛ «purement» زيادة. |
| 68 | CG | sans que nous en soyons informés | رُفض | ذوقي. |
| 68 | GM | les informations sur → les détails relatifs aux restaurants | قُبل | العربية تفرّق «المعلومات» (رأس الجملة) و«تفاصيل» المطاعم؛ الفرنسية سوّتهما بكلمة واحدة (§9.8 عكساً). |
| 70–72 | GM | pour : + minuscule | رُفض | `quant à tout dommage` سليمة (صياغة r1)، والقائمة بنود منفصلة. |
| 72 | CG+GM | fermeture de sites → lieux / monuments | قُبل بصياغة أخرى | ← «fermeture de lieux»: الجملة تذكر «contenu du site» فيلزم حكم 5 (`lieu`)، و«الإغلاق» يحتمل الموقع الإلكتروني. ورُفض «monuments» (المسرد). |
| 73 | CG | le fait de les mentionner… quant à la qualité | رُفض | ذوقي. |
| 73 | GM | garantie quant au niveau | رُفض | ذوقي. |
| 74 | CG | échappant à notre maîtrise | رُفض | r1: الفاعل غير مذكور في الأصل، والالتباس مسجّل. |
| 75 | CG | Contenu informatif… spécialisé | رُفض | r1. |
| 76 | CG+GM | Les informations publiées… / de nature générale | رُفض | r1 (تكرار الأصل). |
| 76 | CG+GM | précautions / diligence nécessaire | رُفض | r1؛ «الشخصية» في الأصل. |

([4] CG «loi sur la protection des données…»: بلا تغيير مقترح.)

## legal-b

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 3 | CG | en gérer l’utilisation | رُفض | r1 («التحكم» ≠ «إدارة»). |
| 7 | CG+GM | indispensables / exécution de base | رُفض | r1 (صياغة المراجع)؛ «indispensables» تشديد. |
| 8 | CG | provenance des visites | رُفض | r1 (`traffic-source`). |
| 8 | CG | expérience de navigation | رُفض | r1. |
| 9 | CG | pourront être ajoutés / mise en service | رُفض | لا التباس: «susceptibles» تعود على «outils» كالأصل («أدوات… قد تُضاف»)؛ r1. |
| 10 | CG+GM | publicitaire ou marketing | رُفض | r1. |
| 11 | CG | Options de gestion | رُفض | r1. |
| 14 | GM | اسم فرنسي للإضافة | رُفض | الأصل يبقي الاسم الإنجليزي، ولا سند للتسمية الفرنسية (CG نفسه يقرّ بقاءه). |
| 15 | CG | mode de navigation incognito ou privée | رُفض | r1. |
| 15 | CG | dispositifs de suivi | رُفض | r1. |
| 16 | CG+GM | إسقاط «أداء» | قُبل بصياغة أخرى | ← «peut affecter les performances de certaines fonctionnalités du site»: «أداء» = performances كما في [5] وlegal-a [23] (§9.8). ورُفض «le bon fonctionnement de certaines fonctionnalités» (CG) و«fichiers» (GM؛ القسم كله cookies). |
| 19 | CG | titularité des droits | رُفض | r1. |
| 20 | CG+GM | notamment, sans que cette liste soit exhaustive | رُفض | r1. |
| 20 | CG | le personnage représentant | رُفض | r1. |
| 20 | CG | des titulaires des droits | رُفض | r1. |
| 24 | CG | qui vous appartiennent | رُفض | r1 (صياغة المراجع). |
| 24, 31, 41 | CG | moyens de communication | رُفض | r1 (`official-channels`). |
| 25 | CG | dont les droits auraient été violés | رُفض | ذوقي؛ «faisant l’objet de l’atteinte alléguée» أمينة. |
| 25–28 | GM | minuscule + point-virgule | رُفض | بنود منفصلة (انظر legal-a). |
| 27 | CG | l’autorisation d’agir | رُفض | r1. |
| 28 | GM | adresse électronique | رُفض | انظر legal-a. |
| 29 | CG+GM | rectification / mention de l’auteur | رُفض | r1. |
| 29 | CG | du signalement | رُفض | «الادعاء» = réclamation؛ ذوقي. |
| 29 | GM | حذف «et» الأولى | رُفض | التنسيق سليم؛ ذوقي. |
| 30 | CG | d’autorisation d’utilisation | رُفض | r1. |
| 31 | CG | fins d’information, d’enseignement | رُفض | r1. |
| 34 | CG+GM | démarches / commodité | رُفض | r1 (صياغة المراجع). |
| 36 | CG | La présence d’un lien | رُفض | «إدراج» = insertion. |
| 38 | CG | interagir avec ces entités | رُفض | «traiter avec» = التعامل؛ ذوقي. |
| 39 | CG+GM | transaction → opération financière / relation contractuelle | قُبل بصياغة أخرى | ← «Toute opération financière ou contractuelle»: «transaction» في القانون الفرنسي عقد صلح، و«transaction contractuelle» متلازمة غير قائمة في نص قانوني. «opération» تقابل «تعامل» العامّ وتقبل الصفتين. مدخل `financial-dealing`. |
| 39 | CG | vous lie directement | رُفض | ذوقي. |
| 40, 41 | CG | liens non fonctionnels | رُفض | r1 (`dead-link`). |
| 41 | CG+GM | Nous y remédierons / prendrons les mesures | رُفض | r1 (`we-will-hasten`)؛ الأصل نفسه «سنبادر… في أقرب وقت». |

## cards-a

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 2 | GM | programmes scolaires | رُفض | المجموعة المعروضة كتب؛ «المناهج القديمة» في متحف = manuels. |
| 4 | CG+GM | mosquée historique | رُفض | r1 («تراثي» ≠ «تاريخي»). |
| 6 | CG | salons de réception | رُفض | حكم 12 (المسرد `majlis`). |
| 10 | CG+GM | rencontrent les eaux bleues / effleurent | رُفض | r1 (§9.1، كليشيه مرفوض في sample-1). |
| 12 | CG | enseignement structuré | رُفض | r1 (`formal-school`). |
| 14 | CG | reliefs coniques | رُفض | r1. |
| 14 | CG | prisée | رُفض | «شهيرة» = connue. |
| 16 | CG+GM | village traditionnel / du patrimoine | رُفض | «patrimonial» صفة سليمة (village patrimonial، site patrimonial)؛ ذوقي. |
| 16 | CG | l’histoire de la civilisation | رُفض | r1. |
| 19 | CG | Bay'ah (ASCII) | رُفض | حكم المدير: العين ’ في المخرج (fr-typo). |
| 20 | CG | حدّ 45 كلمة (majeure) | رُفض | الحد لفقرة الإجابة لا لملخص البطاقة؛ لا قيد مقيس هنا. |
| 21–22 | GM | Al pléonasme | رُفض | المسرد `bubakr-ribat`؛ «la famille Al Saoud» عرف فرنسي مستقر. |
| 22 | CG | consacrée à l’enseignement | رُفض | r1. |
| 24 | CG | métiers de l’artisanat | رُفض | r1. |
| 26 | CG+GM | demeure / style traditionnel | رُفض | r1 («القديم» لا «التقليدي»). |
| 26 | CG | exploitations agricoles | رُفض | generic_nouns. |
| 26 | CG | de rares objets | رُفض | r1. |
| 28 | CG | pendant les périodes pluvieuses | رُفض | r1. |
| 34 | CG | pour la poterie | رُفض | «cet artisanat» يعود على «atelier de poterie» بلا لبس. |
| 36 | CG+GM | le restaurant Sharq (GM majeure) | رُفض | r1 والمسرد المؤكَّد `dining-sharq-alqaisariah`؛ مرفوع للمالك (flagged). |
| 38 | CG | drainage agricole | رُفض | r1. |
| 40 | CG | dans la partie sud d’Al-Rifaa | رُفض | المسرد `rifaa-north` (Al-Rifaa Sud). |
| 40 | GM | cours / enseignement | رُفض | r1؛ `donner des leçons` عامة لا مدرسية. |
| 42 | CG | chaleur | رُفض | r1. |
| 44 | CG | qui accueille des fidèles | رُفض | r1. |
| 44 | GM | quartier d’Al-Koot | رُفض | المسرد: `le quartier Al-Koot` و`le village d’Al-Battaliyah` (قاعدة النقل 4). |
| 48 | CG | la première prière du vendredi | رُفض | §8.10. |
| 50 | CG | propice | رُفض | r1. |
| 50 | GM | mosquée historique de Jawatha | رُفض | قاعدة النقل 4 (`la mosquée Jawatha`). |
| 52 | CG | connu sous le nom de | رُفض | r1. |
| 54 | CG | ski en montagne (majeure) | رُفض | r1؛ مرفوع للمالك. |
| 54 | GM | aménagé par | رُفض | «تنفذه» مضارع جارٍ؛ «aménagé» تحسمه منجزاً. |
| 56 | CG | souk traditionnel | رُفض | r1. |
| 56 | CG+GM | retracent / présentent | رُفض | r1: «تغطي» = couvrent، و`couvrir un domaine` سليمة. |
| 58 | CG | ouvrages défensifs | رُفض | ذوقي. |
| 58 | CG+GM | inscrit au patrimoine mondial | رُفض | حكم 11 وr1 (cards-b [26]). |
| 60 | CG+GM | aménagé pour / consacré à | رُفض | r1 (`dédié` = «مخصص»). |

## cards-b

| [n] | المقيّم | المقترح | الحكم | السبب |
|---|---|---|---|---|
| 2 | CG | إعادة ترتيب | رُفض | ذوقي؛ r1. |
| 3–4 | CG | citron vert Hasawi في الملخص | رُفض | قرار المالك («الأحسائي» ← d’Al-Ahsa). |
| 4 | CG | exploitation | رُفض | generic_nouns. |
| 6 | CG | fort de surveillance | رُفض | r1. |
| 6 | GM | Premier État saoudien | رُفض | المسرد المؤكَّد `first-saudi-state` (Visit Saudi الفرنسية). |
| 8 | CG+GM | إعادة الصياغة / تكرار jou- | رُفض | r1؛ «Jouons» علم، والتكرار ليس خطأ. |
| 10 | GM | fort d’Al-Mushaqar / s’en inspire | رُفض | قاعدة النقل 4؛ ذوقي. |
| 14 | CG+GM | vertus thérapeutiques / تنسيق | رُفض | r1؛ البدلان اسميان معطوفان سليمان. |
| 18 | CG | boutiques spécialisées | رُفض | r1. |
| 18 | CG | musée du palmier | رُفض | r1 (`palm-museum`). |
| 18 | GM | organisée | رُفض | r1. |
| 20 | CG | marché historique… emblématiques | رُفض | r1؛ «emblématiques» زيادة. |
| 22 | CG | Un fort aux murs… | رُفض | الأصل جملة اسمية بالترتيب نفسه؛ ذوقي. |
| 24 | CG | du palais | رُفض | r1 (صياغة المراجع). |
| 24 | GM | de Qasr Ibrahim | رُفض | المسرد `qasr-ibrahim` (article le). |
| 25 | GM | Qasr Sahood | رُفض | generic_nouns (قصر = palais)؛ Qasr يبقى حيث يبقيه title_en وحده. |
| 26 | CG | forteresse (حذف défensive) | رُفض | «قلعة دفاعية» في الأصل. |
| 26 | CG | composantes / inscrit | رُفض | r1. |
| 30 | CG+GM | jardin consacré… / présentant | رُفض | ذوقي؛ «dans le cadre de» ممنوعة (§8.18). |
| 32 | CG | relief rocheux | رُفض | المسرد (جبل = la montagne). |
| 35–36 | CG | ferme de fraises / exploitation | رُفض | r1. |
| 38, 40 | CG+GM | historique | رُفض | r1 (`athari`). |
| 42 | CG | parc zoologique destiné aux familles | رُفض | r1. |
| 44 | CG | point de repère | رُفض | r1. |
| 46 | CG | l’ensemble formé par | رُفض | r1. |
| 46 | GM | dotée de | رُفض | `aux + اسم` سليمة. |
| 48 | CG+GM | dans le cadre du projet | رُفض | §8.18 وr1؛ المشروع هو المرمِّم فلا تغيّر واقعة. |
| 50 | GM | et au sable blanc | قُبل | العربية «بمياه ضحلة صافية **و**رمال بيضاء»: العطف ساقط، والفصل يجعل «au sable blanc» يلتصق بالبدل التالي. |
| 52 | CG | veille sur | رُفض | r1. |
| 54 | CG | équipements portuaires développés | رُفض | ذوقي؛ `aménager` = طوّر موقعاً. |
| 56 | CG | إعادة صياغة | رُفض | r1؛ «quartier sud d’Al-Rifaa» تخالف المسرد. |
| 56 | GM | souk à étals | رُفض | ذوقي. |
| 58 | CG | exploitations | رُفض | generic_nouns. |
| 58 | CG+GM | festivités / fêtes de la récolte | رُفض | الأرز حبوب، و`moisson` تصح له؛ «fêtes de la moisson» متلازمة (r1). |
| 58 | CG | feuilles de palmier | رُفض | r1. |

## التعديلات المطبَّقة (قبل ← بعد)

1. about `about:sections.1.list.0`: «tant que ce n’est pas le cas.» ← «jusqu’à confirmation.»
2. legal-a `legal:sec-0.subs.1.after.0`: «auprès de quelque tiers que ce soit» ← «à quelque tiers que ce soit»
3. legal-a `legal:sec-0.subs.5.before.0`: «des données concernant un mineur» ← «des données auprès d’un mineur»
4. legal-a `legal:sec-1.subs.5.before.0`: «sont régies et interprétées conformément à la réglementation en vigueur dans le royaume d’Arabie saoudite.» ← «sont régies par la réglementation en vigueur dans le royaume d’Arabie saoudite et interprétées conformément à celle-ci.»
5. legal-a `legal:sec-2.subs.0.before.0`: «ainsi que les informations sur les restaurants» ← «ainsi que les détails relatifs aux restaurants»
6. legal-a `legal:sec-2.subs.1.list.1`: «ou de fermeture de sites.» ← «ou de fermeture de lieux.»
7. legal-b `legal:sec-3.subs.2.after.0`: «peut affecter certaines fonctionnalités du site» ← «peut affecter les performances de certaines fonctionnalités du site»
8. legal-b `legal:sec-5.subs.0.list.3`: «Toute transaction financière ou contractuelle» ← «Toute opération financière ou contractuelle»
9. cards-b `uqair-beach.summary`: «et limpides, au sable blanc,» ← «et limpides et au sable blanc,»

## دروس الجولة

1. **التكرار عند المقيّمَين ليس دليلاً جديداً.** أكثر الصفوف «majeure» (Boutiques en ligne، site/lieu، Sharq Restaurant، ski، cessation) إعادة لما رُدّ في r1؛ ثبات المقيّم على رأيه لا يغيّر الأصل ولا المسرد.
2. **الدليل الجديد يقلب صياغة المراجع نفسها:** «tant que ce n’est pas le cas» قُبلت في r1 ثم ثبت أنها تستعيد مسنداً منفياً فتنقلب منطقياً. الحجة لا المقيّم.
3. **حروف الجر مع أفعال التعداد تُفحص فعلاً فعلاً:** `vendre/louer/commercialiser auprès de` صحّت للأخير وانقلب بها الثاني.
4. **صديق مخادع قانوني:** `transaction` في نص قانوني فرنسي = عقد صلح (مدخل `financial-dealing`).
5. **ترقيم القوائم بنظام النص الجاري** (minuscule + point-virgule) لا يُطلب لبنود منفصلة في القالب، خاصة إن كان بعضها جملتين.
