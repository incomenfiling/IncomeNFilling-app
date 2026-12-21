"use client";

import { PHONE_DISPLAY, WHATSAPP_URL } from "@/data/content";

// Shown when a page fails to load. Keeps the phone and WhatsApp reachable.
export default function Error({ reset }) {
  const btn = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "0 22px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", cursor: "pointer" };
  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 20px", background: "var(--paper)", fontFamily: "var(--font-body)" }}>
      <div style={{ maxWidth: 520, textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 30, color: "var(--navy-900)", margin: "0 0 12px" }}>This page did not load</h1>
        <p style={{ fontSize: 16, lineHeight: 1.55, color: "var(--ink-500)", margin: "0 0 24px" }}>Something went wrong on our side. Please try again, or reach us directly.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => reset()} style={{ ...btn, border: "none", background: "var(--gold-500)", color: "var(--navy-900)" }}>Try again</button>
          <a href={WHATSAPP_URL} style={{ ...btn, border: "2px solid var(--navy-900)", color: "var(--navy-900)" }}>WhatsApp us</a>
          <a href="tel:+917890594600" style={{ ...btn, border: "2px solid var(--navy-900)", color: "var(--navy-900)" }}>Call {PHONE_DISPLAY}</a>
        </div>
      </div>
    </main>
  );
}
