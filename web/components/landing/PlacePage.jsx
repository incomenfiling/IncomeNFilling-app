import Link from "next/link";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF, whatsappFor } from "@/data/content";
import { SITE_URL } from "@/lib/site";
import { serviceLink, priceForSlug } from "@/data/serviceLinks";

// One layout for branch-office pages and state-rule pages (data/places.js).
// A place gets a page only when the office is real or the law differs there, and every
// page must carry content that would be wrong if the place name were swapped.
const h2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "44px 0 14px" };
const p = { fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" };
const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "0 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" };
const link = { color: "var(--link)", textDecoration: "underline" };

export function placeMetadata(pl) {
  return {
    title: { absolute: pl.metaTitle },
    description: pl.description,
    alternates: { canonical: pl.path },
    openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: pl.path, title: pl.h1, description: pl.description },
    // Without this the page inherits the site-wide share text, which says "in Kolkata".
    twitter: { card: "summary_large_image", title: pl.h1, description: pl.description, images: ["/og/default.png"] },
  };
}

// ITR and GST block for an office or team page (owner, 23 Dec 2026). The three fees are READ
// from data/pricing.js through serviceLinks, never typed here, so they cannot drift from the
// price pages (one price, one place). The words around them come from the place's own
// `filing` entry and must be written for that place, not copied from another one.
const card = { flex: "1 1 220px", minWidth: 0, border: "1px solid var(--navy-100, #D5DEE8)", borderTop: "3px solid var(--gold-500)", borderRadius: 12, padding: "16px 18px", background: "var(--white)" };
const cardName = { fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--navy-900)", margin: 0 };
const cardPrice = { fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, color: "var(--navy-900)", margin: "6px 0 2px" };
const cardNote = { fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: "var(--ink-500)", margin: "0 0 10px" };
const cardLink = { ...link, display: "inline-flex", alignItems: "center", minHeight: 44, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15 };

export function FilingBlock({ filing: f }) {
  const itr = serviceLink("ITR-1 Salaried").price;
  const reg = priceForSlug("gst-registration");
  const ret = priceForSlug("gst-return-filing");
  const cards = [
    itr && ["Income tax return (ITR)", itr.from, "For a salaried return. Other returns are priced by income type.", "/services/itr-filing", "See ITR plans and pay online"],
    reg && ["GST registration", reg.from, "One application. The government charges no fee for GST registration.", "/services/gst-registration", "See GST registration plans"],
    ret && ["GST return filing", ret.from, "Per month, for GSTR-1 and GSTR-3B.", "/services/gst-return-filing", "See GST return plans"],
  ].filter(Boolean);
  return (
    <section id="itr-gst">
      <h2 style={h2}>{f.h}</h2>
      {f.paras.map((t, i) => <p key={i} style={p}>{t}</p>)}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, margin: "18px 0 8px" }}>
        {cards.map(([name, from, note, href, cta]) => (
          <div key={href} style={card}>
            <p style={cardName}>{name}</p>
            <p style={cardPrice}>{from}</p>
            <p style={cardNote}>{note}</p>
            <Link prefetch={false} href={href} style={cardLink}>{cta}</Link>
          </div>
        ))}
      </div>
      <p style={{ ...p, fontSize: 14 }}>The fee is the same in every city and is confirmed in writing before we start. Full plans are on the <Link prefetch={false} href="/pricing/income-tax" style={link}>income tax</Link> and <Link prefetch={false} href="/pricing/gst" style={link}>GST</Link> price pages.</p>
      {f.send.map((g) => (
        <div key={g.h}>
          <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 16, color: "var(--navy-900)", margin: "22px 0 8px" }}>{g.h}</h3>
          <ul style={{ ...p, paddingLeft: 22 }}>
            {g.items.map((it) => <li key={it} style={{ marginBottom: 8 }}>{it}</li>)}
          </ul>
        </div>
      ))}
      <p style={p}>The complete lists are on the <Link prefetch={false} href="/services/itr-filing" style={link}>ITR filing</Link> and <Link prefetch={false} href="/services/gst-registration" style={link}>GST registration</Link> pages. You can send documents by WhatsApp, email or a shared folder.</p>
    </section>
  );
}

export function PlacePage({ place: pl }) {
  const graph = [
    webPage(pl.path, pl.h1, pl.description),
    breadcrumb([[pl.crumb, pl.path]]),
    { "@type": "FAQPage", mainEntity: pl.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  if (pl.office) {
    graph.push({
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}${pl.path}#office`,
      name: `Income N Filing, ${pl.office.city}`,
      url: `${SITE_URL}${pl.path}`,
      telephone: "+917890594600",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      // hasMap only for a real Google profile link (cid); a search URL is not a profile.
      ...(pl.office.maps && pl.office.maps.includes("cid=") ? { hasMap: pl.office.maps } : {}),
      address: { "@type": "PostalAddress", streetAddress: pl.office.street, addressLocality: pl.office.city, addressRegion: pl.office.state, postalCode: pl.office.pin, addressCountry: "IN" },
    });
  }
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(graph)} />
      <NavBar />
      <section style={{ background: "linear-gradient(150deg,var(--navy-950) 0%,var(--navy-900) 55%,var(--navy-800) 100%)", padding: "clamp(48px,8vw,80px) 20px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--gold-400)", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 14 }}>{pl.eyebrow}</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-bold)", fontSize: "clamp(30px,5.5vw,48px)", color: "var(--white)", margin: 0, lineHeight: 1.12 }}>{pl.h1}</h1>
        </div>
      </section>
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "8px 20px 96px" }}>
        {pl.intro.map((t, i) => (
          <p key={i} style={{ ...p, marginTop: i === 0 ? 28 : 0, ...(i === 0 && pl.answerFirst ? { fontSize: "var(--text-lg, 18px)", color: "var(--navy-900)" } : {}) }}>{t}</p>
        ))}
        {pl.checked && <p style={{ ...p, fontSize: 14 }}>Last checked against the official sources below: {pl.checked}.</p>}
        {pl.filing && <FilingBlock filing={pl.filing} />}

        {pl.sections.map((s) => (
          <section key={s.h}>
            <h2 style={h2}>{s.h}</h2>
            {(s.paras || []).map((t, i) => <p key={i} style={p}>{t}</p>)}
            {s.items && (
              <ul style={{ ...p, paddingLeft: 22 }}>
                {s.items.map((it) => <li key={it} style={{ marginBottom: 8 }}>{it}</li>)}
              </ul>
            )}
            {s.links && (
              <ul style={{ ...p, paddingLeft: 22 }}>
                {s.links.map(([name, href]) => (
                  <li key={href}><Link prefetch={false} href={href} style={{ ...link, display: "inline-block", padding: "7px 0" }}>{name}</Link></li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {pl.office && (
          <section>
            <h2 style={h2}>Visit our {pl.office.city} office</h2>
            <address style={{ ...p, fontStyle: "normal" }}>{pl.office.street}, {pl.office.city}, {pl.office.state} {pl.office.pin}</address>
            <p style={p}>Phone and WhatsApp: {PHONE_DISPLAY}, Monday to Saturday, 10:00 to 19:00 IST. Please call or message before you visit, so that the person handling your work is at the desk.</p>
          </section>
        )}
        <p style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
          {pl.office && <a href={pl.office.maps} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--navy-900)", color: "var(--white)" }}>Get directions</a>}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a 20-min call</a>
          <a href={whatsappFor(pl.waText)} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: "2px solid var(--navy-900)", color: "var(--navy-900)" }}>Chat on WhatsApp</a>
          <a href={PHONE_HREF} style={{ ...btn, border: "2px solid var(--navy-900)", color: "var(--navy-900)" }}>Call us</a>
        </p>

        <h2 style={h2}>{pl.faqTitle}</h2>
        {pl.faqs.map((f) => (
          <details key={f.q} open style={{ marginBottom: 12 }}>
            <summary style={{ ...p, fontWeight: 600, color: "var(--navy-900)", cursor: "pointer", margin: 0, minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
            <p style={{ ...p, marginTop: 8 }}>{f.a}</p>
          </details>
        ))}

        <h2 style={h2}>Official sources</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          {pl.sources.map(([name, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" style={{ ...link, display: "inline-block", padding: "7px 0" }}>{name}</a></li>
          ))}
        </ul>
        <p style={{ ...p, fontSize: 14 }}>This page is general information, not advice on your case. Rules change; we confirm the current position before we file anything.</p>
      </main>
      <Footer />
    </div>
  );
}
