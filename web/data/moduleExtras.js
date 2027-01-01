// Answer-first intro, title, description and FAQs for the ten category (module) pages
// at /services/<module-slug>. Read by build() in app/services/[slug]/page.js.
// Added 16 Dec 2026: these pages were 550-650 words with no FAQs and titles like
// "Income Tax Services | Income N Filing", and they are indexed, so they competed with
// the real service pages. Each intro answers "which page do I need?" and points onward.
// Facts here are kept to what the linked service pages already state; check there first.

export const MODULE_EXTRAS = {
  "income-tax": {
    related: [
      { name: "NRI Income Tax Filing", href: "/services/nri-income-tax-filing" },
      { name: "NRI Filing from the USA", href: "/services/nri-income-tax-filing-usa" },
      { name: "Income Tax Notice Reply", href: "/services/income-tax-notice-handling" },
      { name: "Tax Planning", href: "/services/tax-planning" },
      { name: "TDS rate chart FY 2026-27", href: "/tools/tds-rate-chart" },
      { name: "ITR filing in Kolkata", href: "/tax-consultant-kolkata" },
      { name: "ITR filing in Ahmedabad", href: "/ahmedabad" },
      { name: "ITR filing in Bhagalpur", href: "/bhagalpur" },
      { name: "Client cases", href: "/case-studies" },
    ],
    metaTitle: "Income Tax Services in India: ITR, NRI, Notices, TDS",
    metaDescription: "Income tax return filing, NRI and foreign income returns, notice replies, capital gains and TDS for individuals and businesses anywhere in India.",
    intro: "Most people need one thing: their income tax return (ITR) filed correctly and on time. We file returns for salaried people, investors, traders, professionals, NRIs and firms anywhere in India, reply to notices, and handle TDS. Every return is prepared by one person and checked by another before it is filed.",
    faqs: [
      { q: "Which page do I need?", a: "For a normal return, start with ITR filing. If you live abroad, use NRI tax filing. If you hold RSUs, ESOPs or other foreign assets, use foreign income and RSU filing. If you received a notice, use income tax notice reply. If you missed the due date, use belated or revised ITR." },
      { q: "Can you file my return if I am not in Kolkata?", a: "Yes. Returns are filed online, so we file for clients in every state. You send documents by WhatsApp, email or a shared folder." },
      { q: "When is the ITR due?", a: "For most individuals whose accounts are not audited, the usual due date is 31 July after the financial year ends. A belated return can be filed by 31 December, and a filed return can be revised by 31 March, with a fee after 31 December. The government sometimes extends dates; we confirm the date that applies to you." },
      { q: "Which ITR form applies to me?", a: "It depends on your income: salary, house property, capital gains, business income or foreign assets. ITR-1 cannot be used if you hold any foreign asset. We choose the form after seeing your documents." },
      { q: "How is the fee decided?", a: "Prices for each ITR type are published on our income tax price page. The fee is fixed in writing before we start." },
    ],
  },
  "gst-compliance": {
    metaTitle: "GST Services in India: Registration, Returns, Notices",
    metaDescription: "GST registration, monthly and quarterly returns, annual returns, notice replies, refunds and cancellations for businesses anywhere in India.",
    intro: "If you are starting out, you need GST registration. Once registered, you need returns filed every month or quarter, even when there are no sales. We handle registration, GSTR-1 and GSTR-3B, annual returns, notice replies, refunds, amendments and cancellations for businesses anywhere in India, with every file checked by a second person.",
    faqs: [
      { q: "Which page do I need?", a: "Not registered yet: GST registration. Registered and need filing: GST return filing, or GST NIL return filing if there were no sales. Missed returns: late GST return filing. Received a notice: GST notice reply." },
      { q: "When must I register for GST?", a: "Once turnover in a financial year crosses ₹40 lakh if you only sell goods within your state, or ₹20 lakh if you supply services. The goods limit is ₹20 lakh, not ₹40 lakh, in Arunachal Pradesh, Meghalaya, Puducherry, Sikkim, Telangana and Uttarakhand. In Manipur, Mizoram, Nagaland and Tripura the limit is ₹10 lakh. Some businesses must register whatever their turnover, such as those making inter-state supplies of goods." },
      { q: "When are GST returns due?", a: "Monthly filers file GSTR-1 by the 11th and GSTR-3B by the 20th of the next month. Quarterly filers under QRMP have later dates and pay tax monthly. The dates can be extended by notification; we follow them for you." },
      { q: "Do I have to file if there were no sales?", a: "Yes. A NIL return is still due every period, and a missed one attracts a late fee." },
      { q: "What does registration cost?", a: "The government charges nothing. Our fee for GST registration starts from ₹999 + 18% GST. All GST prices are on the GST price page." },
    ],
  },
  "incorporation-registrations": {
    metaTitle: "Company and Business Registration in India: Pvt Ltd, LLP",
    metaDescription: "Private limited company, LLP, OPC, partnership and proprietorship registration, plus Startup India recognition, for founders anywhere in India.",
    intro: "Choosing the structure comes first: a private limited company suits a business raising investment, an LLP suits partners who want limited liability with fewer formalities, and a proprietorship or partnership suits a small business starting out. We register each of them anywhere in India and explain the yearly filings that come with it before you decide.",
    faqs: [
      { q: "Private limited company or LLP?", a: "A private limited company is easier to raise investment in and suits a startup. An LLP has fewer yearly formalities and suits professional partnerships. Both protect your personal assets. We go through the trade-off on a call before you choose." },
      { q: "Where is the company registered?", a: "With the Ministry of Corporate Affairs, through the Registrar of Companies for the state of your registered office. The process is online, so we register companies in every state." },
      { q: "What happens after registration?", a: "A company must file annual returns and financial statements every year, and an LLP files its own annual forms. These are on our company annual filings page." },
      { q: "Can you help with Startup India recognition?", a: "Yes. DPIIT recognition is a separate application once the company or LLP exists. It is on our Startup India page." },
    ],
  },
  "corporate-compliance": {
    metaTitle: "ROC Annual Filing for Companies and LLPs in India",
    metaDescription: "ROC annual filings for private limited companies and LLPs, director KYC, director changes, share transfers and other event filings, anywhere in India.",
    intro: "Every company and LLP must file with the Registrar of Companies every year, whether or not it did any business. We handle the annual filings, director KYC, director changes, share transfers, registered office changes and other event filings, with every form checked by a second person before it is filed.",
    faqs: [
      { q: "What does a private limited company file every year?", a: "Its financial statements in AOC-4 and its annual return in MGT-7 or MGT-7A, after the annual general meeting, plus director KYC where it applies. The audit itself is done by an independent professional and is not part of our filing service." },
      { q: "What does an LLP file every year?", a: "Form 11, the annual return, and Form 8, the statement of accounts and solvency." },
      { q: "What if the company did no business this year?", a: "The filings are still due. Missing them leads to additional fees for each day of delay." },
      { q: "Which page do I need?", a: "For the yearly filings, use annual ROC filing. For a one-off change such as a new director or a share transfer, use the page for that change." },
    ],
  },
  "accounting-bookkeeping": {
    metaTitle: "Accounting and Bookkeeping in Tally for Businesses in India",
    metaDescription: "Monthly bookkeeping in Tally, bank reconciliation, payroll, MIS and year-end support, priced by how your bills reach us. For businesses across India.",
    intro: "We keep your books in Tally every month, reconcile the bank, and keep the numbers ready for GST, TDS and the year-end. Our accounting plans are priced by how your bills reach us and how many entries you have, and every month's books are checked by a second person before they are locked.",
    faqs: [
      { q: "What does monthly bookkeeping include?", a: "Recording sales, purchases, expenses and bank entries in Tally, bank reconciliation, and books ready for GST and TDS filing. The plan page lists exactly what each plan covers." },
      { q: "How is the price decided?", a: "By how your bills reach us (Excel, photos or PDFs, or physical bills) and how many entries you have each month. The grid is published on our accounting price page." },
      { q: "Do I need to be in Kolkata?", a: "No. Most clients share bills by WhatsApp, email or a shared folder, or send a Tally backup." },
      { q: "Can you also do payroll and MIS?", a: "Yes, as add-ons. Payroll processing and MIS reports have their own pages." },
    ],
  },
  "licenses-registrations": {
    metaTitle: "Business Licences and Registrations: FSSAI, Udyam, PF, ESI",
    metaDescription: "FSSAI licence, Udyam (MSME), professional tax, trade licence, shops and establishment, PF and ESI registration for businesses in India.",
    intro: "Most businesses need a few registrations besides GST, and which ones depends on what you do and where. A food business needs FSSAI, an employer may need PF, ESI and professional tax, and a shop or office usually needs registration under its state's shops and establishments law. We work out which apply to you and handle the applications.",
    faqs: [
      { q: "Which registrations does my business need?", a: "It depends on the activity, the number of employees and the state. Send us a short description of your business and we list what applies." },
      { q: "Is Udyam registration free?", a: "Yes. The government charges no fee on the Udyam portal. We charge only if you want us to do it for you." },
      { q: "Is professional tax the same in every state?", a: "No. Each state sets its own professional tax, and some states have none. Our professional tax page and our office pages explain the rules for West Bengal, Karnataka, Gujarat and Bihar." },
      { q: "When does a business need PF and ESI?", a: "When the number of employees crosses the limits set under each law. We check your headcount and wages before applying." },
    ],
  },
  "advisory-notices": {
    metaTitle: "Income Tax and GST Notice Replies, Tax Advisory in India",
    metaDescription: "Replies to income tax and GST notices, scrutiny and assessment support, appeals and tax planning, for individuals and businesses anywhere in India.",
    intro: "If you have received a tax notice, the first thing to check is the reply date on it. We read the notice, tell you what it is asking for and what it is likely to cost, and draft and file the reply. We also handle scrutiny assessments, GST appeals and tax planning.",
    faqs: [
      { q: "I got an income tax notice. What should I do first?", a: "Note the section it is issued under and the reply date. Do not ignore it, and do not reply in a hurry without checking the figures. Send it to us and we explain it." },
      { q: "Which page do I need?", a: "Income tax notice: income tax notice reply. GST notice: GST notice reply. Assessment or scrutiny: tax assessment support. A GST order you disagree with: GST appeal." },
      { q: "How is the fee decided?", a: "Notice and scrutiny work is published as a from price, because the work depends on the notice. The final fee is confirmed after a consultation, in writing, before we start." },
    ],
  },
  "foreign-trade-dgft": {
    metaTitle: "Import Export Code (IEC) and DGFT Services in India",
    metaDescription: "Import Export Code registration and yearly update, EPCG, Advance Authorisation and other DGFT work for exporters and importers across India.",
    intro: "To import or export you need an Import Export Code (IEC) from the DGFT, and it has to be updated on the DGFT portal every year even if nothing changed. We handle IEC registration and updates, and DGFT schemes such as EPCG and Advance Authorisation.",
    faqs: [
      { q: "Who needs an IEC?", a: "Any business importing or exporting goods, and most exporters of services who want export benefits." },
      { q: "Does the IEC need to be updated?", a: "Yes. The IEC has to be updated on the DGFT portal every year, between April and June, even if no details changed. An IEC that is not updated can be deactivated." },
      { q: "Do I need a digital signature?", a: "Yes, for DGFT applications. Our DSC guide explains which certificate to buy." },
    ],
  },
  "trademark-certifications": {
    metaTitle: "Trademark Registration and ISO Certification in India",
    metaDescription: "Trademark search, application, objection reply and renewal, plus ISO certification support, for businesses anywhere in India.",
    intro: "A trademark protects your brand name or logo, and it is worth checking before you print packaging or build a website around a name. We search the register, file the application, reply to objections and renew registered marks. We also help with ISO certification.",
    faqs: [
      { q: "Should I search before applying?", a: "Yes. A search shows whether a similar mark is already filed in your class, which is the most common reason for an objection." },
      { q: "How long does a registered trademark last?", a: "Ten years from the date of application, and it can be renewed for further periods of ten years." },
      { q: "What if the registry raises an objection?", a: "A reply has to be filed within the time given in the examination report. Our trademark objection reply page explains the process." },
      { q: "Is ISO certification issued by the government?", a: "No. ISO certificates are issued by certification bodies after an audit of your systems. We help you prepare for it." },
    ],
  },
  "ecommerce-marketplaces": {
    metaTitle: "GST and Seller Services for Amazon, Flipkart, Meesho Sellers",
    metaDescription: "GST registration and returns, TCS reconciliation and marketplace onboarding for sellers on Amazon, Flipkart, Meesho and other platforms across India.",
    intro: "Selling on Amazon, Flipkart or Meesho brings its own GST work: registration in most cases from the first sale, monthly returns that must match the platform's reports, and the tax the platform collects at source (TCS) to be claimed back. We handle GST registration and filing for online sellers, and seller account opening and onboarding on Flipkart and Meesho.",
    faqs: [
      { q: "Do I need GST to sell on Amazon or Flipkart?", a: "Sellers of goods through e-commerce platforms generally need GST registration whatever their turnover. There is a narrow exception for some small sellers supplying only within their own state; we check whether it applies to you." },
      { q: "What is TCS on e-commerce sales?", a: "The platform collects tax at source on your net taxable sales and deposits it with the government. It shows in your GST account and can be used against your tax. We reconcile it with the platform's reports every month." },
      { q: "Can you open my seller account?", a: "Yes, on Flipkart and Meesho, including category and brand approval. Our marketplace seller onboarding page explains the scope." },
    ],
  },
};
