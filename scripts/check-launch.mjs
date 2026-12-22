// Launch-readiness guard: the things only the user can supply. Not part of
// `npm test`, because it is expected to fail until launch day.
//
//   npm run check:launch
//
// Fails and lists what is still missing:
//   - every TEAM entry has a `photo`, and the file exists in public/
//   - docs/copy-review-fr-ar.md has a `Reviewed by:` line with a name on it
//   - docs/launch-checklist.md confirms the Satoshi licence, the contact
//     submissions export, the Cloudflare Web Analytics decision and the
//     user's sign-off, each as `<label>: yes` (exactly "yes", nothing after it)

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TEAM } from '../lib/content.js';

const ROOT = process.cwd();
const missing = [];

for (const m of TEAM) {
  if (!m.photo) missing.push(`team photo not set: ${m.name}`);
  else if (!existsSync(join(ROOT, 'public', m.photo))) {
    missing.push(`team photo file missing for ${m.name}: public${m.photo}`);
  }
}

const read = (rel) => {
  try {
    return readFileSync(join(ROOT, rel), 'utf8');
  } catch {
    return null;
  }
};
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const line = (text, label) => {
  const m = text?.match(new RegExp(`^\\s*(?:[-*]\\s*)?(?:\\[[ xX]\\]\\s*)?${escape(label)}:[ \\t]*(.*)$`, 'mi'));
  return m ? m[1].trim() : null;
};

const review = read('docs/copy-review-fr-ar.md');
if (review === null) missing.push('docs/copy-review-fr-ar.md does not exist');
else if (!line(review, 'Reviewed by')) {
  missing.push('French and Arabic copy not reviewed: docs/copy-review-fr-ar.md needs a "Reviewed by: <name>" line');
}

const checklist = read('docs/launch-checklist.md');
if (checklist === null) missing.push('docs/launch-checklist.md does not exist');
else {
  const labels = [
    'Satoshi licence confirmed',
    'Contact submissions exported',
    'Cloudflare Web Analytics enabled (privacy text or CSP updated accordingly)',
    'User sign-off',
  ];
  for (const label of labels) {
    // Exactly "yes": "yes, pending legal" or "yesterday" is not a yes.
    if (!/^yes\s*$/.test(line(checklist, label) ?? '')) {
      missing.push(`docs/launch-checklist.md: "${label}: yes" is not set`);
    }
  }
}

if (missing.length) {
  console.error(`check-launch: ${missing.length} item(s) outstanding:`);
  for (const m of missing) console.error('  -', m);
  process.exit(1);
}
console.log('check-launch: ready');
