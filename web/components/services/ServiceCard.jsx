"use client";
import Link from "next/link";
import { ServiceIcon } from "@/components/shared/icons";
import { GROUP_ACCENT, GROUP_TINT } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { serviceLink } from "@/data/serviceLinks";

const amount = (t) => Number(String(t).replace(/[^0-9]/g, "")) || Infinity;

// One category card. The rows carry service names only: a price beside all 77 rows
// read as a rate card, and no comparable Indian compliance site does it. The card
// shows one honest "from" figure for the category instead, taken from the cheapest
// published price inside it, and the service page still shows its own price.
export function ServiceCard({ c, i, selCount, onPick }) {
  const ac = GROUP_ACCENT[c.group] || "var(--gold-500)";
  const tint = GROUP_TINT[c.group] || "var(--gold-050)";
  const all = `/services/${MODULE_SLUGS[c.title]}`;
  const rows = c.services.map(serviceLink);
  const priced = rows.filter((s) => s.price);
  // "Prices from", not "From": the figure is the cheapest service in the category, and
// a bare "From ₹499" on a GST card would read as the price of GST registration.
const from = priced.length ? priced.reduce((a, b) => (amount(a.price.from) <= amount(b.price.from) ? a : b)).price.from.replace(/^From /, "Prices from ") : null;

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
      {from && (
        <p style={{ margin: "0 0 10px", fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--navy-900)" }}>{from}</p>
      )}
      <div>
        {rows.map((s) => (
          <Link prefetch={false} key={s.name} href={s.to} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 44, padding: "6px 0", borderTop: "1px solid var(--ink-100)", textDecoration: "none", fontFamily: "var(--font-body)" }}>
            <span style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--navy-800)" }}>{s.name}</span>
            <span aria-hidden="true" style={{ flexShrink: 0, fontSize: 15, color: "var(--ink-300)" }}>→</span>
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
