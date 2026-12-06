"use client";
import Image from "next/image";
import { GOOGLE_REVIEWS, REVIEWS } from "@/data/reviews";
import { MAPS_URL, EMAIL } from "@/data/content";




export function ReviewsSection() {
  return (
    <section id="testimonials" style={{ background: "var(--navy-050)", padding: "64px 0" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 32, color: "var(--navy-900)" }}>{GOOGLE_REVIEWS.rating}★ · {GOOGLE_REVIEWS.count} Google reviews</div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink-500)", marginTop: 6 }}>Selected Google reviews, shown as written</div>
        </div>
        <div tabIndex={0} role="region" aria-label="Google reviews, scroll sideways" style={{ display: "flex", alignItems: "flex-start", gap: 16, overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: 12, flexWrap: "nowrap" }}>
          {REVIEWS.map((r) => (
            <figure key={r.name} className="rv-card" style={{ margin: 0, flex: "0 0 min(320px, 82vw)", scrollSnapAlign: "start", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ color: "var(--gold-600)", fontSize: 15 }} aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="rv-clamp" style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.55, color: "var(--ink-700)", whiteSpace: "pre-line" }}>{r.text}</blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>
                {r.photo ? (
                  <span style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", flexShrink: 0, display: "block", position: "relative", border: "2px solid var(--gold-500)" }}>
                    <Image src={`/images/reviewers/${r.photo}`} alt={`Photo of ${r.name}`} fill sizes="40px" style={{ objectFit: "cover", transform: "scale(1.2)" }} />
                  </span>
                ) : (
                  <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: "50%", flexShrink: 0, background: "var(--navy-050)", color: "var(--navy-800)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }}>{r.name.trim()[0]}</span>
                )}
                <span>
                <strong style={{ color: "var(--navy-900)" }}>{r.name}</strong> · Google review{r.when ? `, ${r.when}` : ""}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--link)", display: "inline-flex", alignItems: "center", minHeight: 24 }}>Read all {GOOGLE_REVIEWS.count} reviews on Google</a>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-300)", marginTop: 8 }}>
            Want your review removed from this page? Write to <a href={`mailto:${EMAIL}`} style={{ color: "inherit" }}>{EMAIL}</a>.
          </div>
        </div>
      </div>
    </section>
  );
}
