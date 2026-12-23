"use client";
import { useRouter } from "next/navigation";
import { ItrFinder } from "@/components/pricing/ItrFinder";
import { useBP } from "@/lib/useBP";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

import Link from "next/link";
import { ITR_FAQ } from "@/data/itrPage";
import { BOOKING_URL } from "@/data/content";
import { serviceLink } from "@/data/serviceLinks";
import { CASES } from "@/data/caseStudies";
import { CaseStrip } from "@/components/shared/CaseCard";
import { ReviewStrip } from "@/components/shared/ReviewStrip";

const ITR_FROM = serviceLink("ITR-1 (Salaried)").price?.from;

const H2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "40px 0 16px" };
const P = { fontFamily: "var(--font-body)", color: "var(--ink-500)", fontSize: "var(--text-base)", lineHeight: "var(--leading-base)", margin: 0 };
const LI = { ...P, marginBottom: 8 };
const PILL = { minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 20px", borderRadius: 999, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, textDecoration: "none" };
const List = ({ items }) => (
  <ul style={{ margin: 0, paddingLeft: 22 }}>{items.map((t) => <li key={t} style={LI}>{t}</li>)}</ul>
);

const WHO = [
  "Salaried people with more than one source of income",
  "People with capital gains from shares, mutual funds or property",
  "Freelancers and professionals",
  "Business owners and traders",
  "Anyone claiming a refund, or needing an ITR for a loan or visa",
];
const FORMS = [
  ["ITR-1", "salary, one house property and other income, within the limits", "/pricing/income-tax/itr-1-salaried"],
  ["ITR-2", "capital gains, more than one house property, or foreign assets", "/pricing/income-tax/itr-2-capital-gains-and-investors"],
  ["ITR-3", "business or professional income", "/pricing/income-tax/itr-3-business-and-traders"],
  ["ITR-4", "presumptive taxation", "/pricing/income-tax/itr-4-presumptive-income"],
  ["ITR-5", "partnership firms and LLPs", "/pricing/income-tax/itr-5-firms-and-llps"],
];
const DOCS = [
  "PAN and Aadhaar, and your bank account details",
  "Form 16 or salary slips (the certificate is Form 130 from tax year 2026-27)",
  "AIS and Form 26AS",
  "Bank interest certificates and statements",
  "Rent receipts and home loan interest certificate",
  "Capital gains statements from your broker",
  "Investment and insurance proofs",
  "Advance tax or self-assessment tax paid",
];
const STEPS = [
  "You share documents on WhatsApp, by email or in a shared folder, and we confirm the scope and fee in writing.",
  "One person cross-checks your papers with your AIS, TIS and Form 26AS, picks the ITR form and prepares the return.",
  "A different person checks the return before anything is filed.",
  "You get a short summary with your tax or refund figure. We file only after you say yes to it.",
  "We file, help you e-verify, and send you the acknowledgement and the filed return.",
  "We check the return once more after filing.",
];
const FEE = [
  "The type of income: salary only, capital gains, or business",
  "The number of income sources",
  "How many years are pending",
  "Whether your records are ready",
  "Any notice involved",
];
const OFFICES_LIST = [
  ["Kolkata (head office)", "/kolkata"],
  ["Bengaluru", "/bangalore"],
  ["Ahmedabad", "/ahmedabad"],
  ["Bhagalpur", "/bhagalpur"],
  ["Hyderabad (team)", "/hyderabad"],
  ["Mumbai (team)", "/mumbai"],
];
const ITR_CASES = CASES.filter((c) => c.services.includes("itr-filing"));
// Titles only: posts.js is too large to import into browser code. Update when a post is renamed.
const GUIDES = [
  ["Missed the ITR due date: how a belated return works", "/blog/missed-itr-deadline-belated-return-31-december-2026"],
  ["Form 44: claiming foreign tax credit on RSUs", "/blog/form-44-foreign-tax-credit-rsu-holders"],
  ["Income tax notice received: what to do first", "/blog/income-tax-notice-received-what-to-do-first"],
  ["Freelancers: which taxes apply in 2026-27", "/blog/freelancer-in-kolkata-which-taxes-apply-2026-27"],
];
const SOURCES = [
  ["Income Tax e-filing portal", "https://www.incometax.gov.in/"],
  ["Income Tax Department: Acts, rules and forms", "https://incometaxindia.gov.in/"],
];
const RELATED = [
  ["NRI income tax return", "/services/nri-income-tax-filing"],
  ["Foreign income, RSU and ESOP returns", "/services/foreign-income-rsu-filing"],
  ["Capital gains on shares, mutual funds and property", "/services/capital-gains-advisory"],
  ["Belated or revised return", "/services/belated-revised-itr-filing"],
  ["Income tax notice reply", "/services/income-tax-notice-handling"],
  ["Advance tax", "/services/advance-tax"],
  ["Tax planning", "/services/tax-planning"],
  ["TDS return filing for employers and businesses", "/services/tds-return-filing"],
  ["Income tax due dates calendar", "/tools/due-date-calendar"],
  ["Document checklists to download", "/tools/document-checklists"],
];
const LinkList = ({ items }) => (
  <ul style={{ margin: 0, paddingLeft: 22 }}>{items.map(([t, h]) => <li key={h} style={LI}><Link prefetch={false} href={h} style={{ color: "var(--navy-800)", fontWeight: 600, display: "inline-block", padding: "4px 0" }}>{t}</Link></li>)}</ul>
);
const MISTAKES = [
  "Not matching your AIS and Form 26AS with the return",
  "Leaving out small interest income",
  "Choosing the wrong ITR form",
  "Forgetting to e-verify",
  "Giving a bank account that is not validated for your refund",
  "Reporting capital gains wrongly",
  "Missing the due date",
];

export default function ITRFilingPage() {
  const router = useRouter();
  const bp = useBP();

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar active="itr" />
      <section className="svc-shell" style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <nav aria-label="Breadcrumb" style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-xs)", color: "var(--ink-500)", marginBottom: 16 }}>
          <Link prefetch={false} href="/" style={{ color: "inherit", display: "inline-block", padding: "6px 0" }}>Home</Link> / <Link prefetch={false} href="/services" style={{ color: "inherit", display: "inline-block", padding: "6px 0" }}>Services</Link> / <Link prefetch={false} href="/services/income-tax" style={{ color: "inherit", display: "inline-block", padding: "6px 0" }}>Income Tax</Link> / <span style={{ color: "var(--navy-900)" }}>ITR Filing</span>
        </nav>
        <div className="itr-grid">
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-4xl)", color: "var(--navy-900)", margin: "0 0 16px" }}>Income Tax Return (ITR) Filing</h1>
            <p style={{ ...P, maxWidth: 640 }}>
              We prepare and file income tax returns online for salaried people, investors, professionals, traders, NRIs and firms, anywhere in India. You send documents by WhatsApp, email or a shared folder; one person prepares the return and a second person checks it before it is filed, and the fee is fixed in writing before we start.
            </p>
            <div className="itr-topcta">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)" }}>
                {ITR_FROM ? `${ITR_FROM} for a salaried return` : "Packages by income and ITR form"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
                <Link href="/pricing/income-tax" style={{ ...PILL, background: "var(--navy-900)", color: "var(--white)" }}>See ITR prices</Link>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...PILL, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a 20-min call</a>
              </div>
            </div>
            <div style={{ marginTop: 28 }}><ItrFinder /></div>
            <h2 style={H2}>Who needs this</h2>
            <List items={WHO} />
            <p style={{ ...P, marginTop: 12 }}>Whether you must file depends on your income and other conditions. If you are unsure, send us your documents and we will tell you.</p>
            <h2 style={H2}>Which ITR form applies</h2>
            <ul style={{ margin: 0, paddingLeft: 22 }}>
              {FORMS.map(([f, d, h]) => <li key={f} style={LI}><Link prefetch={false} href={h} style={{ color: "var(--navy-800)", fontWeight: 700 }}>{f}</Link>: {d}</li>)}
            </ul>
            <p style={{ ...P, marginTop: 12 }}>We pick the right form for you. Each form links to its packages and fees.</p>
            <h2 style={H2}>Documents to keep ready</h2>
            <List items={DOCS} />
            <h2 style={H2}>Made by one, checked by another: how we file your return</h2>
            <ol style={{ margin: 0, paddingLeft: 22 }}>{STEPS.map((t) => <li key={t} style={LI}>{t}</li>)}</ol>
            <p style={{ ...P, marginTop: 12 }}>If something goes wrong and the team has not sorted it out, you can take it up directly with <Link href="/about" style={{ color: "var(--navy-800)", fontWeight: 600 }}>our founder, Anish Jhunjhunwala</Link>. What we do if the mistake is ours is in the questions below.</p>
            <h2 style={H2}>Timeline</h2>
            <p style={P}>It depends on when your documents arrive and how complex the return is. We give you the expected date when we confirm the scope. Do not leave it to the last week, because portal problems or missing documents can push you past the due date.</p>
            <h2 style={H2}>Old or new tax regime</h2>
            <p style={P}>The new regime is the default. For the financial year 2025-26, a resident individual with taxable income up to ₹12 lakh pays no tax under it because of the rebate, and a salaried person also gets a standard deduction of ₹75,000. The old regime can still work out cheaper if you have large deductions such as home loan interest, HRA and 80C investments. For a salaried return, our <Link href="/pricing/income-tax/itr-1-salaried" style={{ color: "var(--navy-800)", fontWeight: 600 }}>Tax Optimization Pack</Link> works out your tax under both on your own numbers and shows you the figures before we file.</p>
            <h2 style={H2}>Refunds and e-verification</h2>
            <List items={[
              "A return is complete only after it is e-verified, within 30 days of filing. We help you do it with Aadhaar OTP or net banking.",
              "A refund is paid only into a bank account that is pre-validated on the income tax portal. We check this before filing.",
              "You can track the refund on the income tax e-filing portal. If it is held up or adjusted against an old demand, we look into it.",
              "Match your return with your AIS and Form 26AS before filing. A mismatch is the most common reason for a notice or a delayed refund.",
            ]} />
            <h2 style={H2}>The Income-tax Act, 2025</h2>
            <p style={P}>A new Income-tax Act came into force on 1 April 2026 and renumbers most sections and forms. Returns for the financial year 2025-26 are still filed under the Income-tax Act, 1961, even when filed after 1 April 2026. Forms, certificates and payments made from 1 April 2026 follow the new Act. We use the law that applies to your year.</p>
            <h2 style={H2}>What affects the fee</h2>
            <List items={FEE} />
            <p style={{ ...P, marginTop: 12 }}>The fee is fixed and quoted in writing before we start. Government charges, such as a late fee, are separate.</p>
            <h2 style={H2}>Common mistakes to avoid</h2>
            <List items={MISTAKES} />
            <h2 style={H2}>If your case is not a plain return</h2>
            <p style={P}>Missed the due date? A <Link href="/services/belated-revised-itr-filing" style={{ color: "var(--navy-800)", fontWeight: 600 }}>belated or revised return</Link> is priced the same as a normal one. Sold shares, property or crypto? See <Link href="/services/capital-gains-advisory" style={{ color: "var(--navy-800)", fontWeight: 600 }}>capital gains</Link>. Living abroad? See <Link href="/services/nri-income-tax-filing" style={{ color: "var(--navy-800)", fontWeight: 600 }}>NRI income tax filing</Link>. Already received something from the department? See <Link href="/services/income-tax-notice-handling" style={{ color: "var(--navy-800)", fontWeight: 600 }}>income tax notice reply</Link>. Deducting tax on payments you make? That is <Link href="/services/tds-return-filing" style={{ color: "var(--navy-800)", fontWeight: 600 }}>TDS return filing</Link>.</p>
            <h2 style={H2}>Cases we have handled</h2>
            <CaseStrip cases={ITR_CASES} />
            <h2 style={H2}>What ITR clients say</h2>
            <ReviewStrip pick={["Suparba Das", "Sandip Chakraborti", "Aditya singh"]} />
            <h2 style={H2}>Other income tax services</h2>
            <LinkList items={RELATED} />
            <h2 style={H2}>Guides</h2>
            <LinkList items={GUIDES} />
            <h2 style={H2}>Filed for you from anywhere in India</h2>
            <p style={P}>Income tax returns are filed online, so where you live does not matter. Our head office is at New Ballygunge Palace, Kolkata, and we have offices in Bengaluru, Ahmedabad and Bhagalpur if you prefer to meet. Message us on WhatsApp or book a 20-min call, Monday to Saturday, 10:00 to 19:00.</p>
            <LinkList items={OFFICES_LIST} />
            <h2 style={H2}>Questions and answers</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {ITR_FAQ.map((f) => (
                <details key={f.q} open style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "16px 20px" }}>
                  <summary style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)", cursor: "pointer", display: "flex", alignItems: "center", minHeight: 24 }}>{f.q}</summary>
                  <p style={{ ...P, marginTop: 10 }}>{f.a}</p>
                </details>
              ))}
            </div>
            <h2 style={H2}>Official sources</h2>
            <p style={{ ...P, marginBottom: 12 }}>Check the rules at the source:</p>
            <ul style={{ margin: 0, paddingLeft: 22 }}>{SOURCES.map(([t, h]) => <li key={h} style={LI}><a href={h} target="_blank" rel="noopener noreferrer" style={{ color: "var(--navy-800)", fontWeight: 600, display: "inline-block", padding: "4px 0" }}>{t}</a></li>)}</ul>
            <p style={{ ...P, marginTop: 12 }}>Page last updated: 23 Dec 2026</p>
          </div>
          <div className="itr-aside" style={{ background: "var(--navy-900)", borderRadius: "var(--radius-xl)", padding: bp.mobile ? 24 : 32, color: "var(--white)", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -40, right: -40, width: 150, height: 150, background: "var(--gold-500)", opacity: 0.15, borderRadius: "50%" }} />
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 10, position: "relative" }}>Get started</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-xl)", marginBottom: 14, position: "relative" }}>Book your ITR filing</div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--navy-300)", lineHeight: "var(--leading-sm)", marginBottom: 24, position: "relative" }}>{ITR_FROM ? `${ITR_FROM} for a salaried return. ` : ""}Tell us your income type and we will confirm the form, documents and fee.</p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block", position: "relative", background: "var(--gold-500)", color: "var(--navy-900)", fontWeight: 700, fontSize: 15, textAlign: "center", padding: "12px 16px", borderRadius: 999, textDecoration: "none", marginBottom: 12 }}>Book a 20-min call</a>
            <Button variant="primary" fullWidth onClick={() => router.push("/pricing/income-tax")}>See ITR prices</Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
