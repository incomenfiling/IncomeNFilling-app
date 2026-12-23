import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { UnsubscribeBox } from "@/components/shared/UnsubscribeBox";

// Reached only from the link in our emails. Not in the sitemap and not indexed.
export const metadata = { title: { absolute: "Unsubscribe | Income N Filing" }, robots: { index: false, follow: false }, alternates: { canonical: "/unsubscribe" } };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const token = typeof sp?.t === "string" ? sp.t : "";
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar />
      <div style={{ maxWidth: 620, margin: "0 auto", padding: "56px 20px 96px" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", color: "var(--navy-900)", margin: "0 0 14px", lineHeight: 1.2 }}>Stop our emails</h1>
        <UnsubscribeBox token={token} />
      </div>
      <Footer />
    </div>
  );
}
