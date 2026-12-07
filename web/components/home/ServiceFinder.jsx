"use client";
import { categoryFrom } from "@/data/categoryPrices";
import { ServiceIcon } from "@/components/shared/icons";
import { useState } from "react";
import Link from "next/link";
import { HOME_CATEGORIES, HUB_CATEGORIES, SERVICE_COUNT } from "@/data/categories";
import { serviceLink } from "@/data/serviceLinks";
import { ACCENTS, TINTS } from "@/data/theme";

// DOC (digital signature) points at the guide, not /pricing/dsc: the guide ranks
// 7.8 and carries the prices, the pricing page ranks 37.6.
const PRICE_PAGE = { GST: "/pricing/gst", ITR: "/pricing/income-tax", ROC: "/pricing/roc", ACC: "/pricing/accounting", DOC: "/tools/dsc-class-guide",
  // Company registration is quoted, not published (owner, 7 Dec 2026), so this one
  // points at the services page rather than a price page that no longer exists.
  INC: "/services/incorporation-registrations" };

export function ServiceFinder() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [prevQ, setPrevQ] = useState(q);
  if (q !== prevQ) {
    setPrevQ(q);
    setActive(0);
  }
  // This used to match cat.title only, so a visitor typing a SERVICE name got
  // "No matches" even when we sell it: "digital signature" and "DSC" both failed
  // because no category is titled that. Match the title, the short label, and any
  // service inside the category. ALIASES covers what people type but we do not
  // print - "dsc" for the certificate, "itr" for income tax.
  const ALIASES = { GST: ["gst"], ITR: ["itr", "income tax return", "tds"], INC: ["dsc", "digital signature", "company", "llp", "pvt ltd"], ROC: ["roc", "annual filing", "dir-3", "kyc"], ACC: ["accounting", "bookkeeping", "payroll", "tally"], LIC: ["licence", "license", "fssai", "udyam", "msme", "iec"], ADV: ["notice", "advisory", "appeal", "scrutiny"] };
  const needle = q.trim().toLowerCase();
  // The home panels name only 42 of the 77 services, but the badge promises 77,
  // so search the full hub list too and map the match back by icon code (both
  // lists use the same seven: GST ITR INC ROC ACC LIC ADV).
  const hubNames = (icon) => {
    const h = HUB_CATEGORIES.find((x) => x.icon === icon);
    return h ? h.services : [];
  };
  const hit = (cat) =>
    !needle ||
    cat.title.toLowerCase().includes(needle) ||
    (cat.short || "").toLowerCase().includes(needle) ||
    cat.services.some((sv) => sv.toLowerCase().includes(needle)) ||
    hubNames(cat.icon).some((sv) => sv.toLowerCase().includes(needle)) ||
    (ALIASES[cat.icon] || []).some((a) => a.includes(needle) || needle.includes(a));
  // Matching a category was not enough: typing "DSC" surfaced the New company
  // panel, which is where DSC happens to sit, not an answer to the question.
  // When the text names an actual service, show that service directly - its own
  // page and its own price - above the category tiles.
  const directHits = needle.length < 2 ? [] : [...new Set(HUB_CATEGORIES.flatMap((c) => c.services))]
    .filter((sv) => sv.toLowerCase().includes(needle))
    .slice(0, 3)
    .map(serviceLink);

  const filtered = HOME_CATEGORIES.filter(hit).slice(0, 4);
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
          aria-label="Search a service or category"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a service, e.g. DSC or GST…"
          style={{ border: "none", background: "none", outline: "none", fontFamily: "var(--font-body)", fontSize: 14, width: "100%", minHeight: 44, color: "var(--navy-900)" }}
        />
      </div>
      {directHits.length > 0 && (
        <div style={{ display: "grid", gap: 6 }}>
          {directHits.map((d) => (
            <Link key={d.name} href={d.to} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 44, padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1px solid var(--ink-100)", background: "var(--paper)", textDecoration: "none" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-900)", fontWeight: 600 }}>{d.name}</span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-800)", whiteSpace: "nowrap" }}>{d.price ? d.price.from + " \u2192" : "\u2192"}</span>
            </Link>
          ))}
        </div>
      )}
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
              <Link href={PRICE_PAGE[c.icon] || "/services"} style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", color: accentText, textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>
                View prices →
              </Link>
            </div>
          </div>
        </>
      ) : (
        directHits.length === 0 && <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink-500)", textAlign: "center", padding: "18px 0" }}>No matches — try a different term.</div>
      )}
      <Link href="/services" style={{ display: "block", textDecoration: "none", textAlign: "center", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-300)", minHeight: 44, lineHeight: "44px" }}>
        or see all {SERVICE_COUNT} services →
      </Link>
    </div>
  );
}
