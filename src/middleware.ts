import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;
  const role = request.cookies.get('role')?.value;

  const isLoggedIn = !!token;
  const isAdmin = role === 'ROLE_ADMIN';

  // Auth pages: redirect sang dashboard nếu đã login
  if (pathname === '/login' || pathname === '/register') {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.next();
  }

  // Dashboard routes: yêu cầu đăng nhập
  if (pathname.startsWith('/dashboard')) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Admin-only routes
    const adminOnlyRoutes = ['/dashboard/users', '/dashboard/enrollments'];
    const isAdminRoute = adminOnlyRoutes.some((r) => pathname.startsWith(r));

    if (isAdminRoute && !isAdmin) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/login', '/register', '/dashboard/:path*'],
};
