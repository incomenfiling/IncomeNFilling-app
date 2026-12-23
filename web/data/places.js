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
    filing: {
      h: "ITR and GST filing from our Ahmedabad office",
      paras: [
        "From Ahmedabad we file income tax returns for salaried people, professionals and business owners, and take up GST registration and the monthly returns for businesses in Ahmedabad and Gandhinagar. A business that also keeps its books with us gets its GST returns and its income tax return prepared from the same figures.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The salary TDS certificate if you are salaried (Form 16; Form 130 from tax year 2026-27), or the year's bank statements and a summary of sales and purchases if you run a business",
          "Your Annual Information Statement (AIS) and Form 26AS, or access to the income tax portal so that we can download them",
          "Last year's return and computation, if another person filed it",
        ] },
        { h: "For GST registration, send these first", items: [
          "PAN and Aadhaar of the owner, partners or directors",
          "Proof of the business address in Gujarat: an electricity bill or property tax receipt, with the rent agreement or the owner's consent letter",
          "Bank account proof, and the partnership deed or incorporation certificate where there is one",
        ] },
      ],
    },
    office: { city: "Ahmedabad", state: "Gujarat", pin: "380061", street: "6, Shri Nath Nagar Society, Near Karmachari Char Rasta, Karmachari Nagar, Near Panchdev Mahadev Mandir, Ghatlodia", maps: "https://maps.google.com/maps?cid=7106912742210531539" },
    faqTitle: "Questions about our Ahmedabad office",
    faqs: [
      { q: "Does Ahmedabad count as a metro city for house rent allowance?", a: "From tax year 2026-27, which began on 1 April 2026, yes. Rule 279 of the Income-tax Rules, 2026 puts Ahmedabad among the eight cities where the exemption limit is 50% of salary: Mumbai, Kolkata, Delhi, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. For the financial year 2025-26 and earlier years the limit here was 40%. The exemption is available only under the old tax regime." },
      { q: "Is the fee different at the Ahmedabad office?", a: "No. The fee is the same in every city and is published on our price pages. You can choose a plan and pay online from the ITR filing page, or we confirm the fee in writing first and send a payment link." },
      { q: "My business is in Gandhinagar. Can you handle its GST returns from Ahmedabad?", a: "Yes. GST returns are filed online, so the work is the same wherever in Gujarat the business is registered. You send the sales and purchase data each month by WhatsApp, email or a shared folder." },
      { q: "Where is the Income N Filing office in Ahmedabad?", a: "At 6, Shri Nath Nagar Society, Near Karmachari Char Rasta, Karmachari Nagar, Near Panchdev Mahadev Mandir, Ghatlodia, Ahmedabad, Gujarat 380061. Please call or message before you visit." },
      { q: "Who collects professional tax in Ahmedabad?", a: "Inside city limits the Amdavad Municipal Corporation collects it, under the Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976. It is not paid to the state GST office." },
      { q: "Which Registrar of Companies covers a company in Ahmedabad?", a: "The Registrar of Companies, Ahmedabad, which covers the whole of Gujarat." },
      { q: "Do I have to come to the office?", a: "No. Most clients send documents by WhatsApp, email or a shared folder. You are welcome to visit if you prefer to meet." },
      { q: "How is the fee decided?", a: "The fee is fixed in writing before we start, and government charges are shown separately. Prices for standard services are published on our pricing pages." },
      { q: "Is the head office in Ahmedabad?", a: "No. The head office is at New Ballygunge Palace, Kolkata. Ahmedabad is a branch office, and the firm has worked since 2017." },
    ],
    sources: [
      ["Income Tax Department: rule 279, Income-tax Rules, 2026 (house rent allowance)", "https://www.incometaxindia.gov.in/w/rule-279-1"],
      ["Amdavad Municipal Corporation: profession tax department", "https://ahmedabadcity.gov.in/StaticPage/professional_tax"],
      ["Gujarat State Tax on Professions, Trades, Callings and Employments Act, 1976 (India Code)", "https://www.indiacode.nic.in/bitstream/123456789/4450/1/the_gujarat_state_tax_on_professionstrades_callings_and_emp_act_1976.pdf"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
    ],
  },

  bangalore: {
    path: "/bangalore",
    crumb: "Bangalore",
    metaTitle: "Tax Consultant in Bangalore | ITR, GST and Accounting",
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
    filing: {
      h: "ITR and GST filing from our Bangalore office",
      paras: [
        "Most returns we file from Bangalore are for salaried people in technology companies. The work usually starts with the salary TDS certificate and the Annual Information Statement, and for many clients a share account held abroad as well. For young companies here it starts with GST registration and then the monthly returns.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The salary TDS certificate from every employer you worked for in the year, including the one you left (Form 16; it is Form 130 from tax year 2026-27)",
          "Your Annual Information Statement (AIS) and Form 26AS, or access to the income tax portal so that we can download them",
          "Statements from the broker abroad for any RSU, ESOP or ESPP shares: vesting dates, sale dates and tax withheld",
          "Rent receipts and the rent agreement, if you claim house rent allowance under the old regime",
        ] },
        { h: "For GST registration, send these first", items: [
          "PAN and Aadhaar of the owner, partners or directors",
          "Proof of the business address in Karnataka: an electricity bill or property tax receipt, with the rent agreement or the owner's consent letter",
          "Bank account proof, and the incorporation certificate or partnership deed where there is one",
        ] },
      ],
    },
    office: { city: "Bengaluru", state: "Karnataka", pin: "560103", street: "J402A, Rohan Iksha, Bhoganahalli Road, Bhoganhalli", maps: "https://www.google.com/maps/search/?api=1&query=Income+N+Filing+J402A+Rohan+Iksha+Bhoganahalli+Road+Bengaluru+560103" },
    faqTitle: "Questions about our Bangalore office",
    faqs: [
      { q: "I changed jobs this year and have two Form 16s. What do you need?", a: "Both salary TDS certificates (Form 16, or Form 130 from tax year 2026-27) and your Annual Information Statement. Each employer works out tax only on the salary it paid, so across the year too little tax may have been deducted and a balance can fall due with the return. We add the two together, check them against the statement and tell you the figure before we file." },
      { q: "Does Bangalore count as a metro city for house rent allowance?", a: "From tax year 2026-27, which began on 1 April 2026, yes. Rule 279 of the Income-tax Rules, 2026 puts Bengaluru among the eight cities where the exemption limit is 50% of salary: Mumbai, Kolkata, Delhi, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. For the financial year 2025-26 and earlier years the limit here was 40%. The exemption is available only under the old tax regime." },
      { q: "Is the fee different at the Bangalore office?", a: "No. The fee is the same in every city and is published on our price pages. You can choose a plan and pay online from the ITR filing page, or we confirm the fee in writing first and send a payment link." },
      { q: "Where is the Income N Filing office in Bangalore?", a: "At J402A, Rohan Iksha, Bhoganahalli Road, Bhoganhalli, Bengaluru, Karnataka 560103. Please call or message before you visit." },
      { q: "How much professional tax is deducted from a salary in Karnataka?", a: "If your salary is ₹25,000 a month or more, ₹200 a month and ₹300 in February, ₹2,500 for the year. Below ₹25,000 a month there is none. These rates apply from 1 April 2025." },
      { q: "I hold RSUs from my employer's foreign parent. Can I file ITR-1?", a: "No. Holding a foreign asset, including shares listed abroad, rules out ITR-1. The shares go in Schedule FA even if you have not sold them, and any foreign tax credit needs its own form." },
      { q: "Which Registrar of Companies covers a company in Bangalore?", a: "The Registrar of Companies, Bangalore, which covers the whole of Karnataka." },
      { q: "Do I have to come to the office?", a: "No. Most clients send documents by WhatsApp, email or a shared folder. You are welcome to visit if you prefer to meet." },
      { q: "How is the fee decided?", a: "The fee is fixed in writing before we start, and government charges are shown separately. Prices for standard services are published on our pricing pages." },
    ],
    sources: [
      ["Income Tax Department: rule 279, Income-tax Rules, 2026 (house rent allowance)", "https://www.incometaxindia.gov.in/w/rule-279-1"],
      ["Karnataka Professional Tax portal, Commercial Taxes Department", "https://pt.kar.nic.in/"],
      ["Labour Department, Government of Karnataka", "https://labour.karnataka.gov.in/"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
      ["GST Council: Notification No. 10/2019-Central Tax (registration limit for goods)", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
    ],
  },

  // Team pages (owner said yes, 23 Dec 2026). Mumbai and Hyderabad have staff but no Google
  // profile yet, so NO address is published and there is no `office` entry: add it only after
  // Google verifies the profile, copied word for word. State facts checked 23 Dec 2026 against
  // the sources listed on each page. NOT published because not confirmed: any worker limit
  // under Maharashtra's shops law (it changed in 2025 and again in 2026), the PTEC amount,
  // Telangana's G.O. 383 of 2025, and any professional tax due date.
  mumbai: {
    path: "/mumbai",
    crumb: "Mumbai",
    metaTitle: "Tax Consultant in Mumbai | ITR, GST and Accounting",
    description: "Income N Filing's Mumbai team: ITR, GST and accounting for salaried people and businesses, with Maharashtra's professional tax, welfare fund and ROC rules.",
    eyebrow: "Mumbai · Maharashtra",
    h1: "Tax consultant in Mumbai",
    waText: "tax and compliance work in Mumbai",
    checked: "23 December 2026",
    intro: [
      "Income N Filing has a team working in Mumbai. We take up income tax returns, GST registration and returns, company and LLP filings, TDS, payroll and accounting in Tally for salaried people and businesses in Mumbai. The firm has worked since 2017 and its head office is at New Ballygunge Palace, Kolkata.",
      "We do not publish a Mumbai office address yet, so the work is done by phone, WhatsApp and shared folders.",
      "The fee is fixed in writing before we start, government charges are shown separately, and every file is prepared by one person and checked by another.",
    ],
    filing: {
      h: "ITR and GST filing with our Mumbai team",
      paras: [
        "In Mumbai we file income tax returns for salaried people, professionals and business owners, and take up GST registration and the monthly returns for businesses registered in Maharashtra. Nothing has to be handed over in person: you send the papers and we send back the computation for you to approve before anything is filed.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The salary TDS certificate if you are salaried (Form 16; Form 130 from tax year 2026-27), or the year's bank statements and a summary of sales and purchases if you run a business",
          "Your Annual Information Statement (AIS) and Form 26AS, or access to the income tax portal so that we can download them",
          "Rent receipts and the rent agreement, if you claim house rent allowance under the old regime",
        ] },
        { h: "For GST registration, send these first", items: [
          "PAN and Aadhaar of the owner, partners or directors",
          "Proof of the business address in Maharashtra: an electricity bill or property tax receipt, with the leave and licence agreement or the owner's consent letter",
          "Bank account proof, and the partnership deed or incorporation certificate where there is one",
        ] },
      ],
    },
    sections: [
      {
        h: "What is different in Mumbai and Maharashtra",
        paras: ["Income tax, GST and company law are central. These points are specific to Maharashtra, and they are where an employer new to the state usually slips:"],
        items: [
          "Professional tax on salary has different slabs for men and women. A man pays nothing on a monthly salary up to ₹7,500, ₹175 a month from ₹7,501 to ₹10,000, and ₹200 a month above ₹10,000. A woman pays nothing up to ₹25,000 a month and ₹200 a month above that, a limit that applies from 1 April 2023. In the ₹200 slab the February deduction is ₹300, which makes ₹2,500 for the year. The employer deducts it from salary and pays it, under the Maharashtra State Tax on Professions, Trades, Callings and Employments Act, 1975.",
          "The Maharashtra Labour Welfare Fund is a second deduction from salary here. In an establishment with five or more persons, ₹25 is taken from the employee and ₹75 is added by the employer for each half-year, June and December. These rates apply from 18 March 2024.",
          "A company is not simply under one Mumbai registrar any more. From 16 February 2026, a registered office in Mumbai City or Mumbai Suburban district comes under the Registrar of Companies, Mumbai-I, while Thane, Palghar, Raigad and some other districts come under Mumbai-II. Pune and Nagpur have their own registrars.",
          "GST registration follows the general limits in Maharashtra: ₹40 lakh a year for a business that only sells goods within the state, and ₹20 lakh for services. Some businesses must register whatever their turnover.",
          "Shops and offices come under the Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017. The registration rules were changed in 2025 and again in 2026, so we confirm the current requirement for your premises before filing instead of relying on an older guide.",
        ],
      },
      {
        h: "Work we take up from Mumbai",
        paras: ["These services follow central law, so the detail, documents and prices are on one page each:"],
        links: CENTRAL_LINKS,
      },
    ],
    faqTitle: "Questions about our Mumbai team",
    faqs: [
      { q: "Does Income N Filing have an office in Mumbai?", a: "We have a team working in Mumbai. We do not publish an office address there yet, so work is done by phone, WhatsApp and shared folders. The head office is at New Ballygunge Palace, Kolkata." },
      { q: "How much professional tax is deducted from a salary in Maharashtra?", a: "For a man: nothing up to ₹7,500 a month, ₹175 a month from ₹7,501 to ₹10,000, and ₹200 a month above ₹10,000. For a woman: nothing up to ₹25,000 a month and ₹200 a month above that. In the ₹200 slab February is ₹300, so the year comes to ₹2,500." },
      { q: "Which Registrar of Companies covers a company in Mumbai?", a: "From 16 February 2026, the Registrar of Companies, Mumbai-I covers Mumbai City and Mumbai Suburban district. Thane, Palghar, Raigad and some other districts come under Mumbai-II." },
      { q: "Is Mumbai a 50% city for house rent allowance?", a: "Yes. Mumbai has always been in the group where the exemption limit is 50% of salary, and it stays there under rule 279 of the Income-tax Rules, 2026. The exemption is available only under the old tax regime." },
      { q: "Is the fee different for Mumbai?", a: "No. The fee is the same in every city and is published on our price pages. You can choose a plan and pay online from the ITR filing page, or we confirm the fee in writing first and send a payment link." },
    ],
    sources: [
      ["Maharashtra Act 19 of 2023, amending the professional tax schedule (Bombay High Court library copy)", "https://bombayhighcourt.gov.in/bhc/libweb/legislation/acts/Stateact/2023acts/2023.19.pdf"],
      ["Maharashtra Labour Welfare Fund Act (India Code)", "https://www.indiacode.nic.in/bitstream/123456789/19974/1/the_maharashtra_labour_welfare_fund_act.pdf"],
      ["Press Information Bureau: Registrars of Companies in Maharashtra from 16 February 2026", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1"],
      ["GST Council: Notification No. 10/2019-Central Tax (registration limit for goods)", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
      ["Income Tax Department: rule 279, Income-tax Rules, 2026 (house rent allowance)", "https://www.incometaxindia.gov.in/w/rule-279-1"],
    ],
  },

  hyderabad: {
    path: "/hyderabad",
    crumb: "Hyderabad",
    metaTitle: "Tax Consultant in Hyderabad | ITR, GST and Accounting",
    description: "Income N Filing's Hyderabad team: ITR, GST and accounting, with Telangana's rules: the ₹20 lakh GST limit for goods, professional tax and the new HRA rule.",
    eyebrow: "Hyderabad · Telangana",
    h1: "Tax consultant in Hyderabad",
    waText: "tax and compliance work in Hyderabad",
    checked: "23 December 2026",
    intro: [
      "Income N Filing has a team working from a small office in Hyderabad. We take up income tax returns, GST registration and returns, company and LLP filings, TDS, payroll and accounting in Tally for salaried people and businesses in Hyderabad. The firm has worked since 2017 and its head office is at New Ballygunge Palace, Kolkata.",
      "We do not publish the Hyderabad address yet, so please call or message first; most work is done by phone, WhatsApp and shared folders.",
      "The fee is fixed in writing before we start, government charges are shown separately, and every file is prepared by one person and checked by another.",
    ],
    filing: {
      h: "ITR and GST filing with our Hyderabad team",
      paras: [
        "In Hyderabad we file income tax returns for salaried people, professionals and business owners, and take up GST registration and the monthly returns. Two things change the work here: a trader has to register for GST at half the turnover that applies in most states, and from tax year 2026-27 a salaried person who pays rent gets a larger house rent allowance limit than before.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The salary TDS certificate from every employer in the year (Form 16; Form 130 from tax year 2026-27)",
          "Your Annual Information Statement (AIS) and Form 26AS, or access to the income tax portal so that we can download them",
          "Rent receipts and the rent agreement, if you claim house rent allowance under the old regime",
        ] },
        { h: "For GST registration, send these first", items: [
          "The year's sales figure so far, so that we can check it against Telangana's ₹20 lakh limit",
          "PAN and Aadhaar of the owner, partners or directors",
          "Proof of the business address in Telangana: an electricity bill or property tax receipt, with the rent agreement or the owner's consent letter",
        ] },
      ],
    },
    sections: [
      {
        h: "What is different in Hyderabad and Telangana",
        paras: ["Income tax, GST and company law are central, but four points work differently here:"],
        items: [
          "The GST registration limit for goods is ₹20 lakh, not ₹40 lakh. When the limit for sellers of goods was raised to ₹40 lakh from 1 April 2019, Notification No. 10/2019-Central Tax left out ten states and territories, and Telangana is one of them. So a Hyderabad business registers once turnover crosses ₹20 lakh in a year, whether it sells goods or services. Some businesses must register whatever their turnover.",
          "House rent allowance: from tax year 2026-27, which began on 1 April 2026, Hyderabad is one of eight cities where the exemption limit is 50% of salary, under rule 279 of the Income-tax Rules, 2026. For the financial year 2025-26 and earlier years the limit for Hyderabad was 40%. The exemption is available only under the old tax regime.",
          "Professional tax on salary: nothing on a monthly salary up to ₹15,000, ₹150 a month from ₹15,001 to ₹20,000, and ₹200 a month above ₹20,000. The employer deducts it from salary and pays it, under the Telangana Tax on Professions, Trades, Callings and Employments Act, 1987.",
          "A company or LLP with its registered office in Telangana comes under the Registrar of Companies, Hyderabad. Andhra Pradesh has had its own registrar at Vijayawada since 29 October 2018, so an older guide that shows one office for both states is out of date.",
          "A shop or office registers with the state Labour Department under the Telangana Shops and Establishments Act, 1988, within 30 days of starting. We confirm the current requirement for your premises before filing.",
        ],
      },
      {
        h: "Work we take up from Hyderabad",
        paras: ["These services follow central law, so the detail, documents and prices are on one page each:"],
        links: [["GST registration in Telangana: the ₹20 lakh limit for goods", "/gst-registration-telangana"], ...CENTRAL_LINKS],
      },
    ],
    faqTitle: "Questions about our Hyderabad team",
    faqs: [
      { q: "Does Income N Filing have an office in Hyderabad?", a: "Yes, a small one, where our Hyderabad team works. We do not publish its address yet, so please call or message first. Most work is done by phone, WhatsApp and shared folders." },
      { q: "At what turnover must a Hyderabad business register for GST?", a: "₹20 lakh in a year, for goods as well as services. Telangana is one of the states left out of the ₹40 lakh limit for goods in Notification No. 10/2019-Central Tax. Some businesses must register whatever their turnover." },
      { q: "Does Hyderabad count as a metro city for house rent allowance?", a: "From tax year 2026-27, which began on 1 April 2026, yes: rule 279 of the Income-tax Rules, 2026 puts Hyderabad among the eight cities with a 50% limit. For the financial year 2025-26 and earlier years the limit was 40%. The exemption is available only under the old tax regime." },
      { q: "How much professional tax is deducted from a salary in Telangana?", a: "Nothing up to ₹15,000 a month, ₹150 a month from ₹15,001 to ₹20,000, and ₹200 a month above ₹20,000." },
      { q: "Which Registrar of Companies covers a company in Hyderabad?", a: "The Registrar of Companies, Hyderabad, which covers the whole of Telangana. Andhra Pradesh comes under the registrar at Vijayawada." },
      { q: "Is the fee different for Hyderabad?", a: "No. The fee is the same in every city and is published on our price pages. You can choose a plan and pay online from the ITR filing page, or we confirm the fee in writing first and send a payment link." },
    ],
    sources: [
      ["GST Council: Notification No. 10/2019-Central Tax (states left out of the ₹40 lakh limit)", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
      ["Income Tax Department: rule 279, Income-tax Rules, 2026 (house rent allowance)", "https://www.incometaxindia.gov.in/w/rule-279-1"],
      ["Telangana Tax on Professions, Trades, Callings and Employments Act, 1987 (India Code)", "https://www.indiacode.nic.in/bitstream/123456789/8573/1/act_22_of_1987.pdf"],
      ["Telangana Shops and Establishments Act, 1988 (India Code)", "https://www.indiacode.nic.in/bitstream/123456789/8549/1/act_20_of_1988.pdf"],
      ["Ministry of Corporate Affairs: Registrars of Companies", "https://www.mca.gov.in/MinistryV2/registrarofcompanies.html"],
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
    filing: {
      h: "ITR and GST filing from our Bhagalpur office",
      paras: [
        "In Bhagalpur most of our income tax work is for traders, shop owners and professionals, along with salaried people who want a return filed for a refund, a loan or a visa. For a business that has crossed the GST limit we take up the registration and then the returns every month.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The year's statements for every bank account, savings and current",
          "A summary of the year's sales and purchases, or your GST returns if the business is registered",
          "The salary TDS certificate if you are salaried (Form 16; Form 130 from tax year 2026-27), and your Annual Information Statement (AIS) or access to the income tax portal",
        ] },
        { h: "For GST registration, send these first", items: [
          "PAN and Aadhaar of the owner or partners",
          "Proof of the shop or office address in Bihar: an electricity bill or property tax receipt, with the rent agreement or the owner's consent letter",
          "Bank account proof, and a mobile number and email that you control, because the OTPs go there",
        ] },
      ],
    },
    office: { city: "Bhagalpur", state: "Bihar", pin: "812001", street: "Opposite Dr R N Jha Clinic, Near Head Post Office", maps: "https://maps.google.com/maps?cid=13444683956699863702" },
    faqTitle: "Questions about our Bhagalpur office",
    faqs: [
      { q: "I run a shop and am not registered for GST. Do I still file an income tax return?", a: "GST registration and the income tax return are separate duties. If your total income for the year is above the basic exemption limit you must file a return, whether or not the shop is registered for GST. Send us your bank statements and we will tell you where you stand." },
      { q: "Is the fee different at the Bhagalpur office?", a: "No. The fee is the same in every city and is published on our price pages. We confirm it in writing before we start." },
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

  telanganaGst: {
    path: "/gst-registration-telangana",
    crumb: "GST registration in Telangana",
    metaTitle: "GST Registration in Telangana: ₹20 Lakh Limit for Goods",
    description: "In Telangana a business must register for GST once turnover crosses ₹20 lakh a year, even if it only sells goods. Why the ₹40 lakh limit does not apply here.",
    eyebrow: "Telangana · GST",
    h1: "GST registration in Telangana",
    waText: "GST registration in Telangana",
    checked: "23 December 2026",
    answerFirst: true,
    intro: [
      "In Telangana a business must register for GST once its aggregate turnover in a financial year crosses ₹20 lakh. That is the limit even for a business that only sells goods.",
      "In most states a goods-only business registers at ₹40 lakh, so a trader in Hyderabad, Warangal, Karimnagar or Nizamabad who relies on a national guide can go a long way past the limit without knowing it.",
    ],
    sections: [
      {
        h: "Why the ₹40 lakh limit does not apply in Telangana",
        paras: [
          "Section 22 of the Central Goods and Services Tax Act sets the registration limit at ₹20 lakh. From 1 April 2019, Notification No. 10/2019-Central Tax raised it to ₹40 lakh for a business that only sells goods within its state. The notification names ten states and union territories where that higher limit is not given: Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Puducherry, Sikkim, Telangana, Tripura and Uttarakhand.",
          "Telangana is not a special category state. It is on that list all the same, so the ₹20 lakh limit in section 22 continues for goods here, exactly as it does for services everywhere.",
        ],
      },
      {
        h: "The same shop on two sides of the state border",
        paras: ["Take a business that only sells goods to customers inside its own state and has a turnover of ₹30 lakh in the year:"],
        items: [
          "In Hyderabad it is past the ₹20 lakh limit and has to register.",
          "In Bengaluru it is under Karnataka's ₹40 lakh limit for goods and does not have to register on turnover alone.",
          "If the same business also provided services, the limit would be ₹20 lakh in both cities.",
        ],
      },
      {
        h: "What counts towards the ₹20 lakh",
        items: [
          "Aggregate turnover is added up for the whole of India under one PAN. Two shops under the same PAN are counted together.",
          "Taxable sales, exempt sales, exports and supplies sent to other states are all counted. The GST charged is not.",
          "Some businesses must register whatever their turnover. Those cases are set out on our main GST registration page, with the documents and the steps.",
        ],
        links: [["GST registration: who must register, documents and steps", "/services/gst-registration"]],
      },
      {
        h: "Where the application goes",
        paras: [
          "The application is filed on the national GST portal, gst.gov.in. Within the state, GST is administered by the Commercial Taxes Department of the Government of Telangana. The government does not charge a fee for GST registration.",
        ],
      },
      {
        h: "How we work with a business in Telangana",
        paras: [
          "We have a team in Hyderabad, and we do not publish its address yet. The application is prepared by one person and checked by another, and you send documents by WhatsApp, email or a shared folder. The fee is fixed in writing before we start.",
          "After registration the returns have to be filed every month or quarter, and we can take those up as well.",
        ],
        links: [
          ["GST registration prices", "/pricing/gst/gst-registration"],
          ["GST return filing after registration", "/services/gst-return-filing"],
          ["Our Hyderabad team and Telangana's other rules", "/hyderabad"],
        ],
      },
    ],
    faqTitle: "Questions about GST registration in Telangana",
    faqs: [
      { q: "What is the GST registration limit in Telangana?", a: "₹20 lakh of aggregate turnover in a financial year, whether the business sells goods, provides services or does both." },
      { q: "Is the GST limit in Hyderabad ₹20 lakh or ₹40 lakh?", a: "₹20 lakh. Hyderabad is in Telangana, and Notification No. 10/2019-Central Tax, which raised the limit to ₹40 lakh for businesses that only sell goods, leaves out Telangana." },
      { q: "Is Telangana a special category state for GST?", a: "No. The special category limit of ₹10 lakh applies in Manipur, Mizoram, Nagaland and Tripura. Telangana follows the general ₹20 lakh limit in section 22, and is one of the places where the ₹40 lakh limit for goods was not given." },
      { q: "Is there a government fee for GST registration?", a: "No. The government does not charge a fee for GST registration. Our own fee is on the GST registration price page." },
      { q: "Do you have an office in Telangana?", a: "We have a team working in Hyderabad. We do not publish its address yet, so please call or message first." },
    ],
    sources: [
      ["GST Council: Notification No. 10/2019-Central Tax", "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-10-central-tax-english-2019.pdf"],
      ["Press Information Bureau: registration limits, 7 March 2019", "https://pib.gov.in/PressReleasePage.aspx?PRID=1567975"],
    ],
  },
};
