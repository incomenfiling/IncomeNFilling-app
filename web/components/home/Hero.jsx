"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CountUp } from "@/components/ui/CountUp";
import { HeroCTAButton } from "@/components/ui/HeroCTAButton";
import { ServiceFinder } from "@/components/home/ServiceFinder";
import { SERVICE_COUNT } from "@/data/categories";
import { WHATSAPP_URL, BOOKING_URL } from "@/data/content";
import { track } from "@/lib/track";

export function Hero() {
  const router = useRouter();
  const wa = () => { track("whatsapp_click", { source: "hero" }); window.open(WHATSAPP_URL, "_blank", "noopener"); };
  const book = () => { track("booking_click", { source: "hero" }); window.open(BOOKING_URL, "_blank", "noopener"); };
  const go = (path) => router.push(path === "contact" ? "/contact" : "/services");

  return (
    <section style={{ position: "relative", background: "var(--white)" }}>
      <div className="hero-grid">
        <div className="hero-text">
          <Eyebrow>Tax and compliance · Kolkata · Since 2017</Eyebrow>
          <h1 className="hero-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", color: "var(--navy-900)", margin: "20px 0 20px", letterSpacing: "var(--tracking-tight)", lineHeight: 1.06 }}>
            ITR and GST filing in Kolkata
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-lg)", color: "var(--ink-500)", maxWidth: 460, lineHeight: "var(--leading-lg)", marginBottom: 32 }} className="hero-p">
            One person prepares your return. A second person checks it. Then we file. We also handle TDS, company registration and accounts, and you see progress at each step.</p>
          <div className="hero-cta" style={{ display: "flex", gap: 14, marginBottom: 40, flexWrap: "wrap" }}>
            <HeroCTAButton variant="primary" onClick={wa}>Talk on WhatsApp</HeroCTAButton>
            <HeroCTAButton variant="ghost" onClick={book}>Book a 20-min call</HeroCTAButton>
          </div>
          <div className="hero-stats" style={{ display: "flex" }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                <CountUp to={500} suffix="+" />
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-500)" }}>Clients served</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                2017
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-500)" }}>Serving since</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)" }}>
                <CountUp to={SERVICE_COUNT} />
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-500)" }}>Services</div>
            </div>
          </div>
        </div>
        <div className="hero-vis">
          <>
            <div className="hero-m">
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: "92%", aspectRatio: "1", borderRadius: "50%", border: "2px dashed var(--gold-300,#f5cf82)", animation: "spin-slow 46s linear infinite", opacity: 0.65 }} />
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: "66%", aspectRatio: "1", borderRadius: "50%", border: "1.5px solid rgba(43,108,214,.2)", animation: "spin-slow 32s linear infinite reverse" }} />
              <div className="hero-m-adv" style={{ position: "absolute", left: "-8%", bottom: 0, width: "56%", height: "96%", zIndex: 2 }}>
                <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="60vw" style={{ objectFit: "contain", objectPosition: "bottom center" }} />
              </div>
              <div className="hero-m-find" style={{ position: "absolute", right: 0, top: "7%", zIndex: 4, width: "74%", minWidth: 248 }}>
                <ServiceFinder onSelect={(path) => router.push(path || "/services")} />
              </div>
              <div className="hero-m-float" style={{ position: "absolute", top: "1%", right: "5%", zIndex: 5, display: "inline-flex", alignItems: "center", gap: 6, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "5px 12px", boxShadow: "var(--shadow-md)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--navy-800)" }}>{SERVICE_COUNT} services</span>
              </div>
            </div>
            <div className="hero-d">
              <div style={{ position: "absolute", right: "-4%", top: "50%", transform: "translateY(-50%)", width: 500, height: 500, borderRadius: "50%", border: "2px dashed var(--gold-300,#f5cf82)", animation: "spin-slow 46s linear infinite", opacity: 0.7 }} />
              <div style={{ position: "absolute", right: "6%", top: "50%", transform: "translateY(-50%)", width: 360, height: 360, borderRadius: "50%", border: "1.5px solid rgba(43,108,214,.2)", animation: "spin-slow 32s linear infinite reverse" }} />
              <div style={{ position: "absolute", left: "-6%", bottom: 0, width: "46%", height: "98%", zIndex: 2 }}>
                <Image src="/images/hero-advisor.webp" alt="Illustration of an Income N Filing tax advisor" fill priority fetchPriority="high" sizes="400px" style={{ objectFit: "contain", objectPosition: "bottom center" }} />
              </div>
              <div style={{ position: "absolute", right: 0, top: "8%", zIndex: 4, width: "56%", minWidth: 290 }}>
                <ServiceFinder onSelect={(path) => router.push(path || "/services")} />
              </div>
              <div style={{ position: "absolute", top: "2%", right: "6%", zIndex: 5, display: "inline-flex", alignItems: "center", gap: 6, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "6px 14px", boxShadow: "var(--shadow-md)" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--navy-800)" }}>{SERVICE_COUNT} services</span>
              </div>
            </div>
          </>
        </div>
      </div>
    </section>
  );
}
