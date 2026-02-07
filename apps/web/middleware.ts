import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get('host') || '';
  const cleanHost = host.split(':')[0];

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/auth') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  let subdomain = '';
  const parts = cleanHost.split('.');
  if (parts.length > 2) {
    subdomain = parts[0];
  } else if (cleanHost.includes('localhost')) {
    const maybe = cleanHost.replace('.localhost', '');
    if (maybe && maybe !== 'localhost') {
      subdomain = maybe;
    }
  }

  if (subdomain && subdomain !== 'platform') {
    const url = req.nextUrl.clone();
    url.pathname = `/${subdomain}${pathname}`;
    return NextResponse.rewrite(url);
  }

  if (subdomain === 'platform' && pathname === '/') {
    const url = req.nextUrl.clone();
    url.pathname = '/platform';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)']
};
