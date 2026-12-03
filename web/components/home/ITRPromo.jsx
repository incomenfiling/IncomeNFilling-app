"use client";
import { useRouter } from "next/navigation";
import { useBP } from "@/lib/useBP";
import { HeroCTAButton } from "@/components/ui/HeroCTAButton";
import Link from "next/link";
import { serviceLink } from "@/data/serviceLinks";

const ITR_PLANS = ["ITR-1 (Salaried)", "ITR-2 (Capital Gains)", "ITR-3 (Business)", "ITR-4 (Presumptive)"].map(serviceLink).filter((s) => s.price);

export function ITRPromo() {
  const router = useRouter();
  const bp = useBP();
  return (
    <section className="hide-m" style={{ padding: bp.mobile ? "20px 20px 64px" : "40px 32px 90px" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", minHeight: 340, display: "grid", gridTemplateColumns: bp.ltDesktop ? "1fr" : "1fr 1fr", background: "linear-gradient(115deg,var(--navy-050) 46%,#dbe6fb)" }}>
        <div style={{ position: "absolute", right: "22%", top: "50%", transform: "translateY(-50%)", width: 520, height: 520, borderRadius: "50%", border: "60px solid rgba(43,108,214,.06)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 2, padding: bp.mobile ? "40px 24px" : "52px 20px 52px 56px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: bp.mobile ? "var(--text-3xl)" : "var(--text-4xl)", color: "var(--navy-900)", margin: 0, lineHeight: 1.12, letterSpacing: "var(--tracking-tight)" }}>
            Your ITR, filed
            <br />
            <span style={{ color: "var(--navy-600,#2b6cd6)" }}>once and checked twice</span>
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-lg)", color: "var(--ink-500)", margin: 0 }}>Every deduction you are entitled to, claimed the right way.</p>
          <div>
            <HeroCTAButton variant="primary" onClick={() => router.push("/contact")}>Start Filing Now</HeroCTAButton>
          </div>
          <div style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", gap: 14, background: "var(--white)", borderRadius: "var(--radius-lg)", padding: "12px 18px", boxShadow: "var(--shadow-sm)", maxWidth: 400, border: "1.5px solid transparent" }}>
            <span aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 60, background: "linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent)", animation: "npSheen 3.6s var(--ease-standard) infinite", pointerEvents: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, paddingRight: 14, borderRight: "1px solid var(--ink-100)" }}>
              <span style={{ position: "relative", overflow: "hidden", width: 26, height: 26, borderRadius: 6, background: "var(--navy-050)", color: "var(--navy-700)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, animation: "npShieldGlow 2.6s ease-in-out infinite" }}>
                🛡
                <span aria-hidden style={{ position: "absolute", top: -4, bottom: -4, left: 0, width: 10, background: "linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent)", animation: "npShieldShine 3.6s var(--ease-standard) infinite", pointerEvents: "none" }} />
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--navy-700)", fontWeight: "var(--weight-semibold)", textAlign: "center" }}>
                Notice
                <br />
                Protect
              </span>
            </div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-500)", lineHeight: 1.5 }}>
              Received a notice? <strong style={{ color: "var(--navy-900)" }}>We help you reply.</strong>

            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 2, padding: bp.mobile ? "0 24px 40px" : "44px 56px 44px 20px", display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%", background: "var(--white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", padding: "22px 24px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold-600)", fontWeight: 600, marginBottom: 6 }}>ITR filing fees</div>
            {ITR_PLANS.map((s) => (
              <Link prefetch={false} key={s.name} href={s.price.href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 46, borderTop: "1px solid var(--ink-100)", textDecoration: "none", fontFamily: "var(--font-body)" }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: "var(--navy-900)" }}>{s.name}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--navy-800)", whiteSpace: "nowrap" }}>{s.price.from} →</span>
              </Link>
            ))}
            <p style={{ margin: "10px 0 0", fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-500)" }}>Fee fixed in writing before we start. One person prepares your return and another checks it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
