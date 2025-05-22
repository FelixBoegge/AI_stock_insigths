// middleware.ts
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Get the token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = request.nextUrl;

  // Auth pages that shouldn't be accessed when logged in
  const authPages = ["/signin", "/register"];

  // Protected pages that require authentication
  const protectedPages = ["/dashboard", "/profile", "/settings"];

  // Redirect authenticated users from auth pages to dashboard
  if (token && authPages.some((page) => pathname === page)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Redirect unauthenticated users from protected pages to login
  if (!token && protectedPages.some((page) => pathname.startsWith(page))) {
    const url = new URL("/signin", request.url);
    // Add the requested URL as a callback parameter
    url.searchParams.set("callbackUrl", encodeURI(pathname));
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Set up matching paths for the middleware
export const config = {
  matcher: [
    "/signin",
    "/register",
    "/dashboard/:path*",
    "/profile/:path*",
    "/settings/:path*",
  ],
};
