// Applies the round-1c edits (edits-c.json).
//
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1c.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1c.mjs --check   exit 1 if anything is still pending
//
// Each edit names a folder under fr-translation/output (a phase-4 batch, or sample-1/blog-worth-visiting, which
// apply-blog.mjs reads as is) and is applied to its fr.rev.json and final.json; for a phase-4 key the final value
// is then copied to phase-4-eval/blog-<article>/final.json when that evaluation copy exists.
// The shared logic (re-runnable, aborts before writing on any unexpected state) is in ../apply-edits.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allowedFolder, applyEdits, finish, readEdits } from '../apply-edits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
finish(applyEdits(readEdits(here, 'edits-c.json'), allowedFolder));
