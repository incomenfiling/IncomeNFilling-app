import { InfoPage, Sec, T } from "@/components/layout/InfoPage";
import { BOOKING_URL, WHATSAPP_URL } from "@/data/content";
import { CASES } from "@/data/caseStudies";
import { CaseCard } from "@/components/shared/CaseCard";

export const metadata = {
  title: { absolute: "Client Cases: GST, Income Tax and Accounting | Income N Filing" },
  description: "How we handled real GST scrutiny, a GST appeal, foreign share disclosures and monthly accounts. Client names withheld and figures rounded down.",
  alternates: { canonical: "/case-studies" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/case-studies", title: "Client cases | Income N Filing", description: "Real GST, income tax and accounting cases. Client names withheld." },
};


const btn = { display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" };

export default function Page() {
  return (
    <InfoPage path="/case-studies"
      eyebrow="Client cases"
      h1="How we handled real cases"
      lead="GST scrutiny, a GST appeal, foreign shares and monthly accounts. Client names are withheld, details are generalised and figures are rounded down."
      ctas={
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a 20-min call</a>
          <a href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi, I have a similar case")}`} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600 }}>WhatsApp us</a>
        </div>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, alignItems: "start", marginBottom: 34 }}>
        {CASES.map((c) => <CaseCard key={c.title} c={c} />)}
      </div>
      <Sec h="How to read these cases">
        <p style={T}>Every case is different, and the result in one case is not a promise for another. In each case one person prepared the work and a second person checked it before anything was filed. Cases marked in progress are updated when they close.</p>
      </Sec>
    </InfoPage>
  );
}
