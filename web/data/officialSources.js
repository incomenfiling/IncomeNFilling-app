// Official government portals behind each service page, shown as an
// "Official sources" block so a reader (and Google / AI answers) can check
// the rules at the source. Only portal home pages are listed: they are
// stable and make no claim about a specific rule. Add a slug here when a
// service page is added; a slug with no entry simply shows no block.

const GST = [["GST portal", "https://www.gst.gov.in/"], ["CBIC (Central Board of Indirect Taxes and Customs)", "https://www.cbic.gov.in/"]];
const IT = [["Income Tax e-filing portal", "https://www.incometax.gov.in/"]];
const TDS = [...IT, ["TRACES (TDS reconciliation)", "https://www.tdscpc.gov.in/"]];
const MCA = [["Ministry of Corporate Affairs (MCA)", "https://www.mca.gov.in/"]];
const DGFT = [["Directorate General of Foreign Trade (DGFT)", "https://www.dgft.gov.in/"]];
const TM = [["Intellectual Property India (Trade Marks Registry)", "https://ipindia.gov.in/"]];
const STARTUP = [["Startup India (DPIIT)", "https://www.startupindia.gov.in/"], ...MCA];

const MAP = {
  "gst-registration": GST, "gst-return-filing": GST, "gst-notice-reply": GST, "gst-nil-return-filing": GST,
  "late-gst-return-filing": GST, "gst-appeal": GST, "input-tax-credit-claim": GST, "ecommerce-seller-gst": GST,
  "tds-return-filing": TDS, "tcs-return-filing": TDS,
  "income-tax-notice-handling": IT, "belated-revised-itr-filing": IT, "capital-gains-advisory": IT,
  "foreign-income-rsu-filing": IT, "fast-ds-foreign-asset-disclosure": IT, "advance-tax": IT,
  "form-145-146-foreign-remittance": IT, "tax-assessment-support": IT, "tax-planning": IT,
  "nri-income-tax-filing": IT, "nri-income-tax-filing-usa": IT,
  "private-limited-company-registration": MCA, "llp-registration": MCA, "annual-roc-filing": MCA,
  "one-person-company-registration": MCA, "nidhi-company-registration": MCA, "section-8-company-registration": MCA,
  "producer-company-registration": MCA, "director-din": MCA, "director-appointment": MCA, "director-resignation": MCA,
  "dir-3-kyc": MCA, "adt-1-filing": MCA, "share-transfer": MCA, "registered-office-change": MCA,
  "charge-registration": MCA, "board-resolutions": MCA,
  "company-registration-in-india-for-foreigners": [...MCA, ["Reserve Bank of India (FDI reporting)", "https://www.rbi.org.in/"]],
  "msme-udyam-registration": [["Udyam Registration portal", "https://udyamregistration.gov.in/"]],
  "import-export-code": DGFT, "advance-authorisation": DGFT, "epcg-scheme": DGFT,
  "fssai-license": [["FSSAI FoSCoS portal", "https://foscos.fssai.gov.in/"]],
  "gem-seller-registration": [["Government e-Marketplace (GeM)", "https://gem.gov.in/"]],
  "startup-india-registration": STARTUP, "dpiit-recognition": STARTUP,
  "pf-registration": [["EPFO (Employees' Provident Fund Organisation)", "https://www.epfindia.gov.in/"]],
  "esi-registration": [["ESIC (Employees' State Insurance Corporation)", "https://www.esic.gov.in/"]],
  "payroll-processing": [["EPFO", "https://www.epfindia.gov.in/"], ["ESIC", "https://www.esic.gov.in/"]],
  "trademark-registration": TM, "trademark-objection-reply": TM, "trademark-renewal": TM,
  "trade-licence-kolkata": [["Kolkata Municipal Corporation", "https://www.kmcgov.in/"]],
  "professional-tax": [["West Bengal Profession Tax portal (Directorate of Commercial Taxes)", "https://professiontax.wb.gov.in/"]],
};

export function officialSourcesFor(slug) {
  return (MAP[slug] || []).map(([name, href]) => ({ name, href }));
}
