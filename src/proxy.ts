import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// 1. Function ka naam 'middleware' hi hona chahiye
export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // 1. PUBLIC ROUTES CHECK
  if (token && (pathname === "/login" || pathname === "/signup")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // 2. AUTH PROTECTION (Protected Routes)
  const isAuthRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/admin");

  if (!token && isAuthRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 3. ONBOARDING & ROLE LOGIC
  if (token) {
    const isOnboarded = token.isOnboarded;

    // Case A: User logged in hai, Onboarded NAHI hai, lekin dashboard access kar raha hai
    if (!isOnboarded && pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    // Case B: User Onboarded HAI, par wapas /onboarding page pe ja raha hai
    if (isOnboarded && pathname === "/onboarding") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // Case C: Admin route protection
    if (pathname.startsWith("/admin") && token.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

// 2. Matcher ko optimize kiya taaki static files (css, js, images) safe rahein
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};