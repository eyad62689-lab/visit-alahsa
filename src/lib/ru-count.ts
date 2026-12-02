// Russian counted nouns: the noun form depends on the number (1 место, 2 места, 5 мест).
//
// Forms are always supplied by approved Russian strings (ru-translation-pipeline); this file holds
// no Russian words. Rule (CLDR "ru" cardinal plural, integers):
//   one  — n % 10 === 1 and n % 100 !== 11          (1, 21, 101…)
//   few  — n % 10 in 2..4 and n % 100 not in 12..14  (2–4, 22–24…)
//   many — everything else                            (0, 5–20, 11–14, 25–30…)
// Self-test: node tools/test-ru-count.mjs

export type RuForms = readonly [one: string, few: string, many: string];

/** The noun form for n. */
export function ruPlural(n: number, forms: RuForms): string {
  const abs = Math.abs(Math.trunc(n));
  const d = abs % 10;
  const dd = abs % 100;
  if (d === 1 && dd !== 11) return forms[0];
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return forms[1];
  return forms[2];
}

/** "n form", Latin digits (site rule). */
export function ruCount(n: number, forms: RuForms): string {
  return `${n} ${ruPlural(n, forms)}`;
}

/**
 * Fills a count template. `{n}` becomes the number (first occurrence, as the existing
 * `.replace('{n}', …)` calls did, so ar/en/zh/de output is unchanged). A Russian string may instead
 * carry `{n|one|few|many}`, which becomes `ruCount(n, [one, few, many])`, so a translated template
 * agrees with any count without code changes. Parsed without a regular expression built from input.
 */
export function fillCount(template: string, n: number): string {
  let out = '';
  let i = 0;
  for (;;) {
    const at = template.indexOf('{n|', i);
    if (at === -1) break;
    const end = template.indexOf('}', at);
    if (end === -1) break;
    const parts = template.slice(at + 3, end).split('|');
    out += template.slice(i, at);
    out += parts.length === 3 ? ruCount(n, [parts[0], parts[1], parts[2]]) : template.slice(at, end + 1);
    i = end + 1;
  }
  out += template.slice(i);
  return out.replace('{n}', String(n));
}
