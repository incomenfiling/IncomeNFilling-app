/** @type {import('next').NextConfig} */
// Every script host the site really uses. Shared by the enforced policy and the
// report-only one below so the two can never drift apart.
// static.cloudflareinsights.com is the Cloudflare Web Analytics beacon, which
// Cloudflare injects automatically. The report-only policy caught it being
// blocked on 5 Dec 2026: enforcing the old list would have killed the only
// cookie-free reader count the blog reporting relies on.
const SCRIPT_SRC = "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms https://maps.googleapis.com https://maps.gstatic.com https://static.cloudflareinsights.com https://embed.tawk.to https://*.tawk.to";

const securityHeaders = [
  // includeSubDomains added 18 Dec 2026 after checking every subdomain with a
  // certificate (www, app, msme) answers over https. NOT on the browser preload
  // list: preloading is hard to undo, so it stays an owner decision.
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // ENFORCED since 18 Dec 2026: scripts from any host not in SCRIPT_SRC are now
  // blocked. Before promoting, the live site was loaded in a real browser with
  // consent granted and the chat opened (/, /contact, /pricing/income-tax,
  // /services/gst-registration, /blog, /tools/dsc-class-guide): zero script
  // violations, with GTM, GA4, Meta pixel, Clarity, Cloudflare beacon and tawk
  // all loading. Only the script rules are enforced; style, font, frame and
  // connect rules stay report-only below, because a wrong entry there breaks a
  // widget without adding protection. Adding a new third-party script? Add its
  // host to SCRIPT_SRC in the same commit, or it will not run.
  { key: "Content-Security-Policy", value: [SCRIPT_SRC, "object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'", "report-uri /api/csp-report", "report-to csp"].join("; ") },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  // The full policy, still report-only for the non-script directives. Violations
  // reach /api/csp-report (Worker logs). Promote a directive only when its log
  // is quiet: enforcing it with a host missing would silently break that widget.
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      SCRIPT_SRC,
      // tawk.to loads its widget stylesheets from embed.tawk.to. A live check on
      // 18 Dec 2026 caught them being reported here: enforcing style-src without
      // this host would have left the chat widget unstyled.
      "style-src 'self' 'unsafe-inline' https://*.tawk.to",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://*.tawk.to",
      "frame-src https://maps.google.com https://www.google.com https://*.tawk.to",
      // GA4 posts hits to a regional host (region1.google-analytics.com and
      // friends), not to www.google-analytics.com. The report-only policy
      // caught this on the live site: enforcing the old list would have
      // silently stopped analytics.
      "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms https://connect.facebook.net https://maps.googleapis.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://*.tawk.to wss://*.tawk.to",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'self'",
      // Without these the policy reported to nobody and could never be promoted
      // safely. report-uri is the older mechanism, still honoured by most
      // browsers; report-to is the current one and pairs with the
      // Reporting-Endpoints header below.
      "report-uri /api/csp-report",
      "report-to csp",
    ].join("; "),
  },
  { key: "Reporting-Endpoints", value: 'csp="/api/csp-report"' },
];

const nextConfig = {
  // Do not tell visitors (or attackers) which framework runs the site.
  poweredByHeader: false,
  // Images are already small WebP files in /public; serving them directly skips a slow image-resize hop on Workers.
  images: { unoptimized: true },
  async headers() {
    return [
      // Brand images (LinkedIn and listing banners) may be fetched by other sites.
      { source: "/brand/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }, { key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/:path*", headers: securityHeaders },
      // Google Business Profile post images live in public/gbp so GBP can fetch
      // them by URL. They are not part of the site, so keep them out of the
      // index while still letting Google's fetcher read them.
      { source: "/gbp/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/legal", destination: "/privacy", permanent: true },
      // Company registration pricing was removed on 7 Dec 2026 (owner decision: the fee
      // varies too much to publish, and the DSC lines inside the bundles contradicted
      // the DSC page). These four URLs were live and indexed, so they move to the pages
      // that still answer the question instead of returning 404. /pricing/company was
      // already redirecting here, so it is re-pointed in the same step.
      { source: "/pricing/company", destination: "/services/incorporation-registrations", permanent: true },
      { source: "/pricing/incorporation", destination: "/services/incorporation-registrations", permanent: true },
      { source: "/pricing/incorporation/private-limited-company-registration", destination: "/services/private-limited-company-registration", permanent: true },
      { source: "/pricing/incorporation/llp-registration", destination: "/services/llp-registration", permanent: true },
      { source: "/pricing/incorporation/partnership-firm-services", destination: "/services/incorporation-registrations", permanent: true },
      { source: "/blog/west-bengal-professional-tax-october-2026", destination: "/blog/west-bengal-professional-tax-new-slabs-october-2026", permanent: true },
      // The slug rule used to leave a trailing hyphen on names ending in a
      // bracket. These two URLs were in the sitemap for a day, so keep them
      // reachable.
      { source: "/pricing/gst/gst-return-filing-gstr-1-and-3b-", destination: "/pricing/gst/gst-return-filing-gstr-1-and-3b", permanent: true },
      { source: "/pricing/dsc/digital-signature-certificate-dsc-", destination: "/pricing/dsc/digital-signature-certificate-dsc", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.incomenfiling.com" }],
        destination: "https://incomenfiling.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
