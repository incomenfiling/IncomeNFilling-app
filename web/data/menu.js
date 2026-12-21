// The header Services menu: FOUR divisions (owner brief, 21 Dec 2026). Before this the
// menu showed 8 groups while /services showed 11 categories, so a visitor saw two
// different service lists. A division is a grouping layer only: every link below is an
// existing page and no URL changed. The division names and ids are the SAME ones
// /services filters on (GROUPS and GROUP_ID in data/categories.js); change them there.
//
// Each sub-group label is a category from data/categories.js and links to that
// category's hub page. No service is listed under two divisions.
// DSC mints no hub page: /tools/dsc-class-guide is the page that ranks (6 Dec 2026).
export const SERVICE_MENU = [
  { title: "Taxation & GST", id: "taxation-gst", subs: [
    { label: "Income Tax", href: "/services/income-tax", items: [
      ["ITR Filing", "/services/itr-filing"],
      ["Belated and Revised ITR", "/services/belated-revised-itr-filing"],
      ["Foreign Income and RSU", "/services/foreign-income-rsu-filing"],
      ["TDS Return Filing", "/services/tds-return-filing"],
    ] },
    { label: "GST", href: "/services/gst-compliance", items: [
      ["GST Registration", "/services/gst-registration"],
      ["GST Return Filing", "/services/gst-return-filing"],
      ["Late GST Returns", "/services/late-gst-return-filing"],
    ] },
    { label: "Notices & Advisory", href: "/services/advisory-notices", items: [
      ["Income Tax Notice", "/services/income-tax-notice-handling"],
      ["GST Notice Reply", "/services/gst-notice-reply"],
    ] },
  ] },
  { title: "Accounting & Payroll", id: "accounting-payroll", subs: [
    { label: "Accounting", href: "/services/accounting-bookkeeping", items: [
      ["Monthly Accounting in Tally", "/services/monthly-bookkeeping"],
      ["Financial Statements", "/services/financial-statement-preparation"],
      ["Bank Reconciliation", "/services/bank-reconciliation"],
      ["MIS Reports", "/services/mis-reports"],
      ["Payroll Processing", "/services/payroll-processing"],
      ["Virtual CFO", "/services/virtual-cfo"],
    ] },
  ] },
  { title: "Corporate & Business Compliance", id: "corporate-compliance", subs: [
    { label: "Company Registration", href: "/services/incorporation-registrations", items: [
      ["Private Limited Company", "/services/private-limited-company-registration"],
      ["LLP Registration", "/services/llp-registration"],
      ["One Person Company", "/services/one-person-company-registration"],
    ] },
    { label: "Company Annual Filings", href: "/services/corporate-compliance", items: [
      ["Annual ROC Filing", "/services/annual-roc-filing"],
      ["DIR-3 KYC", "/services/dir-3-kyc"],
      ["Director Appointment", "/services/director-appointment"],
    ] },
  ] },
  { title: "Business Registrations & Licences", id: "registrations-licences", subs: [
    { label: "Licences & Registrations", href: "/services/licenses-registrations", items: [
      ["Digital Signature (DSC)", "/tools/dsc-class-guide"],
      ["MSME / Udyam", "/services/msme-udyam-registration"],
      ["FSSAI Licence", "/services/fssai-license"],
      ["Professional Tax", "/services/professional-tax"],
      ["PF Registration", "/services/pf-registration"],
    ] },
    { label: "Foreign Trade & DGFT", href: "/services/foreign-trade-dgft", items: [
      ["Import Export Code", "/services/import-export-code"],
    ] },
    { label: "E-commerce & Marketplaces", href: "/services/ecommerce-marketplaces", items: [
      ["GeM Seller Registration", "/services/gem-seller-registration"],
    ] },
    { label: "Trademark & Certifications", href: "/services/trademark-certifications", items: [
      ["Trademark Registration", "/services/trademark-registration"],
    ] },
  ] },
];
// Footer "Popular services": the same seven links it carried before the menu was regrouped.
export const POPULAR_SERVICES = [
  ["GST Registration", "/services/gst-registration"],
  ["ITR Filing", "/services/itr-filing"],
  ["Private Limited Company", "/services/private-limited-company-registration"],
  ["Annual ROC Filing", "/services/annual-roc-filing"],
  ["Monthly Accounting in Tally", "/services/monthly-bookkeeping"],
  ["MSME / Udyam", "/services/msme-udyam-registration"],
  ["Income Tax Notice", "/services/income-tax-notice-handling"],
];
