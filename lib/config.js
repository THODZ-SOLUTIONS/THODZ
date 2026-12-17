// Site-wide configuration. Values that will change between "we're still
// setting this up" and "this is live" belong here, not scattered across pages.

export const SITE_URL = 'https://thodz.com';

// Where the studio is, for search engines. Google needs a locality before it
// will treat the site as relevant to "… in Algiers" or "… in Algeria" queries,
// and a Business Profile cannot be verified against a country code alone.
// Street address is deliberately omitted: the studio works remotely, and a
// city plus wilaya is enough for local relevance without publishing a desk.
export const ADDRESS = {
  locality: 'Algiers',
  // The wilaya. Schema.org wants the administrative region, not the country.
  region: 'Alger',
  country: 'DZ',
};

export const CONTACT = {
  email: 'support@thodz.com',
  phoneDisplay: '+213 783 85 35 44',
  phoneE164: '+213783853544',
  // WhatsApp uses the number without the leading + or any spaces.
  whatsapp: '213783853544',
};

// The "book a discovery call" link: an email to support with the subject in
// the page's language (dictionary `contactPage.subject`).
export const discoveryHref = (subject) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

// The studio's own profiles. Each one is published twice: as a footer link
// with rel="me", and in the organisation's schema.org `sameAs`. Together they
// tell search engines these accounts and thodz.com are one entity, which is
// what a knowledge panel is built from. Only list accounts THODZ controls;
// an entry with url: null is skipped.
export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/thodz' },
  { name: 'GitHub', url: 'https://github.com/THODZ-SOLUTIONS' },
  { name: 'pub.dev', url: 'https://pub.dev/publishers/thodz.com' },
  { name: 'X', url: 'https://x.com/thodzsolutions' },
  { name: 'Facebook', url: 'https://www.facebook.com/thodzsolutions' },
  { name: 'Instagram', url: 'https://www.instagram.com/thodzsolutions' },
  { name: 'YouTube', url: 'https://www.youtube.com/@thodzsolutions' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@thodzsolutions' },
  { name: 'Threads', url: 'https://www.threads.com/@thodzsolutions' },
  { name: 'Bluesky', url: 'https://bsky.app/profile/thodz.com' },
  { name: 'Mastodon', url: 'https://mastodon.social/@thodzsolutions' },
  { name: 'Reddit', url: 'https://www.reddit.com/user/thodzsolutions' },
  { name: 'DEV', url: 'https://dev.to/thodz' },
  { name: 'Medium', url: 'https://medium.com/@thodz' },
  { name: 'Dribbble', url: 'https://dribbble.com/thodzsolutions' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/thodzsolutions' },
];

// Products THODZ publishes under its own name. The footer links the first
// one; the rest of each entry (listings, category, os, description) is kept
// for a future SoftwareApplication schema.
export const PRODUCTS = [
  {
    name: 'THODZ Drop',
    url: 'https://drop.thodz.com',
    // Where it is distributed (the sameAs of a future product schema).
    listings: ['https://apps.microsoft.com/detail/9NRMNDLPSSBQ'],
    category: 'UtilitiesApplication',
    os: 'Windows',
    description:
      'Drag a file, tap Alt and drop it on a format: photo, video, audio and subtitle conversion for Windows without opening an app.',
  },
];
