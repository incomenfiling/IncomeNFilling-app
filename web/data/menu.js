// Services shown by name in the header drop-down and the footer. Keep to pages that exist.
export const SERVICE_MENU = [
  { title: "GST", all: ["All GST services", "/services/gst-compliance"], items: [
    ["GST Registration", "/services/gst-registration"],
    ["GST Return Filing", "/services/gst-return-filing"],
    ["Late GST Returns", "/services/late-gst-return-filing"],
    ["GST Notice Reply", "/services/gst-notice-reply"],
  ] },
  { title: "Income tax", all: ["All income tax services", "/services/income-tax"], items: [
    ["ITR Filing", "/services/itr-filing"],
    ["Belated and Revised ITR", "/services/belated-revised-itr-filing"],
    ["TDS Return Filing", "/services/tds-return-filing"],
    ["Income Tax Notice", "/services/income-tax-notice-handling"],
  ] },
  { title: "Company", all: ["All company registrations", "/services/incorporation-registrations"], items: [
    ["Private Limited Company", "/services/private-limited-company-registration"],
    ["LLP Registration", "/services/llp-registration"],
    ["Annual ROC Filing", "/services/annual-roc-filing"],
    ["Digital Signature Certificate (DSC)", "/tools/dsc-class-guide"],
  ] },
  { title: "Accounts and licences", all: ["All licences", "/services/licenses-registrations"], items: [
    ["Monthly Bookkeeping", "/services/monthly-bookkeeping"],
    ["MSME / Udyam", "/services/msme-udyam-registration"],
    ["FSSAI Licence", "/services/fssai-license"],
    ["Import Export Code", "/services/import-export-code"],
    ["Professional Tax", "/services/professional-tax"],
  ] },
];
// The footer used to carry every item of every menu group: 17 links in one column,
// 781px of scrolling on a phone on its own. Two per group keeps the footer useful
// without turning it into a second navigation.
export const POPULAR_SERVICES = SERVICE_MENU.flatMap((g) => g.items.slice(0, 2));
