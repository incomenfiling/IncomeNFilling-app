// Document checklists shown on /tools/document-checklists and printed to PDF by scripts/make-checklists.py.
// Keep each list in step with the matching service page. Run the script again after any change here.
export const CHECKLISTS = [
  {
    slug: "gst-registration-documents",
    title: "GST registration: documents checklist",
    service: ["GST registration", "/services/gst-registration"],
    items: [
      "PAN and Aadhaar of the proprietor, partners or directors",
      "Photograph of each proprietor, partner or director",
      "Proof of the business address: rent agreement and the owner's electricity bill, or ownership proof",
      "Bank account proof: statement or cancelled cheque",
      "For partnerships, LLPs and companies: the deed or incorporation papers, and a letter authorising the signatory",
      "An active mobile number linked to Aadhaar, for the OTP",
    ],
  },
  {
    slug: "itr-filing-documents",
    title: "Income tax return (ITR): documents checklist",
    service: ["ITR filing", "/services/itr-filing"],
    items: [
      "PAN, Aadhaar and bank account details",
      "Form 16, if you are salaried",
      "Form 26AS and AIS for the year",
      "Interest certificates from your banks",
      "Capital gains statements from your broker or mutual funds",
      "Rent receipts, or the home loan interest certificate",
      "Challans for any advance tax or self-assessment tax already paid",
    ],
  },
  {
    slug: "company-llp-registration-documents",
    title: "Company or LLP registration: documents checklist",
    service: ["Company registration", "/services/private-limited-company-registration"],
    items: [
      "PAN and Aadhaar of every director or partner",
      "Passport-size photograph of each",
      "Proof of the registered office: utility bill or rent agreement",
      "NOC from the property owner, if the office is rented",
      "Two or three name choices for the business",
      "One line on what the business will do",
    ],
  },
];
export const CHECKLIST_NOTE = "The exact list depends on your case. We confirm it before we start.";
