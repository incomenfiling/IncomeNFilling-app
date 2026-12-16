/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  // The enforced policy above has no script-src, so it does not limit script
  // sources. This report-only policy names every script host the site really
  // uses. Violations now reach /api/csp-report, so before promoting this to the
  // enforced policy, run `npx wrangler tail` (or read the Worker logs) for a few
  // days and add any legitimate host that shows up. Promote only when the log is
  // quiet: enforcing it with a host missing would silently break that script.
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      // static.cloudflareinsights.com is the Cloudflare Web Analytics beacon, which
      // Cloudflare injects automatically. The report-only policy caught it being
      // blocked on 5 Dec 2026: enforcing the old list would have killed the only
      // cookie-free reader count the blog reporting relies on.
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms https://maps.googleapis.com https://maps.gstatic.com https://static.cloudflareinsights.com https://embed.tawk.to https://*.tawk.to",
      "style-src 'self' 'unsafe-inline'",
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
