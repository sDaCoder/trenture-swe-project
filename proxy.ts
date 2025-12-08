import { NextResponse, NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export async function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname
    const isPublicPath = path === '/login' || path === '/signup'
    const token = request.cookies.get('token')?.value || ''

    let isValidToken = false

    try {
        const secret = process.env.JWT_SECRET!
        await jwtVerify(token, new TextEncoder().encode(secret))

        console.log("Token is valid");
        isValidToken = true
    } catch (error) {

        isValidToken = false
        const response = NextResponse.redirect(new URL('/login', request.url))
        response.cookies.delete('token')

        if(!isPublicPath) {
            return response
        }
    }


    if (isPublicPath && isValidToken) {
        return NextResponse.redirect(new URL('/plans', request.url))
    } else if (!isPublicPath && !isValidToken) {
        const response = NextResponse.redirect(new URL('/login', request.url))
        response.cookies.delete('token')
        return response
    }
    
    return NextResponse.next()
}

export const config = {
    matcher: [
        '/user-profile',
        '/plans',
        '/plans/:path*',
        '/login',
        '/signup'
    ],
}