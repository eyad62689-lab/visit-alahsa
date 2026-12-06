// Per-language last-modified dates for attraction pages.
//
// One attraction file (src/content/attractions/<slug>.md) feeds seven language pages, so the file's last
// commit is not each page's date: a commit that only adds Turkish fields leaves the other six pages as they
// were. For every commit that touched the file, the parsed frontmatter + markdown body before and after the
// commit are projected onto what each language's detail page (DetailView.astro) shows in the page body, and a
// language is dated by the newest commit whose projection for it differs. Head-only content (<title>, meta
// description, JSON-LD) does not count. Day convention: the UTC day of the committer date, as in
// git-dates.ts (sitemap lastmod).
//
// Field classification (where DetailView.astro renders each field of the attraction schema):
// - Language L only (L = en/zh/de/ru/ur/tr): every `*_L` key shown in the body (title, summary, body, area,
//   bestTime, galleryTitle, cta.label/note, faq[].q/a, practical[].label/value); and answer_en (English).
// - Arabic: the unsuffixed keys shown in the body (title, summary, area, bestTime, galleryTitle,
//   cta.label/note, faq[].q/a, practical[].label/value, answer), the markdown body, and `ar` (AR viewer
//   link, Arabic page only).
// - Fallbacks count for the language that shows them: title/summary fall back to `_en` then Arabic; the
//   zh/de/ru/ur/tr body falls back to body_en; the English body falls back to summary_en; cta.url_en falls
//   back to cta.url.
// - All languages: category, unesco, heroImage, gallery, location, mapUrl, openSite, operatorUrl (when the
//   hours/fees notice shows), practical[].verified and the Arabic practical label (they gate which rows and
//   the notice show), slug_ar, slug_en. district counts for ar/en only (nearby restaurants section).
// - None: head-only fields (seo.place/place_en/benefit, seoTitle/seoTitle_en, description/description_en and
//   offSeasonDescription/offSeasonDescription_en:
//   <title> and meta description; sameAs, hoursSpec, fee and the JSON-LD address: JSON-LD only); fields not
//   rendered on the detail page (practical[].source*, sourceUrl, verifiedAt, nextReview; kicker*, featured,
//   order, tags: index cards and ordering only); YAML comments.
// Not covered: content from other files shown on the page (ui.ts strings, nearby cards, trails, articles)
// and hreflang alternates added when another language's page appears.
//
// Git is read in two calls for all attraction files: one `git log --raw` (blob ids before/after each
// non-merge commit) and one `git cat-file --batch` for those blobs. No date (empty result) when git or the
// full history is unavailable; a file with any version in its history that is missing or does not parse
// gets no date at all. The caller then omits the date.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import YAML from 'yaml';
import { gitDates } from './git-dates';

export const DATED_LANGS = ['ar', 'en', 'zh', 'de', 'ru', 'ur', 'tr', 'fr'] as const;
export type DatedLang = (typeof DATED_LANGS)[number];
export type LangDates = Partial<Record<DatedLang, string>>;

const DIR = 'src/content/attractions';
const ZERO = /^0+$/;

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Rec) : {});
const list = (v: unknown): Rec[] => (Array.isArray(v) ? v.map(rec) : []);

/** Split a content file into parsed frontmatter and markdown body; undefined when it does not parse. */
export function parseAttraction(text: string): { data: Rec; body: string } | undefined {
  const src = text.replace(/\r\n/g, '\n').replace(/^﻿/, '');
  const m = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(src);
  if (!m) return undefined;
  try {
    return { data: rec(YAML.parse(m[1])), body: m[2].trim() };
  } catch {
    return undefined;
  }
}

/** What the detail page in `lang` shows from one version of the file (mirrors DetailView.astro). */
export function attractionView(data: Rec, body: string, lang: DatedLang): unknown {
  const ar = lang === 'ar';
  const arEn = ar || lang === 'en';
  const sfx = ar ? '' : `_${lang}`;
  const own = (o: Rec, k: string) => o[k + sfx];
  const pick = (k: string) => (ar ? data[k] : lang === 'en' ? (data[`${k}_en`] ?? data[k]) : (data[k + sfx] ?? data[`${k}_en`] ?? data[k]));
  const practical = list(data.practical).filter((p) => p.verified === true && (ar || (own(p, 'label') && own(p, 'value'))));
  const notice = data.openSite !== true && practical.some((p) => /المواعيد|الرسوم/.test(String(p.label ?? '')));
  const cta = data.cta ? rec(data.cta) : undefined;
  return {
    title: pick('title'),
    summary: pick('summary'),
    area: own(data, 'area'),
    bestTime: own(data, 'bestTime'),
    galleryTitle: own(data, 'galleryTitle'),
    body: ar ? body : lang === 'en' ? (data.body_en ?? data.summary_en ?? '') : (data[`body${sfx}`] ?? data.body_en ?? ''),
    answer: arEn ? own(data, 'answer') : undefined,
    district: arEn ? data.district : undefined,
    cta: cta && own(cta, 'label') ? [ar ? cta.url : (cta.url_en ?? cta.url), own(cta, 'label'), own(cta, 'note')] : undefined,
    faq: list(data.faq).filter((f) => ar || (own(f, 'q') && own(f, 'a'))).map((f) => [own(f, 'q'), own(f, 'a')]),
    practical: practical.map((p) => [own(p, 'label'), own(p, 'value')]),
    notice: notice ? [true, data.operatorUrl] : false,
    arLink: ar ? data.ar : undefined,
    shared: [data.category, data.unesco, data.heroImage, data.gallery, data.location, data.mapUrl, data.slug_ar, data.slug_en],
  };
}

// The git executable is taken from fixed install locations, not looked up on the search path.
const GIT_CANDIDATES = [
  '/usr/bin/git',
  '/usr/local/bin/git',
  '/opt/homebrew/bin/git',
  '/bin/git',
  'C:\\Program Files\\Git\\cmd\\git.exe',
  'C:\\Program Files\\Git\\bin\\git.exe',
  'C:\\Program Files\\Git\\mingw64\\bin\\git.exe',
];
let gitPath: string | null | undefined;

/** Absolute path of the first git executable found in GIT_CANDIDATES; null when none exists (warned once). */
function gitExecutable(): string | null {
  if (gitPath !== undefined) return gitPath;
  gitPath = GIT_CANDIDATES.find((p) => existsSync(p)) ?? null;
  if (!gitPath) console.warn('[attraction-dates] No git executable found in the fixed locations; attraction pages will carry no last-updated date.');
  return gitPath;
}

function git(args: string[], input?: Buffer): Buffer | null {
  const exe = gitExecutable();
  if (!exe) return null;
  try {
    return execFileSync(exe, ['-c', 'core.quotepath=off', ...args], {
      cwd: process.cwd(),
      input,
      maxBuffer: 512 * 1024 * 1024,
      timeout: 120_000,
      stdio: [input ? 'pipe' : 'ignore', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }
}

/** Blob id → file text, for all ids in one `git cat-file --batch` call. */
function readBlobs(ids: string[]): Map<string, string> | null {
  const out = new Map<string, string>();
  if (!ids.length) return out;
  const buf = git(['cat-file', '--batch'], Buffer.from(ids.join('\n') + '\n'));
  if (!buf) return null;
  let i = 0;
  while (i < buf.length) {
    const nl = buf.indexOf(10, i);
    if (nl < 0) break;
    const [id, type, size] = buf.subarray(i, nl).toString('utf8').split(' ');
    // "<id> missing": left out of the map, so the file that needs it gets no date
    if (type === 'missing') { i = nl + 1; continue; }
    if (type !== 'blob') return null;
    const n = Number(size);
    out.set(id, buf.subarray(nl + 1, nl + 1 + n).toString('utf8'));
    i = nl + 1 + n + 1;
  }
  return out;
}

let cache: Map<string, LangDates> | null = null;

/** Repo-relative attraction file path → per-language date (YYYY-MM-DD, UTC). Empty when git is unusable. */
export function attractionLangDates(): Map<string, LangDates> {
  if (cache) return cache;
  cache = new Map();
  gitDates(); // runs the one-time unshallow attempt
  const shallow = git(['rev-parse', '--is-shallow-repository']);
  if (!shallow || shallow.toString().trim() !== 'false') return cache;

  const log = git(['log', '--no-merges', '--no-renames', '--raw', '--no-abbrev', '--pretty=format:@%cI', '--', DIR]);
  if (!log) return cache;
  // Changes per file, newest commit first: [day, blob before, blob after]
  const changes = new Map<string, [string, string, string][]>();
  let day = '';
  for (const line of log.toString('utf8').split('\n')) {
    if (line.startsWith('@')) { day = new Date(line.slice(1)).toISOString().slice(0, 10); continue; }
    const m = /^:\d+ \d+ ([0-9a-f]+) ([0-9a-f]+) \w+\t(.+)$/.exec(line.trim());
    if (!m || !day) continue;
    const arr = changes.get(m[3]) ?? [];
    arr.push([day, m[1], m[2]]);
    changes.set(m[3], arr);
  }
  const ids = [...new Set([...changes.values()].flat().flatMap(([, a, b]) => [a, b]).filter((id) => !ZERO.test(id)))];
  const blobs = readBlobs(ids);
  if (!blobs) return cache;

  // Per-language projections of one blob; null = absent (file not there), undefined = missing or unparsable
  const views = new Map<string, string[] | undefined>();
  const viewsOf = (id: string): string[] | null | undefined => {
    if (ZERO.test(id)) return null;
    if (!views.has(id)) {
      const text = blobs.get(id);
      const parsed = text === undefined ? undefined : parseAttraction(text);
      views.set(id, parsed ? DATED_LANGS.map((l) => JSON.stringify(attractionView(parsed.data, parsed.body, l))) : undefined);
    }
    return views.get(id);
  };

  files: for (const [path, list2] of changes) {
    const dates: LangDates = {};
    for (const [d, before, after] of list2) {
      if (ZERO.test(after)) continue; // file deleted in this commit
      const b = viewsOf(before);
      const a = viewsOf(after);
      // A version that is missing or does not parse: no reliable date for this file at all.
      if (a === undefined || b === undefined) continue files;
      DATED_LANGS.forEach((l, i) => {
        const changed = !a || !b || a[i] !== b[i];
        if (changed && !(dates[l] && dates[l]! >= d)) dates[l] = d;
      });
    }
    cache.set(path, dates);
  }
  return cache;
}
