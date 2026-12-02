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

/** "n noun" with the digit for every count, singular for 1 (hub answers, batch seo-geo-de-2026-12/hub-answers:
 *  deCount(n,[one,other]) => `${n} ${n===1?one:other}`). The forms carry no article. */
export function deNum(n: number, forms: DeForms): string {
  return `${n} ${n === 1 ? forms[0] : forms[1]}`;
}
