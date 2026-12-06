# sample-1 / blog-worth-visiting — notes du traducteur A

Source : `src/content/blog/worth-visiting-ar.md`. `ar.json` extrait par programme (28 clés). Corps : une clé par ligne non vide, dans l’ordre (`body.NN.p|h2|li`), préfixes Markdown `## ` et `- ` inclus ; les paragraphes se rejoignent par une ligne vide, les `li` consécutifs par un simple saut de ligne. Liens internes laissés tels quels (chemins arabes) ; gras `**` conservé (parité liens/gras vérifiée par script).
Non traduits (techniques) : `lang`, `key`, `slug`, `heroImage`, `pubDate`. Pas de texte alternatif dans la source.

## (أ) مواضع استشارة الإنجليزية
- `body.07.p` «تدير الطين» ← `tourne l’argile` (تأكدت بـ«turns clay»).
- `body.05.p` «بعد المدينة»: الإنجليزية تقول «after the Prophet’s Mosque in Medina»؛ اتُّبعت العربية `après Médine` بلا زيادة.
- `body.16.li`: الإنجليزية تضيف «Hasawi lime (lomi)»؛ العربية «ليمونها الأحسائي» ← `son célèbre citron vert` (النسبة العامة ← d’Al-Ahsa، ولتكرار «de l’oasis» قبله اكتُفي بالضمير). لا `lomi` ولا `citron noir`.

## (ب) تعارض عربي/إنجليزي
- `fm.description`: العربية تذكر «وكيف تخطط زيارتك» والإنجليزية تحذفه؛ اتُّبعت العربية (154 محرفاً).
- `fm.faq.*.a`: 43 و47 كلمة (لم يحدد الموجز حداً؛ إن طُبّق 35–45 فالثانية تحتاج ضغطاً).
- `body.17.h2` «الخلاصة» ← `En bref` (لا `En conclusion` الممنوعة).

## (ج) أخطاء محتملة في الأصل
- `body.07.p`: الرابط `/معالم/دوقة-الغراش/` بالقاف والعنوان «دوغة» بالغين — كما في الأصل؛ يتحقق التكامل من المسار.
- `body.08.p` «أول ميناء بحري شرق المملكة» نُقلت حرفياً (صياغة الدارة المعتمدة، C34): `premier port maritime de l’est du Royaume`.

## (د) glossary-requests
| المصطلح | الصيغة المؤقتة | المصدر | الثقة |
|---|---|---|---|
| حِسْي | `hisy` بين « » | رسم الإنجليزية في الموقع | مرجّح |
| بيوت الفخار | `maisons de potiers` | — | مرجّح |
| الثكنات | `les casernes` | — | مؤكد |
| الأسواق الأسبوعية | `souks hebdomadaires` | المسرد `souk-generic` | مرجّح |
| القنوات الرسمية | `canaux officiels` | — | مؤكد |
| خرائط قوقل | `Google Maps` | اسم المنتج | مؤكد |
- الگلوسات عند أول ورود طُبّقت: `Jabal Al-Qarah, la montagne Al-Qarah`، `bishts, manteaux d’apparat traditionnels`، `Qasr Ibrahim, le fort Ibrahim`، `Dougha Al-Gharash, atelier de poterie traditionnel` (حُذف «de la famille Al-Gharash» من الگلوس لأن الجملة تسمّي الأسرة بعده مباشرة).
- `body.14.li` «كهوف القارة» ← `les grottes du Jabal Al-Qarah` (صيغة المسرد `qarah-caves`).

## (هـ) صور بنص عربي مدموج
`heroImage: /img/alahsa-national-park` — لم تُفحص الصورة؛ لا نص بديل في الأصل.
