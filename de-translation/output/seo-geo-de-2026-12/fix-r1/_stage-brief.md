# fix-r1 — stage brief (German pipeline, stages 2–5)

Folder: `C:\Users\truyr\node-store\va-wt\de-seo\de-translation\output\seo-geo-de-2026-12\fix-r1\`
Worktree (read-only for you): `C:\Users\truyr\node-store\va-wt\de-seo`

You are ONE stage of the German translation pipeline. Your role is defined in
`C:\Users\truyr\node-store\va-wt\de-seo\de-translation\prompts\0N-*.md` (N given in your task). Read it first and act as that role only.
Binding: `de-translation\glossary\termbase.json` (incl. `_meta.style_rules` and batch rulings; search it with node/grep, it is large), Sie-form, Duden de-DE with ß, „…“ quotes, Latin digits, no em dash (—), German en dash (–) with spaces for parentheticals.

Input: `pack.json` (per id: target file/anchor, how it renders, the exact OLD German in HEAD, en source, ar arbiter, constraints) and the previous stage file `de-0(N-1).json`.
Output: `de-0N.json` — same keys, each value the full replacement string exactly as it will be pasted over `old` (keep any code wrapper such as `lead: '…',`, `site: '…'`, `${…}` template expressions byte-identical; inside single-quoted JS strings use no straight apostrophe except the existing `Al-Mazrou'` in a double-quoted md value). Plus `stage-0N.md`: per changed id, before → after and one-line reason; PASS lines for untouched ids may be grouped.

Hard rules:
- Change NOTHING factual: no new fact, number, name, claim; no fact removed (exception: stage 4 removes any fact not in en/ar source and lists it).
- Mechanical limits are measured, not guessed: after writing, run `node _measure.mjs de-0N.json` in the folder; every line must be `ok`. If your improvement breaks a limit, keep the previous wording.
- Why these strings exist (reviewer blockers): A1 Friday-prayer sentence must say "first PLACE after the Prophet's Mosque in Medina" with the body's hedge «der Überlieferung zufolge»; A2 «wiederaufgebaut»→restored (only Qaisariyah was rebuilt); A3 termbase «Kommission für Kulturerbe»; S-B1 «Konto» read as bank account; U-B1 «Eintritt frei» on mountains/beach promised a gate — the string must fit mosques, souqs AND open sites (all 12 cards say «kein Eintrittsgeld»; mosques «Für Besucher offen»; open sites «Frei zugängliches Gelände»); U-B2 map shows 59 places of several kinds, /de/attractions/ says 41 Sehenswürdigkeiten — no contradiction; H-B1/H-B2/H-B3/H-B4 hero heights (limits in _measure); H-B2 «Quelle» must not read as a spring (there is a "springs" route); D-B1 must not read as a visa exemption for Swiss citizens and may state only what the EDA page states (EDA: «Auskunft über die Einreisevorschriften (zugelassene Ausweise, Visum etc.) erteilen die zuständigen ausländischen Botschaften und Konsulate.»; it states no own visa or passport-validity rule); descriptions 120–160 from facts on the page; ameeriah description: every sentence must be a literal substring of its summary_de/body_de (do not change its wording); A1's description sentences must stay literal in the answer (sentence 1 and «Der Eintritt ist frei.» unchanged).
- Edit no file other than your two output files. No build, no git.
Final message: number of changed ids, the measure result (all ok?), and anything you could not resolve.
