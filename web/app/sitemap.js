import { HUB_CATEGORIES } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { SERVICE_PAGES } from "@/data/servicePages";
import { POSTS } from "@/data/posts";
import { getOpenings } from "@/lib/careers";

const SITE = "https://incomenfiling.com";

import { PRICE_GROUPS } from "@/components/pricing/PriceGroupPage";
import { PRICE_LIST } from "@/data/pricing";
import { PRICE_DETAILS } from "@/data/pricingDetails";

import { priceSlug } from "@/lib/slug";
// Every priced service that has its own inclusions-and-terms page.
function servicePriceUrls(now) {
  const out = [];
  for (const [key, g] of Object.entries(PRICE_GROUPS)) {
    for (const s of PRICE_LIST.filter((x) => (x.group || "GST") === g.group)) {
      if (PRICE_DETAILS[s.name]) out.push({ url: `${SITE}/pricing/${key}/${priceSlug(s.name)}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
    }
  }
  return out;
}

// Path -> date (YYYY-MM-DD) of the page's last real content change. Overrides every
// other date in this file. Example: "/services/gst-registration": "2027-01-04".
const CHANGED = {
  "/services/fast-ds-foreign-asset-disclosure": "2027-01-01",
  "/services/foreign-income-rsu-filing": "2027-01-01",
  "/services/nri-income-tax-filing": "2027-01-01",
  "/tools/due-date-calendar": "2027-01-01",
  "/pricing/professional-tax/professional-tax-registration-ptrc-ptec": "2026-12-25",
  "/contact": "2026-12-21",
  "/kolkata": "2026-12-23",
  "/about": "2026-12-25",
  "/faq": "2026-12-25",
  "/privacy": "2026-12-25",
  "/terms": "2026-12-25",
  "/case-studies": "2026-12-18",
  "/who-we-serve": "2026-12-21",
  "/bangalore": "2026-12-23",
  "/ahmedabad": "2026-12-23",
  "/bhagalpur": "2026-12-23",
  "/mumbai": "2026-12-23",
  "/hyderabad": "2026-12-23",
  "/gst-registration-telangana": "2026-12-23",
  "/services/itr-filing": "2027-01-01",
  "/services/income-tax": "2027-01-01",
  "/services/advance-authorisation": "2026-12-24",
  "/services/epcg-scheme": "2026-12-24",
  "/services/professional-tax": "2026-12-24",
  "/services/section-8-company-registration": "2026-12-24",
  "/services/charge-registration": "2026-12-24",
  "/services/esi-registration": "2026-12-24",
  "/services/pf-registration": "2026-12-24",
  "/services/company-registration-in-india-for-foreigners": "2026-12-24",
  "/services/gst-compliance": "2026-12-22",
  "/services/incorporation-registrations": "2026-12-16",
  "/services/corporate-compliance": "2026-12-16",
  "/services/accounting-bookkeeping": "2026-12-16",
  "/services/licenses-registrations": "2026-12-16",
  "/services/advisory-notices": "2026-12-16",
  "/services/foreign-trade-dgft": "2026-12-16",
  "/services/trademark-certifications": "2026-12-16",
  "/services/ecommerce-marketplaces": "2026-12-16",
};

export default async function sitemap() {
  const jobs = (await getOpenings()).map((o) => ({ url: `${SITE}/careers/${o.slug}`, lastModified: new Date("2026-12-03"), changeFrequency: "weekly", priority: 0.5 }));
  // BASELINE date for static pages. FROZEN on 13 Dec 2026: do NOT bump it. One date
  // on 130 URLs tells Google nothing changed in particular, and Google ignores
  // lastmod it cannot trust. When ONE page's content really changes for a reader,
  // add its path to CHANGED below (or set `updated` on its entry in
  // data/servicePages.js). A new page gets its launch date the same way.
  const now = new Date("2026-12-13");
  const modules = HUB_CATEGORIES.filter((m) => MODULE_SLUGS[m.title]).map((m) => ({ url: `${SITE}/services/${MODULE_SLUGS[m.title]}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 }));
  const services = SERVICE_PAGES.map((s) => ({ url: `${SITE}/services/${s.slug}`, lastModified: s.updated ? new Date(s.updated) : now, changeFrequency: "monthly", priority: 0.7 }));
  const blog = POSTS.length ? [{ url: `${SITE}/blog`, lastModified: new Date(POSTS.map((p) => p.updated || p.date).sort().at(-1)), changeFrequency: "weekly", priority: 0.7 }, ...POSTS.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(p.updated || p.date), changeFrequency: "monthly", priority: 0.6 }))] : [];
  const all = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/services/itr-filing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/reviews`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/who-we-serve`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/gst`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/dsc`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/pricing/accounting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/income-tax`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/professional-tax`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/udyam`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pricing/roc`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...servicePriceUrls(now),
    { url: `${SITE}/kolkata`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/tax-consultant-kolkata`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/ahmedabad`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/bangalore`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/bhagalpur`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/mumbai`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/hyderabad`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/gst-registration-tripura`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/gst-registration-telangana`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/about`, lastModified: new Date("2026-11-18"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/privacy`, lastModified: new Date("2026-12-22"), changeFrequency: "yearly", priority: 0.2 },
    // These lastModified dates are typed by hand, so they rot silently. Bump one
    // ONLY when the page's content changes for a reader - a new price, new copy, a
    // new section. Do NOT bump for a schema, heading or tap-target sweep: telling
    // Google that sixteen pages changed on one day buries the one that really did.
    // On 6 Dec 2026 fifteen of these were behind git; only the DSC guide and
    // /ecommerce-sellers had real content changes, and only those two were moved.
    { url: `${SITE}/tools`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/tools/gst-late-fee-calculator`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/tools/tds-rate-chart`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/tools/dsc-class-guide`, lastModified: new Date("2026-12-06"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/tools/due-date-calendar`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/tools/document-checklists`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/ecommerce-sellers`, lastModified: new Date("2026-12-06"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/partners`, lastModified: new Date("2026-11-20"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/careers`, lastModified: new Date("2026-11-20"), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/terms`, lastModified: new Date("2026-12-21"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/refund-policy`, lastModified: new Date("2026-12-21"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/disclaimer`, lastModified: new Date("2026-11-20"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/cookies`, lastModified: new Date("2026-11-20"), changeFrequency: "yearly", priority: 0.2 },
    ...modules,
    ...services,
    ...blog,
  ];
  return all.map((e) => {
    const changed = CHANGED[e.url.slice(SITE.length) || "/"];
    return changed ? { ...e, lastModified: new Date(changed) } : e;
  });
}
