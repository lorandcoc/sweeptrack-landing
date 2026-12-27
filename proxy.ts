import { NextRequest, NextResponse } from "next/server";

// A language hint for cookie-based legal pages only. Never change which
// document a public URL returns, even on a first visit from another country.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const locale = request.nextUrl.pathname.split("/")[1];
  if (request.cookies.get("st-geo-lang")?.value !== locale) {
    response.cookies.set("st-geo-lang", locale, {
      path: "/", maxAge: 365 * 24 * 60 * 60, sameSite: "lax",
    });
  }
  return response;
}

// Only the translated website sections. Invite links, assets and English pages
// must stay independent of locale cookies.
export const config = {
  matcher: ["/:locale(ro|de|es|fr|nl|pl|it|pt|sv|tr|da|hu|ru)/:path*"],
};
