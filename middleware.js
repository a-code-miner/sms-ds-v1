// middleware.js
import { NextResponse } from 'next/server'

export function middleware(request) {
    const token = request.cookies.get('token')?.value
    const { pathname } = request.nextUrl

    // Redirect to login if accessing protected routes without authentication
    if (!token && pathname.startsWith('/protected')) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // Redirect to dashboard if accessing login/register while authenticated
    if (token && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/protected/:path*', '/login', '/register', '/dashboard']
}