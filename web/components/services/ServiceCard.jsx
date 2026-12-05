"use client";
import Link from "next/link";
import { ServiceIcon } from "@/components/shared/icons";
import { GROUP_ACCENT, GROUP_TINT } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { serviceLink } from "@/data/serviceLinks";

// One category card: every service name is a link (own page, price or quote form), with its price where published.
export function ServiceCard({ c, i, selCount, onPick }) {
  const ac = GROUP_ACCENT[c.group] || "var(--gold-500)";
  const tint = GROUP_TINT[c.group] || "var(--gold-050)";
  const all = `/services/${MODULE_SLUGS[c.title]}`;
  const rows = c.services.map(serviceLink);

  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderTop: `4px solid ${ac}`, borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-sm)", padding: "20px 20px 16px", display: "flex", flexDirection: "column", animation: `fade-in-up .4s var(--ease-standard) ${i * 0.04}s both` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{ width: 44, height: 44, flexShrink: 0, borderRadius: 12, background: tint, color: ac, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ServiceIcon code={c.icon} size={22} />
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", lineHeight: 1.2 }}>
          <Link prefetch={false} href={all} style={{ color: "var(--navy-900)", textDecoration: "none", display: "inline-block", padding: "5px 0" }}>{c.title}</Link>
        </h2>
      </div>
      <p style={{ margin: "0 0 10px", fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--ink-500)", lineHeight: "var(--leading-sm)" }}>{c.description}</p>
      <div>
        {rows.map((s) => (
          <Link prefetch={false} key={s.name} href={s.to} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 44, padding: "6px 0", borderTop: "1px solid var(--ink-100)", textDecoration: "none", fontFamily: "var(--font-body)" }}>
            <span style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--navy-800)" }}>{s.name}</span>
            <span style={{ flexShrink: 0, fontSize: 14, color: s.price ? "var(--navy-900)" : "var(--ink-500)", fontWeight: s.price ? 600 : 400, whiteSpace: "nowrap" }}>{s.price ? s.price.from : "Get a quote"} →</span>
          </Link>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", borderTop: "1px solid var(--ink-100)", paddingTop: 12, marginTop: "auto" }}>
        <Link prefetch={false} href={all} style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-800)", minHeight: 44, display: "inline-flex", alignItems: "center" }}>Documents and timeline →</Link>
        <button onClick={onPick} style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-900)", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-pill)", padding: "9px 14px", cursor: "pointer" }}>
          {selCount > 0 ? `${selCount} selected` : "Need several? One quote"}
        </button>
      </div>
    </div>
  );
}
