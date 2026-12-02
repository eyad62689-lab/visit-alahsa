// German counted nouns: one form for exactly 1 (it carries its article, as German writes the number one
// in prose: «ein Hotel», «eine Unterkunft»), the plural after the digit for every other count («13 Hotels»).
//
// Forms are always supplied by approved German strings (de-translation-pipeline, src/data/de-nouns.ts); this
// file holds no German words. Rule (CLDR "de" cardinal plural, integers): one — n === 1; other — everything else.

export type DeForms = readonly [one: string, other: string];

/** «ein X» for 1, else "n plural" (Latin digits, site rule). */
export function deCount(n: number, forms: DeForms): string {
  return n === 1 ? forms[0] : `${n} ${forms[1]}`;
}
