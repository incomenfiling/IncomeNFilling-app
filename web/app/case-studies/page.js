import Link from "next/link";
import { InfoPage, Sec, T, Chip } from "@/components/layout/InfoPage";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/content";

// Client cases. Rules (owner, 18 Dec 2026): no client names, details generalised so a
// client cannot be recognised, figures rounded DOWN, never a result that has not
// happened. A case still running says "Status: in progress". Update the status line
// when it closes; never fill it with an expected outcome.
export const metadata = {
  title: { absolute: "Client Cases: GST, Income Tax and Accounting | Income N Filing" },
  description: "How we handled real GST scrutiny, a GST appeal, foreign share disclosures and monthly accounts. Client names withheld and figures rounded down.",
  alternates: { canonical: "/case-studies" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/case-studies", title: "Client cases | Income N Filing", description: "Real GST, income tax and accounting cases. Client names withheld." },
};

const CASES = [
  {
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
    link: ["GST notice reply", "/services/gst-notice-reply"],
  },
  {
    title: "GST appeal: recovery put on hold within the time limit",
    tags: ["GST", "Appeal", "Proprietorship", "Contractor"],
    status: "In progress",
    challenge: "An order confirmed tax plus an equal penalty, alleging fake input credit from one supplier. It also recorded that no reply had been filed, which was not correct.",
    did: [
      "Filed the appeal within the time limit with the 10% pre-deposit the law requires.",
      "Built the appeal on the facts: payment through the bank, goods actually received, and the reply the order overlooked.",
    ],
    result: "Recovery of the balance demand, over Rs 6 lakh with penalty, is on hold while the appeal is heard.",
    link: ["GST notice reply", "/services/gst-notice-reply"],
  },
  {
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
    link: ["Foreign income and RSU returns", "/services/foreign-income-rsu-filing"],
  },
  {
    title: "Shares from a UK employer, corrected before the deadline",
    tags: ["Income tax", "Foreign assets", "RSU", "Salaried"],
    status: "In progress",
    challenge: "An employee of a UK company held vested shares, some sold to pay UK tax. None of it appeared in his Indian returns.",
    did: [
      "Worked out the shares, sales and foreign income for three years, converting every pound at the SBI rate.",
      "Planned a revised return and updated returns instead of FAST-DS, whose Rs 1 lakh fee was more than double the value of his shares.",
    ],
    result: "Correction set to be filed before the 31 December deadline.",
    link: ["Foreign income and RSU returns", "/services/foreign-income-rsu-filing"],
  },
  {
    title: "Monthly accounts: problems caught in the first month",
    tags: ["Accounting", "Tally", "TDS", "Retail business"],
    status: "Ongoing",
    challenge: "A retail business with about Rs 4.5 crore turnover takes cash, card and UPI across three banks. Its books did not match the bank statements, and TDS was worked out by hand.",
    did: [
      "Matched every sale with card, UPI and bank records each month.",
      "Checked the Tally day book voucher by voucher, and TDS party by party under the new Income-tax Act sections and payment codes.",
    ],
    result: "In the first month: TDS of over Rs 25,000 on a payment to a partner that had not been deducted, a supplier's bills entered twice, and cash payments the tax law disallows. All are now checked every month.",
    link: ["Accounting prices", "/pricing/accounting"],
  },
];

const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" };

export default function Page() {
  return (
    <InfoPage path="/case-studies"
      eyebrow="Client cases"
      h1="How we handled real cases"
      lead="GST scrutiny, a GST appeal, foreign shares and monthly accounts. Client names are withheld, details are generalised and figures are rounded down."
      ctas={
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a 20-min call</a>
          <a href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi, I have a similar case")}`} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600 }}>WhatsApp us</a>
        </div>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, alignItems: "start", marginBottom: 34 }}>
        {CASES.map((c) => (
          <article key={c.title} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderTop: "3px solid var(--navy-900)", borderRadius: "var(--radius-md)", padding: 18 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
              {c.tags.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, color: "var(--navy-900)", margin: "0 0 8px" }}>{c.title}</h2>
            <p style={{ ...T, fontSize: 14, margin: "0 0 10px" }}><strong style={{ color: "var(--navy-900)" }}>Status:</strong> {c.status}</p>
            <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--navy-900)", margin: "0 0 4px" }}>The challenge</h3>
            <p style={{ ...T, fontSize: 15, marginBottom: 10 }}>{c.challenge}</p>
            <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--navy-900)", margin: "0 0 4px" }}>What we did</h3>
            <ul style={{ ...T, fontSize: 15, paddingLeft: 20, display: "grid", gap: 4, marginBottom: 10 }}>{c.did.map((d) => <li key={d}>{d}</li>)}</ul>
            <div style={{ background: "var(--gold-050)", border: "1px solid var(--gold-200)", borderRadius: "var(--radius-md)", padding: "10px 12px", marginBottom: 12 }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--navy-900)", margin: "0 0 4px" }}>Result</h3>
              <p style={{ ...T, fontSize: 15 }}>{c.result}</p>
            </div>
            <Link prefetch={false} href={c.link[1]} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, color: "var(--navy-900)", fontWeight: 700, textDecoration: "underline" }}>{c.link[0]}</Link>
          </article>
        ))}
      </div>
      <Sec h="How to read these cases">
        <p style={T}>Every case is different, and the result in one case is not a promise for another. In each case one person prepared the work and a second person checked it before anything was filed. Cases marked in progress are updated when they close.</p>
      </Sec>
    </InfoPage>
  );
}
