import { NextResponse } from 'next/server';

export function middleware(request) {
  // WWW → non-www redirect is handled at the Vercel domain level.
  // Do NOT add a hostname redirect here — it will conflict with
  // Vercel's own domain redirect and cause ERR_TOO_MANY_REDIRECTS.
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|og-image.jpg|robots.txt|sitemap.xml).*)',
  ],
};
