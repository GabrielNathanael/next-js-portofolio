import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { hostname, pathname, search } = request.nextUrl;

  if (hostname === "gabrielnathanael.vercel.app") {
    return NextResponse.redirect(
      new URL(`${pathname}${search}`, "https://www.gabrielnathanael.com"),
      308
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
