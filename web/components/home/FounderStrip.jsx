import Link from "next/link";
import Image from "next/image";

export function FounderStrip() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", marginTop: 32, background: "var(--white)", border: "1px solid var(--navy-100)", borderRadius: 14, padding: 20 }}>
      <Image src="/images/anish-jhunjhunwala-192.webp" alt="Anish Jhunjhunwala, founder of Income N Filing" width={96} height={96} style={{ borderRadius: "50%", objectFit: "cover" }} />
      <p style={{ flex: "1 1 380px", margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--navy-900)" }}>
        <b>Founded by Anish Jhunjhunwala in 2017.</b> A team of 50+ people today, and the same rule since day one: one person prepares your file and a second checks it before it is filed. <Link prefetch={false} href="/about" style={{ color: "var(--link)", textDecoration: "underline" }}>Read our story</Link>
      </p>
    </div>
  );
}
