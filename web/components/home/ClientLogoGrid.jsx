import { CLIENT_LOGOS } from "@/data/clients";

// Client names only (the owner has no logo files). Each tile shows the name with its initial.
export function ClientLogoGrid() {
  return (
    <ul style={{ listStyle: "none", margin: "0 auto", padding: 0, maxWidth: 1000, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
      {CLIENT_LOGOS.map((c) => (
        <li key={c.name} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flexShrink: 0, width: 38, height: 38, borderRadius: "50%", background: "var(--navy-050)", color: "var(--navy-800)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16 }}>{c.name.charAt(0)}</span>
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14, lineHeight: 1.35, color: "var(--navy-900)" }}>{c.name}</span>
        </li>
      ))}
    </ul>
  );
}
