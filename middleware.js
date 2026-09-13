import { NextResponse } from 'next/server';

export function middleware(request) {
  const url = request.nextUrl;

  // 301 redirect www → non-www (preserves path + query string)
  if (url.hostname === 'www.propertypass.in') {
    const newUrl = new URL(url.pathname + url.search, 'https://propertypass.in');
    return NextResponse.redirect(newUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  // Run on all routes except Next.js internals and static files
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|og-image.jpg|robots.txt|sitemap.xml).*)',
  ],
};
