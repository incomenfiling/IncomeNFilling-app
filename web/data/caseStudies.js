// Client cases shown on /case-studies, the homepage and matching service pages.
// Rules (owner, 18 Dec 2026): no client names, details generalised, figures rounded
// DOWN, never a result that has not happened. A running case says "In progress";
// update `status` and `result` only when it really closes.
// `services` = service-page slugs that show this case.
export const CASES = [
  {
    id: "gst-scrutiny-reporting-error",
    title: "GST scrutiny: more than half the amount was a reporting error",
    tags: ["GST", "Scrutiny", "Trading firm", "Kolkata"],
    status: "Reply filed",
    challenge: "The department questioned about Rs 2 lakh of input tax credit and tax across two years, plus interest.",
    did: [
      "Matched the annual return (GSTR-9) with GSTR-3B and GSTR-1, table by table.",
      "Showed that the credit ledger held enough balance throughout, so the disputed credit was claimed but never used. Interest applies to credit that is claimed and used, not to credit that only sat in the ledger.",
      "Filed the reply with annexures showing every working.",
    ],
    result: "Over Rs 1 lakh, more than half the amount, shown to be a reporting error and not tax due. Interest on the unused credit contested.",
    services: ["gst-notice-reply", "gst-return-filing"],
    short: "About Rs 2 lakh questioned; over half shown to be a reporting error, not tax due.",
    link: ["GST notice reply", "/services/gst-notice-reply"],
  },
  {
    id: "gst-appeal-recovery-on-hold",
    title: "GST appeal: recovery put on hold within the time limit",
    tags: ["GST", "Appeal", "Proprietorship", "Contractor"],
    status: "In progress",
    challenge: "An order confirmed tax plus an equal penalty, alleging fake input credit from one supplier. It also recorded that no reply had been filed, which was not correct.",
    did: [
      "Filed the appeal within the time limit with the 10% pre-deposit the law requires.",
      "Built the appeal on the facts: payment through the bank, goods actually received, and the reply the order overlooked.",
    ],
    result: "Recovery of the balance demand, over Rs 6 lakh with penalty, is on hold while the appeal is heard.",
    services: ["gst-notice-reply", "gst-appeal"],
    short: "Appeal filed in time; recovery of over Rs 6 lakh put on hold.",
    link: ["GST notice reply", "/services/gst-notice-reply"],
  },
  {
    id: "foreign-shares-updated-return",
    title: "Foreign employer shares left out of the return",
    tags: ["Income tax", "Foreign assets", "RSU", "Salaried"],
    status: "Advice given",
    challenge: "A salaried employee of a multinational sold company shares received through his employer's plan and left the sale and the shares out of his return. He was worried about Black Money Act penalties.",
    did: [
      "Checked seven years of his returns and his share plan statements.",
      "Found his foreign assets well below the Rs 20 lakh limit that the main reporting penalty applies above, and compared the one-time FAST-DS scheme with an updated return.",
      "Also found Indian share trades missing from the same return.",
    ],
    result: "Advised the updated return (ITR-U) route, avoiding a FAST-DS cost of over Rs 1.5 lakh.",
    services: ["foreign-income-rsu-filing", "fast-ds-foreign-asset-disclosure", "itr-filing", "belated-revised-itr-filing"],
    short: "Foreign shares left out of the return; updated return advised, avoiding a FAST-DS cost of over Rs 1.5 lakh.",
    link: ["Foreign income and RSU returns", "/services/foreign-income-rsu-filing"],
  },
  {
    id: "uk-employer-shares",
    title: "Shares from a UK employer, corrected before the deadline",
    tags: ["Income tax", "Foreign assets", "RSU", "Salaried"],
    status: "In progress",
    challenge: "An employee of a UK company held vested shares, some sold to pay UK tax. None of it appeared in his Indian returns.",
    did: [
      "Worked out the shares, sales and foreign income for three years, converting every pound at the SBI rate.",
      "Planned a revised return and updated returns instead of FAST-DS, whose Rs 1 lakh fee was more than double the value of his shares.",
    ],
    result: "Correction set to be filed before the 31 December deadline.",
    services: ["foreign-income-rsu-filing", "fast-ds-foreign-asset-disclosure", "itr-filing", "belated-revised-itr-filing"],
    short: "UK employer shares missing from three years of returns; correction planned before the deadline.",
    link: ["Foreign income and RSU returns", "/services/foreign-income-rsu-filing"],
  },
  {
    id: "monthly-accounts-first-month",
    title: "Monthly accounts: problems caught in the first month",
    tags: ["Accounting", "Tally", "TDS", "Retail business"],
    status: "Ongoing",
    challenge: "A retail business with about Rs 4.5 crore turnover takes cash, card and UPI across three banks. Its books did not match the bank statements, and TDS was worked out by hand.",
    did: [
      "Matched every sale with card, UPI and bank records each month.",
      "Checked the Tally day book voucher by voucher, and TDS party by party under the new Income-tax Act sections and payment codes.",
    ],
    result: "In the first month: TDS of over Rs 25,000 on a payment to a partner that had not been deducted, a supplier's bills entered twice, and cash payments the tax law disallows. All are now checked every month.",
    services: ["monthly-bookkeeping", "tds-return-filing"],
    short: "First month of books: missed partner TDS, duplicate bills and disallowed cash payments caught.",
    link: ["Accounting prices", "/pricing/accounting"],
  },
];
