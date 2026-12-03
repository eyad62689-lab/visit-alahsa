// Self-test for src/lib/ru-count.ts (Russian plural forms and count templates).
//   node tools/test-ru-count.mjs
// Uses placeholder forms (ONE/FEW/MANY), so the test holds no Russian words of its own.
import { ruPlural, ruCount, fillCount } from '../src/lib/ru-count.ts';

const failures = []; let passed = 0;
const ok = (cond, label) => {
  if (cond) { passed++; console.log(`  ✓ ${label}`); }
  else { failures.push(label); console.log(`  ✗ ${label}`); }
};
const F = ['ONE', 'FEW', 'MANY'];
const expect = {
  ONE: [1, 21, 31, 101, 121, 1001],
  FEW: [2, 3, 4, 22, 23, 24, 32, 54, 102, 104],
  MANY: [0, 5, 6, 9, 10, 11, 12, 13, 14, 15, 19, 20, 25, 30, 55, 100, 111, 112, 113, 114, 211, 1000],
};
for (const [form, ns] of Object.entries(expect)) for (const n of ns) ok(ruPlural(n, F) === form, `ruPlural(${n}) = ${form}`);
ok(ruCount(54, F) === '54 FEW', 'ruCount(54) = "54 FEW"');
ok(ruCount(21, F) === '21 ONE', 'ruCount(21) = "21 ONE"');
ok(ruCount(3, F) === '3 FEW', 'ruCount(3) = "3 FEW"');

// fillCount: plain {n} behaves exactly like String.prototype.replace('{n}', n) (first occurrence)
for (const s of ['{n} places', 'a {n} b {n}', 'no token', '{n}']) ok(fillCount(s, 7) === s.replace('{n}', '7'), `fillCount plain = replace: «${s}»`);
ok(fillCount('X {n|ONE|FEW|MANY} Y', 1) === 'X 1 ONE Y', 'fillCount {n|…} 1');
ok(fillCount('X {n|ONE|FEW|MANY} Y', 23) === 'X 23 FEW Y', 'fillCount {n|…} 23');
ok(fillCount('X {n|ONE|FEW|MANY} Y', 12) === 'X 12 MANY Y', 'fillCount {n|…} 12');
ok(fillCount('{n|ONE|FEW|MANY}, {n|A|B|C}', 2) === '2 FEW, 2 B', 'fillCount two tokens');
ok(fillCount('{n|ONE|FEW}', 2) === '{n|ONE|FEW}', 'malformed token (2 forms) left as is');
ok(fillCount('{n|ONE|FEW|MANY', 2) === '{n|ONE|FEW|MANY', 'unterminated token left as is');

// break test: a wrong rule must be caught by the table above
const broken = (n) => (n % 10 === 1 ? 'ONE' : n % 10 >= 2 && n % 10 <= 4 ? 'FEW' : 'MANY'); // ignores 11–14
const caught = [...expect.MANY].some((n) => broken(n) !== 'MANY');
ok(caught, 'break test: a rule ignoring 11–14 disagrees with the table (11 → ONE, 12 → FEW)');

console.log(`\n${passed} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
