// Highlighted "Problems we solve" block. Use this one component everywhere (service pages, /pricing, future pages).
// `as` sets the heading level. It defaults to h3 because on a service page this
// block sits inside a section that already has an h2. On a page where it is the
// first block under the h1 (the city landing pages), pass as="h2", or the page
// jumps h1 -> h3 and has no top-level section heading at all.
export function ProblemsSolve({ items, mobile = false, as: H = "h3" }) {
  return (
    <div style={{ background: "var(--gold-050)", border: "1px solid var(--gold-200)", borderLeft: "5px solid var(--gold-500)", borderRadius: "var(--radius-lg)", padding: mobile ? 14 : 18, margin: "18px 0" }}>
      <H style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--navy-900)", margin: "0 0 12px" }}>Problems we solve</H>
      <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr 1fr" : "repeat(auto-fit, minmax(190px, 1fr))", gap: 10 }}>
        {items.map((s) => (
          <div key={s.q} style={{ background: "var(--white)", border: "1px solid var(--gold-200)", borderTop: "3px solid var(--navy-900)", borderRadius: "var(--radius-md)", padding: 12 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--navy-900)", fontSize: 14, lineHeight: 1.35 }}>{s.q}</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: "var(--ink-700)", marginTop: 4 }}>{s.a}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
