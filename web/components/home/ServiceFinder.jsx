"use client";
import { categoryFrom } from "@/data/categoryPrices";
import { ServiceIcon } from "@/components/shared/icons";
import { useState } from "react";
import Link from "next/link";
import { HOME_CATEGORIES, SERVICE_COUNT } from "@/data/categories";
import { ACCENTS, TINTS } from "@/data/theme";

const PRICE_PAGE = { GST: "/pricing/gst", ITR: "/pricing/income-tax", INC: "/pricing/incorporation", ROC: "/pricing/roc", ACC: "/pricing/accounting" };

export function ServiceFinder({ onSelect }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [prevQ, setPrevQ] = useState(q);
  if (q !== prevQ) {
    setPrevQ(q);
    setActive(0);
  }
  const filtered = HOME_CATEGORIES.filter((cat) => cat.title.toLowerCase().includes(q.toLowerCase())).slice(0, 4);
  const c = filtered[active];
  const realIndex = c ? HOME_CATEGORIES.indexOf(c) : 0;
  const accent = ACCENTS[realIndex % 4], tint = TINTS[realIndex % 4];
  // On the soft gold tint, gold-500 is 1.86:1 and even gold-600 only reaches
  // 4.46:1, just under the 4.5 minimum. Navy carries the text instead; the
  // category colour still shows on the tile and its icon.
  const accentText = realIndex % 4 === 0 ? "var(--navy-800)" : accent;

  return (
    <div style={{ position: "relative", borderRadius: "var(--radius-xl)", background: "var(--white)", boxShadow: "var(--shadow-lg)", padding: 26, display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-600)", marginBottom: 4 }}>
          Quick Service Finder
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)" }}>
          Not sure where to start?
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--paper-alt)", borderRadius: "var(--radius-pill)", padding: "0 14px", minHeight: 44 }} className="finder-search">
        <span aria-hidden="true" style={{ fontSize: 14, color: "var(--ink-300)" }}>⌕</span>
        <input
          aria-label="Search a service category"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a service category…"
          style={{ border: "none", background: "none", outline: "none", fontFamily: "var(--font-body)", fontSize: 14, width: "100%", minHeight: 44, color: "var(--navy-900)" }}
        />
      </div>
      {filtered.length > 0 ? (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8 }}>
            {filtered.map((cat, i) => {
              const ri = HOME_CATEGORIES.indexOf(cat);
              return (
                <button
                  key={cat.icon}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "12px 4px", minHeight: 76, minWidth: 0,
                    borderRadius: "var(--radius-md)", border: active === i ? `2px solid ${ACCENTS[ri % 4]}` : "1px solid var(--ink-100)",
                    background: active === i ? TINTS[ri % 4] : "var(--white)", cursor: "pointer", transition: "all .2s",
                  }}
                >
                  <span
                    style={{
                      width: 30, height: 30, borderRadius: "50%", background: active === i ? ACCENTS[ri % 4] : "var(--paper-alt)",
                      color: active === i ? "var(--white)" : "var(--ink-500)", display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", transition: "all .2s",
                    }}
                  >
                    <ServiceIcon code={cat.icon} size={15} />
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-800)", textAlign: "center", lineHeight: 1.2 }}>
                    {cat.short}
                  </span>
                </button>
              );
            })}
          </div>
          <div key={active + q} style={{ background: tint, borderRadius: "var(--radius-md)", padding: 16, display: "flex", flexDirection: "column", gap: 8, animation: "fade-in-up .35s var(--ease-standard)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-base)", color: "var(--navy-900)" }}>{c.title}</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)", lineHeight: 1.5 }}>{c.description}</div>
            {categoryFrom(c.icon) && <div style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-900)" }}>{categoryFrom(c.icon)}</div>}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: accentText, fontWeight: "var(--weight-semibold)" }}>{c.count} services</span>
              <Link href={PRICE_PAGE[c.icon] || "/services"} prefetch={false} onClick={() => onSelect && onSelect(PRICE_PAGE[c.icon])} style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", color: accentText, textDecoration: "underline" }}>
                View prices →
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink-500)", textAlign: "center", padding: "18px 0" }}>No matches — try a different term.</div>
      )}
      <div role="link" tabIndex={0} onClick={() => onSelect("/services")} onKeyDown={(e) => e.key === "Enter" && onSelect("/services")} style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-300)", cursor: "pointer" }}>
        or see all {SERVICE_COUNT} services →
      </div>
    </div>
  );
}
