// Break test for C87 (tools/check-robots-yandex.mjs), in memory.
//   node tools/test-robots-yandex.mjs [path/to/robots.txt]   (default: public/robots.txt)
// The real file must pass; every broken copy below must fail.
import { readFileSync } from 'node:fs';
import { checkRobotsYandex, allowedBy, parseRobots } from './check-robots-yandex.mjs';

const failures = []; let passed = 0;
const ok = (cond, label, extra = '') => {
  if (cond) { passed++; console.log(`  ✓ ${label}`); }
  else { failures.push(label); console.log(`  ✗ ${label}${extra ? ' — ' + extra : ''}`); }
};

const file = process.argv[2] ?? 'public/robots.txt';
const real = readFileSync(file, 'utf8');
const base = checkRobotsYandex(real);
ok(base.problems.length === 0, `${file} passes`, base.problems.join(' · '));
ok(base.stats.checked >= 12, `checks run (${base.stats.checked} group×path pairs)`);

const sitemap = '\nSitemap: https://visit-alahsa.com/sitemap.xml\n';
const breaks = {
  'Yandex group with Disallow: /': `${real}\nUser-agent: Yandex\nDisallow: /\n`,
  'YandexAdditional disallowed': `${real}\nUser-agent: YandexAdditional\nDisallow: /\n`,
  'YandexAdditionalBot disallowed': `${real}\nUser-agent: YandexAdditionalBot\nDisallow: /\n`,
  'YandexBot disallowed /ru/': `${real}\nUser-agent: YandexBot\nDisallow: /ru/\n`,
  'YandexComBot disallowed (lower case)': `${real}\nuser-agent: yandexcombot\ndisallow: /ru\n`,
  'YandexBot inside a shared group': real.replace('User-agent: CCBot', 'User-agent: CCBot\nUser-agent: YandexBot'),
  '* group Disallow: /r prefix': real.replace('Disallow: /.netlify/functions/', 'Disallow: /.netlify/functions/\nDisallow: /r'),
  '* group Allow: / removed and Disallow: / added': real.replace('Allow: /\n', 'Disallow: /\n').replace('Allow: /\r\n', 'Disallow: /\r\n'),
  'wildcard Disallow: /*u/ hits /ru/': `${real}\nUser-agent: Yandex\nDisallow: /*u/\n`,
  'anchored Disallow: /ru/$': `${real}\nUser-agent: Yandex\nDisallow: /ru/$\n`,
  'no * group at all': `User-agent: Googlebot\nAllow: /\n${sitemap}`,
};
for (const [label, text] of Object.entries(breaks)) {
  const r = checkRobotsYandex(text);
  ok(r.problems.length > 0, `break caught: ${label}`, 'not caught');
}

// allowed edge cases (must NOT fail)
const fine = {
  'Disallow: /ru/x/ only': `${real}\nUser-agent: Yandex\nDisallow: /ru/x/\n`,
  'tie Allow wins': `User-agent: *\nDisallow: /ru/\nAllow: /ru/\n`,
  'longer Allow beats shorter Disallow': `User-agent: *\nDisallow: /\nAllow: /$\nAllow: /ru/\n`,
  'empty Disallow allows all': `User-agent: Yandex\nDisallow:\n\nUser-agent: *\nAllow: /\n`,
  'other bots blocked only': `${real}\nUser-agent: GPTBot-Test\nDisallow: /\n`,
};
for (const [label, text] of Object.entries(fine)) {
  const r = checkRobotsYandex(text);
  ok(r.problems.length === 0, `allowed: ${label}`, r.problems.join(' · '));
}

ok(parseRobots('User-agent: A\nUser-agent: B\nDisallow: /\nUser-agent: C\nAllow: /').length === 2, 'consecutive User-agent lines form one group');
ok(allowedBy([{ allow: false, value: '/.netlify/functions/' }], '/ru/') === true, 'functions disallow does not touch /ru/');

console.log(`\n${passed} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
