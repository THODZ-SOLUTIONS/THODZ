import { SITE_URL } from '@/lib/config';

// The site has no API routes and no private area, so everything is allowed.
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: 'thodz.com',
  };
}
