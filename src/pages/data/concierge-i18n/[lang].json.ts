// Labels of the trip board, one small JSON per language (dist/data/concierge-i18n/<lang>.json).
// The board is loaded on demand (src/scripts/trip-board.ts) and fetches its labels then, so they add nothing
// to the HTML of every page.
import type { APIRoute } from 'astro';
import type { Lang } from '../../../i18n/ui';
import { LANGS } from '../../../i18n/langs';
import { useTranslations } from '../../../i18n/utils';
import { TRIP, tripT, type TripKey } from '../../../i18n/trip';

const SHARED = ['site.brand', 'advisor.close', 'advisor.ext', 'advisor.extLink'] as const;

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const t = useTranslations(lang);
  const body: Record<string, string> = Object.fromEntries(SHARED.map((k) => [k, t(k)]));
  for (const k of Object.keys(TRIP) as TripKey[]) body[`trip.${k}`] = tripT(lang, k);
  body['trip.myTrip'] = t('nav.myTrip');
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
