// Inclusions, exclusions, needs and terms for each priced service on /pricing.
// Source: the 14 branded quotations. No bank or payment details here. Keep it in step with data/pricing.js.
import { PRICING } from "@/data/pricing";

const Y = "✓";
const N = "✗";
const solve = (...p) => p.map(([q, a]) => ({ q, a }));
const COMMON_TERMS = [
  "Fees are professional fees only. Government fees, tax, interest and late fees, if any, are not included.",
];

const reg = PRICING["gst-registration"];
const tick = (v) => (v === "Included" ? Y : v === "Not included" ? N : v);

const MONTHLY_MATRIX = {
  plans: ["A · Ready Excel", "B · Reconciliation", "C · Tally and Control"],
  recommended: 1,
  groups: [
    { h: "Filing", rows: [["GSTR-1 and GSTR-3B filing", Y, Y, Y]] },
    { h: "Sales and outward checks", rows: [
      ["Sales register vs GSTR-1 reconciliation", N, Y, Y],
      ["E-invoice vs GSTR-1 matching", N, Y, Y],
      ["Eligible invoice: e-invoice made or not", N, Y, Y],
      ["Eligible debit/credit note: e-invoice made or not", N, Y, Y],
      ["E-way bill vs GSTR-1 matching", N, Y, Y],
      ["Required e-way bill made or not", N, Y, Y],
      ["Debit/credit note: e-way bill applicable or not", N, Y, Y],
    ] },
    { h: "Purchase and inward checks", rows: [
      ["Purchase register vs GSTR-2B (invoice-wise)", N, Y, Y],
      ["RCM (reverse charge) reconciliation", N, Y, Y],
      ["Supporting invoice soft copy (PDF) check", N, N, Y],
    ] },
    { h: "ITC and reversal checks", rows: [
      ["ITC claimed in GSTR-3B", "As per GSTR-2B, no review", "Reviewed", "Reviewed"],
      ["GSTR-2B ITC vs ITC claimed in GSTR-3B", N, Y, Y],
      ["Capital goods ITC kept apart from regular inputs", N, Y, Y],
      ["Blocked credit (Section 17(5)) checked and kept apart", N, Y, Y],
      ["ITC time limit check (Section 16(4))", N, Y, Y],
      ["Supplier not paid in 180 days (Rule 37)", N, Y, Y],
      ["Exempt or common credit reversal (Rules 42, 43)", N, Y, Y],
      ["ITC reversal on credit notes", N, Y, Y],
      ["Ineligible ITC shown in GSTR-2B", N, Y, Y],
      ["Reversal entry prepared in Tally", N, N, Y],
    ] },
    { h: "Accounting and vendor control", rows: [
      ["Tally voucher-level GST review", N, N, Y],
      ["Vendor email follow-up (up to 15)", N, N, Y],
    ] },
    { h: "Reporting", rows: [
      ["Mismatch report", "No", "This month", "Every month, cumulative"],
      ["Backlog of several past months", "Quoted separately", "Quoted separately", "Quoted separately"],
    ] },
  ],
};

export const PRICE_DETAILS = {
  "GST Registration": {
    solve: reg.solve,
    matrices: reg.groups.map((g) => ({
      title: g.title,
      plans: g.plans.map((p) => p.name),
      recommended: g.plans.findIndex((p) => p.recommended),
      groups: [{ h: "", rows: g.rows.map((r) => [r[0], ...r.slice(1).map(tick)]) }],
    })),
    notes: reg.footnotes,
    extras: [
      { h: "Why choose Complete", p: [reg.why] },
      { h: "Add-on", p: [`${reg.addon.name}: ${reg.addon.desc} ${reg.addon.fee} (total ${reg.addon.total}).`] },
    ],
    need: reg.need,
    terms: reg.terms.filter((t) => !/working hours|rates on the day|Fees are professional/.test(t)),
  },

  "GST Return Filing (GSTR-1 and 3B)": {
    solve: solve(
      ["Data ready, no time?", "We file your returns."],
      ["Mismatch worry?", "We reconcile it, in Plans B and C."],
      ["Missing supplier bills?", "Exception report, in Plans B and C."],
      ["Chasing vendors?", "Plan C emails up to 15."],
    ),
    matrices: [MONTHLY_MATRIX],
    notes: ["Plan A files your Excel as it is, with no checks. Plan C GST is rounded to the nearest rupee.", "Plan B is Plan A's filing plus the checks we also sell on their own as GST Reconciliation only (₹4,300 a month). Taken together in Plan B they cost ₹5,000, which is less than the two bought separately."],
    extras: [
      { h: "More than 300 documents?", table: { head: ["Own documents / month", "Plan A", "Plan B", "Plan C"], rows: [
        ["Up to 300", "₹1,200", "₹5,000", "₹9,999"],
        ["Up to 600", "₹2,100", "₹8,000", "₹14,499"],
        ["Up to 1,000", "₹3,300", "₹12,000", "₹20,499"],
        ["Above 1,000", "Custom", "Custom", "Custom"],
      ] }, p: ["Prices + 18% GST. Only your own invoices, debit notes and credit notes count. Marketplace orders and exports do not. If your documents go above a slab, the next slab applies: 301 to 600 documents are billed at the 600 slab rate."] },
      { h: "Add if you need", table: { head: ["Add-on", "Fee (before GST)", "Total"], rows: [
        ["Marketplace Add-On: 3 platforms, 500 orders", "₹799", "₹943"],
        ["Marketplace Add-On: 8 platforms, 1,000 orders", "₹999", "₹1,179"],
      ] }, p: ["Over 1,000 marketplace orders a month: custom quote. Example: Plan B + Marketplace (3 platforms) = ₹5,799 + GST (₹6,843). Selling exports, or need only reconciliation? See Export Compliance and Reconciliation only on this page."] },
      { h: "Not sure which plan?", p: ["Need reconciliation? Plan B. Tally and vendor follow-up? Plan C. Otherwise Plan A."] },
    ],
    need: [
      "Your data in our standard Excel format, or a fully posted Tally backup.",
      "In Tally, the supplier's original bill number in the \"Supplier Invoice No.\" field.",
      "Missing GSTINs, duplicates or wrong dates: we tell you. You correct and resend, or ask for a one-time Data Clean-up quoted in writing first.",
    ],
    terms: [
      ...COMMON_TERMS,
      "Plans B and C are tax reconciliation, not bookkeeping.",
      "In Plan A we claim ITC exactly as shown in GSTR-2B. We do not check eligibility, blocked credit or reversal. Any ineligible ITC, interest or penalty is the client's responsibility. These checks are in Plans B and C. Please confirm the quotation in writing (WhatsApp is fine) before payment.",
      "Complete data must reach us by the 5th of every month.",
      "Late fees or interest caused by late or incorrect data are the client's responsibility.",
      "A backlog of several past months is quoted separately.",
    ],
  },

  "GST NIL Return Filing": {
    solve: solve(
      ["Late fees worry?", "We track every due date."],
      ["Is it really NIL?", "We check the portal."],
      ["Dormant GSTIN?", "We keep it filed."],
      ["No proof of filing?", "ARN on WhatsApp."],
    ),
    include: [
      "Check that your portal shows zero sales, purchases, RCM and ITC.",
      "Filing of GSTR-1 and GSTR-3B using OTP or DSC.",
      "Acknowledgement (ARN) on WhatsApp or email.",
      "Due-date tracking for every filing.",
    ],
    exclude: [
      "Claiming ITC, purchase matching or GSTR-2B reconciliation.",
      "Bank charges, reverse charge (RCM) or e-commerce transactions.",
      "Notice replies, past backlog returns or revoking a cancelled registration.",
    ],
    need: [
      "Your GSTIN and the mobile number registered on the GST portal, for the OTP.",
      "Confirmation before each filing: no sales, purchases or reverse charge.",
      "For a company or LLP, your DSC for the filing.",
    ],
    terms: [
      ...COMMON_TERMS.slice(0, 1),
      "GST at 18% is added to every fee, and the totals include it.",
      "Advance plans are paid upfront before filing starts.",
      "This covers NIL returns only. If a period has any sale, purchase or RCM, tell us before filing. Such returns are filed at our standard filing rates, which start at ₹1,200 + 18% GST per month (see GST Return Filing (GSTR-1 and 3B) above).",
    ],
  },

  "GST Reconciliation only": {
    solve: solve(
      ["Your own filer files, who checks the data?", "We compare your books with GSTR-1 and GSTR-2B."],
      ["Mismatch before a notice?", "We list every difference, invoice by invoice."],
      ["Wrong or missing ITC?", "We check blocked credit, time limit and reversals."],
      ["Missing e-invoice or e-way bill?", "We flag the invoices where they were not made."],
    ),
    includeNote: "The same checks as Plan B in GST Return Filing (GSTR-1 and 3B), without the filing.",
    includeGroups: [
      { h: "Sales and outward checks", items: [
        "Sales register vs GSTR-1 reconciliation", "E-invoice vs GSTR-1 matching", "Eligible invoice: e-invoice made or not",
        "Eligible debit/credit note: e-invoice made or not", "E-way bill vs GSTR-1 matching", "Required e-way bill made or not",
        "Debit/credit note: e-way bill applicable or not" ] },
      { h: "Purchase and inward checks", items: ["Purchase register vs GSTR-2B (invoice-wise)", "RCM (reverse charge) reconciliation"] },
      { h: "ITC and reversal checks", items: [
        "GSTR-2B ITC vs ITC claimed in GSTR-3B", "Blocked credit check (Section 17(5))", "ITC time limit check (Section 16(4))",
        "Supplier not paid in 180 days (Rule 37)", "Exempt or common credit reversal (Rules 42, 43)", "ITC reversal on credit notes",
        "Ineligible ITC shown in GSTR-2B" ] },
      { h: "Reporting", items: ["Mismatch report for the month, for you or your filer to act on"] },
    ],
    exclude: [
      "Filing of GSTR-1 and GSTR-3B (filing is in Plans A, B and C of GST Return Filing (GSTR-1 and 3B)).",
      "Reversal entry prepared in Tally.",
      "Supporting invoice soft copy (PDF) check.",
      "Tally voucher-level GST review.",
      "Vendor email follow-up.",
      "Backlog of several past months (quoted separately).",
      "Daily reconciliation (custom quote).",
    ],
    need: ["Your sales and purchase data in Excel or a posted Tally backup."],
    terms: [...COMMON_TERMS.slice(0, 1), "This is tax reconciliation, not bookkeeping.", "Complete data must reach us by the 5th of every month."],
  },

  "Input Tax Credit Sweep": {
    solve: solve(
      ["Credit sitting unclaimed?", "We go through every month's GSTR-2B against your purchase register."],
      ["Reversed credit never taken back?", "We find 180-day reversals where the supplier was paid later."],
      ["Cut-off on 30 November?", "We run the sweep before it. After it the credit is gone."],
      ["More than one GSTIN?", "Each is swept separately and reported together."],
    ),
    includeNote: "One pass over a full financial year's input tax credit, before the Section 16(4) cut-off.",
    includeGroups: [
      { h: "Full-year matching", items: [
        "Every month's GSTR-2B against your purchase register",
        "Invoice-wise list of credit in GSTR-2B that was never claimed",
        "Credit claimed in GSTR-3B with no matching entry in GSTR-2B",
        "Import IGST and reverse charge credit checked for the year" ] },
      { h: "Reversals to take back", items: [
        "Rule 37: supplier paid after a 180-day reversal, so the credit can be re-claimed",
        "Credit reversed against a credit note that was later cancelled",
        "Common and exempt credit under Rules 42 and 43 recomputed for the full year" ] },
      { h: "Eligibility, so nothing wrong is claimed", items: [
        "Blocked credit under Section 17(5) separated out",
        "Section 16(4) time limit tested invoice by invoice" ] },
      { h: "Reporting", items: [
        "One schedule of credit still claimable, naming the return it should go into",
        "A separate list of credit already time-barred, so you can see what was lost and why" ] },
    ],
    exclude: [
      "Filing the return in which the credit is finally claimed (that is in GST Return Filing (GSTR-1 and 3B)).",
      "Recovery of credit already barred by the Section 16(4) cut-off, which cannot be claimed at any fee.",
      "Vendor follow-up to get missing invoices uploaded by the supplier.",
      "Bookkeeping or Tally entry of the corrections.",
      "A financial year whose cut-off has already passed.",
    ],
    need: ["Purchase register for the full financial year, with GSTR-3B and GSTR-2B for every month of it."],
    terms: [...COMMON_TERMS.slice(0, 1), "Run this before 30 November. Credit missed after the cut-off cannot be claimed later.", "If the annual return for that year is already filed, the cut-off for that year is the filing date, which is earlier than 30 November."],
  },

  "E-commerce GST Filing": {
    solve: solve(
      ["Selling on many platforms?", "One GST return covers all your marketplaces together."],
      ["Marketplace tax deducted (TCS)?", "We claim your GSTR-8 TCS credit every month."],
      ["Returns and cancellations?", "We adjust them in the month's GSTR-1."],
      ["Worried about ITC?", "We claim it as per GSTR-2B, after your invoice actions in IMS."],
    ),
    include: [
      "Automated GST data run through our internal software.",
      "GSTR-1 and GSTR-3B preparation and filing.",
      "Basic 2B ITC review.",
      "Monthly TCS (GSTR-8) credit acceptance or claim.",
      "B2C tiers: state-wise tax classification for website sales and return adjustments.",
    ],
    exclude: [
      "Settlement reconciliation and items not listed above.",
      "ITC beyond what is in GSTR-2B. We claim ITC only as per GSTR-2B after invoice actions in IMS.",
      "One-to-one reconciliation of purchases, or following up with vendors who have not filed.",
      "GSTR-9 and GSTR-9C annual returns.",
      "Connecting to your website software, or cleaning website data that is incomplete or not in our Excel format.",
    ],
    extras: [{ h: "How orders are counted", p: ["One order means one sale or one return entry, across all platforms and your website, in a month. If your orders go above your tier during a month, we still file that month at the tier you chose. You move to the next tier from the following month, and we tell you before the change."] }],
    need: ["Your complete sales data for the month, in our Excel format, by the 5th."],
    terms: [
      ...COMMON_TERMS,
      "Fees are charged per month, for the tier you choose.",
      "Send your complete data by the 5th of every month.",
      "Late fees or interest caused by late, incomplete or incorrect data are the client's responsibility.",
    ],
  },

  "GST Export Compliance": {
    solve: solve(
      ["Export refund stuck?", "We keep capital goods and blocked credit apart."],
      ["Shipping bill mismatch?", "We match exports with ICEGATE records."],
      ["FIRC or e-BRC doubts?", "Plan B checks them against bank status."],
      ["E-invoice and e-way bill?", "Plan B generates them."],
    ),
    matrices: [{
      plans: ["A · Export GST Core", "B · Export GST Pro and Recon"], recommended: 1,
      groups: [
        { h: "Monthly filing", rows: [["GSTR-1 filing", Y, Y], ["GSTR-3B filing", Y, Y], ["IMS action and GSTR-2B ITC claim (eligible ITC)", Y, Y]] },
        { h: "ITC checks", rows: [
          ["Capital goods ITC kept apart from regular inputs", Y, Y],
          ["Blocked credit (Section 17(5)) kept apart from regular inputs", Y, Y],
          ["GSTR-2B ITC vs ITC claimed in GSTR-3B", N, Y],
          ["ITC time limit check (Section 16(4))", N, Y],
          ["Supplier not paid in 180 days (Rule 37)", N, Y],
          ["Exempt or common credit reversal (Rules 42, 43)", N, Y],
          ["ITC reversal on credit notes", Y, Y],
          ["Ineligible ITC shown in GSTR-2B", Y, Y],
        ] },
        { h: "Operations and checks", rows: [
          ["E-invoice and e-way bill generation and compliance", N, Y],
          ["Purchase register vs GSTR-2B and IMS, invoice-wise", N, Y],
          ["Export vs shipping bill check (goods), monthly against ICEGATE", Y, Y],
          ["FIRC / e-BRC check, monthly against bank status", N, Y],
        ] },
      ],
    }],
    extras: [
      { h: "Who should choose which plan", p: [
        "Plan A: for IT and SaaS companies and low-volume exporters who make their own e-invoices and want careful filing with refund-ready ITC segregation.",
        "Plan B: for goods and merchant exporters and growing agencies. You do not need Tally. You fill our standard Excel template. It adds the ITC review, e-invoice and e-way bill generation, 3-way reconciliation (books vs IMS, exports vs FIRC or shipping bill, GSTR-1 vs GSTR-3B), a vendor default tracker and the FIRC / e-BRC check.",
      ] },
      { h: "Why exporters choose us", p: ["Exports under LUT are zero-rated supplies. Two mistakes cause most of the trouble: mixing capital goods or blocked credit with regular inputs in GSTR-3B, which can weaken a later cash refund claim; and not matching export invoices with ICEGATE shipping bills or bank FIRC / e-BRC records, which can lead to an IGST demand with penalty. We handle both through remote, Excel-based compliance."] },
    ],
    need: ["Your data in our Excel template (up to 300 documents a month) and a Tally backup, by the 5th of every month."],
    terms: [
      ...COMMON_TERMS.slice(0, 1),
      "Monthly billing, 100% in advance, before return preparation. No lock-in.",
      "Not refundable once monthly data review or return preparation begins.",
      "Excel data must reach us by the 5th of every month. In Plan B, e-way bill and e-invoice requests need 4 working hours of notice.",
    ],
  },

  "GST LUT Filing": {
    solve: solve(
      ["Exporting without paying IGST?", "The LUT lets you export without paying IGST first."],
      ["Portal and DSC/EVC hassle?", "We prepare Form RFD-11 and file it for you."],
      ["Need proof of filing?", "You get the LUT ARN and acknowledgement copy."],
      ["Invoice or FIRC doubts? (Plan 2)", "One-page export invoice checklist and FIRC PDF guide."],
    ),
    matrices: [{
      plans: ["1 · LUT Filing", "2 · LUT + Export Invoice Pack"], recommended: 1,
      groups: [
        { h: "LUT filing", rows: [
          ["Form RFD-11 prepared for the correct financial year", Y, Y],
          ["Filed on the GST portal with DSC or EVC", Y, Y],
          ["LUT ARN and acknowledgement copy", Y, Y],
        ] },
        { h: "Export invoice pack", rows: [
          ["One-page list of what an export invoice must carry", N, Y],
          ["PDF guide: how to get the foreign remittance certificate (FIRC) from your bank", N, Y],
        ] },
      ],
    }],
    notes: ["Plan 2 GST is rounded to the nearest rupee."],
    exclude: [
      "Drafting your actual export invoices.",
      "Getting the FIRC or e-BRC issued by your bank.",
      "Customs clearance, shipping bill or freight for goods.",
      "FEMA notices from the RBI.",
      "Export refund (see GST Refund on this page).",
      "Each extra GSTIN: charged separately.",
    ],
    need: [
      "GST login, or OTP help while we file.",
      "Aadhaar and PAN of the person who signs. Companies and LLPs need a DSC; others can use EVC (OTP).",
      "Your GSTIN and the financial year you need.",
    ],
    terms: [
      "Fees are professional fees only. No government fee applies to LUT.",
      "An LUT is valid for one financial year and must be filed again each year.",
      "File it at the start of each financial year, before your first export. The most common problem we see is not that the form goes wrong, but that it is never filed: the business remembers only when an export is already made. Once the documents are ready, filing takes about 30 minutes.",
      "Missed it? CBIC has said a delay in filing the LUT may be condoned and the LUT allowed after the export, depending on the facts of each case (Circular No. 37/11/2018-GST, later replaced by Circular No. 125/44/2019-GST with similar wording). File it as soon as you notice, with a short letter explaining the delay. Acceptance is the officer's decision.",
      "A service counts as an export only when you are paid in foreign currency, or in rupees where the RBI allows it.",
      "100% advance. Not refundable once Form RFD-11 is filed and the ARN is generated.",
      "The checklist and guide are general information, not legal advice, and do not promise any result.",
    ],
  },

  "E-invoice and E-way Bill Desk": {
    solve: solve(
      ["Wrong e-way bill details?", "We check vehicle number, PIN code and distance before we generate."],
      ["Invoice without IRN?", "We generate the IRN and QR code for your B2B invoice."],
      ["Truck broke down on the way?", "We extend validity and update the vehicle, where the rules allow."],
      ["Dispatching after hours?", "Possible after you talk to our team."],
    ),
    include: [
      "IRN and QR code generation (e-invoice).",
      "Distance validation and Part A and Part B (e-way bill).",
      "Validity extension, for example if a truck breaks down.",
      "Transshipment update, when the vehicle changes.",
      "Cancellation within 24 hours.",
    ],
    exclude: [
      "Penalty or seizure that comes from wrong data you gave us, such as a wrong vehicle number or invoice value.",
      "Drafting commercial invoices. You give us the raw bill.",
      "Monthly GST returns (GSTR-1 and GSTR-3B).",
      "Refund of unused documents.",
    ],
    extras: [
      { h: "How documents are counted", p: ["Each of these counts as one document: generating an e-invoice, generating an e-way bill, extending validity, updating the vehicle, and cancelling. If a mistake is ours, we redo that work without counting it."] },
      { h: "Wallet rules", p: ["When your documents finish or the validity ends, renew the plan. Unused documents lapse and are not refunded. Plan C documents do not carry over to the next month. If you need more than 100 documents in a month, add a Standard Wallet (Plan B) or talk to us for a custom plan."] },
      { h: "Working hours and night dispatch", p: ["Standard hours: 10:00 to 19:00 IST, Monday to Saturday. Night support is possible only after you talk to our team. An extra charge per document applies, and we tell you the charge before we start. VIP 24x7 Night add-on, for regular or daily night dispatches: priced on your volume."] },
    ],
    need: ["Your invoice details, vehicle number, transporter details and PIN codes for each dispatch."],
    terms: [
      ...COMMON_TERMS,
      "100% advance. Not refundable once paid.",
      "The data you give us is your responsibility. We check what we can, but wrong data you supply remains your liability.",
    ],
  },

  "GST Amendment and Profile Update": {
    solve: solve(
      ["Worried it will be rejected?", "We check your documents before we file."],
      ["Officer raised a question (REG-03)?", "Plans B and C: we file the reply."],
      ["Need an NOC or Board Resolution?", "Plan C: we draft it for you."],
      ["Small change or big change?", "Three plans. Pick the one that fits your change."],
    ),
    matrices: [
      { title: "What we change", plans: ["A · Basic", "B · Filing", "C · Filing + Drafting"], recommended: 2, groups: [{ h: "", rows: [
        ["Bank account, mobile number, email, HSN / SAC codes", Y, Y, Y],
        ["Address of principal or additional place of business", N, Y, Y],
        ["Partners, directors or karta", N, Y, Y],
        ["Trade name or business activity", N, Y, Y],
      ] }] },
      { title: "What we do", plans: ["A · Basic", "B · Filing", "C · Filing + Drafting"], recommended: 2, groups: [{ h: "", rows: [
        ["Your documents checked before filing", Y, Y, Y],
        ["Application filed on the GST portal", Y, Y, Y],
        ["Reply to the officer's clarification notice (REG-03)", N, Y, Y],
        ["Landlord NOC, Board Resolution or Authorisation Letter drafted", N, N, Y],
        ["Application filed again once if it is rejected", N, N, Y],
        ["ARN slip and updated GST certificate", Y, Y, Y],
      ] }] },
    ],
    notes: ["In Plan B, if the application is rejected and must be filed again, the new filing is charged separately and the fee already paid is not refunded. In Plan B you give us your documents ready, including any NOC or resolution."],
    exclude: [
      "Stamp duty and notary charges.",
      "Moving your address to another state, or a change of PAN. These need a fresh registration.",
      "Visits to the GST office or Seva Kendra.",
      "DSC token cost, for companies and LLPs without an active DSC.",
    ],
    need: [
      "GST login, or OTP help while we file.",
      "The documents for your change, for example electricity bill, rent agreement, cancelled cheque or partnership deed.",
    ],
    terms: [
      ...COMMON_TERMS,
      "100% advance. Not refundable once the application is filed and the ARN is generated.",
      "One fee covers one amendment application. Several fields can be changed in one application.",
      "Core changes are approved by the tax officer, and the department decides how long that takes.",
    ],
  },

  "GST Cancellation": {
    solve: solve(
      ["Stock still in hand?", "We work out the ITC to reverse on closing stock and capital goods (Rule 44)."],
      ["Final return (GSTR-10)?", "We file it. A late fee runs every day it is late."],
      ["Returns still pending?", "We check your portal first and list overdue months."],
      ["Notice from the officer?", "We reply once, and it is in your plan."],
    ),
    matrices: [{
      plans: ["A · Clean Closure", "B · With Stock", "C · Bigger case"], recommended: -1,
      groups: [{ h: "", rows: [
        ["Portal check for pending returns and dues", Y, Y, Y],
        ["Cancellation application, Form GST REG-16", Y, Y, Y],
        ["Final return, Form GSTR-10", Y, Y, Y],
        ["Tracking until the cancellation order (REG-19)", Y, Y, Y],
        ["One notice reply, if one comes", Y, Y, Y],
        ["ITC reversal calculation on closing stock and capital goods (Rule 44)", N, Y, Y],
        ["Challan for the ITC reversal", N, Y, Y],
        ["Best for", "No ITC taken on stock or assets", "Stock or machinery", "Bigger or more complex"],
      ] }],
    }],
    extras: [
      { h: "Standard cases and bigger cases", p: ["Plans A and B cover a standard case: one GSTIN, turnover up to ₹2 crore, stock and assets on up to 50 items, and no notice or proceeding pending. Anything bigger is Plan C. We quote it after we see your data, tell you the amount before we start, and you decide whether to go ahead. Notice replies are part of that quote."] },
      { h: "How it works", p: ["1. We check your portal. 2. You choose a plan and pay. 3. We file REG-16. 4. The officer passes the order. 5. We file GSTR-10."] },
      { h: "Visits and out-of-pocket costs", p: ["Visit to the GST office, if the officer needs one and you want us to attend: ₹2,500 + GST per visit, for going and coming. Other costs paid on your behalf (government fee, travel outside the city, courier, notary and stamp): you pay on actuals with the receipt. We tell you before we spend."] },
    ],
    exclude: [
      "Overdue returns. These are charged separately, and we tell you the cost after the portal check.",
      "Government tax, interest, late fees and past dues. You pay these directly.",
      "Building your stock or asset list from old books. If we must reconstruct it, we quote after seeing your data.",
      "Revocation of a registration cancelled by the officer (see GST Revocation on this page).",
    ],
    need: ["GST login, or OTP help while we file.", "Plan B: a list of your closing stock and assets, with values."],
    terms: [
      ...COMMON_TERMS,
      "100% advance. Not refundable once the application is filed and the ARN is generated.",
      "One notice reply is included in Plans A and B. More replies or hearings are quoted separately.",
      "Approval is by the tax officer, and the department decides how long that takes.",
    ],
  },

  "GST Revocation": {
    solve: solve(
      ["Cancelled by the officer?", "We read the order, check your dates and file REG-21."],
      ["Returns still pending?", "We file them first, at a clear price per month. The portal needs them."],
      ["Notice after you apply?", "We reply once to the officer's notice (REG-23) with REG-24."],
      ["Deadline close or gone?", "We check your dates. An extension case is quoted separately."],
    ),
    matrices: [{
      plans: ["A · Revocation", "B · Bigger case"], recommended: -1,
      groups: [{ h: "", rows: [
        ["Review of the order and your dates", Y, Y],
        ["REG-21 reply with reasons", Y, Y],
        ["Filing of Form GST REG-21", Y, Y],
        ["One notice reply (REG-24)", Y, Y],
        ["Tracking until REG-22 order", Y, Y],
        ["Visit to the GST office, if needed", "₹500 to ₹2,500 per visit", "₹500 to ₹2,500 per visit"],
        ["Best for", "A standard case", "Extension, appeal or complex case"],
      ] }],
    }],
    extras: [
      { h: "Pending returns, if any", table: { head: ["Return type", "Fee + GST", "Total incl. GST"], rows: [
        ["NIL return (no sales or purchases)", "₹500 / month", "₹590 / month"],
        ["Return with data (up to 300 documents)", "₹1,200 / month", "₹1,416 / month"],
      ] }, p: ["The portal needs all pending returns filed before the officer can revoke. Example: 6 months of NIL returns = ₹3,999 + ₹3,000 = ₹6,999 + GST. Total ₹8,259."] },
      { h: "Time limits and standard cases", p: ["REG-21 is to be filed within 90 days of the cancellation order. We accept cases inside this window. If your date is close or past, we check it first and quote any extension separately. Plan A covers a standard case: one GSTIN, no appeal or proceeding running. Anything bigger is Plan B. We quote it after we see your papers and tell you the amount before we start."] },
      { h: "How it works", p: ["1. We read your order and check dates. 2. You pay the dues and send documents. 3. We file REG-21, usually within 3 to 5 working days. 4. The officer decides; the department sets the time. 5. After revocation we help you resume filing."] },
      { h: "Follow-up and visits", p: ["Physical visit to the GST office, if needed: ₹500 to ₹2,500 + GST per visit, depending on the office location in Kolkata or outside. Travel is paid on actuals. We tell you the visit fee before the first visit. Some cases need several visits; we cannot fix the number, and you can stop at any time. After each visit we send a short note on what happened. Government fees and any other cost paid on your behalf are on actuals, with the receipt."] },
    ],
    exclude: [
      "Tax, interest and late fees on past returns. You pay these directly to the government.",
      "Visits to the GST office. These are charged per visit, as shown above.",
      "Appeals and extension applications. These are quoted separately.",
    ],
    need: [
      "The cancellation order (REG-19) and any notice you received.",
      "GST login, or OTP help while we file.",
      "For pending months with sales or purchases: your data for each month.",
    ],
    terms: [
      "100% advance. Not refundable once REG-21 is filed and the ARN is generated.",
      "One notice reply is included in Plan A. More replies or hearings are quoted separately.",
      "The officer decides the case. We cannot promise the outcome or timing.",
    ],
  },

  "GST Refund": {
    solve: solve(
      ["Money stuck with the department?", "We check if you can claim a refund, and which type."],
      ["Invoices do not match?", "We match GSTR-1, GSTR-3B and GSTR-2B invoice by invoice before we file."],
      ["Deficiency memo or show-cause notice?", "We reply. One reply is in Plans A and B."],
      ["Two-year limit?", "We check your dates first. Most refunds must be filed within 2 years of the relevant date."],
    ),
    matrices: [{
      plans: ["A · Cash ledger", "B · Export or inverted duty", "C · Notice reply"], recommended: -1,
      groups: [{ h: "", rows: [
        ["Check of refund type and the 2-year time limit", Y, Y, Y],
        ["Invoice-level matching of GSTR-1, 3B and 2B", N, Y, Y],
        ["Refund working and statements", N, Y, Y],
        ["Filing of Form GST RFD-01", Y, Y, N],
        ["One reply to a deficiency memo (RFD-03)", Y, Y, N],
        ["One reply to a show-cause notice (RFD-08)", N, Y, Y],
        ["Tracking until the final order (RFD-06)", Y, Y, Y],
        ["Success fee, when the refund reaches your bank", "None", "2% + GST", "2% + GST"],
        ["Visit to the GST office, if needed", "₹500 to ₹2,500 per visit", "₹500 to ₹2,500 per visit", "₹500 to ₹2,500 per visit"],
        ["Best for", "Extra money in the cash ledger", "Exports, inverted duty", "A notice on a refund filed by someone else"],
      ] }],
    }],
    extras: [
      { h: "How the success fee works (Plans B and C)", p: ["Fixed fee + 2% + GST of the refund the department sanctions, paid when the money reaches your bank. If nothing is sanctioned, there is no success fee. If part is sanctioned, the 2% is on that part. In Plan C, it is on the refund released after your notice. The 2% applies to refunds up to ₹50 lakh. For a refund above ₹50 lakh, we agree the success-fee rate with you before we start. The success fee is not charged on interest. Example (Plan B): a ₹10 lakh refund = ₹4,999 + ₹20,000 = ₹24,999 + GST."] },
      { h: "Bigger claims", p: ["More than 100 invoices, several months in one claim, or a notice with a large dispute: we quote after we see your data, and tell you the amount before we start."] },
      { h: "Certificate for some claims", p: ["For some refund types above ₹2 lakh, the form needs a certificate from a qualified professional (Annexure 2) that the tax was not passed on to others. It is not needed for exports or for refund of unused input tax credit (inverted duty). We tell you at the start if your claim needs it. Its fee is separate."] },
      { h: "What the department does", p: ["It sends an acknowledgement or a deficiency memo within 15 days of your application. The final order is due within 60 days of a complete application, and interest is payable if it is late. The officer decides the claim. We cannot promise the amount or the timing."] },
      { h: "Visits", p: ["Physical visit to the GST office, if needed: ₹500 to ₹2,500 + GST per visit, depending on the office location. Travel is paid on actuals. We tell you the visit fee before the first visit. Some cases need several visits; we cannot fix the number, and you can stop at any time."] },
    ],
    exclude: [
      "The certificate fee, where it is needed.",
      "Tax, interest and late fees. You pay these directly to the government.",
      "Pending returns. The portal needs them filed. We file them at ₹500 a month (NIL) or ₹1,200 a month (with data).",
      "Appeals against a rejection. These are quoted separately.",
    ],
    need: [
      "GST login, or OTP help while we file.",
      "Your sales and purchase invoices for the claim period, in Excel.",
      "Exports: shipping bills, LUT, and BRC or FIRC.",
      "Inverted duty: HSN and rate list of your inputs and your products.",
      "Cash ledger: your ledger statement and the challans.",
      "For a notice: the notice and the refund application already filed.",
    ],
    terms: [
      ...COMMON_TERMS,
      "The fixed fee is paid in advance. The success fee is paid when the refund reaches your bank, on the amount sanctioned.",
      "We start after we receive the fee and your complete data.",
    ],
  },

  "GST Job Work ITC-04": {
    solve: solve(
      ["Goods not back in 1 year?", "We check every challan against the 1-year limit (3 years for capital goods) and tell you which are close."],
      ["Challans all over the place?", "We put them in one list, job worker by job worker."],
      ["Not sure when to file?", "Once a year up to ₹5 crore turnover, twice a year above. We track the date."],
      ["Need proof of filing?", "You get the ARN on WhatsApp."],
    ),
    matrices: [{
      plans: ["A · Small", "B · Regular", "C · High volume"], recommended: -1,
      groups: [{ h: "", rows: [
        ["Challan entries per ITC-04", "Up to 50", "51 to 200", "201 to 500"],
        ["Check of challans sent and received back", Y, Y, Y],
        ["List of goods pending with each job worker", Y, Y, Y],
        ["Check against the 1-year and 3-year limits at filing", Y, Y, Y],
        ["ITC-04 drafted and filed on the portal", Y, Y, Y],
        ["Mid-year check of goods near the time limit", N, Y, Y],
        ["Job-worker-wise matching and summary", N, N, Y],
      ] }],
    }],
    extras: [
      { h: "No Excel?", p: ["We can make it from your delivery challans. Photos, PDFs or diaries: ₹25 + GST per challan, minimum ₹500, on top of the plan fee. We count the challans and tell you the amount before we start. Example: 120 challans in Excel = ₹2,999 + GST. The same 120 from paper challans = ₹2,999 + ₹3,000 = ₹5,999 + GST."] },
      { h: "More than 500 entries", p: ["We quote after we count your entries, and tell you the amount before we start."] },
      { h: "Do you need to file?", p: ["Turnover up to ₹5 crore in the previous year: ITC-04 once a year, by 25 April. Turnover above ₹5 crore: twice a year, by 25 October and 25 April. If nothing moved in the period (no goods sent, and none received back from a job worker), there is nothing to file. Goods received back in the period must be filed, even if you sent nothing new."] },
      { h: "Why the time limit matters", p: ["If inputs do not come back within 1 year, or capital goods within 3 years, they are treated as supplied, from the day they were sent. Tax and interest become payable. Moulds, dies, jigs, fixtures and tools are outside this limit."] },
    ],
    exclude: [
      "Daily delivery challans and e-way bills. These are a separate service.",
      "Tax, interest or any penalty on goods not returned in time. You pay these directly.",
      "Past periods. Each past ITC-04 is filed at the plan fee for its entries.",
    ],
    need: [
      "Your challan list in our Excel format, before we start: job worker name and GSTIN (or state, if the job worker is unregistered), goods, input or capital goods, nature of job work, HSN, quantity, value, challan numbers and dates sent and received.",
      "GST login, or OTP help while we file.",
    ],
    terms: [
      "Fees are professional fees only. Government fees, tax, interest and penalty, if any, are not included.",
      "Fee is paid in advance, before we file.",
      "We start after we receive the fee and your complete data. To file by the due date, send them at least 5 working days before it.",
    ],
  },

  "GST Composition Scheme": {
    solve: solve(
      ["Monthly returns a worry?", "Only a quarterly CMP-08 and one annual GSTR-4."],
      ["Data not ready?", "Give us only your bank statement (Bank-Led)."],
      ["Which rate, how much tax?", "1% traders, 5% restaurants, 6% services. We calculate it."],
      ["Near the turnover limit?", "We warn you before ₹1.5 crore (goods) or ₹50 lakh (services)."],
    ),
    includeGroups: [
      { h: "Summary package includes", items: [
        "4 quarterly Form CMP-08 filings and 1 annual GSTR-4.", "Inward RCM tax calculation.", "Challan generation and filing receipts.",
        "Turnover alert before you cross ₹1.5 crore (goods) or ₹50 lakh (services)." ] },
      { h: "Bank-Led package includes", items: [
        "Everything in Summary.", "Categorising business credits from your bank statements.", "Separating loans, transfers and capital.", "Turnover working and tax liability schedule." ] },
    ],
    includeNote: "Each price covers the whole year: four quarterly CMP-08 filings and one annual GSTR-4. You can also pay per quarter, before each CMP-08. GSTR-4 is filed once all four quarters are paid.",
    exclude: [
      "Daily bookkeeping, Tally work or invoice-level data entry.",
      "ITC reconciliation. Composition dealers cannot claim ITC.",
      "Income tax returns.",
      "Notice replies.",
      "Filing without the data listed above.",
    ],
    need: [
      "Summary: a ready Excel with your sales and also your purchases. GSTR-4 asks for the year's purchases from registered suppliers (with and without reverse charge), from unregistered suppliers and any import of services.",
      "Bank-Led: your bank statements, your purchase details for GSTR-4, and an annual signed declaration of which credits are business turnover and which are personal or capital.",
    ],
    terms: [
      ...COMMON_TERMS,
      "Complete data must reach us in time for each filing due date. Late fees or interest caused by late, incomplete or incorrect data are the client's responsibility.",
      "If your bank statements are very large, we will tell you before we start work.",
    ],
  },

  "Digital Signature Certificate (DSC)": {
    solve: solve(
      ["Token not detected?", "Fixed, no charge."],
      ["Video KYC stuck?", "We guide you."],
      ["Need it fast?", "About 30 minutes once documents are verified, in working hours."],
      ["PDF signing trouble?", "We show you."],
    ),
    matrices: [{ plans: ["Assisted service", "Basic service"], recommended: 0, groups: [{ h: "", rows: [
      ["Pantasign Class 3 certificate, Hyp USB token and key ring (new DSC)", Y, Y],
      ["Document check by us", Y, N],
      ["Video KYC", "With our help", "You complete it"],
      ["Installation", "With our help", "Self-installation"],
      ["Delivery", "Kolkata same day*", "Courier from Kolkata, actual cost"],
      ["Ready in", "About 30 minutes*", "24 to 48 hours"],
      ["DSC support, full certificate life", "Included", "Included"],
      ["Support response", "Same day", "1 to 2 days"],
      ["PDF signing help", "Included", "Included"],
      ["Late-night DSC service", "Extra", "Not available"],
    ] }] }],
    notes: ["* Same day if your documents are verified by 3 PM and our delivery partner is available. About 30 minutes counts once documents are verified and the certifying authority responds, within working hours."],
    extras: [
      { h: "Assisted service prices (total)", table: { head: ["Certificate type", "1 year", "2 years", "3 years"], rows: [
        ["Signature (individual or organisation)", "₹1,890", "₹2,070", "₹2,660"],
        ["Combo: signature and encryption (individual or organisation)", "₹2,900", "₹3,250", "₹4,430"],
        ["DGFT signature", "₹3,130", "₹3,490", "₹4,670"],
        ["Foreign individual, signature", "₹5,900", "₹7,030", "₹9,680"],
        ["Foreign individual, combo", "₹10,090", "₹12,340", "₹17,650"],
      ] }, p: ["Already hold a Hyp token (for example, renewing)? Deduct ₹390 from any Assisted price. We do not sell tokens separately; a token comes only with a new certificate."] },
      { h: "Basic service prices (total)", table: { head: ["Certificate type", "1 year", "2 years", "3 years"], rows: [
        ["Signature (individual or organisation)", "₹1,590", "₹1,790", "₹2,390"],
        ["Combo: signature and encryption", "₹2,590", "₹2,990", "₹4,190"],
        ["DGFT signature", "₹2,890", "₹3,190", "₹4,390"],
      ] }, p: ["Foreign individual certificates are available in the Assisted service only."] },
      { h: "Optional services", table: { head: ["Service", "Price"], rows: [
        ["Late-night DSC issuance (9 PM to 8 AM), Kolkata only", "₹1,000 extra"],
        ["DSC technical support: driver, token, signing a PDF, portal problems", "Included for the full life of the certificate"],
        ["Late-night technical support until 2 AM (MCA, GST, Income Tax, EPFO), per incident", "₹1,000"],
      ] }, p: ["Technical support is by phone or screen share on working days, within our hours. Assisted support is attended before Basic. Late-night services depend on our team's availability: confirm with us before your deadline, because we start only after we confirm. Problems unrelated to the DSC, such as your computer or internet, are ₹500 per issue."] },
      { h: "Delivery", p: ["Kolkata: porter or courier, the same day if documents are verified by 3 PM and our delivery partner is available, otherwise the next working day. Other cities: courier from Kolkata. Or collect from our Kolkata office. Courier and porter charges are at actual cost. DSC work is done at our Kolkata office."] },
      { h: "Documents to keep ready: Proprietorship", items: [
        "With GST registration: applicant photo, PAN card and Aadhaar card; GST registration certificate.",
        "Without GST registration: applicant photo, PAN card and Aadhaar card; MSME certificate or any proprietorship business proof; bank statement (latest, within 3 months)." ] },
      { h: "Documents to keep ready: Partnership firm", items: [
        "With GST registration: applicant photo, PAN card and Aadhaar card; GST registration certificate; partnership deed.",
        "Without GST registration: applicant photo, PAN card and Aadhaar card; partnership deed; firm PAN card; firm bank statement (latest, within 3 months).",
        "If the applicant is not a partner: an authority letter signed by any one partner named in the deed." ] },
      { h: "Documents to keep ready: Company", items: [
        "With GST registration: applicant photo, PAN card and Aadhaar card; GST registration certificate.",
        "Without GST registration: applicant photo, PAN card and Aadhaar card; company PAN card; company bank statement (latest, within 3 months); incorporation certificate.",
        "If the applicant is not a director: an authority letter signed by a director or the company secretary on the MCA site, with that person's PAN card." ] },
      { h: "Documents to keep ready: AOP / BOI", items: [
        "With GST registration: applicant photo, PAN card and Aadhaar card; GST registration certificate; memorandum copy with member list.",
        "Without GST registration: applicant photo, PAN card and Aadhaar card; association PAN card; registration certificate; association bank statement (latest, within 3 months); memorandum copy with member list.",
        "If the applicant is not a member: an authority letter signed by a member, with that member's PAN card." ] },
      { h: "Documents to keep ready: NGO / Trust / Society", items: [
        "With GST registration: applicant photo, PAN card and Aadhaar card; GST registration certificate; society bye-laws, trust deed or memorandum copy with member list.",
        "Without GST registration: applicant photo, PAN card and Aadhaar card; trust or society PAN card; registration certificate; trust or society bank statement (latest, within 3 months); bye-laws, trust deed or memorandum copy with member list.",
        "If the applicant is not a member or trustee: an authority letter signed by a member or trustee, with that person's PAN card." ] },
      { h: "Documents to keep ready: other cases", items: [
        "Government DSC (authorised signatory): applicant photo, PAN card, government ID card, department PAN card copy. Video: speak the script shown and show the original PAN and ID card.",
        "Government DSC (employee account): applicant photo, PAN card and government ID card; the authorising person's photo, PAN card and government ID card; department PAN card copy; an authority letter in the applicant's name, signed and stamped by the authorising person; the same video.",
        "Company DSC where neither the applicant nor the authorising person is a director: Board Resolution or Power of Attorney in the authorising person's name, signed and stamped by a director or CS, with that director's or CS's PAN card.",
        "Organisation DSC video: speak the script shown, show your original PAN card and any proof of the organisation.",
        "Foreign company: applicant photo, passport and address proof; MOA and registration certificate; company bank statement (latest, within 3 months); list of directors on letterhead with stamp and signature; authority letter signed by a director if the applicant is not one. Video with original passport, address proof and any proof of the organisation.",
        "Foreign individual: video with original passport and address proof (water, telephone or electricity bill, or OCI card; latest, within 3 months).",
        "Individual DSC with PAN KYC: video with original PAN card and address proof (Aadhaar card, voter ID, driving licence or electricity bill).",
        "DGFT DSC: upload the IEC certificate with your documents and show it in the video. Other documents are the same as for your organisation type." ] },
      { h: "Good to know", items: ["Documents must be clear, complete and the latest.", "Where a video is needed, speak the script exactly as shown and keep your original documents in hand.", "We check your documents before we apply, so the application is not rejected for a missing paper."] },
    ],
    need: ["PAN, Aadhaar, photo, email and mobile number of the applicant, plus the documents for your organisation type above."],
    terms: [
      "Total price: certificate, token and our fee. There is no government fee on a digital signature.",
      "Payment is made in advance for every order.",
      "The certificate is issued on your own documents, after video KYC by the certificate holder. The time taken depends on the provider and on complete documents.",
      "A lost token or a forgotten password needs a new DSC. That is a new application.",
      "Times such as \"within 30 minutes\" count within working hours.",
      "Orders cancelled after the KYC link is sent are not refunded.",
    ],
    ratesLine: "These are the rates on the day you read this page. If a rate changes before you pay, including a change by our certificate provider, we will update you first. An order that is already paid keeps the rate it was paid at.",
  },

  "Accounting and Cash-Flow Desk": {
    solve: solve(
      ["Cash stuck with customers?", "Every month you see who owes you, and for how many days."],
      ["Party ledgers not agreeing?", "We match your books with your bank and GSTR-2B, so differences show up early."],
      ["Unknown bank entries?", "One query sheet by the 10th. Once you answer, the books are locked."],
      ["Returns and TDS taking your time?", "We prepare GSTR-1, GSTR-3B and TDS from your books and file them once you approve."],
    ),
    matrices: [{ plans: ["You send Excel", "You send photos or PDFs", "You send physical bills"], recommended: 0, groups: [["Your fee each month, before GST", [["Freelancer, professional or single shop · up to 200 entries", "₹10,600", "₹15,100", "₹20,500"], ["Retail shop or small trader · up to 400 entries", "₹12,400", "₹20,500", "₹30,400"], ["Wholesaler or distributor · up to 700 entries", "₹16,000", "₹30,400", "₹43,000"], ["Manufacturer or multi-branch · up to 1,200 entries", "₹20,500", "₹43,000", "Quoted"], ["Each entry above your band", "₹16", "₹34", "₹52"]]], ["In every fee above", [["Bank, CC or OD accounts", "2", "2", "2"], ["GSTIN", "1", "1", "1"], ["One-time setup fee, before GST", "₹5,200", "₹5,200", "₹5,200"]]], ["Your books", [["Books in Tally", "✓", "✓", "✓"], ["Bank reconciliation", "✓", "✓", "✓"], ["Query sheet for unknown entries by the 10th", "✓", "✓", "✓"], ["Senior accountant check, books locked by the 15th once you answer", "✓", "✓", "✓"]]], ["GST", [["GSTR-1 and GSTR-3B working and filing", "✓", "✓", "✓"], ["GSTR-2B matching", "✓", "✓", "✓"], ["Extra GSTIN", "₹1,600", "₹1,600", "₹1,600"], ["GSTR-9 annual return", "Own price page", "Own price page", "Own price page"], ["GST refund, notices and replies", "Own price page", "Own price page", "Own price page"]]], ["TDS and advance tax", [["TDS working and quarterly return filing (26Q, now Form 140)", "✓", "✓", "✓"], ["TDS certificates (Form 16A, now Form 131) for your parties", "✓", "✓", "✓"], ["TDS credit matched with Form 26AS", "✓", "✓", "✓"], ["Correction of our own mistakes in your TDS return", "✓", "✓", "✓"], ["Advance tax calculation every quarter", "✓", "✓", "✓"], ["Salary TDS return (24Q, now Form 138) and Form 16 (now Form 130)", "✓", "✓", "✓"], ["Replies to TDS notices on returns we filed", "✓", "✓", "✓"], ["TDS notices for periods before we started", "Own price page", "Own price page", "Own price page"]]], ["Reports you receive", [["Debtor and creditor ageing", "✓", "✓", "✓"], ["Sales and expense breakup", "✓", "✓", "✓"], ["Cash-flow and money-stuck report", "✓", "✓", "✓"], ["Monthly P&L and Balance Sheet", "✓", "✓", "✓"], ["Detailed MIS: branch, product or party wise", "Add-on", "Add-on", "Add-on"]]], ["Not in your monthly fee", [["Payroll: salary, payslips, PF and ESIC returns", "Add-on", "Add-on", "Add-on"], ["PF and ESI registration or monthly challans", "Add-on", "Add-on", "Add-on"], ["Invoices, e-invoices and e-way bills prepared by us", "Add-on", "Add-on", "Add-on"], ["Extra bank accounts and payment gateways", "₹700 each", "₹700 each", "₹700 each"], ["Income tax return, GSTR-9, notices, ROC, registrations", "Own price page", "Own price page", "Own price page"], ["Old books (backlog)", "Band rate + 25%", "Band rate + 25%", "Band rate + 25%"]]]].map(([h, rows]) => ({ h, rows })) }],
    notes: ["You pick the column, not us: it depends only on how your bills reach us, and you can change it any month. Your column is confirmed after your first month, from your own files, and never decided on the phone. Add-on means it is not in the plan fee, and we tell you that fee in writing before we start. Own price page means that service is priced on its own page and you pay the same for it as anyone who buys it on its own. Filing means we file once you approve the draft and the tax is paid."],
    extras: [
      { h: "How we work", items: [
        "Our team works in the background. We keep your books in Tally, on our own secure server. We do not need to visit you.",
        "You send soft copies of bills, bank statements and sales and purchase files by email, WhatsApp or Google Drive, by the 7th of each month.",
        "We confirm in writing what we received, so nothing gets lost on WhatsApp.",
        "By the 10th we send one query sheet for unknown entries. By the 15th, once you answer, we lock the books and send your reports.",
        "A senior accountant checks your books before they are locked.",
        "Your data stays yours and confidential. On request, we hand back your Tally data." ] },
      { h: "What counts as an entry, and which band fits you", p: [
        "One entry is one bill, one bank line, one payment or receipt, or one adjustment. Items inside a normal bill do not count, so a bill with 20 items is one entry. For UPI, card and gateway money, each settlement is one entry, not each customer payment. Ask any other firm how they count before you compare a price: many count every line inside a bill.",
        "You do not have to count anything to find your row. A freelancer, professional or single shop is almost always under 200 entries. A retail shop or small trader is 200 to 400. A wholesaler or distributor is 400 to 700. A manufacturer or a business with several branches is 700 to 1,200. Pick the line that sounds like you, and before we start we count your last 3 months and confirm it in writing." ] },
      { h: "What your trade usually needs", table: { head: ["Your business", "What this service solves for you", "Fee + GST"], rows: [
        ["Trader or wholesaler", "Party ledgers that agree with the bank, GSTR-2B matched every month so input credit is not lost, and a debtor list that shows who owes you and for how many days", "In your band above"],
        ["Manufacturer", "Purchase, job work and expense heads kept separate so you can see cost, with TDS worked out and filed on contractor and transport bills", "In your band above"],
        ["Shop or counter sale", "Daily cash and UPI settlements booked against sales, so the counter total agrees with the bank", "In your band above"],
        ["You sell on Amazon, Flipkart, Meesho, Shopify or similar", "Match every payout to your orders, check commission, shipping and TCS, list returns and short payments", "₹3,000 a month for each platform, up to 500 orders"],
        ["Restaurant, cloud kitchen or several outlets", "Daily sales, delivery-app settlements, outlet-wise profit", "Quoted after a short call"],
        ["Exporter, payment gateway or extra GSTIN", "Set up and booked as part of your plan", "Quoted after we see your data"],
      ] }, p: ["Handwritten books, bills with many item lines, TDS-heavy files, or more than 1,200 entries on physical bills? Send us a sample of your data. We study it and send a written quote within 2 working days. Above 1,200 entries on physical bills we do not sell a plan at all, because at that size a person works on your books full time. Nothing is charged without your written yes.", "Example: an online seller on 2 platforms who sends his bills as photos, with about 180 other entries. Up to 200 entries, photos column ₹15,100 + 2 platforms ₹6,000 = ₹21,100 + GST ₹3,798 = ₹24,898 a month, with setup ₹5,200 + GST once."] },
    ],
    exclude: ["Collecting payments from your parties, calls or visits to them, cash handling and bank visits.", "Stock valuation, budgeting and forecasting.", "Audit and assurance work, and appearing before any authority beyond written replies.", "Payroll, and PF and ESI work of any kind, unless you add it."],
    need: ["Soft copies of bills, bank statements and sales and purchase files, by the 7th of each month.", "For salary TDS: the salary sheet and your employees' investment declarations (Form 12BB) before each quarter ends."],
    terms: [
      "Fees are professional fees, before 18% GST. Government fees, tax, interest and late fees are not included.",
      "There is no minimum period. The monthly fee is paid in advance, before the month starts, and we start work after payment. The one-time setup fee is paid before we start and is not refunded.",
      "To stop, tell us in writing before the 25th. We stop from the next month. A month already paid is not refunded.",
      "If your data reaches us after the 7th, we cannot promise your filing before the due date. Any late fee is yours.",
      "Your column is confirmed after your first month, from your own files. Your band is set by your busiest month in the last 3 months. Entries above your band are charged at the rate for your column, and we tell you before the month ends.",
      "Wrong declarations for salary TDS are the employee's and your responsibility.",
      "Re-work because of wrong or late data, and changes after the books are locked, are ₹750 per hour.",
    ],
  },
  "Private Limited ROC Annual Compliance": {
    solve: solve(
      ["Afraid of missing a deadline?", "You get a dated calendar for the year, and we remind you before each date."],
      ["Not sure which filings apply to you?", "We tell you which ones apply and which do not. You do not pay for a filing you do not need."],
      ["Fear of surprise bills?", "One fee a year for the regular filings. Event filings have a price list."],
      ["Minutes and registers pending?", "We draft the notices, minutes and registers, and keep them updated."],
    ),
    includeNote: "One yearly fee covers: board meetings and AGM paperwork, AOC-4 and MGT-7A, auditor appointment (ADT-1), DIR-3 KYC for 2 directors when it falls due, director disclosures and statutory registers. In the first year also: first board meeting, first auditor, share certificates and INC-20A.",
    extras: [
      { h: "Event filings: when something changes", table: { head: ["Event", "Our fee + 18% GST"], rows: [
        ["Board resolution, each", "₹750"], ["DIR-3 KYC for an extra director, each", "₹1,499"], ["Share transfer", "₹2,499"],
        ["Change of registered office within the same ROC", "₹3,499"], ["Appointment or resignation of a director", "₹4,499"],
        ["Increase in authorised capital", "₹5,499"], ["Allotment of shares", "₹4,999"],
        ["Increase in authorised capital and allotment of shares, together", "₹8,999"], ["Loan charge creation (CHG-1)", "₹4,999"],
        ["Change in MOA, AOA, company name or object", "₹5,499"],
      ] }, p: ["Government fees are extra, at actuals. Where a practising professional must sign, that cost is inside our fee. Your plan includes 2 event filings a year at no fee from us. After that, 20% off these rates."] },
      { h: "What we do for you, and when", table: { head: ["Filing or task", "When it is due", "If missed"], rows: [
        ["Board meetings: notice, agenda and minutes", "During the year", "Fine on the company and directors"],
        ["Annual General Meeting: notice, minutes and attendance register", "First AGM within 9 months of the financial year end; later AGMs within 6 months", "Fine on the company and directors"],
        ["AOC-4 (financial statements) and MGT-7A (annual return)", "AOC-4 within 30 days of the AGM; MGT-7A within 60 days", "₹100 per day extra fee on each form"],
        ["Auditor appointment form ADT-1 at each AGM", "Within 15 days of the AGM", "Fine on the company"],
        ["DIR-3 KYC for 2 directors", "Once every 3 years, by 30 June of the due year", "₹5,000 per director, and the DIN is deactivated"],
        ["Director interest disclosure (MBP-1) and statutory registers", "Each financial year", "Fine on the company and directors"],
        ["First year: first board meeting", "Within 30 days of incorporation", "Fine on the company and directors"],
        ["First year: first auditor appointment", "Board within 30 days; ADT-1 within 15 days after", "Fine on the company"],
        ["First year: share certificates for every shareholder", "Within 60 days of incorporation", "Fine on the company and directors"],
        ["First year: commencement of business filing (INC-20A)", "Within 180 days of incorporation", "₹50,000 on the company, and ₹1,000 a day on each officer"],
        ["MSME-1, only if you owe a micro or small supplier for more than 45 days", "30 April and 31 October", "Penalty under the MSMED Act"],
        ["DPT-3, only if the company has loans or deposits to report", "By 30 June", "Fine and extra fee"],
      ] }, p: ["For AOC-4 and MGT-7A we need your audited financial statements. We file within the due date once you give them to us. If they come late, the late fee is on the company. We tell you which of the \"only if it applies\" filings apply to you."] },
    ],
    exclude: [
      "Writing your books and finalising accounts (see Accounting).",
      "Statutory audit and tax audit under section 44AB: done by an independent professional who sets their own fee.",
      "Company income tax return (ITR-6).",
      "GST registration and returns, TDS and payroll.",
      "Funding, ESOP, valuation and share restructuring work.",
      "Government fees, stamp duty, late fees and penalties. The company pays these at actuals.",
      "Companies that are not small companies (paid-up capital above ₹4 crore or turnover above ₹40 crore).",
    ],
    need: ["Your audited financial statements and documents on time, so we can file within the due dates."],
    terms: [
      "The annual fee is paid in full, in advance. It is not refunded once the plan year starts.",
      "The fee stays ₹11,999 + GST each year. We give 30 days notice before any change.",
      "DIR-3 KYC is covered for 2 directors. Each extra director is ₹1,499.",
      "Our fee does not include government fees, stamp duty or late fees.",
      "You send documents and audited statements on time. We cannot be responsible for late fees that come from late documents.",
    ],
  },


  "LLP ROC Annual Compliance": {
    solve: solve(
      ["Afraid of missing a deadline?", "You get a dated calendar for the year, and we remind you before each date."],
      ["Worried about strike-off or a blocked DIN?", "An LLP that does not file Form 8 and Form 11 for 2 years can be struck off. A missed DIR-3 KYC deactivates the DIN. We track both."],
      ["Fear of surprise bills?", "One fee a year for the regular filings. Event filings have a price list."],
      ["Not sure which forms apply?", "We tell you which forms fall due for your LLP and when, based on your incorporation date."],
    ),
    includeNote: "One yearly fee covers: Form 11 (annual return), Form 8 (statement of account and solvency), DIR-3 KYC for 2 designated partners when it falls due, a dated filing calendar with reminders, and 1 event filing from the list below at no fee from us.",
    extras: [
      { h: "Event filings: when something changes", table: { head: ["Event", "Our fee + 18% GST"], rows: [
        ["DIR-3 KYC for an extra designated partner, each", "₹1,499"], ["Change of registered office (Form 15)", "₹2,999"],
        ["Appointment, resignation or change of a partner or designated partner (Form 4)", "₹3,499"],
        ["Change in the LLP agreement or capital contribution (Form 3)", "₹3,499"], ["Change of LLP name (Form 5)", "₹3,999"],
      ] }, p: ["Government fees are extra, at actuals. Where a practising professional must sign, that cost is inside our fee. Your plan includes 1 event filing a year at no fee from us. After that, 20% off these rates."] },
      { h: "What we do for you, and when", table: { head: ["Filing or task", "When it is due", "If missed"], rows: [
        ["Form 11: annual return", "By 30 May, for the year ended 31 March", "Late fee, a multiple of the normal fee that grows with every delay"],
        ["Form 8: statement of account and solvency", "By 30 October", "Late fee, a multiple of the normal fee that grows with every delay"],
        ["DIR-3 KYC for 2 designated partners", "Once every 3 years, by 30 June of the due year", "₹5,000 per partner, and the DIN is deactivated"],
        ["Any change in partners or in the LLP agreement", "Within 30 days of the change", "Late fee"],
        ["Form 11 and Form 8 in your first year", "Depends on your incorporation date. We tell you which fall due", "None, if not due"],
      ] }, p: ["The LLP agreement filing (Form 3) is part of your incorporation, not this plan. For Form 8 we need your finalised accounts. If your turnover is above ₹40 lakh or contribution above ₹25 lakh, the accounts must be audited first by an independent professional. We file within the due date once you give them to us. If they come late, the late fee is on the LLP."] },
    ],
    exclude: [
      "Writing your books and finalising accounts (see Accounting).",
      "LLP audit and tax audit under section 44AB: done by an independent professional who sets their own fee. LLP audit is needed if turnover is above ₹40 lakh or contribution above ₹25 lakh.",
      "LLP income tax return (ITR-5): from ₹4,999 + GST when your accounts are ready.",
      "GST registration and returns, TDS and payroll.",
      "Government fees, late fees and penalties. The LLP pays these at actuals.",
      "Form 11 where a practising Company Secretary must certify (turnover above ₹5 crore or contribution above ₹50 lakh). Quoted separately.",
      "Closure or strike-off of the LLP, and conversion to a company.",
    ],
    need: ["Your finalised accounts, and the audit report if audit applies, on time."],
    terms: [
      "The annual fee is paid in full, in advance. It is not refunded once the plan year starts.",
      "The fee stays ₹5,999 + GST each year. We give 30 days notice before any change.",
      "DIR-3 KYC is covered for 2 designated partners. Each extra partner is ₹1,499.",
      "Our fee does not include government fees or late fees.",
      "We cannot be responsible for late fees that come from late documents.",
    ],
  },


  "Complex Case Filing": {
    solve: solve(
      ["Three accountants have looked at it and nobody will file it?", "That is the case this plan is for. We read every statement first, tell you in writing what the return will contain and what it will cost, and only then start."],
      ["Several of our plans each cover part of your year?", "Then none of them is the right fee. Brokers, crypto, foreign assets and business income in one year is one job, not four, and it is priced as one after we have seen it."],
      ["Forms 67, 10E and 10-IEA all in the same year?", "We work out which ones actually apply, in what order, and what each one needs to be filed before. Filing them in the wrong order is the usual reason relief is refused."],
      ["Worried the computation will not match what you were told?", "You get a custom computation sheet showing every source, every set-off and how the final figure was reached, before anything is filed."],
    ),
    include: [
      "A reading of all your statements before any fee is confirmed, and the fee in writing before work starts.",
      "Every income source in one return: salary, capital gains, business or professional income, foreign income and other sources.",
      "A custom computation sheet showing each source, the set-off and carry-forward working, and the final figure.",
      "The forms the year actually needs, worked out and filed in the right order.",
      "AIS, TIS and 26AS cross-check, filing, e-verification and the working papers sent back to you.",
    ],
    exclude: [
      "Tax audit under section 44AB and the audit report.",
      "Replies to notices, appeals and assessments, which are quoted separately.",
      "Valuation reports and accountant certification, where the law needs them from a separate professional.",
      "Writing your books of account from scratch.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, the mobile number linked to Aadhaar, and your income tax portal login.",
      "Last year's return and computation, which is usually the fastest way to see the shape of the case.",
      "Every broker, crypto, foreign and bank statement for the year.",
      "Form 16 and salary slips, and books or bank statements for any business income.",
      "Anything you have already been told by another adviser, so we can tell you where we agree and where we do not.",
    ],
    terms: [
      ...COMMON_TERMS,
      "The published figure is a starting price. The final fee is confirmed in writing after a consultation, before any work begins.",
      "If the case turns out to fit one of our standard packages, we tell you and charge that package instead. We do not keep the higher fee because you asked here first.",
      "No outcome is promised. We tell you what the law says and where a view is being taken rather than a rule applied.",
    ],
  },

  "Income Tax Notice Reply": {
    solve: solve(
      ["A notice arrived and you do not know how serious it is?", "Send it to us before you do anything. Most notices are routine and need one clear reply. Some are not. The first thing we tell you is which kind you have."],
      ["Tempted to just agree with the department to make it stop?", "Agreeing to a demand you do not actually owe is the most expensive mistake people make with a notice. We check the demand against your filed return, AIS and 26AS first."],
      ["Deadline on the notice is close?", "Tell us the date on the notice when you send it. The reply window is what decides the order we work in, not when you happened to call."],
      ["Not sure if replying will make it worse?", "A notice that is answered on the record with the right documents usually closes. One that is ignored becomes a demand, and then recovery."],
    ),
    include: [
      "Reading the notice and telling you plainly which section it is under and what it is actually asking.",
      "Checking it against your filed return, AIS, TIS and 26AS before any reply is drafted.",
      "Drafting the reply with the documents it needs, and filing it on the portal.",
      "One round of submission, and the acknowledgement sent back to you.",
      "A plain answer on whether the notice needs a revised return instead of a reply.",
    ],
    exclude: [
      "A second round of submission after the department responds, which is quoted before we start it.",
      "A revised or updated return, if the notice turns out to need one.",
      "More than one assessment year. Each year is its own fee.",
      "Scrutiny assessments and appeals, which are separate services.",
      "Tax, interest and penalties. You pay these to the government.",
    ],
    need: [
      "The notice itself, as the PDF from the portal or a clear photograph of every page.",
      "Your income tax portal login, and PAN and Aadhaar.",
      "The return and computation for the year the notice covers.",
      "Any document the notice specifically asks for.",
      "Anything you have already filed or said in response, so we do not contradict it.",
    ],
    terms: [
      ...COMMON_TERMS,
      "The published figure is a starting price. The final fee is confirmed after a consultation, once we see the notice, the section it is under and the years it covers.",
      "The fee covers one reply and one round of submission for one assessment year.",
      "Where the notice arises on a return we did not prepare, the higher of this fee and the matching return fee applies.",
      "No outcome is promised. We prepare the reply properly and file it on time; the department decides.",
    ],
  },

  "Income Tax Scrutiny Assessment": {
    solve: solve(
      ["A scrutiny notice feels like an accusation?", "It usually is not. Cases are picked on risk parameters and at random, and the type of return or the form you used does not cause it. What matters is the record you can produce."],
      ["Months of questions and no idea where it ends?", "A scrutiny runs over several rounds. We keep one file: what was asked, what was given, what is still open. You get that file, so nobody has to remember."],
      ["We filed your return, so does that help?", "Yes, and the fee reflects it. The computation, the proofs and the reconciliation already exist in our working papers, so the case starts from a record instead of from scratch."],
      ["Returns were filed elsewhere and nobody will take the case?", "We take those. The first weeks are spent reading someone else's record, which is why that fee is higher, and we tell you the figure before we start."],
    ),
    include: [
      "Reading the notice and the full record for the year, and telling you where the exposure actually is.",
      "Document review and the preparation of each submission.",
      "Replies filed on the portal across the rounds the case needs.",
      "One file kept through the case: what was asked, what was submitted, what remains open.",
      "A plain assessment of the likely range of outcomes, and where a position is weak.",
    ],
    exclude: [
      "Appeals after the assessment order, which are a separate service.",
      "Tax audit, valuation reports and accountant certification where the law needs them from a separate professional.",
      "More than one assessment year. Each year is its own case and its own fee.",
      "Representation that needs a physical appearance outside Kolkata, which is quoted separately.",
      "Tax, interest and penalties. You pay these to the government.",
    ],
    need: [
      "The scrutiny notice and every notice already received for that year.",
      "The return, computation and all schedules for the year.",
      "Bank statements, books, invoices and agreements for the year.",
      "Anything already submitted in the case, and by whom.",
      "Your income tax portal login.",
    ],
    terms: [
      ...COMMON_TERMS,
      "The published figures are starting prices. The final fee is confirmed after a consultation, once we see the scope of the case.",
      "The lower figure applies where we filed that year's return. Where it was filed elsewhere, the higher figure applies, because the year has to be reconstructed before it can be defended.",
      "A case runs over months and several rounds of submission. The fee is settled case by case, in writing, before we start.",
      "No outcome is promised, and no view is given on how the department will decide.",
    ],
  },

  "GST Annual Return (GSTR-9 and GSTR-9C)": {
    solve: solve(
      ["Twelve months of returns that never tied up with the books?", "That is the whole job. We reconcile your GSTR-1 and GSTR-3B against your books table by table, and show you each difference and where it came from before anything is filed."],
      ["Not sure the annual return even applies to you?", "It is not compulsory where your aggregate turnover for the year is 2 crore or less, from FY 2024-25 onwards. We check your turnover first and tell you plainly whether you need to file."],
      ["Input credit claimed that the supplier never reported?", "We match your purchase register against GSTR-2B for the full year and list the credit at risk, so you know the exposure before the department finds it."],
      ["Monthly returns filed by someone else and now nobody will touch the year?", "We take those years. We pull the twelve months off the portal, rebuild the purchase register and reconcile it. The fee is higher than for a year we filed, and we tell you the figure before we start."],
    ),
    include: [
      "Table-by-table reconciliation of GSTR-1 and GSTR-3B against your books for the full year.",
      "GSTR-2B matching for the year, with a list of the input credit at risk.",
      "Outward supply, tax rate and HSN summary working.",
      "GSTR-9 prepared and filed, with the differences explained to you first.",
      "GSTR-9C, the self-certified reconciliation statement, where turnover crosses 5 crore.",
      "The filed return and the working papers sent back to you.",
    ],
    exclude: [
      "Monthly GSTR-1 and GSTR-3B filing, which is the Monthly GST Return Filing plan.",
      "Writing or correcting your books of account.",
      "Any additional GSTIN beyond the one covered by the fee.",
      "Replies to notices arising from the annual return, which are quoted separately.",
      "Statutory audit and the signing of financial statements.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "GST portal login, and the GSTIN the return is for.",
      "Sales and purchase registers for the full financial year.",
      "Trial balance, profit and loss account and balance sheet for the year.",
      "Your own turnover figure, and the figure as per the books, if they differ.",
      "Details of any credit notes, debit notes and amendments made during the year.",
    ],
    terms: [
      ...COMMON_TERMS,
      "The lower fee in each band applies where we filed your GSTR-1 and GSTR-3B for all twelve months of that financial year.",
      "The band is set by your aggregate turnover for the year the return is for, not by the current year.",
      "One GSTIN per fee. Each additional GSTIN is quoted before we start.",
      "The annual return is due by 31 December following the financial year. Give us the registers and the trial balance in good time. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "Income Tax Return Filing": {
    solve: solve(
      ["Not sure which ITR form or package is yours?", "Pick by your income. If your income needs a different form, we move you to the matching package."],
      ["Worried a missed income will bring a notice?", "Every package starts with a cross-check of your AIS, TIS and 26AS, so income the department already sees is not left out."],
      ["Old or new tax regime: which saves more?", "The Tax Optimization Pack compares both regimes and reviews your deductions before we file."],
      ["Capital gains, F&O, crypto or no books at all?", "Investor and trader packages cover the schedules. The rebuild packs make your accounts from bank statements."],
    ),
    extras: [
      { h: "All packages in one table", fold: true, table: { head: ["If this is you", "Start with", "Fee"], rows: [
        ["Salary or pension, one Form 16 or several, one house property, up to ₹50 lakh", "ITR-1 · Starter Salary", "₹799 + GST"],
        ["The same, and you want old versus new regime worked out and deductions checked", "ITR-1 · Tax Optimization Pack", "₹1,199 + GST"],
        ["Salary and more than one house property, no share sales", "ITR-2 · Salary and More Than One House Property", "₹1,150 + GST"],
        ["Salary plus shares or mutual funds", "ITR-2 · Standard Capital Gains", "₹1,499 + GST"],
        ["Active trading, crypto, more than one broker", "ITR-2 · Active Investor and Crypto (VDA)", "₹2,499 + GST"],
        ["Foreign shares, ESOP, RSU, a foreign bank account or foreign salary", "ITR-2 · Foreign Assets, ESOP or RSU", "₹4,300 + GST"],
        ["NRI with income in India", "ITR-2 · NRI with Indian Income", "₹3,400 + GST"],
        ["Own business or profession, books are ready", "ITR-3 · Business: Ready Books", "₹2,499 + GST"],
        ["F&O or intraday trading", "ITR-3 · Derivative Trader (F&O, intraday)", "₹3,499 + GST"],
        ["Business with no books, only bank statements", "ITR-3 · Full Book Rebuild and Filing Pack", "₹4,999 + GST"],
        ["Small business or professional on presumptive income", "ITR-4 · Standard Sugam", "₹999 + GST"],
        ["Partnership firm or LLP, accounts are ready", "ITR-5 · Standard Firm Filing", "₹4,999 + GST"],
      ] }, p: ["Not sure? Send your last year's return and Form 16. We tell you the package before you pay."] },
      { h: "If your papers go past the plan", fold: true, table: { head: ["Over the plan", "Our fee", "You pay (incl. GST)"], rows: [
        ["Each extra broker report", "₹340", "₹401"],
        ["Each extra 100 bank entries in a rebuild pack", "₹700", "₹826"],
        ["Each extra bank account beyond three", "₹250", "₹295"],
      ] }, p: ["We read your papers before we start and tell you the figure then. Nothing is added after you have paid without your yes."] },
      { h: "How it works", items: [
        "You send: the documents below, on WhatsApp or email.",
        "We prepare: we cross-check AIS, TIS and 26AS and send you a short summary with your tax or refund figure.",
        "You approve: we file only after you say yes to the figures.",
        "We file and e-verify, and send you the acknowledgement and the filed return.",
      ] },
    ],
    exclude: [
      "Tax audit under section 44AB and other audit work.",
      "Replies to income tax notices, appeals and assessments (see Income Tax Notice Handling).",
      "Writing your books beyond the lines in the rebuild packs (300 bank lines).",
      "GST returns, TDS returns and payroll.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, mobile number linked to Aadhaar, and your income tax portal login.",
      "Form 16, salary slips or pension certificate, if you have a salary.",
      "Bank statements for the full year, and interest certificates.",
      "Broker, mutual fund and crypto statements for investors and traders.",
      "Books, or bank statements for the rebuild packs. Rent receipts, loan and insurance proofs for deductions.",
    ],
    terms: [
      ...COMMON_TERMS,
      "If your income needs a different form from the one you chose, we move you to the matching package and tell you the fee before we start.",
      "Each package covers only the volumes written in it: bank accounts, bank statement entries, broker reports, trades, reply rounds and hearings. Work beyond those volumes is charged at the next higher package, or at the rate in the table above, and we tell you the figure before we start.",
      "Where two packages could cover the same work, the higher one applies. Where a notice or an assessment arises on a return we did not prepare, the higher of the notice fee and the matching return fee applies.",
      "You must give us complete income and bank details before the due date. Late fees and interest from late data are yours to pay.",
    ],
  },

  "ITR-1 Salaried": {
    solve: solve(
      ["Changed jobs this year and holding two Form 16s?", "One Form 16 or several, the fee is the same. We add up the salary from every employer and make sure the standard deduction and the exemptions are not claimed twice, which is what brings a notice later."],
      ["Not sure ITR-1 is even your form?", "ITR-1 stops at one house property and at income of 50 lakh, and it takes no capital gains at all. If your income crosses any of those, we move you to the matching package and tell you the fee before you pay."],
      ["Old regime or new regime?", "The Tax Optimization Pack works out both on your own numbers and files the one that costs you less, with the figures shown to you first."],
      ["Worried an interest or dividend entry was missed?", "Every package starts with a cross-check of your AIS, TIS and 26AS, so income the department can already see is not left out of the return."],
    ),
    include: [
      "Salary from one employer or from several, with every Form 16 added up.",
      "One house property, let out or self-occupied, with the housing loan interest claimed.",
      "Bank and post office interest, dividends and other income.",
      "AIS, TIS and 26AS cross-check before anything is filed.",
      "Chapter VI-A deductions, HRA and the standard deduction.",
      "Filing and e-verification, with the acknowledgement and the filed return sent back to you.",
    ],
    exclude: [
      "Capital gains of any kind, including a single share or mutual fund sale. That is ITR-2.",
      "More than one house property. That is the ITR-2 Salary and More Than One House Property plan.",
      "Business or professional income. That is ITR-3 or ITR-4.",
      "Foreign assets, RSU, ESOP or foreign salary. That is the ITR-2 Foreign Assets, ESOP or RSU plan.",
      "Replies to notices, appeals and assessments.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, the mobile number linked to Aadhaar, and your income tax portal login.",
      "Every Form 16 for the year, and salary slips or your pension certificate.",
      "Bank statements for the full year and interest certificates.",
      "Rent receipts, and loan, insurance and investment proofs for the deductions you want claimed.",
      "Last year's return, if you have it.",
    ],
    terms: [
      ...COMMON_TERMS,
      "If your income needs a different form from the one you chose, we move you to the matching package and tell you the fee before we start.",
      "The Bank Summary Pack covers up to three bank accounts. Each account beyond three is 250 rupees plus GST, told to you before we start.",
      "You must give us complete income and bank details before the due date. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "ITR-2 Capital Gains and Investors": {
    solve: solve(
      ["A second flat, and no idea which form?", "Two or more house properties means ITR-2, not ITR-1, even if all you have besides is salary. The Salary and More Than One House Property plan is for exactly that case."],
      ["Foreign shares, RSU or ESOP from your employer?", "That is Schedule FA and Form 67 work, and it is its own plan, not part of Active Investor. We put that in writing on the price card so nobody buys the cheaper plan by mistake."],
      ["Broker statement running into hundreds of rows?", "The plans step by the number of broker reports, not by how long they look. We read your statements and tell you which step you are on before you pay."],
      ["A loss from last year you never carried forward?", "Heavy Portfolio checks set-off within the year and what can still be carried forward, and files the schedule that keeps it alive."],
    ),
    include: [
      "Capital gains schedule for shares, mutual funds, property and other assets, short term and long term.",
      "Dividend income matched against the company and broker records.",
      "Crypto and other virtual digital assets at 30%, on the plans that say so.",
      "House property income for two or more properties, with loan interest and set-off.",
      "Schedule FA, ESOP and RSU reporting with the perquisite check, Form 67 and DTAA relief, on the Foreign Assets plan only.",
      "Residential status working and Indian-income-only filing, on the NRI plan.",
      "AIS, TIS and 26AS cross-check, filing, e-verification and the filed return sent back to you.",
    ],
    exclude: [
      "Business or professional income, and F&O or intraday trading. That is ITR-3.",
      "Schedule FA, ESOP, RSU and Form 67 on any plan other than Foreign Assets, ESOP or RSU.",
      "Broker reports, trades or bank accounts beyond the number written in your plan.",
      "Valuation reports for unlisted shares or for property.",
      "Replies to notices, appeals and assessments.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, the mobile number linked to Aadhaar, and your income tax portal login.",
      "Capital gains statement from every broker, and your mutual fund statement.",
      "Crypto exchange statement for the full year, if you hold any.",
      "Form 16 and salary slips, if you have a salary.",
      "Sale deed, purchase deed and improvement bills, for a property sale.",
      "Foreign bank, broker, RSU or ESOP statements and the foreign tax paid certificate, for the Foreign Assets plan.",
      "Passport pages showing your days in and out of India, for the NRI plan.",
    ],
    terms: [
      ...COMMON_TERMS,
      "Each package covers only the volumes written in it: broker reports, trades and bank accounts. Each extra broker report is 340 rupees plus GST. We read your papers first and tell you the figure before we start.",
      "If you hold foreign shares, RSU, ESOP, a foreign bank account or foreign salary, the Foreign Assets plan is the one that applies, whichever plan you picked. We tell you before you pay, not after.",
      "Where two packages could cover the same work, the higher one applies.",
      "You must give us complete statements before the due date. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "ITR-3 Business and Traders": {
    solve: solve(
      ["No books at all, only a bank account?", "The Full Book Rebuild pack builds your profit and loss account and balance sheet from up to 300 bank entries, and then files the return. The cheaper presumptive rebuild does not do that, and we say so on both cards."],
      ["F&O turnover figure you cannot work out?", "The Derivative Trader plan calculates turnover the way the department reads it, maps the speculative part separately and keeps a loss register you can carry forward."],
      ["Told you might need a tax audit?", "We check the turnover and profit against the audit limits and tell you plainly whether an audit applies, before any filing. The audit itself is separate work."],
      ["Books ready but the depreciation never done?", "Business Ready Books includes the depreciation schedule and the additions and deletions for the year."],
    ),
    include: [
      "Filing from your finalised profit and loss account and balance sheet, with the depreciation schedule.",
      "Turnover calculation, speculative mapping and a loss register, on the Derivative Trader plan.",
      "Books built from up to 300 bank entries, with a full profit and loss account and balance sheet, on the Full Book Rebuild pack.",
      "Salary, house property, interest and capital gains filed in the same return.",
      "AIS, TIS and 26AS cross-check, filing, e-verification and the filed return sent back to you.",
      "A plain answer on whether a tax audit applies to you this year.",
    ],
    exclude: [
      "Tax audit under section 44AB and the audit report itself.",
      "GST returns, TDS returns and payroll.",
      "Bank entries beyond 300 in a rebuild pack.",
      "Stock valuation and physical stock verification.",
      "Replies to notices, appeals and assessments.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, the mobile number linked to Aadhaar, and your income tax portal login.",
      "Profit and loss account and balance sheet, if your books are ready.",
      "Bank statements for the full year, for every account, if they are not.",
      "Broker profit and loss statement and the trade book, for F&O and intraday.",
      "Purchase and sale registers, fixed asset bills and loan statements.",
      "GST returns for the year, if you are registered.",
    ],
    terms: [
      ...COMMON_TERMS,
      "A rebuild pack covers up to 300 bank entries. Each extra 100 entries is 700 rupees plus GST, told to you before we start.",
      "If you need a profit and loss account and a balance sheet prepared, that is the Full Book Rebuild and Filing Pack. The ITR-4 presumptive rebuild does not prepare them.",
      "You must give us complete statements before the due date. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "ITR-4 Presumptive Income": {
    solve: solve(
      ["Not sure whether presumptive even suits you?", "Presumptive declares profit at a flat rate, so you pay tax on that rate whether you earned more or less. We check your real margin first and tell you if a normal return would cost you less."],
      ["Digital or cash turnover, and which rate applies?", "The rate is 6% on digital receipts and 8% on cash, and the limits differ too. The Bank Rebuild plan reads your account and splits the two so the right rate is used."],
      ["Personal and business money in one account?", "That is the usual case. The Bank Rebuild plan reads up to 300 entries and separates personal from business to fix your turnover figure."],
      ["Want to declare a lower profit than the flat rate?", "Then presumptive is not available and the return moves to ITR-3, often with a tax audit. We tell you that before filing, not after."],
    ),
    include: [
      "Presumptive income declaration under section 44AD or 44ADA, with the four financial indicators.",
      "Twelve months of bank entries read, up to 300, with personal separated from business to fix the turnover figure, on the Bank Rebuild plan.",
      "The digital and cash split, so the correct presumptive rate is applied.",
      "Salary, one house property and interest income filed in the same return.",
      "AIS, TIS and 26AS cross-check, filing, e-verification and the filed return sent back to you.",
    ],
    exclude: [
      "A profit and loss account and a balance sheet. These are not prepared on either plan. That is the ITR-3 Full Book Rebuild and Filing Pack.",
      "Capital gains, more than one house property, and foreign assets.",
      "Tax audit work, and books written beyond the 300 bank entries.",
      "GST returns, TDS returns and payroll.",
      "Replies to notices, appeals and assessments.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "PAN, Aadhaar, the mobile number linked to Aadhaar, and your income tax portal login.",
      "Bank statements for the full year, for every account the business money passes through.",
      "Your own figure for turnover and for the cash part of it, if you have one.",
      "Sundry debtor, creditor, cash and stock balances as at 31 March.",
      "GST returns for the year, if you are registered.",
    ],
    terms: [
      ...COMMON_TERMS,
      "ITR-4 is for turnover up to 2 crore, or 3 crore where cash receipts are 5% or less. For a professional under 44ADA the limit is 50 lakh, or 75 lakh on the same cash condition.",
      "The Bank Rebuild plan covers up to 300 bank entries. Each extra 100 entries is 700 rupees plus GST, told to you before we start.",
      "Neither plan prepares a profit and loss account or a balance sheet. If you need those, the fee is the ITR-3 Full Book Rebuild and Filing Pack, and we tell you before we start.",
      "You must give us complete statements before the due date. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "ITR-5 Firms and LLPs": {
    solve: solve(
      ["Partner salary and interest disallowed last year?", "Section 40(b) caps what a firm can pay its partners and still claim. We check the deed against the claim and tell you where the claim is exposed, before it is filed."],
      ["Firm has been running for years with no accounts?", "The Full Firm Rebuild pack builds the balance sheet and reconciles every partner's capital account, then files the return."],
      ["LLP with almost no activity, is a return still due?", "Yes. An LLP files its income tax return whether or not it traded, and the ROC forms are due separately. We can do both together."],
      ["Partner capital that never ties up?", "Capital reconciliation is part of the rebuild pack: opening balance, introductions, drawings, share of profit and the closing figure, partner by partner."],
    ),
    include: [
      "Filing from your ready statements, with the partner salary and interest check under section 40(b).",
      "Balance sheet rebuild and partner capital reconciliation, on the Full Firm Rebuild pack.",
      "Depreciation schedule, and the partners' profit share working.",
      "AIS, TIS and 26AS cross-check for the firm, filing, e-verification and the filed return sent back to you.",
      "A plain answer on whether a tax audit applies to the firm this year.",
    ],
    exclude: [
      "Tax audit under section 44AB and the audit report itself.",
      "ROC filings for an LLP, which are Form 11, Form 8 and DIR-3 KYC. See LLP ROC Annual Compliance.",
      "The partners' own personal returns, which are filed separately.",
      "GST returns, TDS returns and payroll.",
      "Replies to notices, appeals and assessments.",
      "Tax, interest and late fees. You pay these to the government.",
    ],
    need: [
      "Firm or LLP PAN, the partnership deed or LLP agreement, and the income tax portal login.",
      "Profit and loss account and balance sheet, if they are ready.",
      "Bank statements for the full year, for every account, if they are not.",
      "Partner capital account details, drawings and any capital brought in.",
      "Fixed asset bills, loan statements and the GST returns for the year.",
    ],
    terms: [
      ...COMMON_TERMS,
      "Add-on: financial statements made from your raw bank statements, for tax filing, a bank loan or a visa, 2,500 rupees plus GST.",
      "A firm return and the partners' personal returns are separate filings with separate fees.",
      "You must give us complete statements before the due date. Late fees and interest caused by late data are yours to pay.",
    ],
  },

  "Udyam (MSME) Registration": {
    solve: solve(
      ["Not sure if you need Udyam?", "We tell you in plain words if Udyam helps your business, and which category you fall under. If it does not help, we say so."],
      ["Paying for a site that is not official?", "Udyam registration on the government portal costs nothing. You pay us only for our work, and the quote shows the government fee as ₹0."],
      ["Wrong activity code or category?", "We choose your NIC activity code and check your investment and turnover against the current limits, so the certificate fits your business."],
      ["Lost your Udyam number or certificate?", "We recover your number, reprint your certificate, and fix wrong details on it."],
    ),
    include: [
      "A check of whether Udyam helps you, and your category.",
      "The right NIC activity code for your business.",
      "The application filed from your Aadhaar and PAN details, with your OTP.",
      "Udyam registration number and the Udyam certificate, sent to you as a PDF.",
      "A short note on what Udyam helps with: priority sector loans, collateral-free loan schemes, and delayed-payment protection from buyers.",
      "One WhatsApp contact and a status message at every stage.",
    ],
    extras: [
      { h: "Who is micro, small or medium", table: { head: ["Category", "Investment up to", "Turnover up to"], rows: [
        ["Micro", "₹2.5 crore", "₹10 crore"], ["Small", "₹25 crore", "₹100 crore"], ["Medium", "₹125 crore", "₹500 crore"],
      ] }, p: ["Limits in force from 1 April 2025. Both limits must be met. Investment and turnover are checked from your PAN, ITR and GST records."] },
      { h: "Government fee", items: [
        "Government fee for Udyam: ₹0. The Udyam portal does not charge for registration or update. Our fee is only for our work.",
        "If you take a company registration from us, Udyam registration is included.",
      ] },
    ],
    exclude: [
      "Loans, subsidies and scheme approvals. Udyam is a registration. It does not give you a loan by itself.",
      "GST registration and returns, ROC filings and income tax returns.",
      "ISO, bar code and other certificates. These have their own fees.",
      "Third-party fees, if any, for scheme applications.",
    ],
    need: [
      "Aadhaar and PAN of the owner, partner, director or authorised signatory.",
      "Mobile number linked to Aadhaar, for the OTP, and your email.",
      "GSTIN, if you have one.",
      "Business name, address, date business started, number of employees and bank account details.",
      "Your type of business and what you do, in plain words. We choose the activity code.",
    ],
    terms: [
      "Our fee is for professional work. The government charges nothing for Udyam registration or update.",
      "Fees are paid in full, in advance, before we start. They are not refunded once the application is filed.",
      "Your details must match your Aadhaar and PAN. If they do not, the application can be rejected, and we tell you how to fix it first.",
      "Udyam is registered in the name of the PAN holder. It cannot be moved to another person.",
      "Udyam registration does not need renewal. Details should be updated when they change.",
    ],
  },
  "Professional Tax Registration (PTRC / PTEC)": {
    solve: solve(
      ["PTRC or PTEC, and do you need both?", "PTRC is for an employer who deducts the tax from staff salaries. PTEC is for the company, firm or professional paying in its own name. A company with employees needs both. We tell you which applies before you pay us anything."],
      ["Started the business months ago and never registered?", "Late application carries a penalty. We apply now and tell you plainly what the exposure for the gap is, rather than filing quietly and letting you find out later."],
      ["No idea which slab your staff fall in?", "The note that comes with your certificate maps your actual salary figures to the slabs in force, so the first month's deduction is right."],
      ["Worried the application will sit with the department?", "We track it on the portal and follow up until the certificate is issued. One person prepares it, another checks it before submission."],
    ),
    include: [
      "The portal application for PTRC, PTEC or both, whichever your case needs.",
      "Document review before submission, so the application is not rejected for a paper problem.",
      "Follow-up on the portal until the certificate is issued.",
      "A written note on which slab applies to your staff, and what your first deposit will be.",
      "Any type of person: company, firm, LLP, proprietor, professional or employer, at one fee.",
    ],
    exclude: [
      "Government tax, interest and penalties, including any penalty for a late application. You pay these at actuals.",
      "The monthly deposits and the annual return after registration, which are the PTRC yearly plan.",
      "Professional tax of other states. This price is for West Bengal.",
      "Payroll, PF and ESIC registration.",
      "Replies to department notices, which are quoted separately.",
    ],
    need: [
      "PAN, address proof, and the business registration paper: certificate of incorporation, partnership deed or shop licence.",
      "For PTRC, a list of employees with names and monthly gross salary.",
      "Your mobile number and email for the portal OTP.",
      "The date the business started, which decides whether a late-application penalty applies.",
    ],
    terms: [
      "Our fee is for professional work. Government tax, interest and penalties go to the government at actuals.",
      "Registration is paid in advance.",
      "We tell you before applying whether your case needs PTRC, PTEC or both, and whether the gap since you started carries a penalty.",
    ],
  },

  "PTRC Yearly Plan: Monthly Payment and Form III": {
    solve: solve(
      ["The 21st comes round every month and someone forgets?", "That is what this plan removes. We hold the calendar, prepare the challan and remind you before the date. Late payment carries interest of 1% of the tax for every month of delay."],
      ["Slabs changed from 1 October 2026 and your deduction never moved?", "West Bengal changed them by Notification No. 1607-F.T. dated 16 September 2026. We map every employee to the slab in force for that salary month, so you are not under-deducting or over-deducting."],
      ["Staff count keeps changing?", "The deduction chart is rebuilt each month from the salary figures you send, so joiners and leavers are handled. If your count crosses your plan, we move you up from the next month and tell you first."],
      ["Form III never filed and you do not know if it matters?", "It is the annual return and it can only be filed once the year's tax is paid. We clear any backlog first, then file it."],
    ),
    include: [
      "A deduction chart for every employee, every month, built from the salary figures you send.",
      "The challan prepared and the tax deposited on the portal by the 21st, with the GRN, for all twelve months.",
      "A reminder before each monthly date.",
      "The annual Form III return filed after the year's tax is paid.",
      "A move to the next plan band, told to you in advance, if your employee count grows past your band.",
    ],
    exclude: [
      "The government tax itself, deducted from salaries. We deposit it only after you send us the money.",
      "Interest and penalties, including interest caused by late salary details from you.",
      "PTEC, which is the entity's own yearly payment and a separate line.",
      "Payroll preparation, PF and ESIC returns.",
      "Clearing months from earlier years, which is the backlog service.",
    ],
    need: [
      "Your PTRC certificate and portal login.",
      "A list of employees with monthly gross salary, and the salary figure for each month by the 15th.",
      "Money for the tax, sent before the deposit date.",
      "Any months already paid this year, so nothing is paid twice.",
    ],
    terms: [
      "Our fee is for professional work. Tax, interest and penalties go to the government at actuals.",
      "The plan is paid in advance for the period and is not refunded once the period starts.",
      "You send salary details by the 15th of each month. If they come later, we cannot promise the deposit by the 21st and the interest is yours.",
      "The band is set by your employee count. If it crosses the band, we move you to the next one from the following month and tell you first.",
      "Only some months of the year are also possible, month by month, at the rate in the note on the price page.",
    ],
  },

  "PTEC Yearly Payment": {
    solve: solve(
      ["Not sure whether PTEC even applies to you?", "It applies to the company, firm, LLP, trader or professional in its own name, separately from anything deducted from staff salaries. We check your case and say plainly whether you owe it."],
      ["Do not know your amount?", "The company figure is 2,500 rupees a year. For a firm, LLP, trader or professional it depends on turnover or income, up to 2,500 a year. We work out your exact figure before you send any money."],
      ["31 July passed?", "Late payment carries interest of 1% of the tax for every month of delay. We tell you the interest figure with the tax, so the challan is right the first time."],
      ["Need the challan for your own records or an audit?", "You get the challan and the GRN, which is the proof the payment reached the state, not just a screenshot of a form."],
    ),
    include: [
      "The yearly PTEC payment made on the state portal.",
      "The challan and the GRN sent to you for your records.",
      "Your exact amount worked out and confirmed before any payment.",
      "The due date tracked, which is 31 July.",
    ],
    exclude: [
      "The government tax itself. We pay it only after you send us the money.",
      "Interest and penalties for a late payment. You pay these at actuals.",
      "PTRC, the monthly deduction from staff salaries, which is a separate plan.",
      "Earlier years left unpaid, which is the backlog service.",
      "Professional tax of other states.",
    ],
    need: [
      "Your PTEC enrolment number and portal login.",
      "The entity type, and turnover or income if you are a firm, trader or professional.",
      "Money for the tax, before the due date.",
    ],
    terms: [
      "Our fee is for professional work. Tax and interest go to the government at actuals.",
      "Paid in advance, and not refunded once the payment is made.",
      "Send the money in good time. A payment made after 31 July carries interest, and that interest is yours.",
    ],
  },

  "Professional Tax Other Services": {
    solve: solve(
      ["Years of unpaid months and nobody will touch it?", "We take those. Old months are cleared year by year, oldest first, because the annual Form III for a year cannot be filed until that year's tax is paid."],
      ["Business closed but the registration is still live?", "An open registration keeps generating returns and penalties. Cancellation stops the clock, and it is a fixed fee for PTRC or PTEC."],
      ["A notice arrived from the department?", "Send it before replying to anything. The fee depends on what the notice asks and which years it covers, so it is quoted in writing after we read it, not before."],
      ["Do not know how much the backlog will cost in tax?", "We work out the tax, the interest at 1% a month and any penalty, and show you the total before you commit to clearing it."],
    ),
    include: [
      "Old months or an old Form III cleared, priced per year cleared.",
      "Cancellation of a PTRC or PTEC registration that is no longer needed.",
      "The tax, interest and penalty for a backlog worked out and shown to you before anything is paid.",
      "The order of work set so each year's return can actually be filed.",
    ],
    exclude: [
      "Government tax, interest and penalties on the backlog. You pay these at actuals.",
      "Replies to department notices and appeals, which are quoted in writing after we read the notice.",
      "Professional tax of other states.",
      "The current year's monthly deposits, which are the PTRC yearly plan.",
    ],
    need: [
      "Your PTRC or PTEC certificate and portal login.",
      "Which years and months are unpaid, as far as you know.",
      "Salary records for the years being cleared.",
      "Any notice already received, with every page.",
      "For a cancellation, the date the business or the employment stopped.",
    ],
    terms: [
      "Our fee is for professional work. Tax, interest and penalties go to the government at actuals.",
      "Backlog work is priced per year cleared. We tell you the number of years and the total fee before we start.",
      "A notice reply is quoted in writing after we read the notice. No outcome is promised.",
    ],
  },

  "Professional Tax in Kolkata": {
    solve: solve(
      ["Not sure: PTRC or PTEC?", "PTRC is for an employer who deducts tax from staff salary. PTEC is for the company, firm or professional paying in its own name. We tell you which you need."],
      ["Salary slabs changed in October 2026?", "West Bengal changed the slabs from 1 October 2026. We map every employee to the right slab, so the deduction is not too low or too high."],
      ["Afraid of the 21st of every month?", "Late payment carries interest of 1% of the tax for each month. We prepare the challan and remind you before the date."],
      ["Old returns or year-end Form III pending?", "We file the annual Form III once the year's tax is paid, and clear old months before filing."],
    ),
    include: [
      "Registration: the portal application, documents, follow-up until the certificate, and a note on which slab applies to you.",
      "PTRC yearly plan: a deduction chart for every employee each month, the challan with GRN for all 12 months paid on the portal by the 21st, reminders before each date, and the annual Form III filed after the year's tax is paid.",
      "PTEC yearly payment: the payment on the portal, due by 31 July, with challan and GRN.",
      "Backlog: old months or old Form III cleared, per year, before the return is filed.",
    ],
    extras: [
      { h: "Salary slabs from 1 October 2026", table: { head: ["Monthly gross salary", "Tax per month"], rows: [
        ["Up to ₹20,000", "Nil"], ["₹20,001 to ₹30,000", "₹100"], ["₹30,001 to ₹50,000", "₹140"], ["₹50,001 to ₹1,00,000", "₹170"], ["Above ₹1,00,000", "₹208"],
      ] }, p: ["Notification No. 1607-F.T. dated 16 September 2026. For salary months up to September 2026, the old slabs apply. This tax is paid to the government by the employer, from the employee's salary. It is not our fee."] },
      { h: "Government tax, paid by you", items: [
        "Employee salary tax: the slabs above, deducted from salary and paid by the employer by the 21st of the next month.",
        "PTEC yearly tax: ₹2,500 for a company. For a firm, LLP, trader or professional, it depends on turnover or income, up to ₹2,500 a year. We tell you the exact amount for your case before you pay.",
        "Interest: 1% of the tax for each month of delay or part of a month. Penalties apply for late application or late return.",
        "These are government amounts. We pay them through the state portal on your behalf only when you send us the money first.",
      ] },
      { h: "Dates to remember", items: [
        "Employee tax deposit (PTRC): by the 21st of the next month.",
        "PTEC yearly payment: by 31 July.",
        "Annual Form III return (PTRC): by 30 April, once the year's tax is paid. The state sometimes extends this date, and we tell you.",
      ] },
    ],
    exclude: [
      "Payroll making, PF and ESIC.",
      "Professional tax of other states. This price list is for West Bengal.",
      "Government tax, interest and penalties. You pay these at actuals.",
      "Replies to department notices and appeals, unless quoted separately.",
      "GST, TDS and income tax returns.",
    ],
    need: [
      "PAN, address proof, and the business registration paper (certificate of incorporation, partnership deed or shop licence).",
      "For PTRC: a list of employees with names and monthly gross salary. Each month, the salary figure by the 15th.",
      "Your mobile number and email, for the portal OTP.",
    ],
    terms: [
      "Our fee is for professional work. Tax, interest and penalties go to the government at actuals.",
      "Registration is paid in advance. The monthly and yearly plans are paid in advance for the period, and not refunded once the period starts.",
      "You send salary details by the 15th of each month. If they come late, we cannot promise the deposit by the 21st. The interest is yours.",
      "If your employee count crosses your plan, we move you to the next plan from the next month, and tell you first.",
    ],
  },
};
