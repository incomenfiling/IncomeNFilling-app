import { ToolShell, tableWrap, th, td } from "@/components/tools/ToolShell";
import { Sec, T } from "@/components/layout/InfoPage";

export const metadata = {
  title: { absolute: "TDS Rate Chart FY 2026-27 | Income N Filing" },
  description: "TDS rates and limits for FY 2026-27 under the Income-tax Act, 2025, with the old section beside the new one, the new return forms and the deposit dates.",
  alternates: { canonical: "/tools/tds-rate-chart" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/tools/tds-rate-chart", title: "TDS Rate Chart FY 2026-27 | Income N Filing", description: "Every common TDS row with the old section number beside the new one." },
};

// Payment, old section (1961), new section (2025), rate, threshold
const ROWS = [
  ["Salary", "192", "392(1)", "Slab rates on estimated salary", "Below the basic exemption limit"],
  ["Premature withdrawal of provident fund", "192A", "392(7)", "10%", "₹50,000 or less: nil"],
  ["Interest on securities", "193", "393(1) T5(i)", "10%", "₹10,000 a year"],
  ["Interest from a bank, co-op bank or post office", "194A", "393(1) T5(ii)", "10%", "₹1,00,000 senior citizen, ₹50,000 others"],
  ["Interest from any other payer", "194A", "393(1) T5(iii)", "10%", "₹10,000 a year"],
  ["Winnings: lottery, crossword, card games, betting", "194B", "393(3) T1", "30%", "₹10,000 per single transaction"],
  ["Winnings from online games", "194BA", "393(3) T2", "30%", "No threshold"],
  ["Winnings from horse races", "194BB", "393(3) T3", "30%", "₹10,000 per single transaction"],
  ["Contractors and sub-contractors, incl. manpower supply", "194C", "393(1) T6(i)", "1% individual or HUF, 2% others", "₹30,000 single or ₹1,00,000 a year"],
  ["Goods transport operator owning 10 carriages or fewer", "194C(6)", "393(4) Sl.8", "Nil", "Declaration and PAN needed"],
  ["Insurance commission", "194D", "393(1) T1(i)", "2% (see the note below)", "₹20,000 a year"],
  ["Payment under a life insurance policy", "194DA", "393(1) T8(i)", "2% of the income part only", "₹1,00,000 a year"],
  ["Commission on sale of lottery tickets", "194G", "393(3) T4", "2%", "₹20,000"],
  ["Commission or brokerage", "194H", "393(1) T1(ii)", "2%", "₹20,000 a year"],
  ["Rent of land, building, furniture", "194-I(b)", "393(1) T2(ii)(b)", "10%", "₹50,000 a month or part"],
  ["Rent of plant, machinery, equipment", "194-I(a)", "393(1) T2(ii)(a)", "2%", "₹50,000 a month or part"],
  ["Rent paid by a small individual or HUF", "194-IB", "393(1) T2(i)", "2%", "₹50,000 a month or part"],
  ["Professional fees, royalty, non-compete", "194J(b)", "393(1) T6(iii)", "10%", "₹50,000 a year"],
  ["Technical services, film royalty, call centre", "194J(a)", "393(1) T6(iii)", "2%", "₹50,000 a year"],
  ["Director's fees, sitting fees, commission", "194J", "393(1) T6(iii)", "10%", "No threshold"],
  ["Contract, commission or professional fees paid by an individual or HUF not otherwise liable", "194M", "393(1) T6(ii)", "2%", "₹50,00,000 a year"],
  ["Salary, interest, bonus or commission paid by a firm to its partner", "194T", "393(3) T7", "10%", "₹20,000 a year"],
  ["Purchase of immovable property", "194-IA", "393(1) T3(i)", "1% of the higher of price or stamp duty value", "₹50,00,000, then on the whole amount"],
  ["Consideration under a joint development agreement", "194-IC", "393(1) T3(ii)", "10%", "No threshold"],
  ["Compensation on compulsory acquisition", "194LA", "393(1) T3(iii)", "10%", "₹5,00,000 a year"],
  ["Cash withdrawal from a bank or post office", "194N", "393(3) T5", "2%", "₹1,00,00,000, or ₹3,00,00,000 for a co-operative society"],
  ["E-commerce operator paying a participant", "194-O", "393(1) T8(v)", "0.1%", "₹5,00,000 exemption for a resident individual or HUF who gave PAN"],
  ["Purchase of goods", "194Q", "393(1) T8(ii)", "0.1%", "₹50,00,000 per seller, on the excess only"],
  ["Dividend from a domestic company", "194", "393(1) T7", "10%", "₹10,000 for an individual paid other than in cash"],
  ["Income from units of a specified mutual fund", "194K", "393(1) T4(i)", "10%", "₹10,000 a year"],
  ["Distributed income from a business trust", "194LBA", "393(1) T4(ii)", "10%", "No threshold"],
  ["Income from units of an investment fund", "194LBB", "393(1) T4(iii)", "10%", "No threshold"],
  ["Income from a securitisation trust", "194LBC", "393(1) T4(iv)", "10%", "No threshold"],
  ["Benefit or perquisite in business or profession", "194R", "393(1) T8(iv)", "10% of the value", "₹20,000 a year"],
  ["Transfer of a virtual digital asset", "194S", "393(1) T8(vi)", "1%", "₹50,000, or ₹10,000 for other payers"],
  ["Deposits under the National Savings Scheme", "194EE", "393(3) T6", "10%", "₹2,500"],
  ["Pension of a specified senior citizen aged 75 or more", "194P", "393(1) T8(iii)", "Slab rates after deductions and rebate", "As applicable"],
  ["Any payment to a non-resident", "195, 196A to 196D", "393(2)", "Table rate or the treaty rate, whichever is better for the payee", "Reported in Form 144"],
  ["Payee has not given a PAN", "206AA", "397(2)", "Higher of the table rate, the rate in force, or 20%. 5% for purchase of goods and e-commerce", "No threshold"],
];

const CHANGED = [
  ["Every section number", "192 to 206CCA", "392 to 397, arranged as tables inside one section"],
  ["Quarterly return forms", "24Q, 26Q, 27Q, 27EQ", "Form 138 salary, Form 140 non-salary resident, Form 144 non-resident, Form 143 TCS"],
  ["Challan-cum-statement", "26QB, 26QC, 26QD, 26QE", "One Form 141"],
  ["Certificate forms", "16, 16A, 16B to 16E, 27D", "Form 130, 131, 132, 133"],
  ["TCS statement due dates", "15 July, 15 Oct, 15 Jan, 15 May", "31 July, 31 Oct, 31 Jan, 31 May"],
  ["Government deductor return dates", "A separate, earlier set of dates", "The same dates as every other deductor"],
  ["Supply of manpower", "Not inside the meaning of work", "Inside work, so 1% or 2% applies and not 10%"],
  ["Interest on motor accident compensation", "Deducted above ₹50,000 for everyone", "Nil where the payee is an individual"],
  ["Interest paid to a co-operative bank", "Deducted", "Exempt"],
  ["Buyer's TAN for property bought from a non-resident", "Required", "A resident individual or HUF need not take one, from 1 October 2026"],
];

const faqs = [
  ["Which law applies from 1 April 2026?", "The Income-tax Act, 2025. Section 392 covers salary and provident fund, section 393 covers everything else as three tables, and section 394 covers TCS. Payments before 1 April 2026 follow the 1961 Act."],
  ["Did the rates and limits change?", "Almost none of them. The Finance Act, 2026 changed no resident TDS rate and no resident threshold. Most limits people think are new changed on 1 April 2025, a year earlier. What changed in 2026 is the numbering, the forms and the handful of items in the table above."],
  ["What if the payee has no PAN?", "Deduct at the highest of the table rate, the rate in force, or 20 per cent. For purchase of goods and for e-commerce the figure is 5 per cent, not 20. A Form 121 declaration filed without a PAN is not valid."],
  ["When is TDS deposited?", "Within seven days from the end of the month of deduction, which falls on the 7th. For March the date is 30 April. A government office paying without a challan deposits the same day. Property, rent, individual contractor and virtual digital asset deductions go on Form 141 within 30 days from the end of the month."],
  ["Which return reports which payment?", "Form 138 for salary, Form 140 for non-salary payments to residents, Form 144 where the payee is a non-resident, and Form 143 for TCS. All four are due 31 July, 31 October, 31 January and 31 May."],
  ["Is provident fund withdrawal reported in the salary return?", "No, and this one catches people. Section 392(7) sits outside Form 138, so a taxable provident fund withdrawal is reported in Form 140 even though the section number looks like a salary section."],
  ["What does late TDS cost?", "One per cent a month for failing to deduct and one and a half per cent a month once deducted but not paid, in both cases for a month or part of a month, so a single day late costs a full month. A late statement costs ₹200 a day, capped at the tax involved."],
  ["How do I get a lower or nil deduction certificate?", "Apply in Form 128 on the TRACES portal. A PAN is compulsory and the application cannot be processed once the transaction is done, so it has to be filed before the payment."],
  ["Is this chart every case?", "No. It covers the payments most businesses meet. Non-resident payments in particular turn on the treaty, and several rows have conditions that are longer than a table cell. Ask us if your payment is not here or the condition is not clear."],
];

export default function Page() {
  return (
    <ToolShell slug="tds-rate-chart" name="TDS rate chart" h1="TDS rate chart for FY 2026-27" lead="Every common TDS row with the old section number beside the new one, plus the new return forms, the deposit dates and what actually changed on 1 April 2026." updated="December 2026" faqs={faqs} sources={[["Income Tax Department", "https://incometaxindia.gov.in"], ["CBDT FAQs on TDS", "https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tax-deducted-source"]]}>
      <Sec h="Rates and limits">
        <p style={T}>Where a rate depends on who is being paid, both are shown. A threshold written &quot;a year&quot; is the total for the tax year; one written &quot;single&quot; applies to one payment on its own.</p>
        <div tabIndex={0} role="region" aria-label="Table, scroll sideways" style={tableWrap}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
            <thead><tr><th style={th}>Payment</th><th style={th}>Old section</th><th style={th}>New section</th><th style={th}>Rate</th><th style={th}>Threshold</th></tr></thead>
            <tbody>
              {ROWS.map((r) => (<tr key={r[0] + r[2]}>{r.map((c, i) => <td key={i} style={{ ...td, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "var(--navy-900)" : td.color }}>{c}</td>)}</tr>))}
            </tbody>
          </table>
        </div>
      </Sec>

      <Sec h="One row where the official sources disagree: insurance commission">
        <p style={T}>We would rather show you this than quietly pick a side. Section 393(1), entry T1(i) sets the rate for insurance commission at the &quot;rates in force&quot;, and those rates sit in Part II of the First Schedule, which puts insurance commission for a resident who is not a company at 2 per cent, and 10 per cent for a domestic company. The Income Tax Department&apos;s own summary rate chart currently shows 5 per cent, which was the rate before 1 April 2025.</p>
        <p style={T}>Our reading is that 2 per cent is correct, because the First Schedule is what the section points to and the Finance Act, 2026 did not amend that part of it. But a deductor carries the cost of deducting too little, not too much, so if this row affects you, confirm it with us or with your assessing officer before you deduct rather than taking either number on trust.</p>
      </Sec>

      <Sec h="What actually changed on 1 April 2026">
        <p style={T}>Less than the renumbering suggests. No resident rate and no resident threshold was changed by the Finance Act, 2026.</p>
        <div tabIndex={0} role="region" aria-label="Table, scroll sideways" style={tableWrap}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 620 }}>
            <thead><tr><th style={th}>What</th><th style={th}>Until 31 March 2026</th><th style={th}>From 1 April 2026</th></tr></thead>
            <tbody>
              {CHANGED.map((r) => (<tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...td, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "var(--navy-900)" : td.color }}>{c}</td>)}</tr>))}
            </tbody>
          </table>
        </div>
        <p style={T}>Returns are now filed against four-digit payment codes instead of section numbers, so the section you deducted under is not what you type into the return.</p>
      </Sec>

      <Sec h="Depositing and reporting">
        <ul style={{ ...T, paddingLeft: 20, display: "grid", gap: 6 }}>
          <li>Deposit within seven days from the end of the month of deduction. For March, 30 April.</li>
          <li>A government office paying without a challan deposits the same day; with a challan, within seven days of month end.</li>
          <li>Property, rent by a small individual or HUF, individual contractor payments and virtual digital assets go on Form 141 within 30 days from the end of the month, paid electronically.</li>
          <li>Quarterly statements: Form 138 salary, Form 140 non-salary resident, Form 144 non-resident, Form 143 for TCS. All due 31 July, 31 October, 31 January and 31 May.</li>
          <li>Certificates: Form 130 for salary by 15 June each year; Forms 131, 132 and 133 within 15 days of the statement due date.</li>
          <li>Interest runs at 1 per cent a month for not deducting and 1.5 per cent a month for deducting and not paying, in each case for a month or part of a month. A late statement costs ₹200 a day, capped at the tax involved.</li>
        </ul>
      </Sec>

      <Sec h="Where charts and software usually go wrong">
        <ul style={{ ...T, paddingLeft: 20, display: "grid", gap: 6 }}>
          <li>Property and goods work in opposite directions. Once ₹50 lakh is crossed on a property, TDS is on the whole consideration. On purchase of goods, it is only on the amount above ₹50 lakh.</li>
          <li>Supply of manpower moved into the meaning of work from 1 April 2026, so it carries 1 or 2 per cent, not 10 per cent as a professional fee.</li>
          <li>Director&apos;s fees have no threshold. The ₹50,000 limit on professional fees does not cover them.</li>
          <li>Winnings thresholds apply to a single transaction, not to the year, and online game winnings have no threshold at all.</li>
          <li>Life insurance TDS is on the income part of the payment, not on the whole maturity amount.</li>
          <li>Rent has two separate rows. A small individual or HUF payer deducts 2 per cent; everyone else deducts 2 per cent on plant and machinery and 10 per cent on land and buildings.</li>
          <li>Dividend and e-commerce limits are exemptions with conditions attached, not plain thresholds. The dividend exemption applies to an individual paid other than in cash.</li>
          <li>The old higher rate for people who had not filed returns is gone. Only the missing-PAN rate survives.</li>
          <li>The cash withdrawal rate is a single 2 per cent. The old lower threshold and higher rate for non-filers does not appear in the new provision.</li>
          <li>Provident fund withdrawal is reported in Form 140, not the salary return.</li>
        </ul>
      </Sec>

      <Sec h="If you need it checked">
        <p style={T}>A chart cannot tell you whether your payee is a specified person, whether material was billed separately, or which treaty rate applies. Those decide the answer more often than the rate does. Send us the invoice and the payee details and we will tell you what to deduct. One person works it out and another checks it.</p>
      </Sec>
    </ToolShell>
  );
}
