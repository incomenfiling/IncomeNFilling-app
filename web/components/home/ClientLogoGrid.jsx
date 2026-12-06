import Image from "next/image";
import { BRAND_CLIENTS } from "@/data/clients";

// Logo above the name, so the grid reads as a wall of clients rather than a list.
// The logo is decorative: the name next to it is the accessible label, so alt is "".
export function ClientLogoGrid() {
  return (
    <ul className="cl-grid">
      {BRAND_CLIENTS.map((c) => (
        <li key={c.name} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "16px 12px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: 10, textAlign: "center" }}>
          <Image src={c.logo} alt="" width={120} height={120} sizes="120px" style={{ width: 72, height: 72, objectFit: "contain" }} />
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 13, lineHeight: 1.35, color: "var(--navy-900)" }}>{c.name}</span>
        </li>
      ))}
    </ul>
  );
}
