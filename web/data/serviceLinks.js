// One lookup for every service name shown in the directory: its own page (if any), its published price (if any)
// and a quote link. Used by the Services hub, the category pages and Ira, so names never appear without a way forward.
import { SERVICE_PAGE_SLUGS } from "@/data/servicePageIndex";
import { PRICE_LIST } from "@/data/pricing";

const GROUP_PATH = { GST: "gst", "Income Tax": "income-tax", DSC: "dsc", Incorporation: "incorporation", ROC: "roc", Accounting: "accounting", "Professional Tax": "professional-tax", "Udyam (MSME)": "udyam" };

// Rule: a directory row that opens the pricing page uses the SAME name as its PRICE_LIST row, so what the visitor
// clicks is what the visitor sees. Only rows with their own service page (or the ITR rows) may differ; list those here.
const PRICE_FOR = {
  "ITR-1 (Salaried)": "ITR-1 Salaried",
  "ITR-2 (Capital Gains)": "ITR-2 Capital Gains and Investors",
  "ITR-3 (Business)": "ITR-3 Business and Traders",
  "ITR-4 (Presumptive)": "ITR-4 Presumptive Income",
  "ITR-5 (Firms and LLPs)": "ITR-5 Firms and LLPs",
  "Private Limited Company": "Private Limited Company Registration",
  "Annual Return (MGT-7)": "Private Limited ROC Annual Compliance",
  "Monthly Bookkeeping": "Accounting and Cash-Flow Desk",
  "MSME / Udyam": "Udyam (MSME) Registration",
  "Professional Tax": "Professional Tax Registration (PTRC / PTEC)",
  // The hub says "GSTR-9 Annual Return"; the price row is "GST Annual Return (GSTR-9 and
  // GSTR-9C)". Without this line a published price was unreachable from the directory.
  "GSTR-9 Annual Return": "GST Annual Return (GSTR-9 and GSTR-9C)",
};
// Service page slug -> PRICE_LIST name, for pages whose directory name differs.
const PRICE_FOR_SLUG = {
  "gst-return-filing": "GST Return Filing (GSTR-1 and 3B)",
  "annual-roc-filing": "Private Limited ROC Annual Compliance",
  // A belated or revised return is priced exactly like a normal one - the same
  // ITR-1 to ITR-5 plans (owner, 6 Dec 2026). ITR-1 is the cheapest, so this
  // shows "From Rs 799 + GST"; PRICE_DETAILS has no ITR entry, so the link lands
  // on /pricing/income-tax where all five forms are, not on one of them.
  "belated-revised-itr-filing": "ITR-1 Salaried",
  // Notice and scrutiny are starting prices (owner, 7 Dec 2026). The service page
  // is where people land from Google, so it must show the "from" figure rather
  // than sending them to the price page to find out there is one.
  "income-tax-notice-handling": "Income Tax Notice Reply",
  "gst-nil-return-filing": "GST NIL Return Filing",
};

import { priceSlug as slug } from "@/lib/slug";
import { PRICE_DETAILS } from "@/data/pricingDetails";
const PRICE_BY_NAME = Object.fromEntries(PRICE_LIST.map((p) => [p.name, p]));
const LISTED_BY_SLUG = Object.fromEntries(Object.entries(SERVICE_PAGE_SLUGS).map(([listed, slug]) => [slug, listed]));

function priceInfo(priceName) {
  const p = PRICE_BY_NAME[priceName];
  if (!p) return null;
  const nums = p.rows.map((r) => Number(String(r[1]).replace(/[^0-9]/g, ""))).filter((n) => n > 0);
  if (!nums.length) return null;
  // Incorporation rows include optional add-ons (digital signatures), so the first row is the service fee there.
  const min = p.group === "Incorporation" ? nums[0] : Math.min(...nums);
  return {
    name: p.name,
    min,
    final: !!p.final,
    // fromNote carries the "final fee confirmed after a consultation" line for
    // services priced from a starting figure. It must travel WITH the price to
    // the service page, which is where people land from Google: a bare
    // "From Rs 1,249" there reads as the price of any notice reply.
    note: p.fromNote || null,
    from: `From ₹${min.toLocaleString("en-IN")}${p.final ? "" : " + GST"}`,
    // Prefer the static one-service page where it exists. The group URL with a hash
    // paints the whole group, jumps to the anchor, hides every other card from a
    // client effect and then scrolls back to the top: four visible steps for one tap.
    href: PRICE_DETAILS[p.name]
      ? `/pricing/${GROUP_PATH[p.group || "GST"]}/${slug(p.name)}`
      : `/pricing/${GROUP_PATH[p.group || "GST"]}#${slug(p.name)}`,
  };
}

// A few services have no /services/ page but DO have a better page elsewhere - a
// tool or guide that outranks the price page and now carries the price too. The
// directory, the module pages and Ira should all send people there, not to the
// price page. DSC: /tools/dsc-class-guide ranks 7.8, /pricing/dsc ranks 37.6.
const BEST_PAGE = {
  "Digital Signature Certificate (DSC)": "/tools/dsc-class-guide",
};

// { name, href?: own page, price?: { from, href }, quoteHref }
export function serviceLink(name) {
  const pageSlug = SERVICE_PAGE_SLUGS[name];
  const href = pageSlug ? `/services/${pageSlug}` : BEST_PAGE[name] || (/^ITR-/.test(name) ? "/services/itr-filing" : undefined);
  const price = priceInfo(PRICE_FOR[name] || name);
  return { name, href, price, quoteHref: `/contact?service=${encodeURIComponent(name)}#contact-form`, to: href || (price && price.href) || `/contact?service=${encodeURIComponent(name)}` };
}

export function priceForSlug(s) {
  // PRICE_FOR only holds the names that DIFFER from their PRICE_LIST row. Where the
  // directory name and the price row are spelled the same - "GST Registration" is the
  // obvious one - there is no PRICE_FOR entry, and this used to return null, so the
  // page showed no price and no link to its price page at all. Fall back to the listed
  // name itself. A name with no matching row still returns null, so nothing is invented.
  const listed = LISTED_BY_SLUG[s];
  return priceInfo(PRICE_FOR_SLUG[s] || PRICE_FOR[listed] || listed);
}
