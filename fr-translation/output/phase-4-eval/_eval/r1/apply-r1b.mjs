// Applies the round-1b edits (edits-b.json) and the glossary form of «خريطة المعالم».
//
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1b.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1b.mjs --check   exit 1 if anything is still pending
//
// Each edit names a folder under fr-translation/output (a phase-4 batch, or sample-1/blog-worth-visiting, which
// apply-blog.mjs reads as is) and is applied to its fr.rev.json and final.json; for a phase-4 key the final value
// is then copied to phase-4-eval/blog-<article>/final.json when that evaluation copy exists.
// The glossary entry p4b-carte-des-sites gets the French form `carte des lieux` by a replacement inside that entry
// only, so the rest of termbase.json keeps its bytes.
// The shared logic (re-runnable, aborts before writing on any unexpected state) is in ../apply-edits.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUT, allowedFolder, applyEdits, count, finish, readEdits } from '../apply-edits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const result = applyEdits(readEdits(here, 'edits-b.json'), allowedFolder);

// glossary: the French form of p4b-carte-des-sites, inside that entry only
const TB = path.join(OUT, '..', 'glossary', 'termbase.json');
const ID = '"id": "p4b-carte-des-sites"';
const OLD_FR = '"fr": "carte des sites",';
const NEW_FR = '"fr": "carte des lieux",';
const NOTE_END = 'form as published in blog-a/final.json."';
const NOTE_NEW = 'form as published in blog-a/final.json. Manager ruling 2026-12-06: carte des lieux (lieu where site would read as website)."';

/** The entry block with its French form and note updated (a problem is pushed to `bad`). */
function updatedEntry(block, bad) {
  let next = block;
  if (count(next, OLD_FR) === 1) next = next.replace(OLD_FR, () => NEW_FR);
  else if (count(next, NEW_FR) !== 1) bad.push('termbase: French form of p4b-carte-des-sites not found');
  if (next.includes(NOTE_NEW)) return next;
  if (count(next, NOTE_END) === 1) return next.replace(NOTE_END, () => NOTE_NEW);
  bad.push('termbase: note of p4b-carte-des-sites not found');
  return next;
}

/** termbase.json text with that one entry updated; unchanged when the entry is not found once. */
function updatedTermbase(raw, bad) {
  const idAt = raw.indexOf(ID);
  if (idAt < 0 || count(raw, ID) !== 1) {
    bad.push(`termbase: ${ID} found ${count(raw, ID)}x`);
    return raw;
  }
  const endAt = raw.indexOf('"id": ', idAt + ID.length);
  const block = raw.slice(idAt, endAt < 0 ? raw.length : endAt);
  return raw.slice(0, idAt) + updatedEntry(block, bad) + raw.slice(idAt + block.length);
}

const tbRaw = readFileSync(TB, 'utf8');
const tbNext = updatedTermbase(tbRaw, result.bad);
const tbChanged = tbNext !== tbRaw;
const tbState = (check) => {
  if (check) return tbChanged ? 'pending' : 'done';
  return tbChanged ? 'written' : 'unchanged';
};

finish(result, {
  pending: tbChanged,
  write: () => {
    if (!tbChanged) return;
    JSON.parse(tbNext);
    writeFileSync(TB, tbNext);
  },
  suffix: (check) => `, termbase ${tbState(check)}`,
});
