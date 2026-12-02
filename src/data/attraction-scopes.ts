// The two attraction hubs: /attractions/ lists the sights, /souqs-parks-farms/ the leisure places, each in this
// display order. AttractionsView renders from these lists and llms.txt counts from them.
export const SIGHT_CATEGORIES = ['historic', 'museum', 'nature', 'religious', 'experience'] as const;
export const LEISURE_CATEGORIES = ['market', 'parks', 'farm'] as const;
