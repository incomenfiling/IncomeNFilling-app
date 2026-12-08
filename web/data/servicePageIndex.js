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
  "Foreign Income & RSU": "foreign-income-rsu-filing",
  "FAST-DS Disclosure": "fast-ds-foreign-asset-disclosure",
  "Appeal Filing": "gst-appeal",
  "Trade License": "trade-licence-kolkata",
  "Shop & Establishment": "shops-establishments-registration",
  "GeM Seller Registration": "gem-seller-registration",
  // "GST Scrutiny" is a Notices & Advisory hub label that dead-ended at the contact form
  // while /services/gst-notice-reply already covered scrutiny, ASMT-10 and DRC notices.
  // An extra key is safe: the build guard only checks that each page's own `listed` maps
  // back to its own slug, so two labels may point at one page.
  "GST Scrutiny": "gst-notice-reply",
  "Advance Authorisation": "advance-authorisation",
  "EPCG Scheme": "epcg-scheme",
  "Input Tax Credit Claim": "input-tax-credit-claim",
  "Advance Tax": "advance-tax",
  "Tax Assessment Support": "tax-assessment-support",
  // "Assessment Representation" is the same engagement as Tax Assessment Support. Writing a
  // second page would be duplicate thin content competing with its own twin, so the label
  // points at the page that already covers it.
  "Assessment Representation": "tax-assessment-support",
  "Tax Planning": "tax-planning",
  "Compliance Advisory": "compliance-advisory",
  "Bank Reconciliation": "bank-reconciliation",
  "Accounts Payable / Receivable": "accounts-payable-receivable",
  "Financial Statement Prep": "financial-statement-preparation",
  "MIS Reports": "mis-reports",
  "Payroll Processing": "payroll-processing",
  "Year-end Review Support": "year-end-review-support",
  "Inventory Accounting": "inventory-accounting",
  "Virtual CFO": "virtual-cfo",
  "Form 145 / 146 (was 15CA / 15CB)": "form-145-146-foreign-remittance",
};
