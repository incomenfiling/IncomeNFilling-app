"use client";
import Link from "next/link";

// The belated-return window, on the busiest page. Two deliberate choices:
//
// 1. The date check runs ONCE at module load, not during render. Calling
//    Date.now() inside the component is impure (eslint react-hooks/purity),
//    and doing it in a useEffect would insert a 48px bar above the fold after
//    hydration, which is a layout shift on the one page measured at CLS 0.
// 2. It still removes itself after the deadline, as a safety net - but the
//    PLAN is to delete this component on 1 January. A stale deadline on the
//    home page is worse than no deadline at all.
const UNTIL = new Date("2026-12-31T23:59:59+05:30").getTime();
const LEFT = UNTIL - Date.now();
const DAYS = Math.ceil(LEFT / 86400000);

export function DeadlineStrip() {
  if (LEFT <= 0) return null;
  return (
    <div style={{ background: "var(--navy-900)", padding: "0 20px" }}>
      <Link
        href="/services/belated-revised-itr-filing"
        style={{ maxWidth: "var(--container-max)", margin: "0 auto", minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap", textAlign: "center", textDecoration: "none", fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.45, color: "var(--white)", padding: "10px 0" }}
      >
        <span>
          Missed the income tax deadline? A belated return can still be filed until{" "}
          <strong style={{ color: "var(--gold-400)" }}>31 December</strong>
          {DAYS <= 31 ? ` — ${DAYS} ${DAYS === 1 ? "day" : "days"} left` : ""}.
        </span>
        <span style={{ color: "var(--gold-400)", fontWeight: 700, whiteSpace: "nowrap" }}>From &#8377;799 + GST &rarr;</span>
      </Link>
    </div>
  );
}
