// Applies the accepted round-1 evaluation edits (edits.json) to the phase-4 batch files and mirrors the result
// into the evaluation copies.
//
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1.mjs           write
//   node fr-translation/output/phase-4-eval/_eval/r1/apply-r1.mjs --check   exit 1 if any edit is still pending
//
// Each edit is applied to phase-4/<batch>/fr.rev.json (the input that apply-blog.mjs regenerates final.json from)
// and to phase-4/<batch>/final.json, then the final value is copied to phase-4-eval/blog-<article>/final.json.
// The shared logic (re-runnable, aborts before writing on any unexpected state) is in ../apply-edits.mjs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUT, applyEdits, finish, readEdits } from '../apply-edits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const edits = readEdits(here, 'edits.json');

// round-1 edits name their batch by `batch` (blog-a … blog-d), always under phase-4
const batchFolder = (e) => ({ dir: path.join(OUT, 'phase-4', path.basename(e.batch)), label: e.batch });
const evalMissing = ({ article, localKey }) => `eval copy blog-${article}: key ${localKey} missing`;

finish(applyEdits(edits, batchFolder, evalMissing));
