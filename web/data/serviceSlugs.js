// URL slugs for the 10 service modules (titles match HUB_CATEGORIES in data/categories.js).
export const MODULE_SLUGS = {
  "Company Registration": "incorporation-registrations",
  "GST": "gst-compliance",
  "Income Tax": "income-tax",
  "Company Annual Filings": "corporate-compliance",
  "Accounting": "accounting-bookkeeping",
  "Licences & Registrations": "licenses-registrations",
  "Notices & Advisory": "advisory-notices",
  "Foreign Trade & DGFT": "foreign-trade-dgft",
  "Trademark & Certifications": "trademark-certifications",
  "E-commerce & Marketplaces": "ecommerce-marketplaces",
};

// A category may point at a page that already exists instead of minting a module
// page of its own. Digital Signature does: /tools/dsc-class-guide ranks 7.8 and a
// new thin module page would compete with it for the same queries. Categories with
// hubHref are therefore kept out of the sitemap and out of generateStaticParams.
export const categoryHref = (c) => c.hubHref || `/services/${MODULE_SLUGS[c.title]}`;
