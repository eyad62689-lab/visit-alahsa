// Labels of the trip board, one small JSON per language (dist/data/concierge-i18n/<lang>.json).
// The board is loaded on demand (src/scripts/trip-board.ts) and fetches its labels then, so they add nothing
// to the HTML of every page. The texts are the ui.ts strings: ar/en written there, the other languages
// through their translation pipelines (batch concierge-ui).
import type { APIRoute } from 'astro';
import type { Lang } from '../../../i18n/ui';
import { LANGS } from '../../../i18n/langs';
import { useTranslations } from '../../../i18n/utils';

const KEYS = [
  'site.brand', 'nav.myTrip', 'advisor.close', 'advisor.ext', 'advisor.extLink',
  'trip.title', 'trip.empty', 'trip.day', 'trip.stops', 'trip.drive', 'trip.leg', 'trip.mins', 'trip.up', 'trip.down', 'trip.remove',
  'trip.map', 'trip.mapHide', 'trip.gmaps', 'trip.google', 'trip.verify', 'trip.pdf', 'trip.share', 'trip.copied', 'trip.wa', 'trip.ics',
  'trip.date', 'trip.save', 'trip.saved', 'trip.clear', 'trip.clearAsk', 'trip.shared', 'trip.useShared', 'trip.keepMine', 'trip.book',
  'trip.updating', 'trip.stored',
] as const;

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => {
  const t = useTranslations(params.lang as Lang);
  const body = Object.fromEntries(KEYS.map((k) => [k === 'nav.myTrip' ? 'trip.myTrip' : k, t(k)]));
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
