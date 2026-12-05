import { GOOGLE_REVIEWS, REVIEWS } from "@/data/reviews";
import { MAPS_URL } from "@/data/content";

// Google rating plus two verbatim reviews, for service and pricing pages. No review schema on purpose.
export function ReviewStrip({ pick = ["Vaibhav Gupta", "SURAJ KUMAR"] }) {
  const shown = pick.map((n) => REVIEWS.find((r) => r.name === n)).filter(Boolean);
  return (
    <section aria-label="Google reviews" style={{ margin: "40px 0 0", padding: "20px 22px", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--text-xl)", color: "var(--navy-900)" }}>
          <span style={{ color: "var(--gold-600)" }} aria-hidden="true">★</span> {GOOGLE_REVIEWS.rating} on Google · {GOOGLE_REVIEWS.count} reviews
        </div>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-800)", minHeight: 44, display: "inline-flex", alignItems: "center" }}>Read them on Google →</a>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
        {shown.map((r) => (
          <figure key={r.name} style={{ margin: 0, padding: "12px 0 0", borderTop: "1px solid var(--ink-100)" }}>
            <blockquote style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 14.5, lineHeight: 1.55, color: "var(--ink-700)" }}>{r.text}</blockquote>
            <figcaption style={{ marginTop: 8, fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink-500)" }}><strong style={{ color: "var(--navy-900)" }}>{r.name}</strong> · Google review</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
