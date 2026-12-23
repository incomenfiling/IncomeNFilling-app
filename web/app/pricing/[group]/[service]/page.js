import { priceOg } from "@/data/ogImages";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { PRICE_GROUPS } from "@/components/pricing/PriceGroupPage";
import { PriceDetails } from "@/components/pricing/PriceDetails";
import { PRICE_LIST } from "@/data/pricing";
import { PRICE_DETAILS } from "@/data/pricingDetails";
import { CASES } from "@/data/caseStudies";
import { CaseStrip } from "@/components/shared/CaseCard";
import { ldScript, webPage, priceCatalog } from "@/lib/schema";
import { priceFaqs, faqLd } from "@/lib/priceFaqs";
import { planLabel, planHref } from "@/lib/plans";
import { BOOKING_URL, whatsappFor } from "@/data/content";

// One page per priced service: the plans, then everything that is included, not
// included, what we need and the terms. The group page links here instead of
// carrying all of this for every service at once.
import { priceSlug as slug } from "@/lib/slug";
const T = { fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.6, color: "var(--ink-500)", margin: 0 };

// Which service page's cases fit this price page. Only where the case is really about this work.
function casesFor(s, group) {
  const slugOf = s.href ? s.href.split("/").pop()
    : group === "GST" && /return|filing/i.test(s.name) && !/nil|e-commerce|lut/i.test(s.name) ? "gst-return-filing"
    : group === "Income Tax" && /ITR-2|foreign|complex/i.test(s.name) ? "itr-filing" : null;
  return slugOf ? CASES.filter((c) => c.services.includes(slugOf)) : [];
}

function resolve(group, service) {
  const g = PRICE_GROUPS[group];
  if (!g) return null;
  const s = PRICE_LIST.filter((x) => (x.group || "GST") === g.group).find((x) => slug(x.name) === service);
  if (!s || !PRICE_DETAILS[s.name]) return null;
  return { g, s };
}

export async function generateMetadata({ params }) {
  const { group, service } = await params;
  const r = resolve(group, service);
  if (!r) return {};
  const from = r.s.rows && r.s.rows[0] ? r.s.rows[0][1] : "";
  const desc = `${r.s.name} price${from ? ` from ${from}` : ""}: plans, what is included, what is not, what we need from you and our terms. Income N Filing, Kolkata.`;
  const brand = " | Income N Filing";
  let title = `${r.s.name} Price${brand}`;
  if (title.length > 62) title = `${r.s.name} Price`;
  if (title.length > 62) title = `${r.s.name.slice(0, 55).trim()} Price`;
  // seoTitle on a price row: {from} is filled from that row's own first price.
  if (r.s.seoTitle && from) title = r.s.seoTitle.replace("{from}", from);
  // Longer than a snippet: drop the last sentence instead of cutting a word in half.
  const description = desc.length > 158 ? desc.replace(/ Income N Filing, Kolkata\.$/, "").slice(0, 158) : desc;
  const url = `/pricing/${group}/${service}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Income N Filing", locale: "en_IN", url, title, description, images: [{ url: priceOg(group), width: 1200, height: 630, alt: `${r.s.name} price` }] },
  };
}

export default async function Page({ params }) {
  const { group, service } = await params;
  const r = resolve(group, service);
  if (!r) notFound();
  const { g, s } = r;
  const url = `/pricing/${group}/${service}`;
  const faqs = priceFaqs(s, g.group);
  const cases = casesFor(s, g.group);
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar active="pricing" />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage(url, `${s.name} price and inclusions`, `${s.name} plans, inclusions and terms.`), priceCatalog(url, s.name, [s]), faqLd(faqs)])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://incomenfiling.com/" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://incomenfiling.com/pricing" },
        { "@type": "ListItem", position: 3, name: g.tab, item: `https://incomenfiling.com/pricing/${group}` },
        { "@type": "ListItem", position: 4, name: s.name, item: `https://incomenfiling.com${url}` },
      ] }) }} />

      <section style={{ background: "var(--navy-900)", padding: "clamp(28px,5vw,56px) 20px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Link prefetch={false} href={`/pricing/${group}`} style={{ ...T, color: "var(--navy-300)", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: 32, padding: "4px 0" }}>← All {g.tab} prices</Link>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(24px,4.4vw,38px)", color: "var(--white)", margin: "10px 0 8px" }}>{s.display || s.name}</h1>
          <p style={{ ...T, color: "var(--navy-300)", maxWidth: 680 }}>{s.per}</p>
          <p style={{ ...T, color: "var(--navy-300)", maxWidth: 680, marginTop: 4 }}>{s.final ? "Total price: certificate, token and our fee included." : "Our fee + 18% GST, fixed in writing before we start."}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
            <Link prefetch={false} href={`/contact?group=${group}&service=${encodeURIComponent(s.name)}#contact-form`} style={{ background: "var(--gold-500)", color: "var(--navy-900)", fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 22px", borderRadius: 999, textDecoration: "none" }}>Get this quote</Link>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 22px", borderRadius: 999, textDecoration: "none" }}>Book a 20-min call</a>
            <a href={whatsappFor(s.name)} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 22px", borderRadius: 999, textDecoration: "none" }}>Talk on WhatsApp</a>
          </div>
        </div>
      </section>

      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 20px 96px", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24 }}>
        <section>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>Plans and prices</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
            {s.rows.map((row) => {
              const rec = /recommended/i.test(row[0]);
              const label = planLabel(row[0]);
              const final = s.final || row[2] === "Final price";
              return (
                <div key={row[0]} style={{ border: rec ? "2px solid var(--gold-500)" : "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: 14, display: "flex", flexDirection: "column", gap: 6, background: rec ? "var(--gold-050)" : "var(--white)" }}>
                  {rec && <span style={{ alignSelf: "flex-start", background: "var(--navy-900)", color: "var(--gold-400)", fontSize: 13, fontWeight: 700, padding: "2px 9px", borderRadius: 999 }}>Recommended</span>}
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, lineHeight: 1.35, color: "var(--navy-900)" }}>{label}</div>
                  {row[3] && <div style={{ ...T, fontSize: 13 }}>{row[3]}</div>}
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--navy-900)", marginTop: "auto", paddingTop: 4 }}>{row[1]}</div>
                  <div style={{ ...T, fontSize: 13 }}>{final ? "Total price, nothing added" : /^(quoted|custom)/i.test(row[2]) ? "Quoted in writing" : `+ 18% GST · ${row[2].replace(/^(₹[\d,]+)/, "$1 with GST")}`}</div>
                  <Link prefetch={false} href={planHref(group, s.name, label)} style={{ fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>{/^(quoted|custom)/i.test(row[1]) ? "Ask for this quote →" : "Choose this plan →"}</Link>
                </div>
              );
            })}
          </div>
          {s.note && <p style={{ ...T, marginTop: 12 }}>{s.note}</p>}
        </section>

        <PriceDetails name={s.name} variant="full" />

        <section aria-labelledby="quick-answers">
          <h2 id="quick-answers" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>Quick answers</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--navy-900)", margin: "0 0 4px" }}>{f.q}</h3>
                <p style={{ ...T }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {cases.length > 0 && (
          <section>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>{cases.length > 1 ? "Cases we have handled" : "A case we have handled"}</h2>
            <CaseStrip cases={cases} />
          </section>
        )}

        {s.href && <p style={{ ...T }}><Link prefetch={false} href={s.href} style={{ color: "var(--navy-800)", fontWeight: 700, display: "inline-flex", alignItems: "center", minHeight: 24 }}>Read the full {s.name} guide →</Link></p>}
        <p style={{ ...T }}><Link prefetch={false} href={`/pricing/${group}`} style={{ color: "var(--navy-800)", fontWeight: 700, display: "inline-flex", alignItems: "center", minHeight: 24 }}>← Back to all {g.tab} prices</Link></p>
      </main>
      <Footer />
    </div>
  );
}
