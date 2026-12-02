// C87 — robots.txt never shuts Yandex (search and AI answers) out of the site or of /ru/.
//
// /ru/ is the site's main entry point for Yandex (it indexes Russian pages automatically), and
// YandexAdditional / YandexAdditionalBot decide whether page content may appear in Yandex's AI answers.
// A "Disallow: /" (or "/ru/") reaching any of those robots — through the "*" group or a group of their
// own — would drop the Russian version from Yandex silently while the build stays green.
//
// The rule: for every token in TOKENS, and for every group that token would obey (its own name, the
// generic "Yandex" group, or "*"; checked for all of them rather than only the winning one, so a group
// added later cannot become the winner unchecked), the paths "/" and "/ru/" must be allowed under
// longest-match precedence (Allow wins a tie), as Yandex and Google both document.
// Pure function; the break test is tools/test-robots-yandex.mjs.

export const TOKENS = ['*', 'Yandex', 'YandexBot', 'YandexComBot', 'YandexAdditional', 'YandexAdditionalBot'];
export const PATHS = ['/', '/ru/'];

/** Groups of a robots.txt: [{ agents: [lowercase], rules: [{ allow, value }] }]. Comments dropped. */
export function parseRobots(text) {
  const groups = [];
  let cur = null;
  let lastWasAgent = false;
  for (const raw of String(text).split(/\r?\n/)) {
    const hash = raw.indexOf('#');
    const line = (hash === -1 ? raw : raw.slice(0, hash)).trim();
    if (!line) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const field = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (field === 'user-agent') {
      if (!lastWasAgent || !cur) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(value.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if ((field === 'allow' || field === 'disallow') && cur) cur.rules.push({ allow: field === 'allow', value });
  }
  return groups;
}

// robots.txt path pattern: "*" matches any run of characters, a final "$" anchors the end; otherwise a
// prefix match. Matched by hand (no regular expression is built from file content).
function matches(pattern, path) {
  const anchored = pattern.endsWith('$');
  const pat = anchored ? pattern.slice(0, -1) : pattern;
  const parts = pat.split('*');
  if (parts.length === 1) return anchored ? path === pat : path.startsWith(pat);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (!path.startsWith(first)) return false;
  let end = path.length;
  if (anchored) {
    if (!path.endsWith(last) || path.length - last.length < first.length) return false;
    end = path.length - last.length;
  }
  let pos = first.length;
  for (const m of parts.slice(1, anchored ? -1 : undefined)) {
    const at = path.indexOf(m, pos);
    if (at === -1 || at + m.length > end) return false;
    pos = at + m.length;
  }
  return true;
}

/** Is `path` allowed by the rules of one group? Longest matching pattern wins; Allow wins a tie. */
export function allowedBy(rules, path) {
  let best = null;
  for (const r of rules) {
    if (r.value === '') continue; // "Disallow:" with no value allows everything
    if (!matches(r.value, path)) continue;
    const len = r.value.length;
    if (!best || len > best.len || (len === best.len && r.allow && !best.allow)) best = { len, allow: r.allow };
  }
  return !best || best.allow;
}

/** Groups a token would obey: its own name, the generic Yandex group (for Yandex robots), and "*". */
const groupsFor = (groups, token) => {
  const t = token.toLowerCase();
  const names = new Set([t, '*', ...(t.startsWith('yandex') ? ['yandex'] : [])]);
  if (t === 'yandexadditionalbot') names.add('yandexadditional');
  return groups.filter((g) => g.agents.some((a) => names.has(a)));
};

export function checkRobotsYandex(text) {
  const problems = [];
  const groups = parseRobots(text);
  const star = groups.filter((g) => g.agents.includes('*'));
  if (!star.length) problems.push('robots.txt has no "User-agent: *" group');
  let checked = 0;
  for (const token of TOKENS) {
    for (const g of groupsFor(groups, token)) {
      for (const p of PATHS) {
        checked++;
        if (!allowedBy(g.rules, p)) problems.push(`${token}: the group "User-agent: ${g.agents.join(', ')}" disallows ${p}`);
      }
    }
  }
  const yandexGroups = groups.filter((g) => g.agents.some((a) => a.startsWith('yandex'))).length;
  return { problems, stats: { groups: groups.length, tokens: TOKENS.length, checked, yandexGroups } };
}
