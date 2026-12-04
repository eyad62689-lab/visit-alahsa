# Internal English source — batch `dach-traveller` (built ONLY from facts.md; fact ids in brackets)

There is no ar/en site counterpart for most strings (as in the ru batch `russian-traveller`): this file is the translation source. Exception: `plan.faq.official` has a published en/ar original (PlanTripView.astro) and its German wording must reuse `foot.independence` (de, ui.ts).

## visa-guide — three traveller-country cards (`homeCountries`, render before the intro card)

### vg.home.germany
- h: Travelling with a German passport: visa and entry
- p1: Yes, you need a visa. According to the Federal Foreign Office (Auswärtiges Amt), German citizens need a visa to enter Saudi Arabia [D1]; you can apply for a tourist visa electronically before you travel [D2]. Germany is on the list of eligible countries on the official platform visa.visitsaudi.com (see the section on the tourist eVisa below) [V1].
- p2: According to the Federal Foreign Office, a visa on arrival for tourism is in principle also possible, but it advises obtaining the visa in good time before you travel [D3]. You can enter with a passport or a children's passport, not with the national identity card [D4]; the travel document must still be valid for at least six months at the time of entry or of the visa application [D5].
- src: According to the Federal Foreign Office and the official visa platform, as of 2 December 2026. The rules may change, so check the [Federal Foreign Office's entry information on Saudi Arabia](AA) before you travel.

### vg.home.austria
- h: Travelling with an Austrian passport: visa and entry
- p1: Yes, you need a visa. According to the Austrian Foreign Ministry (BMEIA), Austrian citizens are subject to a visa requirement [A1]. Tourist visas for multiple entries, for a period of 90 days per year, are applied for electronically [A2]; Austria is on the list of eligible countries on the official platform visa.visitsaudi.com [V1].
- p2: According to the BMEIA, a visa on arrival is possible; a credit card is needed for it [A3]. The passport must still be valid for at least 6 months on entry [A4].
- src: According to the BMEIA and the official visa platform, as of 2 December 2026. The rules may change, so check the [BMEIA's travel information on Saudi Arabia](BMEIA) before you travel.

### vg.home.switzerland
- h: Travelling with a Swiss passport: visa and entry
- p1: With a Swiss passport you can apply for the tourist eVisa on the official platform visa.visitsaudi.com: Switzerland is on its list of eligible countries [V1]. The Swiss Federal Department of Foreign Affairs (EDA) also links to this platform in its travel advice [C2].
- p2: Binding information on the entry rules – accepted documents, visa and so on – is given, according to the EDA, by the competent Saudi embassies and consulates [C1]. During your stay you must be able to identify yourself with your passport at any time, or with a photocopy of it that also shows the visa [C3].
- src: According to the EDA and the official visa platform, as of 2 December 2026. The rules may change, so check the [EDA's travel advice for Saudi Arabia](EDA) before you travel.

### vg.dach.advice (one sentence + three named links; rendered once, after the three cards)
- Before you book and before you travel, read the current travel and safety advice of your foreign ministry: [Auswärtiges Amt (Germany)](AA) · [BMEIA (Austria)](BMEIA) · [EDA (Switzerland)](EDA).
  (Manager's decision: no quotation, summary or characterisation of any ministry's assessment.)

## visa-guide — FAQ
### vg.faq.dach1 (new item 1; the item «Darf ich mit einem Touristenvisum arbeiten?» is dropped so the page keeps 7 — ru precedent)
- q: (typed query, German original) „Brauchen Deutsche, Österreicher und Schweizer ein Visum für Saudi-Arabien?“
- a: For Germans and Austrians, yes: according to the Federal Foreign Office and the Austrian Foreign Ministry (BMEIA), their citizens need a visa [D1][A1]. Germany, Austria and Switzerland are all on the list of eligible countries for the tourist eVisa on the official platform visa.visitsaudi.com [V1]. For Swiss citizens the EDA refers to the Saudi embassies and consulates for the entry rules [C1]. Germans and Austrians need a passport valid for at least six months [D5][A4]. According to the Federal Foreign Office, the BMEIA, the EDA and the official visa platform, as of 2 December 2026.

## emergency — three embassy sections (after the section `lost`)
### em.germany-embassy (id `germany-embassy`)
- h: German citizens: the embassy in Riyadh
- para1 lead: Embassy of the Federal Republic of Germany in Riyadh (official name: Botschaft der Bundesrepublik Deutschland Riad) — text: its consular district includes the Eastern Province, where Al-Ahsa lies [E2][S1]. Address: 8051 Abdullah Ibn Huthafa Al Sahmi Street, 3094 Assafarat District (Diplomatic Quarter), 12513 Riad [E1].
- para2 lead: Telephone: — text: +966 112 77 69 00; consular and visa section: +966 112 77 69 64, Sunday to Thursday, 14:00–16:00 [E3]. The embassy is open Sunday to Thursday, 08:00–15:30; visiting hours for consular matters: Sundays, Tuesdays and Wednesdays, 08:30–11:30 [E3].
- para3 lead: Emergency duty service outside opening hours: — text: +966 050 5239 913. It cannot answer visa questions or general enquiries [E4].
- para4 lead: Crisis preparedness list ELEFAND: — text: the Federal Foreign Office recommends that German citizens register in its crisis preparedness list ELEFAND, whatever the country and the length of the stay – online or with the app [E5].
- para5 text: According to the German Embassy in Riyadh and the Federal Foreign Office, as of 2 December 2026. Contact details may change, so check the official page before getting in touch.
- src: [Embassy in Riyadh: address, opening hours and contact](DE-EMB) · [Help for Germans and emergency duty service](DE-HELP) · [Crisis preparedness list ELEFAND](https://krisenvorsorgeliste.diplo.de/)

### em.austria-embassy (id `austria-embassy`)
- h: Austrian citizens: the embassy in Riyadh
- para1 lead: Österreichische Botschaft Riyadh (Austrian Embassy) — text: it is responsible for the whole Kingdom of Saudi Arabia, and so also for Al-Ahsa [E8]. Address: Diplomatic Quarter Riyadh, P.O. Box 94373, Riyadh 11693 [E6].
- para2 lead: Telephone: — text: (+966) 11 480 12 17 [E6]. Opening hours for the public: Sunday to Thursday, 09:00–12:00; all consular services need an appointment [E7].
- para3 lead: Duty service for urgent consular emergencies outside office hours: — text: +966 557 102 122 [E9].
- para4 lead: Travel registration: — text: the Austrian Foreign Ministry offers free travel registration and the Auslandsservice app so that it can reach you in an emergency [E10].
- para5 text: According to the Austrian Embassy in Riyadh and the BMEIA, as of 2 December 2026. Contact details may change, so check the official page before getting in touch.
- src: [Austrian Embassy Riyadh](AT-EMB) · [Directions and opening hours](AT-EMB2) · [BMEIA travel registration](https://auslandsregistrierung.bmeia.gv.at/)

### em.switzerland-embassy (id `switzerland-embassy`)
- h: Swiss citizens: the embassy in Riyadh
- para1 lead: Swiss Embassy in Saudi Arabia (EDA name: Schweizerische Botschaft in Saudi-Arabien) — text: it is located in Riyadh; the Regional Consular Center Riad is at the same address [E11][E12]. Address: Diplomatic Quarter, Riyadh 11693; postal address P.O. Box 94311 [E11]. Consular services by appointment only [E11].
- para2 lead: Telephone and e-mail: — text: +966 11 488 12 91, riyadh@eda.admin.ch [E11].
- para3 lead: Helpline EDA, 365 days a year, around the clock: — text: +41 800 24-7-365 or +41 58 465 33 33, helpline@eda.admin.ch [E13]. If you get into difficulty abroad, you can turn to the nearest Swiss representation or to the Helpline EDA [E14].
- para4 lead: Travel Admin: — text: register your trips abroad in Travel Admin, the EDA's travel app, and manage them there [E15].
- para5 text: According to the EDA, as of 2 December 2026. Contact details may change, so check the official page before getting in touch.
- src: [Swiss representations in Saudi Arabia](CH-EMB) · [Travel Admin app](CH-TA)

## plan-your-trip — FAQ (data in PlanTripView.astro, `de.faq`)
### plan.faq.timecur (new; ru precedent `plan.faq.timecur`)
- q: Is there a time difference with Germany, Austria and Switzerland, and which currency is used in Al-Ahsa?
- a: Yes: according to the Austrian Foreign Ministry (BMEIA), the time difference to Central European Time (CET) is plus 2 hours [A6]. The national currency is the Saudi riyal (SAR) [G1][A7]; according to the Federal Foreign Office, credit cards are widely used [G1].
### plan.faq.arrive (new)
- q: How do you get to Al-Ahsa from Germany, Austria or Switzerland?
- a: By air to Saudi Arabia, for example to King Fahd International Airport in Dammam or to Al-Ahsa International Airport [S2]. From Dammam, the Saudi Arabia Railways (SAR) passenger line runs via Abqaiq to Hofuf [T1]. Routes and schedules change, so check the connections from your country with the airlines before booking [S2].
### plan.faq.official (new for de; en/ar originals exist)
- en q: Is Visit Al-Ahsa an official website? · ar q: هل «زوروا الأحساء» موقع رسمي؟ · typed German question per brief: „Ist Visit Al-Ahsa eine offizielle Seite?“
- en a: No. Visit Al-Ahsa is an independent initiative, not affiliated with or speaking for any government body; it names and links official sources wherever it relies on them.
- ar a: لا. «زوروا الأحساء» مبادرة مستقلة لا تتبع أي جهة حكومية ولا تنطق باسمها، وتذكر المصادر الرسمية وتربطها حيث تعتمد عليها.
- binding German wording to reuse (ui.ts `foot.independence`, de): „Visit Al-Ahsa ist ein unabhängiger Online-Reiseführer. Die Website ist keine Regierungsstelle und vertritt keine offizielle Behörde.“
