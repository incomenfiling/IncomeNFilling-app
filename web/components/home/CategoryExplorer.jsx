"use client";
import { categoryFrom } from "@/data/categoryPrices";
import { ServiceIcon } from "@/components/shared/icons";
import { useState } from "react";
import { ACCENTS, TINTS } from "@/data/theme";
import Link from "next/link";

// DOC (digital signature) points at the guide, not /pricing/dsc: the guide ranks
// 7.8 and carries the prices, the pricing page ranks 37.6.
const PRICE_PAGE = { GST: "/pricing/gst", ITR: "/pricing/income-tax", ROC: "/pricing/roc", ACC: "/pricing/accounting", DOC: "/tools/dsc-class-guide" };
// Categories with no published price list still need somewhere to go: the button
// used to call onSelect(undefined) for them, which navigated nowhere.
const HUB_PAGE = { INC: "/services/incorporation-registrations", LIC: "/services/licenses-registrations", ADV: "/services/advisory-notices", EXP: "/services/foreign-trade-dgft", TM: "/services/trademark-certifications", EC: "/services/ecommerce-marketplaces" };

export function CategoryExplorer({ categories, onSelect }) {
  const [active, setActive] = useState(0);
  // The staggered cascade is a nice first impression but it was replaying on EVERY tab
  // switch: each row carried `both` fill-mode with a si*0.06s delay, so rows stayed
  // invisible until their turn and the last one landed 0.65s after the click. That is
  // what made switching feel slow. After the first interaction the rows appear at once.
  const [touched, setTouched] = useState(false);
  const c = categories[active];
  const accent = ACCENTS[active % 4], tint = TINTS[active % 4];

  return (
    <div className="cx-grid" style={{ display: "grid", background: "var(--white)", borderRadius: "var(--radius-xl)", overflow: "hidden", border: "1px solid var(--ink-100)", boxShadow: "var(--shadow-md)" }}>
      <div
        className="cx-rail" style={{
          background: "var(--paper-alt)", padding: 12, display: "flex", scrollbarWidth: "none",
        }}
      >
        {categories.map((cat, i) => {
          const isActive = active === i;
          return (
            <button
              key={cat.title}
              aria-pressed={isActive}
              onClick={() => { setActive(i); setTouched(true); }}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", borderRadius: "var(--radius-md)", border: "none",
                background: isActive ? "var(--white)" : "transparent", boxShadow: isActive ? "var(--shadow-sm)" : "none",
                cursor: "pointer", textAlign: "left", fontFamily: "var(--font-body)", 
              }}
            >
              <span style={{ width: 34, height: 34, flexShrink: 0, borderRadius: "var(--radius-md)", background: TINTS[i % 4], color: ACCENTS[i % 4], display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)" }}>
                <ServiceIcon code={cat.icon} size={15} />
              </span>
              <span style={{ fontSize: "var(--text-sm)", fontWeight: isActive ? "var(--weight-semibold)" : "var(--weight-medium)", color: isActive ? "var(--navy-900)" : "var(--ink-700)", flex: 1 }}>{cat.title}</span>
              <span className="cx-count" style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>{cat.count}</span>
            </button>
          );
        })}
      </div>
      <div className="cx-body" style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 160, height: 160, background: tint, opacity: 0.55, borderRadius: "0 0 0 100%" }} />
        <div key={active} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16, animation: touched ? "fade-in-up .16s var(--ease-standard)" : "fade-in-up .35s var(--ease-standard)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 54, height: 54, borderRadius: "var(--radius-lg)", background: tint, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: "var(--weight-semibold)" }}>
              <ServiceIcon code={c.icon} size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)" }}>{c.title}</h3>
            </div>
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--ink-500)", lineHeight: "var(--leading-base)", maxWidth: 440 }}>{c.description}</div>
          {categoryFrom(c.icon) && <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--text-lg)", color: "var(--navy-900)" }}>{categoryFrom(c.icon)}</div>}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--paper-alt)", borderRadius: "var(--radius-md)", padding: "8px 14px" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", color: "var(--ink-300)" }}>Turnaround</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: 14, color: "var(--navy-900)" }}>{c.turnaround}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--paper-alt)", borderRadius: "var(--radius-md)", padding: "8px 14px" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", color: "var(--ink-300)" }}>You&apos;ll need</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: 14, color: "var(--navy-900)" }}>{c.docs}</span>
            </div>
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)", lineHeight: "var(--leading-base)" }}>
            What we handle in this area.{categoryFrom(c.icon) ? " What each plan covers, and what it does not, is on its price page." : ""}
          </div>
          <div className="cx-list" style={{ display: "grid", gap: 8 }}>
            {c.services.map((sv, si) => (
              <div key={sv} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: "var(--radius-md)", background: "var(--white)", border: "1px solid var(--ink-100)", animation: touched ? "none" : `fade-in-up .35s var(--ease-standard) ${si * 0.06}s both` }}>
                <span style={{ width: 20, height: 20, flexShrink: 0, borderRadius: "50%", background: tint, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>✓</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-700)" }}>{sv}</span>
              </div>
            ))}
          </div>
          <div>
            <Link href={PRICE_PAGE[c.icon] || HUB_PAGE[c.icon] || "/services"} style={{ fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-sm)", padding: "12px 22px", borderRadius: "var(--radius-pill)", border: "none", background: accent, color: active === 0 || active % 4 === 2 ? "var(--navy-900)" : "var(--white)", cursor: "pointer", display: "inline-flex", alignItems: "center", minHeight: 44, textDecoration: "none" }}>
              {PRICE_PAGE[c.icon] ? `See ${c.title} prices →` : `View all ${c.title} services →`}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
