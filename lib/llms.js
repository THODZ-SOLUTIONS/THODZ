import { SITE_URL, CONTACT } from './config.js';
import { CASE_STUDIES } from './content.js';
import { SERVICE_PAGES } from './services.js';
import { getPosts } from './blog.js';

// The text served at /llms.txt (llmstxt.org format), built from the same data
// the pages render, so it cannot drift from them. English only.
// One line, no markdown-breaking characters in the description.
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();
const link = (title, path, note) => `- [${oneLine(title)}](${SITE_URL}${path})${note ? `: ${oneLine(note)}` : ''}`;

export function buildLlmsTxt() {
  const posts = getPosts('en').filter((p) => !p.canonical);
  const lines = [
    '# THODZ SOLUTIONS',
    '',
    '> THODZ SOLUTIONS is a full-stack engineering studio in Algiers, founded in 2022. A team of 7 to 10 works remotely (UTC+1) and builds web, mobile and desktop software, DevOps, security, AI and automation, and UI/UX design, in English, French and Arabic. Projects start from $200, and we reply within an hour in working hours.',
    '',
    '## Services',
    '',
    link('All services', '/en/services'),
    ...SERVICE_PAGES.map((s) => link(s.title, `/en/services/${s.slug}`, s.summary)),
    '',
    '## Work',
    '',
    link('All case studies', '/en/work'),
    ...CASE_STUDIES.map((c) => link(c.title, `/en/work/${c.slug}`, c.summary)),
    '',
    '## About',
    '',
    link('About THODZ SOLUTIONS', '/en/about', 'Who we are, how we work and the team.'),
    '',
    '## Pricing',
    '',
    link('Pricing', '/en/pricing', 'Projects from $200, four ways to work with us, how support is priced and what you own.'),
    '',
    '## Contact',
    '',
    link('Contact', '/en/contact', `Book a free discovery call. Email ${CONTACT.email}; we reply within an hour in working hours.`),
    '',
  ];
  if (posts.length) {
    lines.push('## Blog', '', link('Blog', '/en/blog'), ...posts.map((p) => link(p.title, `/en/blog/${p.slug}`, p.description)), '');
  }
  lines.push(
    '## Other languages',
    '',
    `The site is also published in French (${SITE_URL}/fr) and Arabic (${SITE_URL}/ar).`,
    ''
  );
  return lines.join('\n');
}
