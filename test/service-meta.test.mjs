import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICE_PAGES } from '../lib/services.js';

// Each English service page targets one search term; the term must be in
// the description, and the title with
// " | THODZ" appended must fit the 60-character limit.
const TERMS = {
  'web-development': ['web development company'],
  'mobile-app-development': ['mobile app development company'],
  'desktop-software': ['desktop application development company'],
  devops: ['devops consulting services'],
  // "Penetration testing services" (2,900/mo) is not claimed: the knowledge
  // bank lists security reviews, audits and hardening, not pentesting.
  cybersecurity: ['cybersecurity audit services'],
  'ai-ml': ['ai development company'],
  automation: ['business process automation services'],
  'ui-ux-design': ['ui/ux design agency'],
  'technical-consulting': ['software consulting services'],
};

test('every service has a target term', () => {
  assert.deepEqual(SERVICE_PAGES.map((s) => s.slug).sort(), Object.keys(TERMS).sort());
});

for (const s of SERVICE_PAGES) {
  test(`${s.slug}: English title and description`, () => {
    assert.ok((s.metaTitle + ' | THODZ').length <= 60, `title is ${(s.metaTitle + ' | THODZ').length}`);
    assert.doesNotMatch(s.metaTitle, /algiers/i);
    const len = s.metaDescription.length;
    assert.ok(len >= 150 && len <= 155, `description is ${len}`);
    for (const term of TERMS[s.slug]) {
      const hits = s.metaDescription.toLowerCase().split(term).length - 1;
      assert.equal(hits, 1, `"${term}" appears ${hits} times`);
    }
    assert.doesNotMatch(s.metaDescription, /—|–/);
    assert.doesNotMatch(s.metaDescription, /seamless|robust|cutting-edge|world-class|leverage/i);
    assert.match(s.metaDescription, /Book a free discovery call\.$/);
  });
}
