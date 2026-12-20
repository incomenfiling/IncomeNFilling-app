"use client";
import { useState } from "react";
import Link from "next/link";
import { PRICE_LIST } from "@/data/pricing";
import { planLabel } from "@/lib/plans";
import { whatsappWith, BOOKING_URL } from "@/data/content";
import { track } from "@/lib/track";

// "What do you need?" finder for a price group whose services are separate jobs (GST):
// one tap picks a service and the card lists that service's plans with fee and total,
// all read from data/pricing.js. Unlike the ITR finder nothing is combined: a business
// that needs two services reads two cards. Built 20 Dec 2026.
const T = { fontFamily: "var(--font-body)", margin: 0 };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const quoted = (c) => /^(quoted|custom)/i.test(c || "");

export function PriceFinder({ groupKey, heading, sub, options, source }) {
  const [pick, setPick] = useState(0);
  const [label, name] = options[pick];
  const s = PRICE_LIST.find((x) => x.name === name);
  const chip = (on) => ({ minHeight: 44, padding: "0 14px", borderRadius: 999, border: `2px solid ${on ? "var(--navy-900)" : "var(--ink-100)"}`, background: on ? "var(--navy-900)" : "var(--white)", color: on ? "var(--white)" : "var(--navy-900)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, cursor: "pointer" });
  const btn = { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 50, borderRadius: 10, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 16, textDecoration: "none", padding: "0 18px", flex: "1 1 200px" };
  return (
    <section aria-label="Find your price" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, margin: "0 0 28px" }}>
      <div>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "0 0 6px" }}>{heading}</h2>
        <p style={{ ...T, fontSize: 15, lineHeight: 1.5, color: "var(--ink-500)" }}>{sub}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map(([l], i) => (
          <button key={l} type="button" aria-pressed={i === pick} onClick={() => setPick(i)} style={chip(i === pick)}>{l}</button>
        ))}
      </div>
      {s && (
        <div aria-live="polite" style={{ background: "var(--white)", borderRadius: "var(--radius-xl)", border: "1px solid var(--ink-100)", borderTop: "5px solid var(--gold-500)", padding: 20, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 12, boxShadow: "var(--shadow-md)", maxWidth: 620 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, lineHeight: 1.25, color: "var(--navy-900)" }}>{s.display || s.name}</div>
            {s.per && <div style={{ ...T, fontSize: 14, color: "var(--ink-500)", marginTop: 2 }}>{s.per}</div>}
          </div>
          <div>
            {s.rows.map((r) => (
              <div key={r[0]} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "10px 0", borderTop: "1px solid var(--ink-100)", fontFamily: "var(--font-body)" }}>
                <span style={{ fontSize: 15, lineHeight: 1.35, color: "var(--navy-900)", minWidth: 0 }}>{planLabel(r[0])}</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: "var(--navy-900)", whiteSpace: "nowrap", textAlign: "right" }}>
                  {quoted(r[1]) ? "Quoted" : `${r[1]} + GST`}
                  {!quoted(r[2]) && <span style={{ display: "block", fontSize: 13, fontWeight: 400, color: "var(--ink-500)" }}>{(String(r[2]).match(/₹\s?[\d,]+/) || [""])[0]} with GST</span>}
                </span>
              </div>
            ))}
          </div>
          <p style={{ ...T, fontSize: 14, lineHeight: 1.5, color: "var(--ink-700)" }}>Made by one person, checked by a second before filing. Fee fixed in writing before we start.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href={whatsappWith(`Hi, I need help with ${s.display || s.name}. Please tell me the right plan.`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source, service: s.name })} style={{ ...btn, background: "var(--brand-whatsapp)", color: "var(--white)" }}>Start on WhatsApp</a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("booking_click", { source, service: s.name })} style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
          </div>
          <Link prefetch={false} href={`/pricing/${groupKey}/${slug(s.name)}`} style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>What each plan includes, and pay online →</Link>
        </div>
      )}
    </section>
  );
}
