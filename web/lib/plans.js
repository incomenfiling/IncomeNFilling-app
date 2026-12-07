import { PRICE_LIST } from "@/data/pricing";

// Shared by the price cards, the plan page and /api/pay, so the amount is always read from PRICE_LIST (never from the browser).
export const planLabel = (raw) => raw.replace(/,?\s*\(?recommended\)?/i, "").replace(/\(\s*$/, "").replace(/\s+$/, "");
export const planHref = (groupKey, service, label) => `/pricing/${groupKey}/plan?service=${encodeURIComponent(service)}&plan=${encodeURIComponent(label)}`;
// Takes the FIRST rupee figure and ignores anything after it, because real rows
// carry a note in the same cell: "₹4,248 (₹300 / month)", "₹7,080 (or ₹1,770 per
// quarter)". The old regex demanded ₹digits and NOTHING else, so those returned
// null, quoted stayed false, and the plan page crashed on inr(null) - five live
// checkout pages were returning HTTP 500. Still null when there is no figure at
// all ("We tell you before we start"), so a non-price can never become a number.
const rupees = (v) => { const m = /^\s*₹\s*([\d,]+)/.exec(String(v || "")); return m ? Number(m[1].replace(/,/g, "")) : null; };

export function findPlan(group, serviceName, label) {
  const s = PRICE_LIST.find((x) => (x.group || "GST") === group && x.name === serviceName);
  if (!s) return null;
  const r = s.rows.find((row) => planLabel(row[0]) === label);
  if (!r) return { s, r: null };
  const final = s.final || r[2] === "Final price";
  // s.fromPrice marks a service whose row is a starting price, not a payable one.
  // Test BOTH columns: "Quoted separately" sits in r[1] (the fee) while r[2] holds
  // "We tell you before we start", so testing r[2] alone missed it.
  let quoted = Boolean(s.fromPrice) || /^(quoted|custom)/i.test(r[2] || "")
    || /^(quoted|custom)/i.test(r[1] || "") || /^from/i.test(r[1] || "");
  let total = quoted ? null : final ? rupees(r[1]) : rupees(r[2]);
  // Structural guard: a plan must never reach the page with quoted false AND no
  // total, or the page formats null as currency and 500s. If we cannot read a
  // number, it is a quote - never a free or zero-rupee plan.
  if (total === null && !final) { quoted = true; total = null; }
  return { s, r, label, final, quoted, recommended: /recommended/i.test(r[0]), fee: r[1], total };
}
