import { NextResponse } from "next/server";

// www.incomenfiling.com served the whole site instead of redirecting, so Google
// indexed both hostnames: over 1 Nov - 1 Dec 2026 the www copy took 28 clicks from
// 333 impressions while the canonical host took 3 from 109. The redirect rule in
// next.config.mjs never fired in production on Cloudflare Workers; middleware runs
// before routing, so it does.
const CANONICAL = "incomenfiling.com";

export function middleware(request) {
  const host = request.headers.get("host") || "";
  if (host.toLowerCase().startsWith("www.")) {
    const url = new URL(request.url);
    url.host = CANONICAL;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
