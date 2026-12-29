"use client";
import Link from "next/link";
import Image from "next/image";
import { whatsappWith, BOOKING_URL, PHONE_HREF, PHONE_DISPLAY } from "@/data/content";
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

const WA_TEXT = "Hi, I found you on incomenfiling.com. I need help with ";

export function HeroV2() {
  const wa = () => track("whatsapp_click", { source: "hero" });
  const call = () => track("call_click", { source: "hero" });
  const book = () => track("booking_click", { source: "hero" });
  return (
    <section style={{ background: "var(--navy-900)", color: "var(--white)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 20px 40px" }}>
        <Link prefetch={false} href="/reviews" style={{ display: "inline-block", background: "var(--navy-700)", border: "1px solid var(--navy-500)", borderRadius: 999, padding: "8px 14px", fontSize: 15, fontWeight: 600, color: "var(--white)", textDecoration: "none" }}>
          ★ {GOOGLE_REVIEWS.rating} on Google · {GOOGLE_REVIEWS.count} reviews · since 2017
        </Link>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.1, margin: "18px 0 12px", maxWidth: 760 }}>
              Tax, GST, accounting and ROC. Every file checked twice.
            </h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, color: "#D6DCE4" }}>One person prepares, a second checks, then we file.</p>
            {/* 20 Dec 2026: buttons moved up, right under the promise, so they sit in the first
                screen on phones and laptops and clear of the cookie banner. Booking is now a real
                button (it was a small text link). */}
            <div className="hero-cta" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
              <a className="hero-btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={book} style={{ background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
              <a className="hero-btn" href={whatsappWith(WA_TEXT)} target="_blank" rel="noopener noreferrer" onClick={wa} style={{ background: "var(--brand-whatsapp)", color: "var(--white)" }}>WhatsApp us</a>
              <a className="hero-btn" href={PHONE_HREF} onClick={call} style={{ border: "2px solid var(--white)", color: "var(--white)" }}>Call {PHONE_DISPLAY}</a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
              <Image src="/images/anish-jhunjhunwala-192.webp" alt="Anish Jhunjhunwala, founder of Income N Filing" width={48} height={48} style={{ borderRadius: "50%", objectFit: "cover", border: "2px solid var(--gold-500)" }} />
              <span style={{ fontSize: 15, lineHeight: 1.4, color: "#E6ECF2" }}><b style={{ color: "var(--white)" }}>Anish Jhunjhunwala, founder.</b> 500+ clients since 2017.</span>
            </div>
          </div>
          <div className="hide-m" style={{ position: "relative", width: 190, height: 330, flex: "0 0 auto" }}>
            <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="190px" style={{ objectFit: "contain" }} />
          </div>
        </div>
        <p style={{ margin: "28px 0 12px", fontSize: 15, fontWeight: 600, color: "var(--gold-500)" }}>I am a...</p>
        <div className="hero-tiles">
          {TILES.map((x) => (
            <a key={x.href} className="hero-tile" href={x.href} style={{ background: "var(--navy-700)", color: "var(--white)", textDecoration: "none", borderRadius: 12, padding: 18, minHeight: 44 }}>
              <span style={{ display: "block", fontWeight: 700, fontSize: 17 }}>{x.t}</span>
              <span className="hero-tile-d" style={{ display: "block", fontSize: 16, color: "#E6ECF2", marginTop: 6, lineHeight: 1.4 }}>{x.d}</span>
            </a>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 15 }}><a href="/who-we-serve" style={{ color: "var(--gold-300)", fontWeight: 600, textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 44 }}>Professional, startup or growing firm? See who we serve →</a></p>
      </div>
    </section>
  );
}
