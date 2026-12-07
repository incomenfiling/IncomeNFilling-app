// Directory name -> slug of its service page. Small on purpose: browser code imports this, not the full
// servicePages.js (90 KB). app/services/[slug]/page.js checks at build time that it matches servicePages.js.
export const SERVICE_PAGE_SLUGS = {
  "GST Registration": "gst-registration",
  "GST Return Filing (GSTR-1 and 3B)": "gst-return-filing",
  "GST Notice Reply": "gst-notice-reply",
  "Private Limited Company": "private-limited-company-registration",
  "LLP Registration": "llp-registration",
  "TDS Return Filing": "tds-return-filing",
  "Income Tax Notice Handling": "income-tax-notice-handling",
  "Monthly Bookkeeping": "monthly-bookkeeping",
  "Professional Tax": "professional-tax",
  "MSME / Udyam": "msme-udyam-registration",
  "Annual Return (MGT-7)": "annual-roc-filing",
  "Import Export Code (IEC)": "import-export-code",
  "FSSAI License": "fssai-license",
  "Belated & Revised ITR": "belated-revised-itr-filing",
  "Late GST Return Filing": "late-gst-return-filing",
  "GST NIL Return Filing": "gst-nil-return-filing",
  "TCS Return": "tcs-return-filing",
  "Capital Gains Computation": "capital-gains-advisory",
  "NRI Advisory": "nri-income-tax-filing",
};
