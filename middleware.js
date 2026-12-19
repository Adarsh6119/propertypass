import { NextResponse } from 'next/server';

const CANONICAL_HOST = 'propertypass.in';

export function middleware(request) {
  // The site runs on Cloudflare Workers, where nothing else redirects
  // www.propertypass.in, so both hosts were serving the same pages.
  // One-way www → apex redirect; the apex host never redirects back, so no loop.
  const host = (request.headers.get('host') || '').toLowerCase();
  if (host === `www.${CANONICAL_HOST}`) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${CANONICAL_HOST}`);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|og-image.jpg).*)',
  ],
};
