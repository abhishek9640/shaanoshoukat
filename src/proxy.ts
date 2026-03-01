import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function proxy(request: NextRequest) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    const { pathname } = request.nextUrl;

    // Protect admin routes
    if (pathname.startsWith('/admin')) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if ((token as any).role !== 'admin' && (token as any).role !== 'editor') {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    // Protect user-specific routes
    if (['/profile', '/orders', '/checkout', '/wishlist'].some((p) => pathname.startsWith(p))) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Redirect authenticated users away from auth pages
    if ((pathname === '/login' || pathname === '/register') && token) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/profile', '/orders', '/checkout', '/wishlist', '/login', '/register'],
};
