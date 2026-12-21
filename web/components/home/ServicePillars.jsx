import Link from "next/link";
import { SERVICE_COUNT } from "@/data/categories";

// Four pillars with published "from" prices (owner-approved dummy, 20 Dec 2026).
// Figures are the published list prices in data/pricing.js; change them there first.
const PILLARS = [
  { t: "Income Tax", d: "Salary, capital gains, RSUs, business or NRI income. We pick the right ITR form, match AIS and 26AS, and file.", p: ["ITR-1 from ₹799 + GST"], n: "Each return prepared by one person, checked by a second.", href: "/pricing/income-tax", cta: "See income tax plans", hub: "/services/income-tax" },
  { t: "GST", d: "Registration, monthly returns, annual return, notices, refunds, cancellation.", p: ["Registration from ₹999 + GST"], href: "/pricing/gst", cta: "See GST plans", hub: "/services/gst-compliance" },
  { t: "Accounting", d: "Your books in Tally every month, and GST returns filed from those same books. Payroll, PF and ESI on request.", p: ["From ₹10,600 a month + GST"], n: "Up to 200 entries a month, you send Excel. One-time setup extra. Not sure of your count? Send one bank statement and we tell you your band.", href: "/pricing/accounting", cta: "See monthly plans", hub: "/services/accounting-bookkeeping" },
  { t: "ROC and Company", d: "AOC-4, MGT-7A, LLP Form 8 and 11, DIR-3 KYC, company and LLP registration.", p: ["Pvt Ltd annual from ₹11,999 + GST", "LLP annual from ₹5,999 + GST"], href: "/pricing/roc", cta: "See ROC plans", hub: "/services/corporate-compliance" },
];

const REG_LINKS = [
  ["Digital Signature (DSC)", "/tools/dsc-class-guide"],
  ["MSME / Udyam", "/pricing/udyam"],
  ["FSSAI Licence", "/services/fssai-license"],
  ["Import Export Code", "/services/import-export-code"],
  ["Trademark", "/services/trademark-registration"],
  ["ISO Certification", "/services/iso-certification"],
  ["GeM Seller Registration", "/services/gem-seller-registration"],
];

export function ServicePillars() {
  return (
    <section className="home-sec" style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 20px" }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-3xl)", color: "var(--navy-900)", margin: "0 0 24px" }}>What we do, with published prices</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
        {PILLARS.map((x) => (
          <div key={x.t} style={{ background: "var(--white)", border: "1px solid var(--navy-100)", borderTop: "4px solid var(--gold-500)", borderRadius: 14, padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--navy-900)" }}><Link prefetch={false} href={x.hub} style={{ color: "inherit", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: 44 }}>{x.t}</Link></h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: "var(--ink-500)" }}>{x.d}</p>
            {x.p.map((l) => <div key={l} style={{ fontSize: 15, fontWeight: 700, color: "var(--navy-900)" }}>{l}</div>)}
            {x.n && <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "var(--ink-500)" }}>{x.n}</p>}
            <Link prefetch={false} href={x.href} style={{ fontWeight: 600, fontSize: 15, color: "var(--link)", marginTop: "auto", display: "inline-flex", alignItems: "center", minHeight: 44, textDecoration: "underline" }}>{x.cta}</Link>
          </div>
        ))}
      </div>
      {/* Fifth card, full width: the registrations division (owner brief, 21 Dec 2026).
          It replaces the one-line "Also: DSC, FSSAI..." note. Prices are the published
          ones in data/pricing.js; DSC links to the guide, the page that ranks. */}
      <div style={{ background: "var(--white)", border: "1px solid var(--navy-100)", borderTop: "4px solid var(--gold-500)", borderRadius: 14, padding: 22, marginTop: 18 }}>
        <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--navy-900)" }}><Link prefetch={false} href="/services#registrations-licences" style={{ color: "inherit", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: 44 }}>Registrations and Licences</Link></h3>
        <p style={{ margin: "0 0 10px", fontSize: 15, lineHeight: 1.5, color: "var(--ink-500)" }}>The registrations a business needs before it can sign, sell, import or bid.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 26px", fontSize: 15, fontWeight: 700, color: "var(--navy-900)" }}>
          <span>DSC from ₹1,590 total: certificate, token and our fee included</span>
          <span>Udyam from ₹999 + GST</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 22px", marginTop: 6 }}>
          {REG_LINKS.map(([name, href]) => (
            <Link prefetch={false} key={href} href={href} style={{ fontWeight: 600, fontSize: 15, color: "var(--link)", display: "inline-flex", alignItems: "center", minHeight: 44, textDecoration: "underline" }}>{name}</Link>
          ))}
        </div>
      </div>
      <p style={{ margin: "18px 0 0", fontSize: 15, color: "var(--ink-500)" }}><Link prefetch={false} href="/services" style={{ color: "var(--link)", textDecoration: "underline" }}>All {SERVICE_COUNT} services</Link> · <Link prefetch={false} href="/who-we-serve" style={{ color: "var(--link)", textDecoration: "underline" }}>See what your type of business needs</Link></p>
    </section>
  );
}
