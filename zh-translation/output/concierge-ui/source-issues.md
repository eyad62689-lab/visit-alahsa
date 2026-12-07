# Source issues (concierge-ui, zh) - recorded, not fixed

1. trip.mins: English "Time there" vs Arabic «المدة» (duration). Rendered 停留 (time spent at the place), which fits both.
2. trip.saved: English "Sights saved to your places" drops "the plan's" that the Arabic has; rendered from the fuller meaning.
3. trip.verify: English says "opening hours", Arabic «أوقات» (times). Followed the English, 开放时间 (published wording).
4. trip.card: English "arranged with Bulbul", Arabic «رتّبها بلبل» (arranged by Bulbul). Followed the Arabic.
5. advisor.reduced: Arabic "now", English "for now". Rendered 目前.
6. trip.book: neither source says whether "the venue's page" is the site's page about the venue or the venue's own site (blind reader item 38). Not resolved in translation.
7. trip.useShared / trip.keepMine: the source does not say that taking the shared plan replaces the visitor's own (blind reader items 36-37).
8. trip.save: the plan can hold restaurants and lodging, but the button saves "sights" only; the reader could not tell whether the rest is saved too.
9. advisor.notice: the live zh advisor.notice in src/i18n/ui.ts still carries the old text (回答仅来自本站内容……不会被保存); this batch replaces it.
10. WhatsApp sharing: a mainland visitor would look for WeChat (blind reader); feature matter, not wording.
