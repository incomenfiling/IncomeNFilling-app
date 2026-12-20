"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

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

const noop = () => () => {};

export function DeadlineStrip() {
  // The page is built once and served as static HTML, so a day count baked in at build time
  // goes stale and clashed with the browser's count (hydration mismatch). Count in the browser.
  // useSyncExternalStore: the server snapshot (null) is used for the static HTML and for
  // hydration, then React swaps in the browser's own count without a mismatch.
  // The snapshot is a whole number of days, so it stays stable between calls.
  const days = useSyncExternalStore(noop, () => Math.ceil((UNTIL - Date.now()) / 86400000), () => null);
  const gone = days !== null && days <= 0;
  if (LEFT <= 0 || gone) return null;
  return (
    <div style={{ background: "var(--navy-900)", padding: "0 20px" }}>
      <Link
        href="/services/belated-revised-itr-filing"
        style={{ maxWidth: "var(--container-max)", margin: "0 auto", minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap", textAlign: "center", textDecoration: "none", fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.45, color: "var(--white)", padding: "10px 0" }}
      >
        {/* One short sentence, price included. The first version put the message in one
            span and the price in another: on a 375px phone that wrapped to about four
            lines of navy above the fold, and once the sticky header covered the top of
            it only the gold price line showed, reading as a meaningless price bar.
            Reported from a phone, 7 Dec 2026. */}
        <span>
          Missed the ITR deadline? Belated return by{" "}
          <strong style={{ color: "var(--gold-400)" }}>31 December</strong>
          {days && days <= 31 ? `, ${days} ${days === 1 ? "day" : "days"} left` : ""} &mdash;{" "}
          <strong style={{ color: "var(--gold-400)", whiteSpace: "nowrap" }}>from &#8377;799 + GST &rarr;</strong>
        </span>
      </Link>
    </div>
  );
}
