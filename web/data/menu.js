// Services shown by name in the header drop-down and the footer. Keep to pages that exist.
//
// The group titles are the SAME eight names used by the home page explorer, the
// /services directory and the /pricing hub (owner decision, 7 Dec 2026, after he asked
// why a different service list appears in each place). Before this there were five
// vocabularies: "Company Registration" on the home page was "Incorporation &
// Registrations" on /services and "Incorporation" on /pricing, and the menu folded
// registration, ROC and DSC into one row called "Company". If a group name changes
// here it must change in data/categories.js, data/serviceSlugs.js (keys only - the
// slug VALUES are indexed URLs and must not move), data/servicePages.js `module`,
// components/chat/intentEngine.js and app/contact/page.js in the same commit.
//
// No service is listed under two groups: notices sit in Notices & Advisory, not also
// under GST and Income Tax, so the menu cannot contradict itself.
export const SERVICE_MENU = [
  { title: "GST", all: ["All GST services", "/services/gst-compliance"], items: [
    ["GST Registration", "/services/gst-registration"],
    ["GST Return Filing", "/services/gst-return-filing"],
    ["Late GST Returns", "/services/late-gst-return-filing"],
  ] },
  { title: "Income Tax", all: ["All income tax services", "/services/income-tax"], items: [
    ["ITR Filing", "/services/itr-filing"],
    ["Belated and Revised ITR", "/services/belated-revised-itr-filing"],
    ["TDS Return Filing", "/services/tds-return-filing"],
  ] },
  { title: "Company Registration", all: ["All company registrations", "/services/incorporation-registrations"], items: [
    ["Private Limited Company", "/services/private-limited-company-registration"],
    ["LLP Registration", "/services/llp-registration"],
  ] },
  { title: "Company Annual Filings", all: ["All annual filings", "/services/corporate-compliance"], items: [
    ["Annual ROC Filing", "/services/annual-roc-filing"],
  ] },
  // DSC mints no page of its own: /tools/dsc-class-guide is the page that ranks, and a
  // module page would compete with it for the same queries (owner decision, 6 Dec 2026).
  { title: "Digital Signature (DSC)", all: ["Class 3 DSC: types and prices", "/tools/dsc-class-guide"], items: [] },
  { title: "Accounting", all: ["All accounting services", "/services/accounting-bookkeeping"], items: [
    ["Monthly Accounting in Tally", "/services/monthly-bookkeeping"],
  ] },
  { title: "Licences & Registrations", all: ["All licences", "/services/licenses-registrations"], items: [
    ["MSME / Udyam", "/services/msme-udyam-registration"],
    ["FSSAI Licence", "/services/fssai-license"],
    ["Import Export Code", "/services/import-export-code"],
    ["Professional Tax", "/services/professional-tax"],
  ] },
  { title: "Notices & Advisory", all: ["All notice services", "/services/advisory-notices"], items: [
    ["Income Tax Notice", "/services/income-tax-notice-handling"],
    ["GST Notice Reply", "/services/gst-notice-reply"],
  ] },
];
// The footer used to carry every item of every menu group: 17 links in one column,
// 781px of scrolling on a phone on its own. One per group keeps the footer useful
// without turning it into a second navigation. (It was two per group when there were
// four groups; with eight groups one each keeps the same footer length.)
export const POPULAR_SERVICES = SERVICE_MENU.flatMap((g) => g.items.slice(0, 1));
