/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  // Images are already small WebP files in /public; serving them directly skips a slow image-resize hop on Workers.
  images: { unoptimized: true },
  async headers() {
    return [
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
      { source: "/pricing/company", destination: "/pricing/incorporation", permanent: true },
      { source: "/blog/west-bengal-professional-tax-october-2026", destination: "/blog/west-bengal-professional-tax-new-slabs-october-2026", permanent: true },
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
