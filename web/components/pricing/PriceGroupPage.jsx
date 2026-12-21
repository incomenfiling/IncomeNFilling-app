import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { BOOKING_URL, whatsappFor } from "@/data/content";
import { PRICE_LIST } from "@/data/pricing";
import { ldScript, webPage, priceCatalog } from "@/lib/schema";
import { groupFaqs, faqLd } from "@/lib/priceFaqs";
import { PriceDetails } from "@/components/pricing/PriceDetails";
import { PRICE_DETAILS } from "@/data/pricingDetails";
import { planLabel, planHref } from "@/lib/plans";
import { ReviewStrip } from "@/components/shared/ReviewStrip";
import { PriceFocus } from "@/components/pricing/PriceFocus";
import { ItrFinder } from "@/components/pricing/ItrFinder";
import { PriceFinder } from "@/components/pricing/PriceFinder";

// One entry per price page. group = the PRICE_LIST group name. Add a new group here, in app/pricing/page.js, sitemap and llms.txt.
export const PRICE_GROUPS = {
  gst: { tab: "GST", group: "GST", boxes: true, boxTitle: "Or see all GST services", finder: { heading: "What do you need for GST?", sub: "Tap one. You see its plans and prices straight away.", options: [
    ["New GST number", "GST Registration"],
    ["Monthly returns", "GST Return Filing (GSTR-1 and 3B)"],
    ["NIL returns", "GST NIL Return Filing"],
    ["Annual return (GSTR-9)", "GST Annual Return (GSTR-9 and GSTR-9C)"],
    ["I sell online", "E-commerce GST Filing"],
    ["Small business (composition)", "GST Composition Scheme"],
    ["Refund", "GST Refund"],
    ["Close my GST", "GST Cancellation"],
    ["Restart a cancelled GST", "GST Revocation"],
  ] }, boxGroups: [
    ["Registration and changes", ["GST Registration", "GST Amendment and Profile Update", "GST Cancellation", "GST Revocation"]],
    ["Returns", ["GST Return Filing (GSTR-1 and 3B)", "GST NIL Return Filing", "GST Annual Return (GSTR-9 and GSTR-9C)", "GST Composition Scheme", "E-commerce GST Filing", "GST Export Compliance", "GST LUT Filing"]],
    ["Credit, reconciliation and refunds", ["GST Reconciliation only", "Input Tax Credit Sweep", "GST Refund", "GST Job Work ITC-04"]],
    ["E-invoice and e-way bills", ["E-invoice and E-way Bill Desk"]],
  ], h1: "GST service prices", lead: "Fee + 18% GST. Totals shown include GST. Fixed in writing before we start. Government charges, if any, are separate.",
    title: "GST Service Prices in Kolkata | Income N Filing", description: "Prices for GST registration, monthly filing, NIL returns, LUT, refund, amendment, cancellation and more from Income N Filing, Kolkata. Fixed in writing." },
  "income-tax": { tab: "Income Tax", group: "Income Tax", entryTop: true, boxes: true, boxTitle: "Or pick by return type", h1: "Income tax return filing prices", lead: "Fee + 18% GST, with the total shown. Pick your ITR package by income and form. Notice and scrutiny are starting prices, confirmed after a consultation.", detailsName: "Income Tax Return Filing",
    title: "Income Tax Return Filing Prices in Kolkata | Income N Filing", description: "ITR-1 to ITR-5 filing packages for salaried people, investors, traders, professionals and firms, with fee and GST shown. Income N Filing, Kolkata." },
  dsc: { tab: "DSC", group: "DSC", h1: "Digital Signature Certificate (DSC) prices", lead: "Total price: certificate, Hyp USB token, key ring (new DSC) and our fee. Courier and porter at actual cost.",
    title: "DSC Price in Kolkata, Class 3 Certificate | Income N Filing", description: "Class 3 digital signature certificate prices with a Hyp USB token, by certificate type and validity. Assisted and Basic service, Income N Filing, Kolkata." },
  roc: { tab: "ROC", group: "ROC", h1: "ROC annual compliance prices", lead: "One yearly fee. Private limited: AOC-4, MGT-7A, ADT-1 and DIR-3 KYC for 2 directors. LLP: Form 11, Form 8 and DIR-3 KYC for 2 designated partners. Our fee + 18% GST. Government fees at actuals.",
    title: "ROC Annual Compliance Prices | Income N Filing", description: "Yearly ROC compliance plans for private limited companies and LLPs: AOC-4, MGT-7A, Form 11, Form 8, DIR-3 KYC and event filings. Income N Filing, Kolkata." },
  "professional-tax": { tab: "Professional Tax", group: "Professional Tax", h1: "Professional tax prices in Kolkata (West Bengal)", lead: "Registration, monthly payment and annual return. Our fee + 18% GST. Government tax is separate and paid at actuals.", detailsName: "Professional Tax in Kolkata",
    title: "Professional Tax Prices in Kolkata | Income N Filing", description: "PTRC and PTEC registration, monthly payment and annual Form III for West Bengal employers, with the salary slabs from October 2026." },
  udyam: { tab: "Udyam (MSME)", group: "Udyam (MSME)", h1: "Udyam (MSME) registration prices", lead: "Our fee + 18% GST, with the total shown. The government fee for Udyam is ₹0.", detailsName: "Udyam (MSME) Registration",
    title: "Udyam (MSME) Registration Price in Kolkata | Income N Filing", description: "Udyam registration, update, reprint and cancellation prices with our fee and GST shown. The Udyam portal charges nothing. Income N Filing, Kolkata." },
  accounting: { tab: "Accounting", group: "Accounting", h1: "Accounting prices", lead: "Monthly fee + 18% GST, plus a one-time setup fee. All work is done in Tally by our backend team.",
    title: "Tally Accounting in Kolkata: From ₹10,600 + GST a Month", description: "Accounting in Tally with GST and TDS filing and cash-flow reports. Monthly fee set by how your bills reach us, from ₹10,600 + GST. Kolkata, serving India." },
};

import { priceSlug as slug } from "@/lib/slug";
const T = { fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", lineHeight: 1.6, color: "var(--ink-500)", margin: 0 };

// Lowest fee in a service and its total, read from the rows (first rupee figure in each cell).
const rupees = (c) => { const m = /₹\s?([\d,]+)/.exec(c || ""); return m ? Number(m[1].replace(/,/g, "")) : null; };
function lowest(s) {
  let best = null;
  for (const r of s.rows) { const f = rupees(r[1]); if (f != null && (!best || f < best.n)) best = { n: f, fee: r[1].replace(/^from\s+/i, "").replace(/\s*\(.*$/, "").trim(), total: (r[2].match(/₹\s?[\d,]+/) || [""])[0] }; }
  return best;
}

// Accounting: rows are "Business type, up to N entries · you send X". Shown as one block per
// business type with its three prices side by side, so a phone reader compares 3 numbers,
// not 12 stacked cards (20 Dec 2026). Names and plan links are unchanged.
function MatrixPlans({ s, groupKey }) {
  const trades = [];
  for (const r of s.rows) {
    const [trade, how = ""] = planLabel(r[0]).split(" · ");
    let t = trades.find((x) => x.trade === trade);
    if (!t) trades.push((t = { trade, cells: [] }));
    t.cells.push({ r, how: how.replace(/^you send /i, ""), label: planLabel(r[0]) });
  }
  return (
    <div style={{ display: "grid", gap: 14 }}>
      {trades.map((t) => (
        <div key={t.trade} style={{ border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", background: "var(--paper)", padding: 14 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--navy-900)", margin: "0 0 10px" }}>{t.trade}</h3>
          <div className="acc-row">
            {t.cells.map((c) => {
              const quoted = /^(quoted|custom)/i.test(c.r[1]);
              return (
                <div key={c.label} style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-md)", padding: 10, display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                  <span style={{ ...T, fontSize: 13, color: "var(--ink-700)" }}>You send {c.how}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--navy-900)" }}>{quoted ? "Quoted" : c.r[1]}</span>
                  <span style={{ ...T, fontSize: 13 }}>{quoted ? "after a short call" : `+ GST · ${c.r[2]} with GST`}</span>
                  {!quoted && <Link prefetch={false} href={planHref(groupKey, s.name, c.label)} style={{ fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>Choose →</Link>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function PriceBox({ s }) {
  const low = lowest(s);
  return (
    <a href={`#${slug(s.name)}`} className="price-box">
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--navy-900)" }}>{s.boxName || s.name}</span>
      {(s.sub || s.per) && <span style={{ ...T, fontSize: 14 }}>{s.sub || s.per}</span>}
      {low && <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--navy-900)", marginTop: "auto" }}>from {low.fee}{s.final ? "" : " + GST"}</span>}
      {low && low.total && !s.final && <span style={{ ...T, fontSize: 13 }}>{low.total} with GST{s.fromPrice ? ", final fee after a consultation" : ""}</span>}
      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline" }}>See {s.rows.length > 1 ? `${s.rows.length} plans` : "the plan"} →</span>
    </a>
  );
}

export function PriceGroupPage({ groupKey }) {
  const g = PRICE_GROUPS[groupKey];
  const items = PRICE_LIST.filter((x) => (x.group || "GST") === g.group);
  const faqs = groupFaqs(items);
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar active="pricing" />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage(`/pricing/${groupKey}`, g.h1, g.description), priceCatalog(`/pricing/${groupKey}`, g.tab, items), ...(faqs.length ? [faqLd(faqs)] : [])])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://incomenfiling.com/" }, { "@type": "ListItem", position: 2, name: "Pricing", item: "https://incomenfiling.com/pricing" }, { "@type": "ListItem", position: 3, name: g.tab, item: `https://incomenfiling.com/pricing/${groupKey}` }] }) }} />
      <section style={{ background: "var(--navy-900)", padding: "clamp(36px,6vw,64px) 20px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-bold)", fontSize: "clamp(26px,4.6vw,42px)", color: "var(--white)", margin: "0 0 12px" }}>{g.h1}</h1>
          <p style={{ ...T, color: "var(--navy-300)", maxWidth: 680 }}>{g.lead}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
            <a href={whatsappFor(g.tab)} target="_blank" rel="noopener noreferrer" style={{ background: "var(--gold-500)", color: "var(--navy-900)", fontWeight: 700, padding: "12px 22px", borderRadius: 999, textDecoration: "none" }}>Get an exact quote</a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600, padding: "12px 22px", borderRadius: 999, textDecoration: "none" }}>Book a 20-min call</a>
          </div>
        </div>
      </section>
      <nav aria-label="Price groups" className="price-tabs" style={{ background: "var(--white)", borderBottom: "1px solid var(--ink-100)", position: "sticky", top: 92, zIndex: 5 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "10px 20px", display: "flex", gap: 8, overflowX: "auto" }}>
          <Link prefetch={false} href="/pricing" style={{ whiteSpace: "nowrap", padding: "8px 14px", borderRadius: 999, fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-800)", textDecoration: "none" }}>All prices</Link>
          {Object.entries(PRICE_GROUPS).map(([k, v]) => (
            <Link prefetch={false} key={k} href={`/pricing/${k}`} aria-current={k === groupKey ? "page" : undefined} style={{ whiteSpace: "nowrap", padding: "0 16px", minHeight: 44, display: "inline-flex", alignItems: "center", borderRadius: 999, fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, textDecoration: "none", background: k === groupKey ? "var(--navy-900)" : "var(--paper)", color: k === groupKey ? "var(--white)" : "var(--navy-800)", border: k === groupKey ? "1px solid var(--navy-900)" : "1px solid var(--ink-100)" }}>{v.tab}</Link>
          ))}
        </div>
      </nav>
      <main className={g.boxes ? "price-boxed" : undefined} style={{ maxWidth: 1000, margin: "0 auto", padding: "24px 20px 96px" }}>
        <PriceFocus ids={Object.fromEntries(items.map((s) => [slug(s.name), s.name]))} total={items.length} label={g.tab} />
        {groupKey === "income-tax" && <div className="price-chips"><ItrFinder /></div>}
        {g.finder && <div className="price-chips"><PriceFinder groupKey={groupKey} heading={g.finder.heading} sub={g.finder.sub} options={g.finder.options} source={`${groupKey}_finder`} /></div>}
        {g.boxes && (
          <div className="price-chips" style={{ marginBottom: 24 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>{g.boxTitle || "Pick your service"}</h2>
            {(g.boxGroups || [[null, items.map((x) => x.name)]]).map(([title, names]) => (
              <div key={title || "all"} style={{ marginBottom: 16 }}>
                {title && <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--navy-800)", margin: "0 0 8px" }}>{title}</h3>}
                <div className="price-boxes">
                  {names.map((n) => items.find((x) => x.name === n)).filter(Boolean).map((s) => <PriceBox key={s.name} s={s} />)}
                </div>
              </div>
            ))}
          </div>
        )}
        {!g.boxes && items.length > 1 && (
          <div className="price-chips" style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "14px 16px", marginBottom: 24 }}>
            <div style={{ ...T, fontSize: 13, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--navy-800)", marginBottom: 8 }}>{items.length} services on this page</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {items.map((s) => (
                <a key={s.name} href={`#${slug(s.name)}`} style={{ border: "1px solid var(--navy-800)", background: "var(--white)", borderRadius: 999, padding: "0 14px", minHeight: 44, display: "inline-flex", alignItems: "center", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--navy-800)", textDecoration: "none" }}>{g.group === "GST" ? s.name.replace("GST ", "") : s.name}</a>
              ))}
            </div>
          </div>
        )}
        {g.entryTop && g.detailsName && (
          <div className="price-chips" style={{ marginBottom: 24 }}>
            <PriceDetails name={g.detailsName} variant="rates" />
          </div>
        )}
        {items.map((s) => (
          <section key={s.name} id={slug(s.name)} className="price-svc" style={{ marginBottom: 28, scrollMarginTop: 120, contentVisibility: "auto", containIntrinsicSize: "0 900px", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
            <div style={{ background: "var(--navy-900)", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--white)", margin: 0 }}>{s.display || s.name}</h2>
                {s.sub && <p style={{ ...T, fontSize: 14, color: "var(--white)", marginTop: 3 }}>{s.sub}</p>}
                <p style={{ ...T, fontSize: 13, color: "var(--navy-300)", marginTop: 2 }}>{s.per}</p>
              </div>
              <Link prefetch={false} href={`/contact?group=${groupKey}&service=${encodeURIComponent(s.name)}#contact-form`} style={{ background: "var(--gold-500)", color: "var(--navy-900)", fontWeight: 700, fontSize: 14, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 18px", borderRadius: 999, textDecoration: "none" }}>Get this quote</Link>
            </div>
            <div style={{ padding: 20 }}>
              {s.matrix ? <MatrixPlans s={s} groupKey={groupKey} /> : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
                {s.rows.map((r) => {
                  const rec = /recommended/i.test(r[0]);
                  const label = planLabel(r[0]);
                  const final = s.final || r[2] === "Final price";
                  return (
                    <div key={r[0]} style={{ border: rec ? "2px solid var(--gold-500)" : "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: 14, display: "flex", flexDirection: "column", gap: 6, background: rec ? "var(--gold-050)" : "var(--paper)" }}>
                      {rec && <span style={{ alignSelf: "flex-start", background: "var(--navy-900)", color: "var(--gold-400)", fontSize: 13, fontWeight: 700, padding: "2px 9px", borderRadius: 999 }}>Recommended</span>}
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, lineHeight: 1.35, color: "var(--navy-900)" }}>{label}</div>
                      {r[3] && <div style={{ ...T, fontSize: 13 }}>{r[3]}</div>}
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--navy-900)", marginTop: "auto", paddingTop: 4 }}>{r[1]}</div>
                      <div style={{ ...T, fontSize: 13 }}>{final ? "Total price, nothing added" : /^(quoted|custom)/i.test(r[2]) ? "Quoted in writing" : `+ 18% GST · ${r[2].replace(/^(₹[\d,]+)/, "$1 with GST")}`}</div>
                      <Link prefetch={false} href={planHref(groupKey, s.name, label)} style={{ fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>Choose this plan →</Link>
                    </div>
                  );
                })}
              </div>
              )}
              {s.note && <p style={{ ...T, fontSize: 14, marginTop: 12 }}>{s.note}</p>}
              <PriceDetails name={s.name} variant="rates" />
              <PriceDetails name={s.name} variant="solve" />
              {PRICE_DETAILS[s.name] && (
                <p style={{ ...T, marginTop: 12 }}>
                  <Link prefetch={false} href={`/pricing/${groupKey}/${slug(s.name)}`} style={{ color: "var(--navy-800)", fontWeight: 700, textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>
                    What is included, what is not, and our terms →
                  </Link>
                </p>
              )}
              {s.href && <p style={{ ...T, marginTop: 12 }}><Link prefetch={false} href={s.href} style={{ color: "var(--navy-800)", fontWeight: 700, display: "inline-flex", alignItems: "center", minHeight: 24 }}>Open the full {s.name} page →</Link></p>}
            </div>
          </section>
        ))}
        {g.detailsName && (
          <section style={{ marginBottom: 28, background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-xl)", padding: 20 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: 0 }}>Package guide for {g.detailsName}, what we need and terms</h2>
            <PriceDetails name={g.detailsName} skipTables={!!g.entryTop} />
          </section>
        )}
        {faqs.length > 0 && (
          <section aria-labelledby="price-answers" style={{ marginBottom: 28 }}>
            <h2 id="price-answers" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>{g.tab} prices: quick answers</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--navy-900)", margin: "0 0 4px" }}>{f.q}</h3>
                  <p style={T}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <div style={{ background: "var(--gold-050)", border: "1px solid var(--gold-200)", borderRadius: "var(--radius-lg)", padding: 18 }}>
          <p style={T}>{items.every((x) => x.final) ? "These are total prices: certificate, token and our fee, with nothing added on top." : "Fees are professional fees only. Government fees, if any, are not included."} These are the rates on the day you read this page. If a rate changes before we start work, we will update you. Our working hours are 10:00 to 19:00 IST, Monday to Saturday.</p>
          <p style={{ ...T, marginTop: 8 }}>Notices, appeals and other services depend on your papers. We quote them after we see your details, in writing, before we start.</p>
        </div>
        <ReviewStrip />
      </main>
      <Footer />
    </div>
  );
}
