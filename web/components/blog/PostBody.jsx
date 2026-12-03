import Link from "next/link";

const H2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "36px 0 14px" };
const P = { fontFamily: "var(--font-body)", color: "var(--ink-500)", fontSize: "var(--text-base)", lineHeight: 1.75, margin: "0 0 16px" };
const A = { color: "var(--navy-800)", textDecoration: "underline" };

// Inline links inside post text: [link text](/internal-path) or [link text](https://official-site).
// Plain text without this pattern renders exactly as before.
const LINK_RE = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g;

export function rich(text) {
  if (typeof text !== "string" || !text.includes("](")) return text;
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(href.startsWith("/")
      ? <Link prefetch={false} key={m.index} href={href} style={A}>{label}</Link>
      : <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" style={A}>{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Plain text (for JSON-LD and meta): strips the link markup, keeps the label.
export function plain(text) {
  return typeof text === "string" ? text.replace(LINK_RE, "$1") : text;
}

const slugId = (t) => "s-" + String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// "In this article" list, shown before the first heading when a post has five or more sections.
function Toc({ heads }) {
  return (
    <nav aria-label="In this article" style={{ margin: "0 0 28px", padding: "14px 18px", background: "var(--navy-050)", borderRadius: 12 }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--navy-900)", marginBottom: 6 }}>In this article</div>
      <ol style={{ margin: 0, paddingLeft: 20 }}>
        {heads.map((h) => (
          <li key={h} style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.5 }}><a href={`#${slugId(h)}`} style={{ ...A, display: "inline-block", padding: "5px 0" }}>{h}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export function PostBody({ blocks }) {
  const heads = blocks.filter((b) => b.h2).map((b) => b.h2);
  const firstH2 = blocks.findIndex((b) => b.h2);
  return blocks.map((b, i) => {
    if (b.h2) return (
      <div key={i}>
        {i === firstH2 && heads.length >= 5 && <Toc heads={heads} />}
        <h2 id={slugId(b.h2)} style={H2}>{b.h2}</h2>
      </div>
    );
    if (b.p) return <p key={i} style={P}>{rich(b.p)}</p>;
    if (b.ul) return <ul key={i} style={{ margin: "0 0 16px", paddingLeft: 22 }}>{b.ul.map((t, j) => <li key={j} style={{ ...P, margin: "0 0 8px" }}>{rich(t)}</li>)}</ul>;
    if (b.takeaways) return (
      <aside key={i} aria-label="Key takeaways" style={{ margin: "0 0 28px", padding: "16px 20px", background: "var(--white)", border: "1px solid var(--gold-200)", borderLeft: "4px solid var(--navy-900)", borderRadius: 10 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--navy-900)", marginBottom: 8 }}>Key takeaways</div>
        <ul style={{ margin: 0, paddingLeft: 20 }}>{b.takeaways.map((t, j) => <li key={j} style={{ ...P, margin: "0 0 6px" }}>{rich(t)}</li>)}</ul>
      </aside>
    );
    if (b.table) return (
      <div key={i} style={{ margin: "0 0 20px", overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontFamily: "var(--font-body)", fontSize: 14, overflowWrap: "anywhere" }}>
          {b.table.caption && <caption style={{ textAlign: "left", fontWeight: 600, color: "var(--navy-900)", paddingBottom: 8 }}>{b.table.caption}</caption>}
          <thead><tr>{b.table.head.map((h, j) => <th key={j} scope="col" style={{ textAlign: "left", padding: "8px 8px", background: "var(--navy-900)", color: "var(--white)", fontWeight: 600 }}>{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} style={{ padding: "8px 8px", borderBottom: "1px solid var(--ink-100)", color: "var(--ink-500)", verticalAlign: "top" }}>{rich(c)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    if (b.sources) return (
      <div key={i} style={{ margin: "28px 0 0" }}>
        <h2 style={{ ...H2, fontSize: "var(--text-lg)", margin: "0 0 8px" }}>Official sources</h2>
        <ul style={{ margin: 0, paddingLeft: 22 }}>{b.sources.map((s, j) => <li key={j} style={{ ...P, margin: "0 0 6px" }}><a href={s.url} rel="noopener noreferrer" target="_blank" style={{ color: "var(--navy-800)" }}>{s.name}</a></li>)}</ul>
      </div>
    );
    if (b.faq) return <div key={i}>{b.faq.map((f, j) => <div key={j}><h3 style={{ ...H2, fontSize: "var(--text-lg)", margin: "24px 0 8px" }}>{f.q}</h3><p style={P}>{rich(f.a)}</p></div>)}</div>;
    return null;
  });
}
