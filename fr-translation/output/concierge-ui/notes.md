# ملاحظات المترجم — concierge-ui (42 مفتاحاً)

المصدر: `docs/concierge/ui-strings.source.json` (العربية حاكمة، والإنجليزية في `context.json` مرجعاً). واجهة المستشار «بلبل» و«لوحة الرحلة» الجديدة (لوحة بعرض 400 بكسل).

## قرارات (بسابقة الخط، بلا سؤال)
- `Bulbul`، والمخاطبة `vous`، و«عبر خدمة» ← `via le service d’Anthropic`: كما في `p5-advisor` (حكما 4 و8 من `phase-5/RULINGS.md`). الفاعل المضمر في «يجيب» صُرّح به `Bulbul` كما في `advisor.notice` القائمة.
- «محفوظاتي / محفوظاتك» ← `mes / vos lieux enregistrés` (المسرد `nav-mytrip`، ومفتاح `nav.myTrip` القائم). ولتفادي تكرار `enregistrer` صيغ الزر `Ajouter … à mes lieux enregistrés` بسابقة `plan.shared.import` «Ajouter à mes lieux enregistrés»؛ الواقعة (الحفظ في المحفوظات) كاملة.
- «معالم» ← `lieux` (حكم 12).
- «محطة» ← `étape` (المسرد `p3g-etape`).
- «المسار» ← `itinéraire` (المسرد `nav-trails`)؛ و`trip.gmaps` مطابق حرفياً لـ`plan.route` القائم «Ouvrir l’itinéraire dans Google Maps»؛ «خرائط Google» ← `Google Maps` (اسم المنتج، المسرد `p3-ouvrir-dans-google-maps`).
- `trip.share` و`trip.wa` مطابقان لـ`plan.copy` و`plan.share` القائمين؛ `trip.copied` «Lien copié» بلا ✓ لأن الأصل هنا بلا علامة.
- `trip.remove` «Retirer l’étape» بسابقة `plan.remove` «Retirer».
- «رتّب» ← `organiser` في المواضع كلها (`advisor.chip4`، `advisor.stPlan`، `trip.empty`، `trip.card`) بسابقة `advisor.intro` «je vous organise une sortie».
- سطور الحالة `advisor.st*` و`trip.updating`: صيغة اسمية قصيرة (`Recherche…`، `Calcul…`، `Mise à jour…`) لأنها سطور حالة في لوحة ضيقة؛ الفاعل (بلبل) مفهوم من موضعها.
- الأزرار: إجراء واجهة ← مصدر (`Afficher`، `Masquer`، `Imprimer`، `Effacer`)؛ وما هو بضمير المتكلم ← مصدر (`En faire mon programme`، `Garder mon programme`) بحكم STYLE §9.12؛ والرقاقة `chip4` سؤال يوجّهه الزائر إلى بلبل ← أمر بـvous.
- «دقيقة» ← `min` و«كم» ← `km` (STYLE §4 الاختصارات)؛ النوائب `{n}` `{km}` `{min}` حرفياً، والصيغ لا تتعلق باتفاق عددي (`Étapes : {n}`، `Durée : {n} min`).
- `trip.shared` بسابقة `plan.shared.d` «Vous avez reçu cette liste par un lien de partage».

## طلبات المسرد (مصطلحان جديدان، استُعملا مؤقتاً)
| العربية | الفرنسية | الثقة | السبب |
|---|---|---|---|
| لوحة الرحلة | Feuille de route | متوسطة | اسم اللوحة التي تعرض الرحلة يوماً بيوم بمحطاتها ومسافاتها. `Tableau de voyage` حرفية غير مألوفة، و`Carnet de voyage` تُقرأ يوميات سفر، و`Mon voyage` محجوزة لـ«رحلتي» (`nav-mytrip-short`)، و`planificateur de voyage` محجوزة لـ«مخطّط الرحلة». `Feuille de route` قصيرة ومألوفة لخطة سير مرتّبة. |
| الخطة (خطة الرحلة داخل اللوحة) | le programme / programme de voyage | متوسطة | `plan` تلتبس بالخريطة (`plan de ville`) بجوار زر الخريطة؛ `programme` هو اللفظ الفرنسي المألوف لبرنامج يوم بيوم. `itinéraire` محجوزة لـ«المسار». |

## مواضع استُشيرت فيها الإنجليزية
- `advisor.stPlace` «يبحث في الخرائط…»: الجمع العربي يحتمل خدمة الخرائط أو الخريطة؛ الإنجليزية «Looking on the map…» ← `Recherche sur la carte…`.
- `trip.verify` «يُراجَع مع الجهة»: «الجهة» مبهمة؛ الإنجليزية «the venue» ← `l’établissement concerné`.
- `trip.mins` «المدة»: الإنجليزية «Time there»؛ العربية حاكمة ← `Durée` (بلا «sur place» غير الواردة في الأصل).

## تعارض عربي/إنجليزي (العربية حاكمة)
- `trip.card`: العربية «رتّبها بلبل»، والإنجليزية «arranged with Bulbul» ← `organisé par Bulbul`.
- `trip.saved`: العربية «حُفظت معالم الخطة في محفوظاتك»، والإنجليزية تُسقط «الخطة» ← الفرنسية تحملها.
- `trip.verify`: العربية «أوقات» بإطلاق، والإنجليزية «opening hours» ← `horaires`.

## الطول
- كل الأزرار والوسوم ضمن ~30 % من الإنجليزية المرجعية (حكم 9) إلا: `advisor.stPlan` (36 مقابل 25) و`trip.save` (53 مقابل 40) و`trip.saved` (طول الجملة). صيغة «mes lieux enregistrés» ملزمة بالمسرد.

## أخطاء محتملة في الأصل
- لا شيء.
