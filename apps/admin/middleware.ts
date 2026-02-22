import { NextRequest, NextResponse } from 'next/server';

const protectedMatchers = ['/dashboard', '/users', '/settings'];

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  const needsAuth = protectedMatchers.some((route) => pathname.startsWith(route));
  if (!needsAuth) {
    return NextResponse.next();
  }

  const token = request.cookies.get('care_platform_admin_token');
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/users/:path*', '/settings/:path*'],
};
