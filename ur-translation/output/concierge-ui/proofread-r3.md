# Proofread, concierge-ui (ur), final text

Text: strings.json (byte-identical to judge-r3.json `strings`). Tool: `node scan.cjs strings.json` → `CLEAN: 42 keys`.

1. Letterforms: none of U+064A U+0643 U+0629 U+0647 U+0649 U+0623 U+0625 U+06C3. Code points found: none. PASS
2. Name forms: «بلبل», «گوگل میپس», «واٹس ایپ» as the termbase; Latin tokens only «Anthropic», «PDF». PASS
3. Grammar: feminine agreement with «بلبل»; «منصوبہ» masculine («ملا ہے», «بنایا ہوا»). Known: «{n} مقامات» at n = 1 (SD-C12). PASS with note
4. Address: «آپ» honorific forms only. PASS
5. Headings and labels: no final «۔» on the 33 keys whose English has no final stop. PASS
6. Termbase: pending entries in termbase-additions.json. PASS (pending)
7. Punctuation: «۔ ، ؟ “ ”» only; no Latin stop or comma after Urdu; no U+00A0 or other invisible character; U+2026 final in the five status keys. PASS
8. Digits: Latin only. PASS
9. Loans: «کیلنڈر», «ٹریفک» (NC1, NC2, pending), «بکنگ», «پراسیسنگ», «سروس» (published sentence), «لنک», «کاپی», «براؤزر» by entry. PASS (pending)
10. Glossing: N/A (interface strings).
11. Structure: 42 keys, set equal to the source; placeholders {n} {km} {min} equal to the English and the Arabic per key. Page-only items N/A. PASS

Break test (in-memory copy): injected U+06F3, U+064A and a dropped placeholder; all three reported.
