// Branch-office pages and state-rule pages. Rendered by components/landing/PlacePage.jsx.
//
// RULE (owner, 6 Dec 2026 and 13 Dec 2026): never copy one place page into another with the
// name swapped. A place earns a page only when (a) staff sit there and its Google profile is
// verified, or (b) the law itself differs there. Every fact below was checked against the
// official source listed on the page on 13 Dec 2026; re-check before editing and bump `checked`.
// No slabs or amounts for other states' professional tax until each is verified on its own.

const CENTRAL_LINKS = [
  ["Income tax return (ITR) filing: plans and prices", "/services/itr-filing"],
  ["GST registration", "/services/gst-registration"],
  ["GST return filing", "/services/gst-return-filing"],
  ["TDS return filing", "/services/tds-return-filing"],
  ["Monthly bookkeeping in Tally", "/services/monthly-bookkeeping"],
  ["Annual ROC filing for companies and LLPs", "/services/annual-roc-filing"],
  ["All published prices", "/pricing"],
];

export const PLACES = {
  ahmedabad: {
    path: "/ahmedabad",
    crumb: "Ahmedabad",
    metaTitle: "Tax, GST and Compliance Services in Ahmedabad | Income N Filing",
    description: "Income N Filing's Ahmedabad office at Ghatlodia: income tax, GST, company filings and bookkeeping for Gujarat, with the local professional tax and ROC rules.",
    eyebrow: "Ghatlodia, Ahmedabad · Gujarat",
    h1: "Tax, GST and compliance services in Ahmedabad",
    waText: "tax and compliance work in Ahmedabad",
    checked: "13 December 2026",
    intro: [
      "Income N Filing has a branch office at Ghatlodia, Ahmedabad. We take up income tax returns, GST registration and returns, company and LLP filings, TDS and bookkeeping for businesses and individuals in Ahmedabad, Gandhinagar and the rest of Gujarat.",
      "The fee is fixed in writing before we start, government charges are shown separately, and every file is prepared by one person and checked by another.",
    ],
    sections: [
      {
        h: "What is different in Ahmedabad and Gujarat",
        paras: [
          "Most tax work is central law and runs the same way in every state. Three things are local, and they are where a business that has moved to Ahmedabad, or opened a branch here, usually slips.",
        ],
        items: [
          "Professional tax is paid to the city, not to the state tax office. Gujarat levies it under the Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976, and inside city limits the Amdavad Municipal Corporation is the authority that collects it. A business needs an enrolment certificate for itself, and a registration certificate as well if it deducts the tax from employees' salaries.",
          "Shops and offices come under the Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019. Whether you register or only file an intimation depends on how many workers you employ. The Act was amended with effect from 16 December 2025, so we check the current limit before filing instead of relying on an older guide.",
          "A company or LLP with its registered office in Gujarat comes under the Registrar of Companies, Ahmedabad. That is the office your incorporation papers and annual filings are addressed to.",
        ],
      },
      {
        h: "Work we take up from Ahmedabad",
        paras: ["These services follow central law, so the detail, documents and prices are on one page each:"],
        links: CENTRAL_LINKS,
      },
      {
        h: "Areas we work with",
        paras: [
          "Clients come to us from across Ahmedabad and from Gandhinagar. Most of the work is done by phone, WhatsApp and shared folders, so a business elsewhere in Gujarat does not need to travel to the office.",
        ],
      },
    ],
    office: { city: "Ahmedabad", state: "Gujarat", pin: "380061", street: "6, Shri Nath Nagar Society, Near Karmachari Char Rasta, Karmachari Nagar, Near Panchdev Mahadev Mandir, Ghatlodia", maps: "https://maps.google.com/maps?cid=7106912742210531539" },
    faqTitle: "Questions about our Ahmedabad office",
    faqs: [
      { q: "Where is the Income N Filing office in Ahmedabad?", a: "At 6, Shri Nath Nagar Society, Near Karmachari Char Rasta, Karmachari Nagar, Near Panchdev Mahadev Mandir, Ghatlodia, Ahmedabad, Gujarat 380061. Please call or message before you visit." },
      { q: "Who collects professional tax in Ahmedabad?", a: "Inside city limits the Amdavad Municipal Corporation collects it, under the Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976. It is not paid to the state GST office." },
      { q: "Which Registrar of Companies covers a company in Ahmedabad?", a: "The Registrar of Companies, Ahmedabad, which covers the whole of Gujarat." },
      { q: "Do I have to come to the office?", a: "No. Most clients send documents by WhatsApp, email or a shared folder. You are welcome to visit if you prefer to meet." },
      { q: "How is the fee decided?", a: "The fee is fixed in writing before we start, and government charges are shown separately. Prices for standard services are published on our pricing pages." },
      { q: "Is the head office in Ahmedabad?", a: "No. The head office is at New Ballygunge Palace, Kolkata. Ahmedabad is a branch office, and the firm has worked since 2017." },
    ],
    sources: [
      ["Amdavad Municipal Corporation: profession tax department", "https://ahmedabadcity.gov.in/StaticPage/professional_tax"],
      ["Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976 (India Code)", "https://www.indiacode.nic.in/bitstream/123456789/4450/1/the_gujarat_state_tax_on_professionstrades_callings_and_emp_act_1976.pdf"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
    ],
  },

  bangalore: {
    path: "/bangalore",
    crumb: "Bangalore",
    metaTitle: "Tax Consultant in Bangalore: ITR, GST and Accounting | Income N Filing",
    description: "Income N Filing's Bangalore office at Bhoganahalli Road: ITR, RSU and ESOP returns, GST, startup filings and Tally accounting, with Karnataka's own rules.",
    eyebrow: "Bhoganahalli Road, Bengaluru · Karnataka",
    h1: "Tax consultant in Bangalore",
    waText: "tax and compliance work in Bangalore",
    checked: "16 December 2026",
    intro: [
      "Income N Filing has a branch office at J402A, Rohan Iksha, on Bhoganahalli Road in Bengaluru. We take up income tax returns, GST registration and returns, company and LLP filings, TDS, payroll and accounting in Tally for salaried people, startups and businesses in Bangalore.",
      "The fee is fixed in writing before we start, government charges are shown separately, and every file is prepared by one person and checked by another.",
    ],
    sections: [
      {
        h: "What we see most often in Bangalore",
        paras: ["Bangalore's work looks different from our other offices, because so many clients work in technology or run young companies:"],
        items: [
          "Salaried employees of foreign-owned companies who hold RSUs or ESOPs. Shares listed abroad are a foreign asset: they go in Schedule FA of the return even if they were never sold, foreign tax credit needs its own form, and ITR-1 cannot be used at all once you hold a foreign asset.",
          "People who changed jobs during the year, so two Form 16s and the old and new regime choice have to be reconciled before filing.",
          "Founders setting up a private limited company or LLP, then keeping up the yearly filings and, where it applies, Startup India (DPIIT) recognition.",
          "Small companies that need GST returns, TDS, payroll and books handled together, so that the numbers in each filing agree.",
        ],
      },
      {
        h: "What is different in Bangalore and Karnataka",
        paras: ["Income tax, GST and company law are central. These points are specific to Karnataka:"],
        items: [
          "Professional tax: an employee whose salary or wage is ₹25,000 a month or more pays ₹200 a month and ₹300 in February, which is ₹2,500 for the year. Below ₹25,000 a month there is no professional tax. These rates apply from 1 April 2025 under the Karnataka Tax on Profession, Trades, Callings and Employments (Amendment) Act, 2025, and the employer deducts and pays it.",
          "Shops and offices, including small offices, come under the Karnataka Shops and Commercial Establishments Act, 1961, which the state Labour Department administers. Registration is done online, and we confirm the current requirement for your premises before filing.",
          "GST registration follows the general limits in Karnataka: ₹40 lakh a year for a business that only sells goods within the state, and ₹20 lakh for services. Some businesses must register whatever their turnover.",
          "A company or LLP with its registered office in Karnataka comes under the Registrar of Companies, Bangalore.",
        ],
      },
      {
        h: "Work we take up from Bangalore",
        paras: ["The detail, documents and prices for each service are on its own page:"],
        links: [
          ["Income tax return (ITR) filing: plans and prices", "/services/itr-filing"],
          ["Foreign income, RSU and ESOP returns", "/services/foreign-income-rsu-filing"],
          ["GST registration", "/services/gst-registration"],
          ["GST return filing", "/services/gst-return-filing"],
          ["Private limited company registration", "/services/private-limited-company-registration"],
          ["LLP registration", "/services/llp-registration"],
          ["Startup India (DPIIT) recognition", "/services/startup-india-registration"],
          ["Payroll processing", "/services/payroll-processing"],
          ["Monthly bookkeeping in Tally", "/services/monthly-bookkeeping"],
          ["All published prices", "/pricing"],
        ],
      },
      {
        h: "Areas we work with in Bangalore",
        paras: [
          "Clients come to us from Bhoganhalli, Bellandur, Marathahalli, Varthur, Kundalahalli, Brookefield, Whitefield, Mahadevapura, Kasavanahalli, Haralur, Carmelaram, Sarjapura, HSR Layout, Koramangala, BTM Layout, Jayanagar, Indiranagar, Domlur and Electronic City, and from across the rest of the city. Most work is done by phone, WhatsApp and shared folders, so nobody has to cross Bangalore traffic for a routine return.",
        ],
      },
    ],
    office: { city: "Bengaluru", state: "Karnataka", pin: "560103", street: "J402A, Rohan Iksha, Bhoganahalli Road, Bhoganhalli", maps: "https://www.google.com/maps/search/?api=1&query=Income+N+Filing+J402A+Rohan+Iksha+Bhoganahalli+Road+Bengaluru+560103" },
    faqTitle: "Questions about our Bangalore office",
    faqs: [
      { q: "Where is the Income N Filing office in Bangalore?", a: "At J402A, Rohan Iksha, Bhoganahalli Road, Bhoganhalli, Bengaluru, Karnataka 560103. Please call or message before you visit." },
      { q: "How much professional tax is deducted from a salary in Karnataka?", a: "If your salary is ₹25,000 a month or more, ₹200 a month and ₹300 in February, ₹2,500 for the year. Below ₹25,000 a month there is none. These rates apply from 1 April 2025." },
      { q: "I hold RSUs from my employer's foreign parent. Can I file ITR-1?", a: "No. Holding a foreign asset, including shares listed abroad, rules out ITR-1. The shares go in Schedule FA even if you have not sold them, and any foreign tax credit needs its own form." },
      { q: "Which Registrar of Companies covers a company in Bangalore?", a: "The Registrar of Companies, Bangalore, which covers the whole of Karnataka." },
      { q: "Do I have to come to the office?", a: "No. Most clients send documents by WhatsApp, email or a shared folder. You are welcome to visit if you prefer to meet." },
      { q: "How is the fee decided?", a: "The fee is fixed in writing before we start, and government charges are shown separately. Prices for standard services are published on our pricing pages." },
    ],
    sources: [
      ["Karnataka Professional Tax portal, Commercial Taxes Department", "https://pt.kar.nic.in/"],
      ["Labour Department, Government of Karnataka", "https://labour.karnataka.gov.in/"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
      ["GST Council: Notification No. 10/2019-Central Tax (registration limit for goods)", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
    ],
  },

  bhagalpur: {
    path: "/bhagalpur",
    crumb: "Bhagalpur",
    metaTitle: "Tax, GST and Compliance Services in Bhagalpur | Income N Filing",
    description: "Income N Filing's Bhagalpur office near the Head Post Office: income tax, GST and bookkeeping for Bhagalpur and nearby towns, with Bihar's own rules.",
    eyebrow: "Near Head Post Office, Bhagalpur · Bihar",
    h1: "Tax, GST and compliance services in Bhagalpur",
    waText: "tax and compliance work in Bhagalpur",
    checked: "13 December 2026",
    intro: [
      "Income N Filing has a branch office in Bhagalpur, opposite Dr R N Jha Clinic and near the Head Post Office. Traders, shop owners, professionals and salaried people in Bhagalpur use it for income tax returns, GST registration and returns, TDS and bookkeeping.",
      "The fee is fixed in writing before we start, government charges are shown separately, and every file is prepared by one person and checked by another.",
    ],
    sections: [
      {
        h: "What a business in Bhagalpur should know about Bihar's rules",
        paras: ["Income tax, GST and TDS are central laws. These points are specific to Bihar:"],
        items: [
          "GST registration follows the general limits here. Bihar is not one of the states with a lower limit, so a business that only sells goods within the state registers once turnover crosses ₹40 lakh in a year, and a service provider at ₹20 lakh. Some businesses must register whatever their turnover; those cases are on our GST registration page.",
          "Bihar has its own professional tax, under the Bihar Tax on Professions, Trades, Callings and Employments Act, 2011. It is an annual amount set by the schedule to that Act and is administered by the state's Commercial Taxes Department, not by the municipal corporation.",
          "A company or LLP with its registered office anywhere in Bihar comes under the Registrar of Companies at Patna.",
        ],
      },
      {
        h: "Work we take up from Bhagalpur",
        paras: ["The detail, documents and prices for each service are on its own page:"],
        links: CENTRAL_LINKS,
      },
      {
        h: "Towns we work with around Bhagalpur",
        paras: [
          "Besides Bhagalpur town, clients come from Nathnagar, Tilkamanjhi, Mayaganj, Sabour, Sultanganj, Kahalgaon and Naugachia. Documents can be sent by WhatsApp, email or a shared folder, so nobody has to travel for a routine return.",
        ],
      },
    ],
    office: { city: "Bhagalpur", state: "Bihar", pin: "812001", street: "Opposite Dr R N Jha Clinic, Near Head Post Office", maps: "https://maps.google.com/maps?cid=13444683956699863702" },
    faqTitle: "Questions about our Bhagalpur office",
    faqs: [
      { q: "Where is the Income N Filing office in Bhagalpur?", a: "Opposite Dr R N Jha Clinic, near the Head Post Office, Bhagalpur, Bihar 812001. Please call or message before you visit." },
      { q: "At what turnover must a Bhagalpur business register for GST?", a: "Bihar follows the general limits: ₹40 lakh in a year for a business that only sells goods within the state, and ₹20 lakh for services. Some businesses must register whatever their turnover." },
      { q: "Does Bihar charge professional tax?", a: "Yes, under the Bihar Tax on Professions, Trades, Callings and Employments Act, 2011. It is an annual amount and is administered by the Commercial Taxes Department." },
      { q: "Which Registrar of Companies covers a company in Bhagalpur?", a: "The Registrar of Companies at Patna, which covers the whole of Bihar." },
      { q: "Do you work with clients outside Bhagalpur town?", a: "Yes. Clients come from Nathnagar, Sabour, Sultanganj, Kahalgaon, Naugachia and other nearby towns, and most work is done by phone, WhatsApp and shared folders." },
      { q: "How is the fee decided?", a: "The fee is fixed in writing before we start, and government charges are shown separately. Prices for standard services are published on our pricing pages." },
    ],
    sources: [
      ["GST Council: Notification No. 10/2019-Central Tax (registration limit for goods)", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
      ["Commercial Taxes Department, Government of Bihar", "https://state.bihar.gov.in/biharcommercialtax/"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
    ],
  },

  tripuraGst: {
    path: "/gst-registration-tripura",
    crumb: "GST registration in Tripura",
    metaTitle: "GST Registration in Tripura: The ₹10 Lakh Turnover Limit",
    description: "In Tripura GST registration is compulsory once turnover crosses ₹10 lakh a year, for goods and services alike. Our fee starts from ₹999 + 18% GST.",
    eyebrow: "Tripura · GST",
    h1: "GST registration in Tripura",
    waText: "GST registration in Tripura",
    checked: "13 December 2026",
    answerFirst: true,
    intro: [
      "In Tripura a business must register for GST once its aggregate turnover in a financial year crosses ₹10 lakh. The limit is the same whether you sell goods, provide services, or do both.",
      "Most of India works on ₹40 lakh for a business that only sells goods and ₹20 lakh for services, which is why a figure read on a national website is often wrong for a business in Agartala, Dharmanagar, Kailashahar or Kumarghat.",
    ],
    sections: [
      {
        h: "Why the limit is lower in Tripura",
        paras: [
          "Section 22 of the Central Goods and Services Tax Act sets the registration limit at ₹20 lakh, and at ₹10 lakh for special category states. For this purpose that means four states: Manipur, Mizoram, Nagaland and Tripura.",
          "In 2019 the limit for businesses that only sell goods was raised to ₹40 lakh by Notification No. 10/2019-Central Tax. That notification leaves out a list of states, and Tripura is on the list. So the higher limit never applied here.",
        ],
      },
      {
        h: "What counts towards the ₹10 lakh",
        items: [
          "Aggregate turnover is counted for the whole of India under one PAN, not shop by shop or state by state.",
          "It includes taxable sales, exempt sales, exports and supplies sent to other states. The GST itself is not counted.",
          "A small trader, contractor or service provider can cross ₹10 lakh in a few months of ordinary business, well before a notice or a customer asks for a GSTIN.",
          "Some businesses must register whatever their turnover. Those cases are listed on our main GST registration page.",
        ],
        links: [["GST registration: who must register, documents and steps", "/services/gst-registration"]],
      },
      {
        h: "Where the application goes",
        paras: [
          "The application is filed on the national GST portal, gst.gov.in. In the state, GST is administered by the Commissionerate of Taxes and Excise, Government of Tripura. The government does not charge a fee for GST registration.",
        ],
      },
      {
        h: "How we work with a business in Tripura",
        paras: [
          "We do not have an office in Tripura yet. The application is prepared by one person and checked by another at our Kolkata head office, and you send documents by WhatsApp, email or a shared folder.",
          "Our fee for GST registration starts from ₹999 + 18% GST. The plans, and what each one includes, are on the price page. After registration the returns have to be filed every month or quarter, and we can take those up as well.",
        ],
        links: [
          ["GST registration prices", "/pricing/gst/gst-registration"],
          ["GST return filing after registration", "/services/gst-return-filing"],
        ],
      },
    ],
    faqTitle: "Questions about GST registration in Tripura",
    faqs: [
      { q: "What is the GST registration limit in Tripura?", a: "₹10 lakh of aggregate turnover in a financial year, for goods, services or both. Tripura is one of four special category states under section 22 of the CGST Act with this limit." },
      { q: "Does the ₹40 lakh limit for goods apply in Tripura?", a: "No. Notification No. 10/2019-Central Tax, which raised the limit to ₹40 lakh for businesses that only sell goods, leaves out Tripura." },
      { q: "Is there a government fee for GST registration?", a: "No. The government does not charge a fee for GST registration. Our professional fee starts from ₹999 + 18% GST." },
      { q: "Which department handles GST in Tripura?", a: "The Commissionerate of Taxes and Excise, Government of Tripura. The application itself is filed on the national GST portal." },
      { q: "Do you have an office in Tripura?", a: "Not yet. The work is done from our Kolkata head office and documents are shared online. The fee and scope are fixed in writing before we start." },
    ],
    sources: [
      ["GST Council: Notification No. 10/2019-Central Tax", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
      ["Press Information Bureau: registration limits, 7 March 2019", "https://pib.gov.in/PressReleasePage.aspx?PRID=1567975"],
      ["Commissionerate of Taxes and Excise, Government of Tripura", "https://taxes.tripura.gov.in/"],
    ],
  },
};
