// One Razorpay Payment Page per service (set up 14-15 Dec 2026). Each page carries the same
// plans and the same totals (fee + 18% GST) as data/pricing.js, and the client picks the plan
// on that page. Keyed by the PRICE_LIST service name. A service not listed here keeps the old
// behaviour (enquiry first, link sent on the call).
//
// Rules: never put a webstore product link (/product/li_...) here, those change on every save.
// If a price changes, change data/pricing.js AND the Razorpay page in the same session.
const P = (slug) => `https://pages.razorpay.com/inf-${slug}`;

const BY_SERVICE = {
  "GST Return Filing (GSTR-1 and 3B)": P("gst-monthly-returns"),
  "GST Annual Return (GSTR-9 and GSTR-9C)": P("gstr9"),
  "GST NIL Return Filing": P("gst-nil-return"),
  "GST Reconciliation only": P("gst-reconciliation"),
  "Input Tax Credit Sweep": P("itc-sweep"),
  "E-commerce GST Filing": P("ecommerce-gst"),
  "GST Export Compliance": P("gst-export"),
  "GST LUT Filing": P("gst-lut"),
  "E-invoice and E-way Bill Desk": P("einvoice-ewaybill"),
  "GST Amendment and Profile Update": P("gst-amendment"),
  "GST Cancellation": P("gst-cancellation"),
  "GST Revocation": P("gst-revocation"),
  "GST Refund": P("gst-refund"),
  "GST Job Work ITC-04": P("gst-itc04"),
  "GST Composition Scheme": P("gst-composition"),
  "ITR-1 Salaried": P("itr1"),
  "ITR-2 Capital Gains and Investors": P("itr2"),
  "ITR-3 Business and Traders": P("itr3"),
  "ITR-4 Presumptive Income": P("itr4"),
  "ITR-5 Firms and LLPs": P("itr5"),
  "Private Limited ROC Annual Compliance": P("roc-pvt-ltd"),
  "LLP ROC Annual Compliance": P("roc-llp"),
  "Accounting and Cash-Flow Desk": P("accounting"),
  "Udyam (MSME) Registration": P("udyam"),
  "Professional Tax Registration (PTRC / PTEC)": P("ptax-registration"),
  "PTRC Yearly Plan: Monthly Payment and Form III": P("ptrc-yearly"),
  "PTEC Yearly Payment": P("ptax-other"),
  "Professional Tax Other Services": P("ptax-other"),
  // DSC page inf-dsc checked 20 Dec 2026: Basic Rs 1,590 and Assisted Rs 1,890, final prices, same as data/pricing.js.
  "Digital Signature Certificate (DSC)": P("dsc"),
};

// GST registration has two Razorpay pages: proprietor plans and company/firm plans.
export function payLinkFor(service, plan = "") {
  if (service === "GST Registration") return /corporate/i.test(plan) ? P("gst-reg-company") : P("gst-reg-proprietor");
  return BY_SERVICE[service] || null;
}
