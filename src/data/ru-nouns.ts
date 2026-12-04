// Russian counted nouns for the opening answers of the /ru/ hubs (ru-translation-pipeline, batch
// seo-geo-ru-2026-12/hub-answers). Each entry is [one, few, many] for src/lib/ru-count.ts; the counts
// themselves are derived from the data at build time, as in the ar/en answers.
import type { RuForms } from '../lib/ru-count';

export const RU_NOUNS = {
  place: ['место', 'места', 'мест'],
  annualEvent: ['ежегодное мероприятие', 'ежегодных мероприятия', 'ежегодных мероприятий'],
  restaurant: ['ресторан', 'ресторана', 'ресторанов'],
  cafe: ['кафе', 'кафе', 'кафе'],
  bakery: ['пекарня красного (финикового) хлеба', 'пекарни красного (финикового) хлеба', 'пекарен красного (финикового) хлеба'],
  hofufDistrict: ['район Эль-Хуфуфа', 'района Эль-Хуфуфа', 'районов Эль-Хуфуфа'],
  chalet: ['шале', 'шале', 'шале'],
  heritageInn: ['исторический гостевой дом', 'исторических гостевых дома', 'исторических гостевых домов'],
  hotel: ['отель', 'отеля', 'отелей'],
  fruit: ['плод', 'плода', 'плодов'],
  suggestedTrail: ['рекомендуемый маршрут', 'рекомендуемых маршрута', 'рекомендуемых маршрутов'],
} as const satisfies Record<string, RuForms>;

/** «a, b и c»: no serial comma before «и». */
export function joinRu(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} и ${items[items.length - 1]}`;
}
