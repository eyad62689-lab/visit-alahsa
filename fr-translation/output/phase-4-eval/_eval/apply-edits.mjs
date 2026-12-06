// Shared runner of the evaluation edit scripts (_eval/r*/apply-*.mjs).
//
// Each edit { key, old, new } is applied to the fr.rev.json and final.json of one folder under fr-translation/output;
// for a phase-4 key (`<article>::<local key>`) the final value is then copied to phase-4-eval/blog-<article>/final.json
// when that evaluation copy exists.
// Re-runnable: an edit whose `new` text is present and whose `old` text is gone is skipped. Any other state (old
// text absent, or present more than once) aborts before anything is written.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** fr-translation/output */
export const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const CHECK = process.argv.includes('--check');
export const ALLOWED_DIRS = new Set(['phase-4/blog-a', 'phase-4/blog-b', 'phase-4/blog-c', 'phase-4/blog-d', 'sample-1/blog-worth-visiting']);
const TARGETS = ['fr.rev.json', 'final.json'];

export const count = (s, part) => s.split(part).length - 1;
export const readEdits = (dir, name) => JSON.parse(readFileSync(path.join(dir, name), 'utf8'));

/** Folder of an edit that names it by `dir` (relative to OUT), or the reason it is refused. */
export function allowedFolder(e) {
  if (!ALLOWED_DIRS.has(e.dir)) return `${e.dir}: folder not allowed`;
  return { dir: path.join(OUT, ...e.dir.split('/')), label: e.dir };
}
export const evalKeyMissing = ({ key }) => `eval copy of ${key}: key missing`;

function createStore() {
  const files = new Map();
  const load = (f) => {
    if (!files.has(f)) files.set(f, { data: JSON.parse(readFileSync(f, 'utf8')), dirty: false });
    return files.get(f);
  };
  // evaluation copies exist only for the evaluated articles
  const loadOptional = (f) => {
    try {
      return load(f);
    } catch (err) {
      if (err.code === 'ENOENT') return null;
      throw err;
    }
  };
  return { files, load, loadOptional };
}

/** Applies one edit to the two files of its folder; true when it changed something. */
function applyToFolder(store, e, { dir, label }, bad) {
  let pending = false;
  for (const name of TARGETS) {
    const f = store.load(path.join(dir, name));
    const v = f.data[e.key];
    if (typeof v !== 'string') {
      bad.push(`${label}/${name} ${e.key}: key missing`);
      continue;
    }
    const nOld = count(v, e.old);
    const alreadyApplied = v.includes(e.new) && (nOld === 0 || e.new.includes(e.old));
    if (alreadyApplied) continue;
    if (nOld === 1) {
      f.data[e.key] = v.replace(e.old, () => e.new);
      f.dirty = true;
      pending = true;
    } else {
      bad.push(`${label}/${name} ${e.key}: old text found ${nOld}x`);
    }
  }
  return pending;
}

/** Copies the final value of a phase-4 key into its evaluation copy, when there is one. */
function mirrorToEvalCopy(store, e, dir, bad, evalMissing) {
  const sep = e.key.indexOf('::');
  if (sep < 0) return;
  const article = e.key.slice(0, sep);
  const evalFile = store.loadOptional(path.join(OUT, 'phase-4-eval', `blog-${path.basename(article)}`, 'final.json'));
  if (!evalFile) return;
  const localKey = e.key.slice(sep + 2);
  const finalValue = store.load(path.join(dir, 'final.json')).data[e.key];
  if (!(localKey in evalFile.data)) {
    bad.push(evalMissing({ key: e.key, article, localKey }));
    return;
  }
  if (evalFile.data[localKey] !== finalValue) {
    evalFile.data[localKey] = finalValue;
    evalFile.dirty = true;
  }
}

/**
 * Applies every edit in memory.
 * @param {object[]} edits
 * @param {(e: object) => ({ dir: string, label: string } | string)} folderOf the folder of an edit, or why it is refused
 * @param {(at: { key: string, article: string, localKey: string }) => string} evalMissing message for a key absent from the evaluation copy
 */
export function applyEdits(edits, folderOf, evalMissing = evalKeyMissing) {
  const store = createStore();
  const bad = [];
  let applied = 0;
  let skipped = 0;
  for (const e of edits) {
    const folder = folderOf(e);
    if (typeof folder === 'string') {
      bad.push(folder);
      continue;
    }
    if (applyToFolder(store, e, folder, bad)) applied++;
    else skipped++;
    mirrorToEvalCopy(store, e, folder.dir, bad, evalMissing);
  }
  return { store, bad, applied, skipped };
}

/**
 * Stops on any problem; with --check prints the pending counts and exits 1 if anything would change, otherwise writes.
 * `extra` covers a file the caller changes itself: whether it is pending, how to write it, and the report suffix.
 */
export function finish({ store, bad, applied, skipped }, extra = {}) {
  const { pending = false, write = () => {}, suffix = () => '' } = extra;
  if (bad.length) {
    console.error(`nothing written:\n${bad.join('\n')}`);
    process.exit(1);
  }
  const dirty = [...store.files].filter(([, f]) => f.dirty);
  if (CHECK) {
    console.log(`pending ${applied}, already applied ${skipped}, files to change ${dirty.length}${suffix(true)}`);
    process.exit(applied || dirty.length || pending ? 1 : 0);
  }
  for (const [f, { data }] of dirty) writeFileSync(f, `${JSON.stringify(data, null, 2)}\n`);
  write();
  console.log(`applied ${applied}, already applied ${skipped}, files written ${dirty.length}${suffix(false)}`);
}
