# polish-r2 — optional polish after the second language reviews (seo-geo-de-2026-12)

Base: HEAD 23257b8 of `feat/de-seo-geo-2026-12`. Source of each item: `pack.json` (`source`), wording as formulated by the reviewers; applied as exact substring swaps by the integrator.

## Items
- A P2-1 sahood `answer_de`: „hat sie restauriert“ → „hat die Festung restauriert“ (the pronoun could be read as the watchtowers). `description_de` unaffected (sentence 1).
- A P2-2 hamidiyah `body_de` and FAQ `a_de`: „restauriert; zugleich wurde der Qaisariyah-Souk wiederaufgebaut, und der Handwerker-Souk entstand.“ Same facts; no dangling „dabei“.
- A P2-3 lemon-farm hours value: singular „In der Anbausaison“ (generic, avoids Saisons/Saisonen).
- A P2-4 jawatha `answer_de`: „Jawatha-Park nebenan“ (hours read as the park's, not the mosque's). `description_de` = sentences 1 + 3, unaffected.
- B P1 events hub lead, minimal option: noun „alljährliche Veranstaltung(en)“ (`DE_HUB_NOUNS.annualEvent`, used only there) and the clause „darunter „…“ und „…““ without the doubled „die Veranstaltungen“.
- B P2 plan lead: „an zwei Tagen“ (not „in zwei Tagen“ = two days from now).
- B P3 koud title core: „Restaurant und Café „Code“ in Hofuf“.
- B P4 UNESCO lead: „so vor, wie sie eingetragen sind“.
- B P5 Swiss card (parts[1]) and first visa FAQ answer: „Klären Sie Visumpflicht und Passgültigkeit daher vor der Reise mit der saudischen Vertretung.“ placed directly after the EDA sentence it draws on («daher»), not after the closing source line of the FAQ answer. FAQ count unchanged.

## Checks
C24 (answers 35–45 tokens, descriptions literal), C28 and `tools/test-visa-money-de.mjs`, C72, hero heights vs base: see the integration log of this pass. Items that break a check are dropped (pack.json `applied: false`).

TM: pairs whose German side held a changed string were updated in place (en unchanged).
