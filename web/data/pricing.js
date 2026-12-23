// Published prices. Source: the GST Registration quotation. Fees are before 18% GST unless stated.
// Keep one source here, and update the quotation PDF and Google listing in the same change.
export const PRICING = {
  "gst-registration": {
    from: "₹999",
    fromNote: "+ 18% GST (₹1,179 in total) for individuals and proprietors. Fee fixed in writing before we start.",
    intro: "Choose Essential or Launchpad (Complete) for your business type. Fee + 18% GST. Totals shown include GST.",
    solve: [
      { q: "Documents unclear?", a: "We check them first." },
      { q: "Notice or query?", a: "Reply included." },
      { q: "GSTIN at risk?", a: "Rule 10A bank updation, in Complete." },
      { q: "Where is my ARN?", a: "We track it." },
    ],
    groups: [
      {
        title: "A. Individual / Proprietorship",
        plans: [
          { name: "Essential", total: "₹1,179", base: "₹999 + 18% GST" },
          { name: "Business Launchpad (Complete)", total: "₹2,949", base: "₹2,499 + 18% GST", recommended: true },
        ],
        rows: [
          ["Application filing (1 application)", "Included", "Included"],
          ["Document review", "Included", "Included"],
          ["ARN tracking", "Included", "Included"],
          ["Notice Reply Certificate download", "Included", "Included"],
          ["Routine notice reply (REG-04)", "Included", "Included"],
          ["Rule 10A bank updation", "Not included", "Included"],
          ["Re-filing backup", "Not included", "Included"],
          ["Udyam / MSME registration", "Not included", "Included*"],
          ["Month-1 return", "Not included", "50% OFF**"],
        ],
      },
      {
        title: "B. Partnership / LLP / Pvt Ltd",
        plans: [
          { name: "Corporate Essential", total: "₹1,769", base: "₹1,499 + 18% GST" },
          { name: "Corporate Launchpad (Complete)", total: "₹4,129", base: "₹3,499 + 18% GST", recommended: true },
        ],
        rows: [
          ["Application filing (1 application)", "Included", "Included"],
          ["Multi-director / partner data entry", "Included", "Included"],
          ["DSC filing", "Included", "Included"],
          ["ARN tracking", "Included", "Included"],
          ["Document review", "Included", "Included"],
          ["Routine notice reply", "Included", "Included"],
          ["Authorised Signatory Format", "Not included", "Included"],
          ["Rule 10A bank updation", "Not included", "Included"],
          ["Re-filing backup", "Not included", "Included"],
          ["Udyam / MSME registration", "Not included", "Included*"],
          ["Month-1 return", "Not included", "50% OFF**"],
        ],
      },
    ],
    footnotes: [
      "* Udyam / MSME registration: no professional fee when you take Complete. Udyam has no government fee.",
      "** Month-1 return: 50% off the monthly fee of whichever GST Return Filing (GSTR-1 and 3B) plan you choose. Plan A ₹1,200 becomes ₹600, Plan B ₹5,000 becomes ₹2,500, and Plan C ₹9,999 becomes ₹4,999.50 (each + 18% GST).",
    ],
    why: "Complete costs ₹1,500 more for individuals and ₹2,000 more for firms and companies. It adds Rule 10A bank updation, re-filing backup, Udyam registration included and 50% off your Month-1 return (corporate also adds the Authorised Signatory Format). If you add bank updation to Essential at ₹499, Complete costs only ₹1,001 more for individuals or ₹1,501 more for corporates. Amounts before GST.",
    addon: { name: "Rule 10A bank updation", desc: "Bank details submitted after registration is granted, which prevents GSTIN cancellation.", fee: "₹499 + 18% GST", total: "₹589" },
    need: [
      "PAN and Aadhaar of the proprietor, partners or directors, with a recent photo.",
      "Proof of business address (electricity bill or rent agreement, plus a no-objection letter if rented).",
      "Bank proof (cancelled cheque or first page of the passbook).",
      "Partnership deed, LLP agreement or incorporation certificate for firms and companies.",
    ],
    terms: [
      "Fees are professional fees only. Government fees, if any, are not included.",
      "GST at 18% is added to every fee, and the totals on this page include it.",
      "Rule 10A bank updation must be completed after registration is granted, so the GSTIN is not cancelled.",
      "Timeline: we file your application within 24 to 48 working hours after we receive complete documents. The GST department then processes it; that time is outside our control.",
      "Our working hours are 10:00 to 19:00 IST, Monday to Saturday.",
      "These are the rates on the day we send this quotation. If a rate changes before we start work, we will update you.",
    ],
  },
};

// Full price list shown on /pricing. Source: the 14 branded quotations. Fee is before 18% GST; total includes it.
export const PRICE_LIST = [
  { name: "GST Registration", sub: "A new GST number for a proprietor, firm, LLP or company.", href: "/services/gst-registration", per: "one application", rows: [
    ["Essential (individual / proprietor)", "₹999", "₹1,179"], ["Launchpad Complete (individual / proprietor) (recommended)", "₹2,499", "₹2,949"],
    ["Corporate Essential (partnership, LLP, Pvt Ltd)", "₹1,499", "₹1,769"], ["Corporate Launchpad Complete (recommended)", "₹3,499", "₹4,129"] ] },
  { name: "GST Return Filing (GSTR-1 and 3B)", sub: "Your regular sales and tax returns, prepared and filed for you.", per: "per month, up to 300 documents", rows: [
    ["A · Ready Excel", "₹1,200", "₹1,416", "₹14,400 a year. GSTR-1 and GSTR-3B filed from a ready Excel you send. Up to 300 documents a month. Purchase reconciliation is not included"],
    ["B · Reconciliation (recommended)", "₹5,000", "₹5,900", "₹60,000 a year. Everything in A, plus every purchase invoice matched against GSTR-2B and the suppliers who have not filed followed up. Up to 300 documents a month"],
    ["C · Tally and Control", "₹9,999", "₹11,799", "₹1,19,988 a year. Everything in B, plus your books kept in Tally with monthly control reports. Up to 300 documents a month"] ],
    note: "One document is one sales or purchase invoice, credit note or debit note. Reconciliation in plan B is a different job from filing, not a surcharge on it: we match every purchase invoice against your GSTR-2B and follow up the suppliers who have not filed, so the input credit you claim is credit you can keep. Documents above 300 in a month are quoted before we start." },
  // Owner decision 7 Dec 2026: priced by turnover, because the work scales with it, and
  // split by whether we filed the twelve monthly returns - a year we filed is already
  // reconciled in our working papers. He asked for the filed-elsewhere column to be clearly
  // higher: pulling a full year off the portal and rebuilding the purchase register is most
  // of the work. Thresholds verified 7 Dec 2026 against Notification 15/2025-Central Tax
  // (GSTR-9 exempt up to Rs 2 crore from FY 2024-25 onwards) and Rule 80 CGST Rules (9C above Rs 5 crore).
  { name: "GST Annual Return (GSTR-9 and GSTR-9C)", sub: "The yearly return, and the reconciliation statement where turnover is above ₹5 crore.", per: "per financial year, by turnover", rows: [
    ["Up to ₹2 crore · you file monthly with us", "₹2,500", "₹2,950", "GSTR-9 is not compulsory at this turnover. We file it where it helps close the year cleanly"],
    ["Up to ₹2 crore · returns filed elsewhere", "₹5,200", "₹6,136", "We pull your twelve months off the portal and reconcile them before filing"],
    ["₹2 crore to ₹5 crore · you file monthly with us", "₹3,400", "₹4,012", "GSTR-9 only. GSTR-9C does not apply below ₹5 crore"],
    ["₹2 crore to ₹5 crore · returns filed elsewhere", "₹7,000", "₹8,260", "GSTR-9 only, rebuilt and reconciled from the portal and your books"],
    ["₹5 crore to ₹20 crore · you file monthly with us", "₹7,000", "₹8,260", "GSTR-9 and the GSTR-9C reconciliation statement"],
    ["₹5 crore to ₹20 crore · returns filed elsewhere", "₹16,000", "₹18,880", "GSTR-9 and GSTR-9C, with the full year reconciled from scratch"],
    ["Above ₹20 crore", "Quoted", "Quoted", "Settled after we see the turnover, the number of GSTINs and the state of the books"] ],
    note: "GSTR-9 is not compulsory where your aggregate turnover for the year is ₹2 crore or less, from FY 2024-25 onwards (Notification 15/2025-Central Tax). You may still file it, and we do where it helps close the year cleanly. GSTR-9C, the self-certified reconciliation statement, is due where aggregate turnover crosses ₹5 crore, under Rule 80 of the CGST Rules. Both are due by 31 December following the financial year. The lower fee applies where we filed your GSTR-1 and GSTR-3B for all twelve months of that year, because the reconciliation already sits in our own working papers. Where the monthly returns were filed elsewhere we pull the full year off the portal, rebuild the purchase register and reconcile it before anything is filed, and that is most of the work. One GSTIN per fee. Each additional GSTIN is quoted before we start." },
  { name: "GST NIL Return Filing", sub: "Returns for periods with no sales and no purchases.", per: "pay in advance for the lowest rate", rows: [
    ["Monthly NIL return, annual", "₹3,600 / year", "₹4,248 (₹300 / month)"], ["Monthly NIL return, quarterly", "₹1,200 / quarter", "₹1,416"],
    ["Monthly NIL return, month to month", "₹500 / month", "₹590"], ["Quarterly (QRMP) NIL return, annual", "₹2,000 / year", "₹2,360"],
    ["Quarterly (QRMP) NIL return, quarter by quarter", "₹600 / quarter", "₹708"] ] },
  { name: "GST Reconciliation only", sub: "We match your purchase records with the GST portal data. Filing is not included.", per: "per month, without filing", rows: [
    ["Reconciliation-only", "₹4,300", "₹5,074"], ["Extra documents", "₹800", "₹944"] ],
    note: "Your own filer files the returns; we check the data. If you would rather we did both, Plan B of GST Return Filing (GSTR-1 and 3B) is ₹5,000 a month and carries these same checks plus the filing, which is less than buying reconciliation and filing separately." },
  { name: "Input Tax Credit Sweep", sub: "A once-a-year check for input tax credit you have not yet claimed.", per: "once a financial year, before the 30 November cut-off", rows: [
    ["One GSTIN, one financial year", "\u20b97,000", "\u20b98,260"], ["Each additional GSTIN", "\u20b92,500", "\u20b92,950"] ],
    note: "Section 16(4) closes credit for a financial year on 30 November of the next year, or the day the annual return for that year is filed, whichever is earlier. This is one pass over the whole year's credit before that date. Credit missed after the cut-off cannot be claimed at any fee, which is why this is a dated job and not an open-ended one. Month-by-month matching through the year is in GST Reconciliation only, or in Plan B of GST Return Filing (GSTR-1 and 3B)." },
  { name: "E-commerce GST Filing", sub: "Monthly GST returns for sellers on online marketplaces.", per: "per month, for marketplace sellers", rows: [
    ["Marketplace Standard (3 platforms, 500 orders)", "₹799", "₹943"], ["Marketplace Pro (8 platforms, 1,000 orders)", "₹999", "₹1,179"],
    ["Marketplace + B2C Sales (3 platforms, 1,000 orders)", "₹1,199", "₹1,415"], ["Marketplace Pro + B2C Sales (8 platforms, 2,000 orders)", "₹1,399", "₹1,651"],
    ["Growth (5 platforms + 1 website, 4,000 orders)", "₹3,499", "₹4,129"], ["Enterprise (more than 5 platforms or 4,000 orders)", "From ₹4,999", "Custom quote"] ] },
  { name: "GST Export Compliance", sub: "Monthly GST returns for exporters.", per: "per month, up to 300 documents", rows: [
    ["A · Export GST Core", "₹3,500", "₹4,130"], ["B · Export GST Pro and Recon (recommended)", "₹5,000", "₹5,900"] ] },
  { name: "GST LUT Filing", sub: "The yearly Letter of Undertaking, so you can export without paying IGST first.", per: "once a year", rows: [
    ["1 · LUT Filing", "₹1,499", "₹1,769"], ["2 · LUT + Export Invoice Pack (recommended)", "₹2,999", "₹3,539"] ] },
  { name: "E-invoice and E-way Bill Desk", sub: "We generate your e-invoices and e-way bills.", per: "per plan", rows: [
    ["A · Micro Wallet (12 documents, 6 months)", "₹999", "₹1,179"], ["B · Standard Wallet (30 documents, 6 months)", "₹1,499", "₹1,769"],
    ["C · Monthly Desk (100 documents every month, recommended)", "₹2,999", "₹3,539"] ] },
  { name: "GST Amendment and Profile Update", sub: "Change the address, partners, bank or other details on your GST registration.", per: "one amendment application", rows: [
    ["A · Basic", "₹499", "₹589"], ["B · Filing", "₹1,499", "₹1,769"], ["C · Filing + Drafting (recommended)", "₹2,500", "₹2,950"] ] },
  { name: "GST Cancellation", sub: "Close a GST registration you no longer need.", per: "one case", rows: [
    ["A · Clean Closure", "₹1,999", "₹2,359"], ["B · With Stock", "₹3,999", "₹4,719"], ["C · Bigger case", "Quoted separately", "We tell you before we start"] ] },
  { name: "GST Revocation", sub: "Get a cancelled GST registration restored.", per: "one case", rows: [
    ["A · Revocation", "₹3,999", "₹4,719"], ["B · Bigger case", "Quoted separately", "We tell you before we start"] ] },
  { name: "GST Refund", sub: "Claim back GST lying in your cash ledger, or paid on exports or inverted duty.", per: "per refund application", rows: [
    ["A · Cash ledger", "₹2,999", "₹3,539"], ["B · Export or inverted duty (plus a success fee of 2% of the refund, + GST)", "₹4,999", "₹5,899"],
    ["C · Notice reply (plus a success fee of 2% of the refund, + GST)", "₹7,999", "₹9,439"] ], note: "The success fee is 2% of the refund amount actually received, plus GST, and is charged only when the refund reaches your bank. No result is promised." },
  { name: "GST Job Work ITC-04", sub: "The return for goods sent to and received back from a job worker.", per: "per ITC-04 filed", rows: [
    ["A · Small (up to 50 challan entries)", "₹1,499", "₹1,769"], ["B · Regular (51 to 200 entries)", "₹2,999", "₹3,539"], ["C · High volume (201 to 500 entries)", "₹5,999", "₹7,079"] ] },
  { name: "GST Composition Scheme", sub: "The year's CMP-08 payments and GSTR-4 for composition dealers.", per: "per year (four CMP-08 filings and one GSTR-4)", rows: [
    ["Composition Summary (you give a ready Excel)", "₹6,000", "₹7,080 (or ₹1,770 per quarter)"], ["Composition Bank-Led (you give bank statements)", "₹10,000", "₹11,800 (or ₹2,950 per quarter)"] ] },
  // fromPrice: this one row stands in for 15 real prices (3 certificate types x 3
  // validities x 2 service levels, plus foreign individuals), so Rs 1,590 and
  // Rs 1,890 are starting prices, not the amount anyone owes. Online checkout must
  // not charge them: a 3-year DGFT certificate is Rs 4,670 and the buyer would be
  // Rs 2,780 short with nothing to catch it. Ask for a quote until a type-and-
  // validity picker exists. The price pages still show both figures as "from".
  { group: "DSC", name: "Digital Signature Certificate (DSC)", fromPrice: true, per: "total price: certificate, Hyp USB token, key ring (new DSC) and our fee", final: true, rows: [
    ["Assisted service (recommended): we handle the steps with you, from", "₹1,890", "Final price"],
    ["Basic service: you complete the steps yourself, from", "₹1,590", "Final price"] ],
    note: "Full prices by certificate type and validity (1, 2 and 3 years) are on the DSC details page linked above. Already hold a Hyp token? Deduct ₹390 from any Assisted price." },
  { group: "Accounting", name: "Accounting and Cash-Flow Desk", display: "Accounting", matrix: true, href: "/services/monthly-bookkeeping", per: "per month in Tally, plus a one-time setup fee", rows: [
    ["Freelancer, professional or single shop, up to 200 entries · you send Excel", "₹10,600", "₹12,508"], ["Freelancer, professional or single shop, up to 200 entries · you send photos or PDFs", "₹15,100", "₹17,818"], ["Freelancer, professional or single shop, up to 200 entries · you send physical bills", "₹20,500", "₹24,190"],
    ["Retail shop or small trader, up to 400 entries · you send Excel", "₹12,400", "₹14,632"], ["Retail shop or small trader, up to 400 entries · you send photos or PDFs", "₹20,500", "₹24,190"], ["Retail shop or small trader, up to 400 entries · you send physical bills", "₹30,400", "₹35,872"],
    ["Wholesaler or distributor, up to 700 entries · you send Excel", "₹16,000", "₹18,880"], ["Wholesaler or distributor, up to 700 entries · you send photos or PDFs", "₹30,400", "₹35,872"], ["Wholesaler or distributor, up to 700 entries · you send physical bills", "₹43,000", "₹50,740"],
    ["Manufacturer or multi-branch, up to 1,200 entries · you send Excel", "₹20,500", "₹24,190"], ["Manufacturer or multi-branch, up to 1,200 entries · you send photos or PDFs", "₹43,000", "₹50,740"], ["Manufacturer or multi-branch, up to 1,200 entries · physical bills", "Quoted", "Quoted"] ],
    note: "One entry is one bill, one bank line, one payment, one receipt or one adjustment. The items inside a bill are not counted, so a ten-line invoice is one entry. Every band includes two bank, CC or OD accounts and one GSTIN. Entries above your band: ₹16 each when you send Excel, ₹34 for photos or PDFs, ₹52 for physical bills, plus GST. One-time setup fee ₹5,200 before GST (₹6,136 with GST), plus ₹2,500 for each additional GSTIN and ₹2,500 for each month of old books brought forward. Your column is confirmed after your first month from your own files. Above 1,200 entries on physical bills we quote after a short call, because at that size a person works on your books full time." },
  { group: "ROC", name: "Private Limited ROC Annual Compliance", per: "per year, ROC filings only", rows: [
    ["Annual plan: AOC-4, MGT-7A, ADT-1, meeting paperwork, and DIR-3 KYC when it falls due", "₹11,999", "₹14,159"] ],
    note: "Statutory audit is not included: an independent professional does it and sets their own fee. Same fee every year. Event filings (director change, share allotment and more) are priced separately. Government fees at actuals." },
  { group: "ROC", name: "LLP ROC Annual Compliance", per: "per year, ROC filings only", rows: [
    ["Annual plan: Form 11, Form 8, and DIR-3 KYC when it falls due", "₹5,999", "₹7,079"] ],
    note: "Same fee every year. Event filings are priced separately. Government fees at actuals." },
  { group: "Income Tax", name: "ITR-1 Salaried", sub: "Salary or pension. One house property. Income up to ₹50 lakh.", per: "one return", rows: [
    ["Starter Salary", "₹799", "₹943", "AIS, TIS and 26AS cross-check, filing and e-verification. For salary from one employer or several, pension, one house property and bank interest, income up to ₹50 lakh"],
    ["Tax Optimization Pack (recommended)", "₹1,199", "₹1,415", "Starter, plus Old vs New Regime analysis and deductions review. For many deductions or high tax"],
    ["Bank Summary Pack", "₹1,499", "₹1,769", "Tax Optimization, plus review of up to 3 bank accounts. For several bank accounts or high-value items"] ] },
  { group: "Income Tax", name: "ITR-2 Capital Gains and Investors", sub: "Shares, mutual funds, crypto, ESOP, foreign assets, or more than one house property.", per: "one return", rows: [
    ["Salary and More Than One House Property", "₹1,150", "₹1,357", "Two or more house properties, let out or self-occupied, with loan interest and set-off worked out. For salary or pension with more than one property and no share sales"],
    ["Standard Capital Gains", "₹1,499", "₹1,769", "Capital gains schedule, dividend matching, 1 broker report. For mutual funds and delivery trades (under 25), with or without house property"],
    ["Active Investor and Crypto (VDA)", "₹2,499", "₹2,949", "Up to 2 brokers (150 trades), crypto tax at 30%, set-off within the year. For active investors, crypto holders and unlisted company directors"],
    ["Heavy Portfolio", "₹3,499", "₹4,129", "3 or more broker reports, set-off and carry-forward check. For high net worth, many asset types"],
    ["Foreign Assets, ESOP or RSU", "₹4,300", "₹5,074", "Schedule FA, ESOP and RSU reporting with the perquisite check, Form 67 and DTAA relief. For foreign shares, RSU or ESOP, a foreign bank account or foreign salary"],
    ["NRI with Indian Income", "₹3,400", "₹4,012", "Residential status check, Indian income only, TDS matching and DTAA relief. For NRIs with salary, rent, interest or capital gains in India"] ],
    note: "Schedule FA, ESOP, RSU and Form 67 are not part of the Active Investor plan. If you hold foreign shares, RSU or ESOP, a foreign bank account or foreign salary, the Foreign Assets plan is the one that covers you, and we tell you so before you pay." },
  { group: "Income Tax", name: "ITR-3 Business and Traders", sub: "Your own business or profession. F&O and intraday traders.", per: "one return", rows: [
    ["Business: Ready Books", "₹2,499", "₹2,949", "Filing from finalised P&L and balance sheet, depreciation schedule. For professionals and proprietors with finalised books"],
    ["Derivative Trader (F&O, intraday)", "₹3,499", "₹4,129", "Turnover calculation, speculative mapping, loss register. For F&O and intraday traders"],
    ["Full Book Rebuild and Filing Pack", "₹4,999", "₹5,899", "We build your books from up to 300 bank entries, prepare a full P&L and balance sheet, and then file ITR-3. For no books, only bank statements"] ] },
  { group: "Income Tax", name: "ITR-4 Presumptive Income", sub: "Small business or professional declaring profit at a flat rate under 44AD or 44ADA.", per: "one return", rows: [
    ["Standard Sugam", "₹999", "₹1,179", "Presumptive income declaration, 4 financial indicators. For Section 44AD business or 44ADA professionals"],
    ["Sugam + Bank Rebuild", "₹1,999", "₹2,359", "We read 12 months of bank entries, up to 300, and separate personal from business to fix your turnover figure. No P&L and no balance sheet are prepared"] ],
    note: "ITR-4 is for turnover up to ₹2 crore, or ₹3 crore if cash receipts are 5% or less. Declaring a lower profit may need ITR-3 and a tax audit. If you need a P&L and a balance sheet prepared, that is the ITR-3 Full Book Rebuild and Filing Pack, not this plan." },
  { group: "Income Tax", name: "ITR-5 Firms and LLPs", sub: "Partnership firms and LLPs.", per: "one return", rows: [
    ["Standard Firm Filing", "₹4,999", "₹5,899", "Filing from ready statements, partner salary check (Section 40(b)). For partnership firms and LLPs with ready books"],
    ["Full Firm Rebuild and Filing Pack", "₹7,499", "₹8,849", "Balance sheet rebuild, partner capital reconciliation. For firms and LLPs with no accounts"] ],
    note: "Add-on: financial statements made from your raw bank statements, for tax filing, a bank loan or a visa: ₹2,500 + GST = ₹2,950." },
  // Owner decision 7 Dec 2026: notice and scrutiny are published as STARTING prices
  // (TaxBuddy's model), because the real fee depends on which section the notice is
  // under, how many years it covers and what the department has already been told.
  // fromPrice: true keeps them out of online checkout - see app/api/pay/route.js.
  // Owner decision 7 Dec 2026: published as a STARTING price rather than a fixed tier.
  // Its scope cannot be separated cleanly from Heavy Portfolio and the Foreign Assets plan
  // in advance, so the consultation draws the boundary instead of the price card.
  { group: "Income Tax", name: "Complex Case Filing", sub: "Several income types in one year, high volume, or a return nobody has managed to file cleanly.", fromPrice: true, per: "one return, one assessment year", rows: [
    ["Complex case, all sources together, from", "₹7,000", "₹8,260"] ],
    fromNote: "Starting price. The final fee is confirmed after a consultation, once we see the statements and the sources involved.",
    note: "For a return where several of our packages would each apply in part: three or more brokers with crypto, foreign assets and business income in the same year, a custom computation sheet, or Forms 67, 10E and 10-IEA together. We read your statements first and tell you the fee in writing before we start." },
  { group: "Income Tax", name: "Income Tax Notice Reply", sub: "A letter or intimation from the department on a return already filed. If we filed that return, routine notices on it are replied to at no extra fee; this price is for returns filed elsewhere.", href: "/services/income-tax-notice-handling", fromPrice: true, per: "one notice, one assessment year", rows: [
    ["Notice reply, from", "₹1,249", "₹1,474"] ],
    fromNote: "Starting price. The final fee is confirmed after a consultation, once we see the notice, the section it is under and the years it covers.",
    note: "Covers reading the notice, checking it against your filed return, AIS and 26AS, drafting the reply and filing it on the portal, for one round of submission. A notice that turns out to need a revised return, that covers more than one year, or that needs a second round after the department replies, is quoted separately before we start. Government fees, if any, are extra." },
  // Owner decision 7 Dec 2026: scrutiny is split by whether we filed that year's return.
  // A case built on our own file starts from our computation, proofs and reconciliation,
  // so it is genuinely less work than reading someone else's record from scratch.
  { group: "Income Tax", name: "Income Tax Scrutiny Assessment", sub: "A full examination of one year's return, over several rounds.", href: "/services/tax-assessment-support", fromPrice: true, per: "one case, one assessment year", rows: [
    ["Scrutiny where we filed that year's return, from", "₹12,499", "₹14,749"],
    ["Scrutiny where the return was filed elsewhere, from", "₹16,000", "₹18,880"] ],
    fromNote: "Starting price. The final fee is confirmed after a consultation, once we see the scope of the case.",
    note: "A case built on a return we prepared starts from our own computation, proofs and reconciliation, so it is less work than a case we have to read from the beginning. A scrutiny case runs over months and several rounds of submissions, so the fee is settled case by case after we read the notice and the record. No outcome is promised." },
  { group: "Professional Tax", name: "Professional Tax Registration (PTRC / PTEC)", href: "/services/professional-tax", per: "one time, West Bengal", rows: [
    ["Registration, any type of person (PTRC or PTEC)", "₹1,499", "₹1,769", "Company, firm, LLP, proprietor, professional or employer"] ],
    note: "Government charges, if any, are at actuals." },
  { group: "Professional Tax", name: "PTRC Yearly Plan: Monthly Payment and Form III", per: "per year, by number of employees", rows: [
    ["Up to 10 employees", "₹6,999", "₹8,259"], ["11 to 25 employees (recommended)", "₹9,999", "₹11,799"], ["26 to 50 employees", "₹14,999", "₹17,699"],
    ["51 to 100 employees", "₹23,999", "₹28,319"], ["More than 100 employees", "Quoted", "Quoted"] ],
    note: "Only some months? Month by month: up to 10 employees ₹499, 11 to 25 ₹799, 26 to 50 ₹1,199, 51 to 100 ₹1,999, each + 18% GST per month. The annual Form III alone is ₹1,499 + GST." },
  { group: "Professional Tax", name: "PTEC Yearly Payment", per: "per year, due by 31 July", rows: [
    ["Yearly PTEC payment on the portal, with challan and GRN", "₹499", "₹589"] ] },
  { group: "Professional Tax", name: "Professional Tax Other Services", per: "per service", rows: [
    ["Old months or old Form III pending, per year cleared", "₹1,999", "₹2,359"], ["Cancellation of PTRC or PTEC", "₹1,999", "₹2,359"],
    ["Reply to a professional tax notice", "Quoted", "Quoted"] ] },
  { group: "Udyam (MSME)", name: "Udyam (MSME) Registration", seoTitle: "Udyam (MSME) Certificate Price: {from} + GST, Govt Fee Nil", href: "/services/msme-udyam-registration", per: "per application", rows: [
    ["New Udyam registration: application, NIC activity code, Udyam number and certificate", "₹999", "₹1,179"],
    ["Update of your Udyam: address, activity, partners, bank, investment or turnover, up to 3 changes in one application", "₹799", "₹943"],
    ["Lost number or reprint: recover your Udyam number and reprint the certificate", "₹399", "₹471"],
    ["Closing or cancelling an Udyam", "₹799", "₹943"],
    ["Help with schemes after registration (NSIC, CGTMSE, MSME loan): we first tell you if you qualify", "Quoted", "Quoted"] ],
    note: "Government fee for Udyam: ₹0. The Udyam portal does not charge for registration or update. Our fee is only for our work." },
];
