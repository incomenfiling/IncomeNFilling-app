"use client";
import { useState } from "react";
import Link from "next/link";
import { PRICE_LIST } from "@/data/pricing";
import { planLabel, planHref } from "@/lib/plans";
import { whatsappWith, BOOKING_URL } from "@/data/content";
import { track } from "@/lib/track";

// "Tick what you had this year" (owner-approved design, 20 Dec 2026). The visitor ticks
// income types and sees the ONE plan that fits; when several are ticked the heaviest wins.
// Fees, totals and the "covered" text are read from data/pricing.js: never typed here.
// Plain names are for the screen only; plan names in pricing.js (and Razorpay) are unchanged.
const MAP = {
  salary: ["ITR-1 Salaried", "Starter Salary", "Salary or pension, simple", "ITR-1"],
  houses: ["ITR-2 Capital Gains and Investors", "Salary and More Than One House Property", "Salary and more than one house", "ITR-2"],
  shares: ["ITR-2 Capital Gains and Investors", "Standard Capital Gains", "Shares and mutual funds", "ITR-2"],
  crypto: ["ITR-2 Capital Gains and Investors", "Active Investor and Crypto (VDA)", "Active trading or crypto", "ITR-2"],
  business: ["ITR-3 Business and Traders", "Business: Ready Books", "Business or profession, books ready", "ITR-3"],
  fno: ["ITR-3 Business and Traders", "Derivative Trader (F&O, intraday)", "F&O or intraday trader", "ITR-3"],
  nri: ["ITR-2 Capital Gains and Investors", "NRI with Indian Income", "NRI with income in India", "ITR-2"],
  foreign: ["ITR-2 Capital Gains and Investors", "Foreign Assets, ESOP or RSU", "Foreign shares, RSU or ESOP", "ITR-2"],
  firm: ["ITR-5 Firms and LLPs", "Standard Firm Filing", "Partnership firm or LLP", "ITR-5"],
};
const ORDER = ["firm", "foreign", "fno", "nri", "business", "crypto", "shares", "houses", "salary"];
const CHIPS = [["salary", "Salary or pension"], ["houses", "More than one house"], ["shares", "Shares or mutual funds"], ["fno", "F&O or intraday"], ["crypto", "Crypto"], ["business", "Business or profession"], ["foreign", "Foreign shares, RSU, ESOP"], ["nri", "I live outside India (NRI)"], ["firm", "Partnership firm or LLP"]];

function plan(key) {
  const [service, label, name, form] = MAP[key];
  const s = PRICE_LIST.find((x) => x.name === service);
  const r = s && s.rows.find((row) => planLabel(row[0]) === label);
  if (!r) return null;
  const [what, who] = (r[3] || "").split(". For ");
  return { service, label, name, form, fee: r[1], total: r[2], lines: [what, who ? "For " + who : ""].filter(Boolean) };
}

const T = { fontFamily: "var(--font-body)", margin: 0 };
const Tick = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--status-positive)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 2 }}><path d="M5 12l5 5L20 7" /></svg>
);

export function NoticeBox() {
  const row = { display: "flex", gap: 10, fontSize: 15, lineHeight: 1.45, color: "var(--navy-900)" };
  return (
    <div style={{ background: "var(--paper-alt)", borderRadius: "var(--radius-md)", padding: 14, display: "grid", gap: 8 }}>
      <span style={{ ...T, fontSize: 13, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--navy-900)" }}>With every return we file</span>
      <div style={row}><Tick /><span>Made by one person, checked by a second before filing</span></div>
      <div style={row}><Tick /><span><b>Notice help included:</b> if a routine notice comes on this return, we reply at no extra fee</span></div>
      <div style={row}><Tick /><span>Fee fixed in writing before we start</span></div>
    </div>
  );
}

export function ItrFinder({ heading = "What your return costs", as: H = "h2" }) {
  const [picked, setPicked] = useState({ salary: true });
  const key = ORDER.find((k) => picked[k]);
  const p = key ? plan(key) : null;
  const chip = (on) => ({ minHeight: 44, padding: "0 14px", borderRadius: 999, border: `2px solid ${on ? "var(--navy-900)" : "var(--ink-100)"}`, background: on ? "var(--navy-900)" : "var(--white)", color: on ? "var(--white)" : "var(--navy-900)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, cursor: "pointer" });
  const btn = { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 50, borderRadius: 10, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 16, textDecoration: "none", padding: "0 18px", flex: "1 1 200px" };
  return (
    <section aria-label="Find your ITR plan" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, margin: "0 0 28px" }}>
      <div>
        <H style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "0 0 6px" }}>{heading}</H>
        <p style={{ ...T, fontSize: 15, lineHeight: 1.5, color: "var(--ink-500)" }}>Tick what you had this year. We show the one plan that fits you. Our fees start below the expert-assisted prices on the large national filing platforms (compared in December 2026), and a second person checks every return.</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {CHIPS.map(([k, l]) => (
          <button key={k} type="button" aria-pressed={!!picked[k]} onClick={() => setPicked((s) => ({ ...s, [k]: !s[k] }))} style={chip(!!picked[k])}>{l}</button>
        ))}
      </div>
      <div aria-live="polite">
        {!p && (
          <p style={{ ...T, border: "1px dashed var(--ink-300)", borderRadius: "var(--radius-lg)", padding: 18, fontSize: 15, lineHeight: 1.5, color: "var(--ink-500)", background: "var(--white)" }}>Pick at least one. Not sure? Send your Form 16 or last year&apos;s return on WhatsApp and we tell you the plan before you pay.</p>
        )}
        {p && (
          <div style={{ background: "var(--white)", borderRadius: "var(--radius-xl)", border: "1px solid var(--ink-100)", borderTop: "5px solid var(--gold-500)", padding: 20, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 12, boxShadow: "var(--shadow-md)", maxWidth: 560 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, lineHeight: 1.25, color: "var(--navy-900)" }}>{p.name}</span>
              <span style={{ ...T, fontSize: 13, fontWeight: 600, color: "var(--ink-500)", whiteSpace: "nowrap" }}>{p.form}</span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 34, fontWeight: 700, color: "var(--navy-900)" }}>{p.fee} <span style={{ fontSize: 17, fontWeight: 600 }}>+ GST</span></div>
              <div style={{ ...T, fontSize: 14, color: "var(--ink-500)" }}>{p.total} with GST · one return · plan: {p.label}</div>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.55, color: "var(--ink-700)" }}>
              {p.lines.map((l) => <li key={l}>{l}</li>)}
            </ul>
            <NoticeBox />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a href={whatsappWith(`Hi, I want the ${p.form} plan "${p.label}" (${p.fee} + GST) for my income tax return.`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "itr_finder", plan: p.label })} style={{ ...btn, background: "var(--brand-whatsapp)", color: "var(--white)" }}>Start on WhatsApp</a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => track("booking_click", { source: "itr_finder", plan: p.label })} style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
            </div>
            <Link prefetch={false} href={planHref("income-tax", p.service, p.label)} style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>See this plan and pay online →</Link>
          </div>
        )}
      </div>
      <p style={{ ...T, fontSize: 13, lineHeight: 1.55, color: "var(--ink-500)", maxWidth: 640 }}>Notice help covers routine notices on a return we filed: a mismatch, a defective-return notice or a rectification. Scrutiny and appeals are separate services with their own fee. All fees are before 18% GST.</p>
    </section>
  );
}
