import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

export const CONSENT =
  "When you share your name, phone number, email address or other details, you allow Income N Filing to contact you by phone, SMS, RCS, WhatsApp or email about your enquiry and the services you ask for. To stop our SMS or RCS messages, reply STOP. You can withdraw this consent at any time by writing to us.";

export function H({ children, id }) {
  return <h2 id={id} style={{ scrollMarginTop: 110, fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "34px 0 12px" }}>{children}</h2>;
}

export function P({ children }) {
  return <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" }}>{children}</p>;
}

export function ConsentBox() {
  return (
    <div style={{ background: "var(--navy-050)", border: "1px solid var(--ink-100)", borderLeft: "4px solid var(--gold-500)", borderRadius: "var(--radius-md)", padding: "18px 22px", margin: "0 0 20px" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--navy-900)", margin: 0 }}>{CONSENT}</p>
    </div>
  );
}

// `path` turns on the page's own schema. Without it these pages carried only the
// site-wide Organization block, so Google saw no page entity and no breadcrumb
// trail for /privacy, /terms and the rest.
export function LegalShell({ title, path, children, updated = "November 2026" }) {
  return (
    <>
      {path && <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage(path, title, `${title} for Income N Filing.`), breadcrumb([[title, path]])])} />}
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar active="" />
      <section style={{ background: "linear-gradient(150deg,var(--navy-950) 0%,var(--navy-900) 55%,var(--navy-800) 100%)", padding: "clamp(44px,8vw,64px) 20px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--gold-400)", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 14 }}>Legal</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-bold)", fontSize: "clamp(28px,5vw,44px)", color: "var(--white)", margin: 0 }}>{title}</h1>
          <div style={{ marginTop: 12, fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--navy-300)" }}>Last updated {updated}</div>
        </div>
      </section>
      <section style={{ padding: "clamp(32px,6vw,48px) 20px 96px", maxWidth: 820, margin: "0 auto" }}>{children}</section>
      <Footer />
    </div>
    </>
  );
}
