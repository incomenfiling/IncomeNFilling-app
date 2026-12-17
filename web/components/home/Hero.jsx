"use client";
import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CountUp } from "@/components/ui/CountUp";
import { HeroCTAButton } from "@/components/ui/HeroCTAButton";
import { ServiceFinder } from "@/components/home/ServiceFinder";
import { SERVICE_COUNT } from "@/data/categories";
import { ACCENTS } from "@/data/theme";
import { WHATSAPP_URL, BOOKING_URL } from "@/data/content";
import { track } from "@/lib/track";
import { GOOGLE_REVIEWS } from "@/data/reviews";

const FLOATS_M = [
  { icon: "GST", left: "30%", top: "1%" },
  { icon: "ITR", right: "-4%", top: "22%" },
  { icon: "INC", left: "20%", bottom: "5%" },
  { icon: "ROC", right: "2%", bottom: "3%" },
];
const FLOATS_D = [
  { icon: "GST", left: "34%", top: "-1%" },
  { icon: "ITR", right: "-3%", top: "20%" },
  { icon: "INC", left: "26%", bottom: "6%" },
  { icon: "ROC", right: "3%", bottom: "4%" },
];

function FloatBadges({ set, size, cls }) {
  return set.map((b, i) => {
    const ac = i % 4 === 0 ? "var(--gold-700)" : ACCENTS[i % 4];
    return (
      <div
        key={b.icon}
        className={cls}
        aria-hidden="true"
        style={{
          position: "absolute", left: b.left, right: b.right, top: b.top, bottom: b.bottom, zIndex: 5, width: size, height: size,
          borderRadius: "50%", background: "var(--white)", boxShadow: "var(--shadow-md)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", letterSpacing: ".04em", color: ac, border: "2px solid " + ac,
          animation: "float-y 5s ease-in-out infinite", animationDelay: (i * 0.35) + "s",
        }}
      >
        {b.icon}
      </div>
    );
  });
}

export function Hero() {
  const wa = () => { track("whatsapp_click", { source: "hero" }); window.open(WHATSAPP_URL, "_blank", "noopener"); };
  const book = () => { track("booking_click", { source: "hero" }); window.open(BOOKING_URL, "_blank", "noopener"); };

  return (
    <section style={{ position: "relative", background: "var(--white)" }}>
      <div className="hero-grid">
        <div className="hero-text">
          <Eyebrow>Since 2017 · Kolkata · Bengaluru · Ahmedabad · Bhagalpur</Eyebrow>
          <h1 className="hero-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", color: "var(--navy-900)", margin: "20px 0 20px", letterSpacing: "var(--tracking-tight)", lineHeight: 1.06 }}>
            ITR and GST filing, every file checked twice
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-lg)", color: "var(--ink-500)", maxWidth: 460, lineHeight: "var(--leading-lg)", marginBottom: 32 }} className="hero-p">
            One person prepares it, a second person checks it, then we file. Salary, business, RSU and ESOP, NRI and foreign income.</p>
          <a href="/reviews" style={{ display: "inline-flex", alignItems: "center", minHeight: 24, fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-900)", marginTop: -16, marginBottom: 28, textDecoration: "underline" }}>{GOOGLE_REVIEWS.rating} on Google · {GOOGLE_REVIEWS.count} reviews</a>
          <div className="hero-cta" style={{ display: "flex", gap: 14, marginBottom: 40, flexWrap: "wrap" }}>
            <HeroCTAButton variant="primary" onClick={wa}>Talk on WhatsApp</HeroCTAButton>
            <HeroCTAButton variant="ghost" onClick={book}>Book a 20-min call</HeroCTAButton>
          </div>
          <div className="hero-stats" style={{ display: "flex" }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                <CountUp to={500} suffix="+" />
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>Clients served</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                2017
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>Serving since</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                <CountUp to={SERVICE_COUNT} />
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>Services</div>
            </div>
          </div>
        </div>
        <div className="hero-vis">
          <>
            <div className="hero-m">
              <div className="hero-m-adv" style={{ position: "absolute", left: "-8%", bottom: 0, width: "56%", height: "96%", zIndex: 2 }}>
                <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="60vw" style={{ objectFit: "contain", objectPosition: "bottom center" }} />
              </div>
              <div className="hero-m-find" style={{ position: "absolute", right: 0, top: "7%", zIndex: 6, width: "74%", minWidth: 248 }}>
                <ServiceFinder />
              </div>
              <div className="hero-m-float" style={{ position: "absolute", top: "1%", right: "5%", zIndex: 5, display: "inline-flex", alignItems: "center", gap: 6, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "5px 12px", boxShadow: "var(--shadow-md)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
                <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-800)" }}>{SERVICE_COUNT} services</span>
              </div>
              <FloatBadges set={FLOATS_M} size={46} cls="hero-m-float" />
            </div>
            <div className="hero-d">
              <div aria-hidden="true" style={{ position: "absolute", right: "-4%", top: "50%", transform: "translateY(-50%)", width: 500, height: 500, borderRadius: "50%", border: "2px dashed var(--gold-300)", animation: "spin-slow 46s linear infinite", opacity: 0.7 }} />
              <div aria-hidden="true" style={{ position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)", width: 360, height: 360, borderRadius: "50%", border: "1.5px solid rgba(43,108,214,.2)", animation: "spin-slow 32s linear infinite reverse" }} />
              <div style={{ position: "absolute", left: "-6%", bottom: 0, width: "46%", height: "98%", zIndex: 2 }}>
                <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="400px" style={{ objectFit: "contain", objectPosition: "bottom center" }} />
              </div>
              <div style={{ position: "absolute", right: 0, top: "8%", zIndex: 6, width: "56%", minWidth: 290 }}>
                <ServiceFinder />
              </div>
              <div style={{ position: "absolute", top: "2%", right: "6%", zIndex: 5, display: "inline-flex", alignItems: "center", gap: 6, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "6px 14px", boxShadow: "var(--shadow-md)" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
                <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-800)" }}>{SERVICE_COUNT} services</span>
              </div>
              <FloatBadges set={FLOATS_D} size={60} />
            </div>
          </>
        </div>
      </div>
    </section>
  );
}
