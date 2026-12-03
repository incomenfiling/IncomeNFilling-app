// One lookup for every service name shown in the directory: its own page (if any), its published price (if any)
// and a quote link. Used by the Services hub, the category pages and Ira, so names never appear without a way forward.
import { SERVICE_PAGES } from "@/data/servicePages";
import { PRICE_LIST } from "@/data/pricing";

const GROUP_PATH = { GST: "gst", "Income Tax": "income-tax", DSC: "dsc", Incorporation: "incorporation", ROC: "roc", Accounting: "accounting", "Professional Tax": "professional-tax", "Udyam (MSME)": "udyam" };

// Directory name -> name of its row in PRICE_LIST. Add a line here when a new price is published.
const PRICE_FOR = {
  "GST Registration": "GST Registration",
  "GSTR-1 Filing": "GST Monthly Filing",
  "GSTR-3B Filing": "GST Monthly Filing",
  "GST Reconciliation": "GST Reconciliation only",
  "GST Refund": "GST Refund",
  "LUT Filing": "GST LUT Filing",
  "E-Way Bill": "E-invoice and E-way Bill Desk",
  "E-Invoicing Setup": "E-invoice and E-way Bill Desk",
  "GST Amendment": "GST Amendment and Profile Update",
  "GST Cancellation": "GST Cancellation",
  "Composition Scheme": "GST Composition Scheme",
  "ITR-1 (Salaried)": "ITR-1 Salaried",
  "ITR-2 (Capital Gains)": "ITR-2 Capital Gains and Investors",
  "ITR-3 (Business)": "ITR-3 Business and Traders",
  "ITR-4 (Presumptive)": "ITR-4 Presumptive Income",
  "Private Limited Company": "Private Limited Company Registration",
  "LLP Registration": "LLP Registration",
  "Partnership Firm": "Partnership Firm Services",
  "Digital Signature (DSC)": "Digital Signature Certificate (DSC)",
  "Annual Return (MGT-7)": "Private Limited ROC Annual Compliance",
  "Financial Statements (AOC-4)": "Private Limited ROC Annual Compliance",
  "Monthly Bookkeeping": "Accounting and Cash-Flow Desk",
  "MSME / Udyam": "Udyam (MSME) Registration",
  "Professional Tax": "Professional Tax Registration (PTRC / PTEC)",
};
// Service page slug -> PRICE_LIST name, for pages whose directory name differs.
const PRICE_FOR_SLUG = {
  "gst-return-filing": "GST Monthly Filing",
  "annual-roc-filing": "Private Limited ROC Annual Compliance",
};

const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const PRICE_BY_NAME = Object.fromEntries(PRICE_LIST.map((p) => [p.name, p]));
const PAGE_BY_LISTED = Object.fromEntries(SERVICE_PAGES.map((s) => [s.listed, s]));
const PAGE_BY_SLUG = Object.fromEntries(SERVICE_PAGES.map((s) => [s.slug, s]));

function priceInfo(priceName) {
  const p = PRICE_BY_NAME[priceName];
  if (!p) return null;
  const nums = p.rows.map((r) => Number(String(r[1]).replace(/[^0-9]/g, ""))).filter((n) => n > 0);
  if (!nums.length) return null;
  // Incorporation rows include optional add-ons (digital signatures), so the first row is the service fee there.
  const min = p.group === "Incorporation" ? nums[0] : Math.min(...nums);
  return {
    name: p.name,
    from: `From ₹${min.toLocaleString("en-IN")}${p.final ? "" : " + GST"}`,
    href: `/pricing/${GROUP_PATH[p.group || "GST"]}#${slug(p.name)}`,
  };
}

// { name, href?: own page, price?: { from, href }, quoteHref }
export function serviceLink(name) {
  const page = PAGE_BY_LISTED[name];
  const href = page ? `/services/${page.slug}` : /^ITR-/.test(name) ? "/services/itr-filing" : undefined;
  const price = priceInfo(PRICE_FOR[name]);
  return { name, href, price, quoteHref: `/contact?service=${encodeURIComponent(name)}`, to: href || (price && price.href) || `/contact?service=${encodeURIComponent(name)}` };
}

export function priceForSlug(s) {
  const page = PAGE_BY_SLUG[s];
  return priceInfo(PRICE_FOR_SLUG[s] || (page && PRICE_FOR[page.listed]));
}
