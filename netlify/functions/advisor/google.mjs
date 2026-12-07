// Google Maps Platform calls of the concierge, server side only (the key never reaches the browser).
// Called only when a tool needs them: a place search for a venue the site does not list, and driving legs for
// the trip board. Field masks are the narrowest that serve the board, and nothing returned here is cached or
// stored by the site except place ids (which Google's terms allow).

import cfg from './config.json' with { type: 'json' }

const TIMEOUT_MS = 8000
const key = (env = process.env) => env.GOOGLE_MAPS_API_KEY || env.GOOGLE_PLACES_API_KEY || ''
export const googleAvailable = (env = process.env) => Boolean(key(env))
/** HTTP status of the last call to each service (0: no key, timeout or network error), for diagnostics outside production */
export const lastStatus = { places: null, routes: null }

async function post(url, fieldMask, body, env) {
  const r = await call(url, fieldMask, body, env)
  lastStatus[url.includes('places.googleapis.com') ? 'places' : 'routes'] = r.status
  return r
}

async function call(url, fieldMask, body, env) {
  const k = key(env)
  if (!k) return { ok: false, status: 0 }
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': k, 'X-Goog-FieldMask': fieldMask },
      body: JSON.stringify(body),
      signal: ctl.signal,
    })
    if (!res.ok) return { ok: false, status: res.status }
    return { ok: true, status: res.status, data: await res.json() }
  } catch {
    return { ok: false, status: 0 }
  } finally {
    clearTimeout(timer)
  }
}

/** Places inside Al-Ahsa matching a text query → [{ ref, name, address, maps }] (at most 3), or null on failure.
 *  The search is restricted to the Al-Ahsa rectangle of config.json, so it cannot return a venue elsewhere. */
export async function findPlaces(query, lang, env = process.env) {
  const r = await post('https://places.googleapis.com/v1/places:searchText',
    'places.id,places.displayName,places.formattedAddress,places.googleMapsUri',
    { textQuery: query, languageCode: lang, regionCode: 'SA', maxResultCount: 3, locationRestriction: { rectangle: cfg.area } }, env)
  if (!r.ok) return null
  const out = []
  for (const p of r.data?.places ?? []) {
    if (!p?.id || !p?.displayName?.text) continue
    out.push({ ref: `g:${p.id}`, name: String(p.displayName.text).slice(0, 80), address: String(p.formattedAddress ?? '').slice(0, 160), maps: String(p.googleMapsUri ?? '') })
  }
  return out
}

/** Driving legs along waypoints (Routes API shapes: { placeId } or { location: { latLng } }) → [{ m, s }, …],
 *  one per consecutive pair, or null on failure. Traffic-unaware, so the cheapest routing tier applies. */
export async function driveLegs(waypoints, lang, env = process.env) {
  if (!Array.isArray(waypoints) || waypoints.length < 2 || waypoints.length > 12) return null
  const r = await post('https://routes.googleapis.com/directions/v2:computeRoutes',
    'routes.legs.distanceMeters,routes.legs.duration',
    {
      origin: waypoints[0],
      destination: waypoints.at(-1),
      intermediates: waypoints.slice(1, -1),
      travelMode: 'DRIVE',
      routingPreference: 'TRAFFIC_UNAWARE',
      languageCode: lang,
      units: 'METRIC',
    }, env)
  if (!r.ok) return null
  const legs = r.data?.routes?.[0]?.legs
  if (!Array.isArray(legs) || legs.length !== waypoints.length - 1) return null
  return legs.map((l) => ({ m: Math.round(Number(l.distanceMeters) || 0), s: Math.round(Number.parseFloat(String(l.duration ?? '0')) || 0) }))
}
