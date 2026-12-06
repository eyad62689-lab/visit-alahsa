// French counted nouns and lists.
//
// Forms are always supplied by approved French strings (src/data/fr-nouns.ts, generated from the French
// pipeline); this file holds no French words. Rule (CLDR "fr" cardinal plural, integers): one = 0 and 1,
// other = everything above.

export type FrForms = readonly [one: string, other: string];

/** The noun form for n. */
export function frPlural(n: number, forms: FrForms): string {
  return Math.abs(Math.trunc(n)) < 2 ? forms[0] : forms[1];
}

/** "n form", Latin digits (site rule). */
export function frCount(n: number, forms: FrForms): string {
  return `${n} ${frPlural(n, forms)}`;
}

/** A one-decimal figure (a Google Maps rating) with the French decimal comma: 4,6. */
export function frDecimal1(x: number): string {
  return x.toFixed(1).replace('.', ',');
}

/** An integer with French digit grouping; U+202F, missing in the site fonts, becomes U+00A0. */
export function frInt(n: number): string {
  return n.toLocaleString('fr-FR').replace(/ /g, ' ');
}

/** "a, b<and>c": commas between items, `and` before the last one (no serial comma). */
export function frList(items: readonly string[], and: string): string {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')}${and}${items[items.length - 1]}`;
}
