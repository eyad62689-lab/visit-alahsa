// German counted nouns for the opening answer of /de/stay/ (de-translation-pipeline, batch
// seo-geo-de-2026-12/stay-dining, notes «German count rule»). Each entry is [one, other] for
// src/lib/de-count.ts; the counts themselves are derived from the data at build time, as in ar/en/ru.
import type { DeForms } from '../lib/de-count';

export const DE_NOUNS = {
  place: ['eine Unterkunft', 'Unterkünfte'],
  chalet: ['ein Chalet', 'Chalets'],
  heritageInn: ['ein Kulturerbe-Gasthaus', 'Kulturerbe-Gasthäuser'],
  hotel: ['ein Hotel', 'Hotels'],
} as const satisfies Record<string, DeForms>;

/** «a, b und c»: no serial comma before «und». */
export function joinDe(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} und ${items[items.length - 1]}`;
}

// Hub answers (batch seo-geo-de-2026-12/hub-answers, de-final.json nouns / groupLabels): [one, other] for deNum.
export const DE_HUB_NOUNS = {
  place: ['Ort', 'Orte'],
  annualEvent: ['alljährliche Veranstaltung', 'alljährliche Veranstaltungen'],
  restaurant: ['Restaurant', 'Restaurants'],
  cafe: ['Café', 'Cafés'],
  bakery: ['Bäckerei für rotes Brot', 'Bäckereien für rotes Brot'],
  fruit: ['Frucht der Oase', 'Früchte der Oase'],
  suggestedTrail: ['empfohlene Route', 'empfohlene Routen'],
} as const satisfies Record<string, DeForms>;

/** Group labels of the /de/souqs-parks-farms/ answer, by category id. */
export const DE_GROUP_LABELS = {
  market: 'traditionelle Souks',
  parks: 'Parks und Gärten',
  farm: 'Farmen',
} as const;
