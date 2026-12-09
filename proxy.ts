import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Read and decrypt the NextAuth JWT token from incoming request cookies
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isAuthenticated = !!token;

  // 2. Redirect legacy /login or /register URLs to /signin
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  // 3. Identify target route categories
  const isAuthRoute = pathname.startsWith("/signin");
  const isProtectedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/upload");

  // 4. Unauthenticated user trying to visit private pages -> Redirect to /signin
  if (isProtectedRoute && !isAuthenticated) {
    const signInUrl = new URL("/signin", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  // 5. Already authenticated user trying to visit /signin -> Redirect to home /
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 6. Allow request to proceed as normal
  return NextResponse.next();
}

// 7. Matcher config: Run proxy.ts on protected, auth, and legacy auth routes
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/upload",
    "/upload/:path*",
    "/signin",
    "/login",
    "/register",
  ],
};