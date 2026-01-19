import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // Log request info
  console.log(
    `[${new Date().toISOString()}] ${request.method} ${request.nextUrl.pathname}`,
  );

  // Add custom header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  // Example: Redirect pattern
  // if (request.nextUrl.pathname === '/old-page') {
  //   return NextResponse.redirect(new URL('/new-page', request.url));
  // }

  // Example: Check authentication
  // const token = request.cookies.get('auth-token');
  // if (!token && request.nextUrl.pathname.startsWith('/admin')) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }

  // Example: Add response header
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");

  return response;
}

// Configure which routes use middleware
export const config = {
  matcher: [
    // Match all routes except static files
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
