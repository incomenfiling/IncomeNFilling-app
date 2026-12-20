"use client";
import Link from "next/link";
import Image from "next/image";
import { WHATSAPP_URL, BOOKING_URL, PHONE_HREF, PHONE_DISPLAY } from "@/data/content";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { track } from "@/lib/track";

// Home hero (owner-approved dummy, 20 Dec 2026): rating badge above the H1, four
// "I am a..." tiles that open their own service pages, WhatsApp as the one main
// button, a call button, booking as a text link, and the founder's real photo
// beside the cartoon advisor. The <title> is set in app/layout.js and is NOT changed here.
const TILES = [
  { t: "Salaried or NRI", d: "ITR, RSUs, notices", href: "/services/itr-filing" },
  { t: "Business owner", d: "GST, Tally books, payroll", href: "/services/monthly-bookkeeping" },
  { t: "Company or LLP", d: "ROC filing, DIR-3 KYC", href: "/services/annual-roc-filing" },
  { t: "Starting up", d: "Company, GST, Udyam", href: "/services/incorporation-registrations" },
];

export function HeroV2() {
  const wa = () => track("whatsapp_click", { source: "hero" });
  const call = () => track("call_click", { source: "hero" });
  const book = () => track("booking_click", { source: "hero" });
  return (
    <section style={{ background: "var(--navy-900)", color: "var(--white)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "44px 20px 40px" }}>
        <Link prefetch={false} href="/reviews" style={{ display: "inline-block", background: "var(--navy-700)", border: "1px solid var(--navy-500)", borderRadius: 999, padding: "8px 14px", fontSize: 15, fontWeight: 600, color: "var(--white)", textDecoration: "none" }}>
          ★ {GOOGLE_REVIEWS.rating} on Google · {GOOGLE_REVIEWS.count} reviews · since 2017
        </Link>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.1, margin: "18px 0 12px", maxWidth: 760 }}>
              Tax, GST, accounting and ROC. Every file checked twice.
            </h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, color: "#D6DCE4" }}>One person prepares, a second checks, then we file.</p>
          </div>
          <div className="hide-m" style={{ position: "relative", width: 200, height: 300, flex: "0 0 auto" }}>
            <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="200px" style={{ objectFit: "contain" }} />
          </div>
        </div>
        <p style={{ margin: "22px 0 12px", fontSize: 15, fontWeight: 600, color: "var(--gold-500)" }}>I am a...</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          {TILES.map((x) => (
            <a key={x.href} href={x.href} style={{ background: "var(--navy-700)", color: "var(--white)", textDecoration: "none", borderRadius: 12, padding: 18, minHeight: 44 }}>
              <span style={{ display: "block", fontWeight: 700, fontSize: 17 }}>{x.t}</span>
              <span style={{ display: "block", fontSize: 16, color: "#E6ECF2", marginTop: 6, lineHeight: 1.4 }}>{x.d}</span>
            </a>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26, alignItems: "center" }}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={wa} style={{ background: "var(--gold-500)", color: "var(--navy-950)", textDecoration: "none", fontWeight: 700, padding: "14px 22px", borderRadius: 8 }}>Talk on WhatsApp</a>
          <a href={PHONE_HREF} onClick={call} style={{ border: "2px solid var(--white)", color: "var(--white)", textDecoration: "none", fontWeight: 700, padding: "12px 18px", borderRadius: 8 }}>Call {PHONE_DISPLAY}</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={book} style={{ color: "var(--white)", fontWeight: 600, fontSize: 15 }}>or book a 20-min call</a>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22 }}>
          <Image src="/images/anish-jhunjhunwala.webp" alt="Anish Jhunjhunwala, founder of Income N Filing" width={48} height={48} style={{ borderRadius: "50%", objectFit: "cover", border: "2px solid var(--gold-500)" }} />
          <span style={{ fontSize: 15, lineHeight: 1.4, color: "#E6ECF2" }}><b style={{ color: "var(--white)" }}>Anish Jhunjhunwala, founder.</b> 500+ clients since 2017.</span>
        </div>
      </div>
    </section>
  );
}
