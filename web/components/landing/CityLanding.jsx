import Link from "next/link";
import { InfoPage, Sec, Tiles, Bullets, T } from "@/components/layout/InfoPage";
import { ProblemsSolve } from "@/components/ui/ProblemsSolve";
import { SimpleLeadForm } from "@/components/forms/SimpleLeadForm";
import { BOOKING_URL, PAY_URL, whatsappFor } from "@/data/content";
import { ldScript, webPage } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

// Plan cards read straight from data/pricing.js, so an ad page can never show a different price or inclusion.
function PlanCards({ groups }) {
  return groups.map((g) => (
    <div key={g.title} style={{ marginBottom: 20 }}>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--navy-900)", margin: "0 0 10px" }}>{g.title}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        {g.plans.map((p, i) => (
          <div key={p.name} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderTop: "3px solid " + (p.recommended ? "var(--gold-500)" : "var(--navy-900)"), borderRadius: "var(--radius-md)", padding: 16 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--navy-900)", fontSize: 16 }}>{p.name}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--navy-900)", fontSize: 22, marginTop: 6 }}>{p.base}</div>
            <div style={{ ...T, fontSize: 14 }}>{p.total} in total, GST included</div>
            <ul style={{ ...T, fontSize: 14, paddingLeft: 18, marginTop: 10, display: "grid", gap: 4 }}>
              {g.rows.filter((r) => r[i + 1] !== "Not included").map((r) => <li key={r[0]}>{r[0]}{r[i + 1].startsWith("50%") ? ": 50% off" : ""}{r[i + 1].match(/\*+$/)?.[0] || ""}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  ));
}

// One compact landing layout for Kolkata search pages. Content comes from the page file.
export function CityLanding({ path, name, description, eyebrow, h1, lead, problems, tilesTitle, tiles, steps, priceNote, faqs, formTitle, source, serviceOptions, pricingHref = "/pricing/income-tax", pricingLabel = "See all income tax prices", govtFeeNote = "government charges are separate.", disclosure = "", planGroups = null, planNotes = [], documents = null, feesTitle = "Fees", stepsTitle = "How it works", faqTitle = "Questions" }) {
  const graph = [
    webPage(path, name, description),
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Kolkata", item: `${SITE_URL}/kolkata` },
      { "@type": "ListItem", position: 3, name, item: `${SITE_URL}${path}` },
    ] },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const cta = { fontWeight: 700, padding: "12px 22px", borderRadius: 999, textDecoration: "none" };
  const feesBlock = (
    <div id="fees" style={{ scrollMarginTop: 90 }}>
      <Sec h={feesTitle}>
        {planGroups && <PlanCards groups={planGroups} />}
        <p style={T}>{priceNote && <>{priceNote} </>}<Link prefetch={false} href={pricingHref} style={{ color: "var(--navy-800)", fontWeight: 700 }}>{pricingLabel}</Link>. The fee is fixed in writing before we start; {govtFeeNote}</p>
        {planNotes.map((n) => <p key={n} style={{ ...T, fontSize: 14, marginTop: 8 }}>{n}</p>)}
        {disclosure && <p style={{ ...T, fontSize: 15, marginTop: 12 }}>{disclosure}</p>}
        <p style={{ ...T, fontSize: 15, marginTop: planGroups ? 12 : 0 }}>Already have our written quote? <a href={PAY_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--navy-800)", fontWeight: 700 }}>Pay it securely online</a> and enter the amount from the quote. After paying, send us your name and phone on WhatsApp.</p>
      </Sec>
    </div>
  );
  return (
    <InfoPage
      eyebrow={eyebrow}
      h1={h1}
      lead={lead}
      ctas={
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
          <a href="#lead-form" style={{ ...cta, background: "var(--gold-500)", color: "var(--navy-900)" }}>Get a quote in writing</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...cta, border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600 }}>Book a 20-min call</a>
          <a href={whatsappFor(name)} target="_blank" rel="noopener noreferrer" style={{ ...cta, border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600 }}>WhatsApp us</a>
        </div>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(graph)} />
      <ProblemsSolve items={problems} as="h2" />
      {planGroups && feesBlock}
      {documents && <div id="documents" style={{ scrollMarginTop: 90 }}><Sec h={documents.title}><Bullets items={documents.items} />{documents.note && <p style={{ ...T, fontSize: 15, marginTop: 10 }}>{documents.note}</p>}</Sec></div>}
      <Sec h={tilesTitle}><Tiles items={tiles} /></Sec>
      <Sec h={stepsTitle}>
        <ol style={{ ...T, paddingLeft: 22, display: "grid", gap: 6 }}>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </Sec>
      {!planGroups && feesBlock}
      <Sec h={faqTitle}>
        {faqs.map(([q, a]) => (
          <details key={q} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-md)", padding: "12px 16px", marginBottom: 8 }}>
            <summary style={{ cursor: "pointer", minHeight: 44, display: "flex", alignItems: "center", fontFamily: "var(--font-body)", fontWeight: 700, color: "var(--navy-900)" }}>{q}</summary>
            <p style={{ ...T, fontSize: 15, marginTop: 8 }}>{a}</p>
          </details>
        ))}
      </Sec>
      <div id="lead-form" style={{ scrollMarginTop: 90 }}>
        <SimpleLeadForm
          title={formTitle}
          source={source}
          propertyField="service"
          button="Request a quote"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "phone", label: "WhatsApp number", type: "tel", required: true },
            { name: "email", label: "Email", type: "email" },
            { name: "service", label: "What do you need?", type: "select", required: true, options: serviceOptions },
          ]}
        />
      </div>
      <p style={{ ...T, fontSize: 14, marginTop: 14 }}>Prefer to talk? Call or <a href={whatsappFor(name)} target="_blank" rel="noopener noreferrer" style={{ color: "var(--navy-800)", fontWeight: 700 }}>WhatsApp +91 78905 94600</a>. Mon–Sat, 10:00–19:00 IST. Office: New Ballygunge Palace, Kolkata.</p>
    </InfoPage>
  );
}
