import Link from "next/link";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { BOOKING_URL, PHONE_DISPLAY, ADDRESS_LINE, MAPS_URL, whatsappFor } from "@/data/content";
import { SERVICE_PAGES } from "@/data/servicePages";
import { CITIES } from "@/data/cities";
import { GoogleMapEmbed } from "@/components/shared/GoogleMapEmbed";
import { FilingBlock } from "@/components/landing/PlacePage";

const city = CITIES.kolkata;

export const metadata = {
  title: { absolute: "Tax and Compliance Services in Kolkata | Income N Filing" },
  description: "Income tax, GST, company and compliance services from our Kolkata head office. Every file is made by one person and checked by another before filing.",
  alternates: { canonical: city.path },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: city.path, title: "Tax and Compliance Services in Kolkata", description: "Tax and compliance in Kolkata since 2017." },
};

const h2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "44px 0 14px" };
const p = { fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" };
const btn = { display: "inline-block", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" };

export default function KolkataPage() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: city.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  const services = [{ slug: "itr-filing", name: "ITR Filing" }, ...SERVICE_PAGES.map((s) => ({ slug: s.slug, name: s.name }))];
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/kolkata", "Tax and compliance services in Kolkata", "Income tax, GST, ROC and accounting services for businesses and individuals in Kolkata."), breadcrumb([["Kolkata", "/kolkata"]])])} />
      <NavBar />
      <section style={{ background: "linear-gradient(150deg,var(--navy-950) 0%,var(--navy-900) 55%,var(--navy-800) 100%)", padding: "clamp(48px,8vw,80px) 20px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--gold-400)", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 14 }}>New Ballygunge Palace, Kolkata · Since 2017</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-bold)", fontSize: "clamp(30px,5.5vw,48px)", color: "var(--white)", margin: 0, lineHeight: 1.12 }}>Tax and compliance services in Kolkata</h1>
        </div>
      </section>
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "8px 20px 96px" }}>
        <p style={{ ...p, marginTop: 28 }}>Income N Filing is a tax and compliance firm with its head office at New Ballygunge Palace, Kolkata. We help individuals, startups and businesses with income tax, GST, company and LLP registration, ROC filings, TDS and bookkeeping. Every file is prepared by one person and checked by another, before and after filing.</p>

        <FilingBlock filing={city.filing} />

        <h2 style={h2}>What is different in Kolkata</h2>
        <p style={p}>Three rules here are set by West Bengal or by the Kolkata Municipal Corporation, not by the central government, so they differ from other cities.</p>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li style={{ padding: "5px 0" }}><strong>Professional tax.</strong> West Bengal has its own salary slabs, revised from 1 October 2026, and employers deduct and deposit it every month. See <Link prefetch={false} href="/services/professional-tax" style={{ color: "var(--link)", textDecoration: "underline" }}>professional tax in West Bengal</Link>.</li>
          <li style={{ padding: "5px 0" }}><strong>Trade licence.</strong> The Kolkata Municipal Corporation issues it as a Certificate of Enlistment, and most businesses working from premises in the city need one. See <Link prefetch={false} href="/services/trade-licence-kolkata" style={{ color: "var(--link)", textDecoration: "underline" }}>trade licence in Kolkata</Link>.</li>
          <li style={{ padding: "5px 0" }}><strong>Shops and establishments.</strong> A shop or office in West Bengal registers under the state law after it opens. See <Link prefetch={false} href="/services/shops-establishments-registration" style={{ color: "var(--link)", textDecoration: "underline" }}>shops and establishments registration</Link>.</li>
        </ul>
        <p style={{ ...p, fontSize: 14 }}>Checked on 21 December 2026 against the West Bengal and KMC notifications cited on those pages.</p>

        <h2 style={h2}>Services we offer in Kolkata</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          {services.map((s) => (
            <li key={s.slug}><Link prefetch={false} href={`/services/${s.slug}`} style={{ color: "var(--link)", display: "inline-block", padding: "7px 0" }}>{s.name}</Link></li>
          ))}
        </ul>
        <p style={p}>Popular in Kolkata: <Link prefetch={false} href="/services/gst-registration" style={{ color: "var(--link)" }}>GST registration</Link>, <Link prefetch={false} href="/services/itr-filing" style={{ color: "var(--link)" }}>income tax return filing</Link> and <Link prefetch={false} href="/tax-consultant-kolkata" style={{ color: "var(--link)" }}>tax consultant in Kolkata</Link>. New this year: <Link prefetch={false} href="/blog/west-bengal-professional-tax-new-slabs-october-2026" style={{ color: "var(--link)" }}>West Bengal professional tax slabs from 1 October 2026</Link>.</p>
        <p style={p}>See the <Link prefetch={false} href="/services" style={{ color: "var(--link)" }}>full list of services</Link>.</p>

        <h2 style={h2}>Visit our Kolkata office</h2>
        <address style={{ ...p, fontStyle: "normal" }}>{ADDRESS_LINE}</address>
        <div style={{ margin: "16px 0" }}><GoogleMapEmbed /></div>
        <p style={p}>Monday to Saturday, 10:00 to 19:00 IST. Phone and WhatsApp: {PHONE_DISPLAY}.</p>
        <p style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--navy-900)", color: "var(--white)" }}>Get directions</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a 20-min call</a>
          <a href={whatsappFor("tax and compliance work in Kolkata")} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: "2px solid var(--navy-900)", color: "var(--navy-900)" }}>Chat on WhatsApp</a>
        </p>

        <h2 style={h2}>Questions about our Kolkata office</h2>
        {city.faqs.map((f) => (
          <details key={f.q} open style={{ marginBottom: 12 }}>
            <summary style={{ ...p, fontWeight: 600, color: "var(--navy-900)", cursor: "pointer", margin: 0, minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
            <p style={{ ...p, marginTop: 8 }}>{f.a}</p>
          </details>
        ))}
      </main>
      <Footer />
    </div>
  );
}
