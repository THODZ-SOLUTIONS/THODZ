import { NextResponse } from 'next/server';
import { resolveRequest } from './lib/redirects';

// All rules live in lib/redirects.js; this only adapts the request to them.
//
// This stays middleware.js (not Next 16's proxy.js) on purpose: proxy.js is
// locked to the Node.js runtime, which the Cloudflare OpenNext adapter can't
// run. middleware.js keeps the edge runtime the deploy requires.
export function middleware(request) {
  const { pathname, search } = request.nextUrl;
  const result = resolveRequest({
    pathname,
    search,
    host: request.headers.get('host') || '',
    cookieLocale: request.cookies.get('NEXT_LOCALE')?.value,
    acceptLanguage: request.headers.get('accept-language') || '',
  });

  if (!result) return NextResponse.next();
  if (result.status === 404) {
    // Rewrite to a path no route matches, so the app's not-found page answers 404.
    return NextResponse.rewrite(new URL('/404', request.url), { status: 404 });
  }
  return NextResponse.redirect(new URL(result.location, request.url), result.status);
}

// Skip Next internals, extensionless metadata images, and any request for a
// file (public/ assets all carry an extension), except the generated files
// below, which need the www redirect. /api/contact is matched so it 404s.
export const config = {
  matcher: [
    '/((?!_next|opengraph-image|twitter-image|.*\\..*).*)',
    '/robots.txt',
    '/sitemap.xml',
    '/favicon.ico',
  ],
};
