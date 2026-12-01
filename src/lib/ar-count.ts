// Arabic counted noun phrase for a number derived at build time.
// 1 → singular + «واحد/واحدة», 2 → dual, 3–10 → plural, 11–99 → accusative singular,
// and for hundreds the last two digits decide (100, 101, 102 take the genitive singular).
export interface ArNoun {
  one: string;   // «مطعم واحد»
  two: string;   // «مطعمان»
  few: string;   // «مطاعم» (3–10)
  many: string;  // «مطعماً» (11–99)
  sing: string;  // «مطعم» (100, 101, 102 …)
}

export function arCount(n: number, w: ArNoun): string {
  if (n === 1) return w.one;
  if (n === 2) return w.two;
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} ${w.few}`;
  if (r >= 11) return `${n} ${w.many}`;
  return `${n} ${w.sing}`;
}

export const AR_NOUNS = {
  restaurant: { one: 'مطعم واحد', two: 'مطعمان', few: 'مطاعم', many: 'مطعماً', sing: 'مطعم' },
  cafe: { one: 'مقهى واحد', two: 'مقهيان', few: 'مقاهٍ', many: 'مقهى', sing: 'مقهى' },
  bakery: { one: 'مخبز واحد', two: 'مخبزان', few: 'مخابز', many: 'مخبزاً', sing: 'مخبز' },
  event: { one: 'فعالية واحدة', two: 'فعاليتان', few: 'فعاليات', many: 'فعاليةً', sing: 'فعالية' },
  trail: { one: 'مسار واحد', two: 'مساران', few: 'مسارات', many: 'مساراً', sing: 'مسار' },
  market: { one: 'سوق واحد', two: 'سوقان', few: 'أسواق', many: 'سوقاً', sing: 'سوق' },
  fruit: { one: 'ثمرة واحدة', two: 'ثمرتان', few: 'ثمار', many: 'ثمرةً', sing: 'ثمرة' },
  sight: { one: 'معلم واحد', two: 'معلمان', few: 'معالم', many: 'معلماً', sing: 'معلم' },
  district: { one: 'حي واحد', two: 'حيّان', few: 'أحياء', many: 'حياً', sing: 'حي' },
  chalet: { one: 'شاليه واحد', two: 'شاليهان', few: 'شاليهات', many: 'شاليهاً', sing: 'شاليه' },
  inn: { one: 'نُزل تراثي واحد', two: 'نُزلان تراثيان', few: 'نُزل تراثية', many: 'نُزلاً تراثياً', sing: 'نُزل تراثي' },
  hotel: { one: 'فندق واحد', two: 'فندقان', few: 'فنادق', many: 'فندقاً', sing: 'فندق' },
} satisfies Record<string, ArNoun>;

/**
 * A small standalone number (no noun after it) as an Arabic word, agreeing with the gender of the
 * noun it stands for: «اثنان/أربعة» for a masculine noun, «اثنتان/أربع» for a feminine one.
 * Numbers above 10 stay as Latin digits.
 */
const AR_NUM_M = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];
const AR_NUM_F = ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'];
export function arNumWord(n: number, nounGender: 'm' | 'f'): string {
  if (n < 1 || n > 10) return String(n);
  return (nounGender === 'm' ? AR_NUM_M : AR_NUM_F)[n];
}

/** English count with a regular or given plural. */
export function enCount(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** Join a list as «أ، وب، وج» / "a, b and c". */
export function joinList(items: string[], lang: 'ar' | 'en'): string {
  if (lang === 'ar') return items.join('، و');
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}
