import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Paths that don't require authentication
const publicPaths = ["/auth/signin", "/auth/signup", "/api/auth"];

// Paths that don't require organization context
const noOrgPaths = [...publicPaths, "/org/create", "/org/join"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check authentication
  const token = await getToken({ req: request });
  if (!token) {
    const url = new URL("/auth/signin", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  // Skip organization check for certain paths
  if (noOrgPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check for organization context
  const orgSlug = request.headers.get("x-organization-slug");
  if (!orgSlug) {
    // Redirect to org selection or creation if no organization context
    return NextResponse.redirect(new URL("/org/select", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
