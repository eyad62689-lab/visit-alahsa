# مراجعة p5-advisor (14 مفتاحاً) — المراجع اللغوي المستقل

المرجع: `prompts/02-reviseur.md`، STYLE.md، المسرد، `style/markers.json`، `phase-5/RULINGS.md` (حكما 4 و8)، وتوجيه مدير المشروع (`lieu(x)` للمعلم).

## التصحيحات (مفتاحان)

| المفتاح | قبل | بعد | الفئة | الدليل |
|---|---|---|---|---|
| `ui:advisor.resting` | Parcourez les sites à visiter ou la page « Préparer votre voyage ». | Parcourez les lieux ou la page « Préparer votre voyage ». | terminologie | «تصفّح المعالم». في نافذة محادثة على موقع إلكتروني، «les sites à visiter» تُقرأ «المواقع الإلكترونية التي تُزار». العربي لم يذكر القسم باسمه (لا تنصيص كما في «خطّط لرحلتك»)، فهو اسم جنس: `lieux`، كما في `plan.empty.browse` «Parcourir les lieux» |
| `ui:advisor.rate` | les pages des sites restent à votre disposition | les pages des lieux restent à votre disposition | terminologie | «صفحات المعالم». «les pages des sites» تُقرأ «صفحات المواقع الإلكترونية» |

## نقاط المدير: ما حسمته

- **«أهل الديرة» ← «les gens de chez nous»** (`advisor.intro`): أبقيته. حكم 4 يطلب «chez nous» أو ما يساويه بلا نقحرة. «أهل الديرة» = أهل البلد المقيمون فيه، والمتكلم (بلبل) منهم؛ «les gens de chez nous» تحمل هذا الانتماء ودفأه، بخلاف «les locaux / les habitants» المحايدة. وجملة «des lieux que seuls les gens de chez nous connaissent» تطابق «أماكن ما يعرفها إلا أهل الديرة» بالحصر.
- **`site` الباقية**: `advisor.notice` «à partir du contenu du site» = الموقع الإلكتروني («محتوى الموقع»)؛ فهي في موضعها.

## ما فحصته وأبقيته

- `advisor.open` «Demandez à Bulbul» و`advisor.title` «Bulbul, le conseiller de Visit Al-Ahsa»: على المسرد (`ask-bulbul`، `bulbul`). طول `open` فوق حد حكم 9، لكن صيغة المسرد ملزمة.
- `advisor.intro`: «يا هلا والله» ← «Bonjour et bienvenue !»، و«نخلة نخلة» ← «palmier par palmier»، و«علّمني وش تحب» ← «Dites-moi ce que vous aimez»، و«أضبط لك طلعة على مزاجك» ← «je vous organise une sortie à votre goût». النبرة الودودة باقية بـvous (حكم 4)، والرمزان 🐦🌴 وفواصل `\n` الثلاثة سليمة. لا واقعة زائدة.
- `advisor.notice` (حكم 8): «Anthropic» مسمّى كما في الأصل؛ «عبر خدمة» ← «via le service» (STYLE §8.1)؛ «ولا تُحفظ» ← «ne sont pas conservées» (أدق من «enregistrées» في سياق الخصوصية). وتصريح الفاعل «Bulbul» مشروع لأن الفعل العربي «يجيب» فاعله بلبل.
- `advisor.resting` «Préparer votre voyage» بين « »: اسم الصفحة على المسرد.
- `advisor.rate` «À demain ;»: «نلتقي غداً» بصيغة وداع فرنسية طبيعية.
- `advisor.error` «Réessayez dans quelques instants»: أمر vous لـ«حاول».
- الرقاقات: `chip2` سؤال اسمي قصير يحمل «مواعيد» و«رسوم» و«جبل القارة» كاملة؛ `chip3` «la cuisine d’Al-Ahsa» على المسرد (النسبة `ahsai`).
- `advisor.thinking` «Bulbul écrit…» و`advisor.reset` «Nouvelle conversation»: سليمان.
- علامات النص المولَّد: لا شيء.

## ما رفعته ولم أحسمه
لا شيء.

## أخطاء الأصل العربي
لا شيء.

## الدرجات (بعد التصحيح)

| المعيار | /10 |
|---|---|
| الدقة والأمانة | 9.5 |
| الطبيعية والسلاسة | 9 |
| المصطلحات واتساقها | 9.5 |
| الملاءمة الثقافية والأسلوب السياحي | 9 |
| سلامة اللغة والطباعة | 9.5 |
| اكتمال التوطين | 9.5 |

لا شيء يمنعه من 9.

`fr-typo fix` ثم `lint`: 0 خطأ، 0 تنبيه.
