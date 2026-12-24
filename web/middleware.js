import { NextResponse } from "next/server";

// www.incomenfiling.com served the whole site instead of redirecting, so Google
// indexed both hostnames: over 1 Nov - 1 Dec 2026 the www copy took 28 clicks from
// 333 impressions while the canonical host took 3 from 109. The redirect rule in
// next.config.mjs never fired in production on Cloudflare Workers; middleware runs
// before routing, so it does.
const CANONICAL = "incomenfiling.com";

export function middleware(request) {
  // Certificate-check requests that are not ours. A Firebase project somewhere has this domain
  // attached and asks for /.well-known/acme-challenge/<token> about 1,800 times a day
  // (user agent "Google-Firebase", measured 22 Dec 2026). Cloudflare answers its own certificate
  // checks before this code runs, so anything that reaches here is a token we do not hold:
  // answer 404 at once instead of rendering the full "page not found" page.
  if (request.nextUrl.pathname.startsWith("/.well-known/acme-challenge/")) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const host = request.headers.get("host") || "";
  if (host.toLowerCase().startsWith("www.")) {
    const url = new URL(request.url);
    url.host = CANONICAL;
    url.protocol = "https:";
    url.port = "";
    // next.config.mjs headers do not reach a redirect made here, so the www address
    // was the one place without HSTS (Semrush audit, 24 Dec 2026).
    const res = NextResponse.redirect(url, 301);
    res.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    return res;
  }
  // A tracking-tagged URL is a copy of a real page. The Google Business Profile
  // link carries utm_source, and Google indexed /?utm_source=google... as its own
  // URL: 433 impressions over 1 Nov - 1 Dec 2026, competing with the clean home
  // page. The tags still reach analytics; only indexing of the tagged copy stops.
  if (request.nextUrl.searchParams.has("utm_source")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, follow");
    return res;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
