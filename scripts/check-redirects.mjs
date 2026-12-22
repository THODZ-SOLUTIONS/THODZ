// Proves every old URL still works: 200, or one permanent redirect to a 200.
// Usage: node scripts/check-redirects.mjs <baseUrl>   (e.g. http://localhost:3000)
import { readFileSync } from 'node:fs';

const base = process.argv[2];
if (!base) {
  console.error('Usage: node scripts/check-redirects.mjs <baseUrl>');
  process.exit(2);
}
const origin = new URL(base).origin;

const urls = readFileSync(new URL('../data/old-urls.txt', import.meta.url), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter(Boolean);

const get = (url) => fetch(url, { redirect: 'manual' });

async function check(oldUrl) {
  const u = new URL(oldUrl);
  const url = origin + u.pathname + u.search;
  const res = await get(url);
  if (res.status === 200) return null;
  if ([301, 307, 308].includes(res.status)) {
    const location = res.headers.get('location');
    if (!location) return `${res.status} without a location`;
    const next = new URL(location, url);
    // A redirect to the real apex or www means "same site"; keep testing the base under test.
    const target = ['thodz.com', 'www.thodz.com'].includes(next.hostname) ? origin + next.pathname + next.search : next.href;
    const final = await get(target);
    return final.status === 200 ? null : `${res.status} -> ${location} -> ${final.status}`;
  }
  return `status ${res.status}`;
}

const failures = [];
let ok = 0;
const queue = [...urls];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const oldUrl = queue.shift();
      let problem;
      try {
        problem = await check(oldUrl);
      } catch (e) {
        problem = `request failed: ${e.message}`;
      }
      if (problem) failures.push(`${oldUrl}  ${problem}`);
      else ok++;
    }
  })
);

failures.sort().forEach((f) => console.log('FAIL', f));
console.log(`${ok} passed, ${failures.length} failed, ${urls.length} total`);
process.exit(failures.length ? 1 : 0);
