import Link from "next/link";
import { InfoPage, Sec, T } from "@/components/layout/InfoPage";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/content";

// One page, seven kinds of client (owner brief, 21 Dec 2026). Deliberately ONE page and
// not seven: seven pages repeating the service list would be thin content. Every link is
// an existing service, price or tool page; nothing here states a price, so the price
// pages stay the only place a price lives.
export const metadata = {
  title: { absolute: "Who We Serve: Individuals to Growing Companies | Income N Filing" },
  description: "Find your kind of client, from salaried individuals and freelancers to startups, companies and LLPs, and see the tax, GST, accounting and ROC services you need.",
  alternates: { canonical: "/who-we-serve" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/who-we-serve", title: "Who we serve | Income N Filing", description: "The services each kind of client usually needs, from individuals to growing companies." },
};

const GROUPS = [
  { id: "individuals", tag: "Salaried, investor, NRI", h: "Individuals", d: "Your yearly income tax return, and a reply if the department writes to you about it.", links: [
    ["ITR Filing", "/services/itr-filing"],
    ["Capital Gains", "/services/capital-gains-advisory"],
    ["Foreign Income and RSU", "/services/foreign-income-rsu-filing"],
    ["NRI Income Tax Filing", "/services/nri-income-tax-filing"],
    ["Belated and Revised ITR", "/services/belated-revised-itr-filing"],
    ["Income Tax Notice", "/services/income-tax-notice-handling"],
  ] },
  { id: "professionals", tag: "Doctor, consultant, freelancer", h: "Professionals and Freelancers", d: "A return on professional income, tax paid in instalments through the year, and GST once your receipts cross the registration limit.", links: [
    ["ITR Filing", "/services/itr-filing"],
    ["Advance Tax", "/services/advance-tax"],
    ["GST Registration", "/services/gst-registration"],
    ["Digital Signature (DSC)", "/tools/dsc-class-guide"],
  ] },
  { id: "small-businesses", tag: "Shop, trader, online seller", h: "Small Businesses", d: "GST returns, books kept in Tally and staff payroll, handled by one team so the figures agree with each other.", links: [
    ["GST Return Filing", "/services/gst-return-filing"],
    ["Monthly Accounting in Tally", "/services/monthly-bookkeeping"],
    ["Payroll Processing", "/services/payroll-processing"],
    ["MSME / Udyam", "/services/msme-udyam-registration"],
    ["For online sellers", "/ecommerce-sellers"],
  ] },
  { id: "startups", tag: "New venture", h: "Startups", d: "Choose a structure, register it, then put the first registrations in place.", links: [
    ["Private Limited Company", "/services/private-limited-company-registration"],
    ["Startup India Registration", "/services/startup-india-registration"],
    ["GST Registration", "/services/gst-registration"],
    ["Trademark Registration", "/services/trademark-registration"],
  ] },
  { id: "private-limited-companies", tag: "Registered company", h: "Private Limited Companies", d: "Registration happens once. ROC filings are due every year after that, whether or not the company traded.", links: [
    ["Annual ROC Filing", "/services/annual-roc-filing"],
    ["DIR-3 KYC", "/services/dir-3-kyc"],
    ["Director Appointment", "/services/director-appointment"],
    ["TDS Return Filing", "/services/tds-return-filing"],
  ] },
  { id: "llps-and-partnerships", tag: "Firm with partners", h: "LLPs and Partnerships", d: "Registration, the firm's own income tax return, and for an LLP the yearly Form 8 and Form 11.", links: [
    ["LLP Registration", "/services/llp-registration"],
    ["Partnership Firm Registration", "/services/partnership-firm-registration"],
    ["Annual ROC Filing", "/services/annual-roc-filing"],
    ["ITR Filing", "/services/itr-filing"],
  ] },
  { id: "growing-enterprises", tag: "More people, more volume", h: "Growing Enterprises", d: "Monthly reports the owner can act on, finished accounts, and a check that input tax credit is claimed in full.", links: [
    ["MIS Reports", "/services/mis-reports"],
    ["Virtual CFO", "/services/virtual-cfo"],
    ["Financial Statements", "/services/financial-statement-preparation"],
    ["Input Tax Credit Claim", "/services/input-tax-credit-claim"],
  ] },
];

const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" };

export default function Page() {
  return (
    <InfoPage path="/who-we-serve"
      eyebrow="Who we serve"
      h1="Who We Serve"
      lead="Find yourself below. Each box lists what clients like you usually need from us, and links to the page that explains it."
      ctas={
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
          <a href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi, I found you on incomenfiling.com. I am not sure which service I need. I am a ")}`} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-900)" }}>WhatsApp us</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600 }}>Book a 20-min call</a>
        </div>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16, alignItems: "start", marginBottom: 34 }}>
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderTop: "4px solid var(--gold-500)", borderRadius: 14, padding: 22, scrollMarginTop: 110 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--gold-600)" }}>{g.tag}</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700, color: "var(--navy-900)", margin: "6px 0 8px" }}>{g.h}</h2>
            <p style={{ ...T, fontSize: 15, lineHeight: 1.55 }}>{g.d}</p>
            <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
              {g.links.map(([name, href]) => (
                <li key={href}><Link prefetch={false} href={href} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 15, fontWeight: 600, color: "var(--link)", textDecoration: "underline" }}>{name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Sec h="How the services are organised">
        <p style={T}>Our work sits in four divisions: Taxation and GST, Accounting and Payroll, Corporate and Business Compliance, and Business Registrations and Licences. The <Link href="/services" style={{ color: "var(--link)", textDecoration: "underline" }}>services page</Link> lists every service under its division, and the <Link href="/pricing" style={{ color: "var(--link)", textDecoration: "underline" }}>pricing page</Link> shows the published fees. On every file one person prepares the work and a second person checks it before it is filed.</p>
      </Sec>
    </InfoPage>
  );
}
