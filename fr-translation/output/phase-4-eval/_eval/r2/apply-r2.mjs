// Applies the round-2 edits (edits.json in this folder).
//
//   node fr-translation/output/phase-4-eval/_eval/r2/apply-r2.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r2/apply-r2.mjs --check   exit 1 if anything is still pending
//
// Each edit names a folder under fr-translation/output (a phase-4 batch, or sample-1/blog-worth-visiting, which
// apply-blog.mjs reads as is) and is applied to its fr.rev.json and final.json; for a phase-4 key the final value
// is then copied to phase-4-eval/blog-<article>/final.json when that evaluation copy exists.
// The shared logic (re-runnable, aborts before writing on any unexpected state) is in ../apply-edits.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allowedFolder, applyEdits, finish, readEdits } from '../apply-edits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
finish(applyEdits(readEdits(here, 'edits.json'), allowedFolder));
