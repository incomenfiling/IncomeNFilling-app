import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { FAQ } from "@/data/faq";
import { SERVICE_PAGES } from "@/data/servicePages";
import { ITR_FAQ } from "@/data/itrPage";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { WHATSAPP_URL, BOOKING_URL } from "@/data/content";

const description = "Answers to the questions we are asked most: who checks your file, what it costs, what happens if we make a mistake, and what we need from you.";

export const metadata = {
  title: { absolute: "Frequently Asked Questions | Income N Filing" },
  description,
  alternates: { canonical: "/faq" },
  openGraph: { url: "/faq", title: "Frequently Asked Questions", description, images: [{ url: "/og/default.png", width: 1200, height: 630 }] },
};

const h2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "48px 0 14px" };
const p = { fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" };
const h3 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)", margin: "0 0 6px" };
const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "0 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" };

// Income tax and GST come first because most questions are about them. ITR filing has its
// own page file, so it is added by hand. Never copy the answers here: one question, one URL.
const ITR = { slug: "itr-filing", name: "Income tax return (ITR) filing", faqs: ITR_FAQ };
const FIRST = ["Income Tax", "GST"];
const MODULES = [...FIRST, ...new Set(SERVICE_PAGES.map((s) => s.module).filter((m) => !FIRST.includes(m)))];
const GROUPS = MODULES.map((m) => [m, [...(m === "Income Tax" ? [ITR] : []), ...SERVICE_PAGES.filter((s) => s.module === m)]]);

// Every service page carries its own answers. Repeating them all here would make one
// unreadable page and compete with those pages in search, so this page answers the questions
// that are about the firm and points at the service page for the rest.
export default function FaqPage() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/faq", "Frequently Asked Questions", description), breadcrumb([["FAQ", "/faq"]])])} />
      <NavBar />
      <main className="ct-hero" style={{ background: "var(--navy-950)", color: "var(--white)" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h1 className="ct-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", margin: 0 }}>Frequently asked questions</h1>
          <p style={{ ...p, color: "var(--navy-300)", marginTop: 14 }}>{description}</p>
        </div>
      </main>
      <section style={{ padding: "56px 20px 88px", maxWidth: 760, margin: "0 auto" }}>
        <h2 style={{ ...h2, marginTop: 0 }}>Common questions</h2>
        <div style={{ display: "grid", gap: 22 }}>
          {FAQ.map((f) => (
            <div key={f.question}>
              <h3 style={h3}>{f.question}</h3>
              <p style={{ ...p, margin: 0 }}>{f.answer}</p>
            </div>
          ))}
        </div>

        <h2 style={h2}>Questions by service</h2>
        <p style={p}>Each service page answers the questions about that service: what it covers, who needs it, what we need from you and the mistakes to avoid.</p>
        {GROUPS.map(([m, list]) => (
          <div key={m}>
            <h3 style={{ ...h3, marginTop: 24 }}>{m} questions</h3>
            <ul style={{ ...p, paddingLeft: 20, display: "grid", gap: 6 }}>
              {list.map((s) => (
                <li key={s.slug}>
                  <Link prefetch={false} href={`/services/${s.slug}`} style={{ color: "var(--navy-800)", fontWeight: 600, display: "inline-flex", alignItems: "center", minHeight: 24 }}>{s.name}</Link> ({s.faqs.length} answers)
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h2 style={h2}>Still not answered?</h2>
        <p style={p}>Ask us directly. We reply Monday to Saturday, 10:00 to 19:00 IST.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ ...btn, background: "var(--whatsapp-green)", color: "var(--navy-900)" }}>Chat on WhatsApp</a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
