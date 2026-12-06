import Link from "next/link";
import Image from "next/image";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { REVIEWS, GOOGLE_REVIEWS } from "@/data/reviews";
import { CLIENT_LOGOS } from "@/data/clients";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { WHATSAPP_URL, BOOKING_URL, MAPS_URL } from "@/data/content";

const description = `What clients say about Income N Filing, shown exactly as they wrote it on Google. ${GOOGLE_REVIEWS.rating} stars from ${GOOGLE_REVIEWS.count} reviews.`;

export const metadata = {
  title: { absolute: "Client Reviews | Income N Filing" },
  description,
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews", title: "Client Reviews", description, images: [{ url: "/og/default.png", width: 1200, height: 630 }] },
};

const p = { fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" };
const h2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "48px 0 16px" };
const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "0 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" };

// Reviews are shown word for word, typos included. No review or rating markup: Google
// ignores self-serving review schema and it risks a manual action, so the rating is
// visible text instead and the count comes from the profile.
export default function ReviewsPage() {
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/reviews", "Client Reviews", description), breadcrumb([["Reviews", "/reviews"]])])} />
      <WhatsAppButton />
      <NavBar />
      <main className="ct-hero" style={{ background: "var(--navy-950)", color: "var(--white)" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h1 className="ct-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", margin: 0 }}>What our clients say</h1>
          <p style={{ ...p, color: "var(--navy-300)", marginTop: 14 }}>
            {GOOGLE_REVIEWS.rating}★ from {GOOGLE_REVIEWS.count} Google reviews. Shown as written, spelling and all.
          </p>
        </div>
      </main>
      <section style={{ padding: "56px 20px 88px", maxWidth: 820, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {REVIEWS.map((r) => (
            <figure key={r.name + r.text.slice(0, 12)} style={{ margin: 0, background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "18px 18px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ color: "var(--gold-600)", fontSize: 15 }} aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.55, color: "var(--ink-700)", whiteSpace: "pre-line" }}>{r.text}</blockquote>
              <figcaption style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>
                {r.photo ? (
                  <span style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", flexShrink: 0, display: "block", position: "relative", border: "2px solid var(--gold-500)" }}>
                    <Image src={`/images/reviewers/${r.photo}`} alt="" fill sizes="40px" style={{ objectFit: "cover", transform: "scale(1.2)" }} />
                  </span>
                ) : (
                  <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: "50%", flexShrink: 0, background: "var(--navy-050)", color: "var(--navy-800)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 600 }}>{r.name.charAt(0)}</span>
                )}
                <span><strong style={{ color: "var(--navy-900)" }}>{r.name}</strong> · Google review{r.when ? `, ${r.when}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <h2 style={h2}>Businesses we work with</h2>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
          {CLIENT_LOGOS.map((c) => (
            <li key={c.name} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "16px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, textAlign: "center" }}>
              <Image src={c.logo} alt="" width={120} height={120} sizes="120px" style={{ width: 72, height: 72, objectFit: "contain" }} />
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 13, lineHeight: 1.35, color: "var(--navy-900)" }}>{c.name}</span>
            </li>
          ))}
        </ul>

        <h2 style={h2}>Read them on Google</h2>
        <p style={p}>Every review above is public on our Google Business Profile, with the reviewer&apos;s own name.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{ ...btn, background: "var(--navy-900)", color: "var(--white)" }}>See all Google reviews</a>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ ...btn, background: "var(--brand-whatsapp)", color: "var(--white)" }}>Chat on WhatsApp</a>
        </div>
        <p style={{ ...p, marginTop: 24 }}><Link href="/faq" style={{ color: "var(--navy-800)", fontWeight: 600 }}>Questions before you start? Read the FAQ →</Link></p>
      </section>
      <Footer />
    </div>
  );
}
