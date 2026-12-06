// URL slugs for the 10 service modules (titles match HUB_CATEGORIES in data/categories.js).
export const MODULE_SLUGS = {
  "Incorporation & Registrations": "incorporation-registrations",
  "GST Compliance": "gst-compliance",
  "Income Tax": "income-tax",
  "Corporate Compliance": "corporate-compliance",
  "Accounting & Bookkeeping": "accounting-bookkeeping",
  "Licenses & Registrations": "licenses-registrations",
  "Advisory & Notices": "advisory-notices",
};

// A category may point at a page that already exists instead of minting a module
// page of its own. Digital Signature does: /tools/dsc-class-guide ranks 7.8 and a
// new thin module page would compete with it for the same queries. Categories with
// hubHref are therefore kept out of the sitemap and out of generateStaticParams.
export const categoryHref = (c) => c.hubHref || `/services/${MODULE_SLUGS[c.title]}`;
