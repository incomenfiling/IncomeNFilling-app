import Link from "next/link";

// One client case. Full card on /case-studies; `compact` on the homepage and
// service pages (title, tags, one-line result, link to the full case).
// No hooks, so it works in server and client components alike.
const chip = { background: "var(--paper)", border: "1px solid var(--ink-100)", color: "var(--navy-800)", fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, padding: "3px 10px", borderRadius: 999 };
const txt = { fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.65, color: "var(--ink-500)", margin: 0 };
const h3 = { fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--navy-900)", margin: "0 0 4px" };
const card = { background: "var(--white)", border: "1px solid var(--ink-100)", borderTop: "3px solid var(--navy-900)", borderRadius: "var(--radius-md)", padding: 18 };
const link = { display: "inline-flex", alignItems: "center", minHeight: 44, color: "var(--navy-900)", fontWeight: 700, textDecoration: "underline" };

export function CaseCard({ c, compact, as = "h2" }) {
  const H = as;
  return (
    <article id={compact ? undefined : c.id} style={{ ...card, scrollMarginTop: 90 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
        {c.tags.slice(0, compact ? 3 : 6).map((t) => <span key={t} style={chip}>{t}</span>)}
      </div>
      <H style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: compact ? 17 : 19, color: "var(--navy-900)", margin: "0 0 8px" }}>{c.title}</H>
      {compact ? (
        <>
          <p style={{ ...txt, marginBottom: 6 }}>{c.short}</p>
          <p style={{ ...txt, fontSize: 14 }}><strong style={{ color: "var(--navy-900)" }}>Status:</strong> {c.status}</p>
          <Link prefetch={false} href={`/case-studies#${c.id}`} style={link}>Read the case</Link>
        </>
      ) : (
        <>
          <p style={{ ...txt, fontSize: 14, marginBottom: 10 }}><strong style={{ color: "var(--navy-900)" }}>Status:</strong> {c.status}</p>
          <h3 style={h3}>The challenge</h3>
          <p style={{ ...txt, marginBottom: 10 }}>{c.challenge}</p>
          <h3 style={h3}>What we did</h3>
          <ul style={{ ...txt, paddingLeft: 20, display: "grid", gap: 4, marginBottom: 10 }}>{c.did.map((d) => <li key={d}>{d}</li>)}</ul>
          <div style={{ background: "var(--gold-050)", border: "1px solid var(--gold-200)", borderRadius: "var(--radius-md)", padding: "10px 12px", marginBottom: 12 }}>
            <h3 style={h3}>Result</h3>
            <p style={txt}>{c.result}</p>
          </div>
          <Link prefetch={false} href={c.link[1]} style={link}>{c.link[0]}</Link>
        </>
      )}
    </article>
  );
}

// Grid of compact cards with a "See all cases" link.
export function CaseStrip({ cases, as = "h3" }) {
  if (!cases || !cases.length) return null;
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, alignItems: "start" }}>
        {cases.map((c) => <CaseCard key={c.id} c={c} compact as={as} />)}
      </div>
      <Link prefetch={false} href="/case-studies" style={link}>See all client cases</Link>
    </>
  );
}
