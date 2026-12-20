"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { BOOKING_URL, whatsappFor } from "@/data/content";
import { PricingBlock } from "@/components/services/PricingBlock";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { Fold } from "@/components/ui/Fold";
import { ReviewStrip } from "@/components/shared/ReviewStrip";
import { CaseStrip } from "@/components/shared/CaseCard";
import { formatDate } from "@/lib/formatDate";

const H2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "40px 0 16px" };
const P = { fontFamily: "var(--font-body)", color: "var(--ink-500)", fontSize: "var(--text-base)", lineHeight: "var(--leading-base)", margin: 0 };
const LI = { fontFamily: "var(--font-body)", color: "var(--ink-500)", fontSize: "var(--text-base)", lineHeight: "var(--leading-base)", marginBottom: 8 };

function List({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 22 }}>
      {items.map((t) => <li key={t} style={LI}>{t}</li>)}
    </ul>
  );
}

// data: { kind: "module" | "service", name, intro, whoNeeds?, included?, docs?, deliverables?, turnaround?,
//         group?, services?: [{name, href?}], faqs?: [{q,a}], parent?: {name, href}, related?: [{name, href}] }
export function ServicePageView({ data }) {
  const router = useRouter();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    ...(data.parent ? [data.parent] : []),
    { name: data.name },
  ];
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar active="services" />
      <section className="svc-shell" style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <nav aria-label="Breadcrumb" style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-xs)", color: "var(--ink-500)", marginBottom: 16 }}>
          {crumbs.map((c, i) => (
            <span key={c.name}>
              {i > 0 && " / "}
              {c.href ? <Link prefetch={false} href={c.href} style={{ color: "var(--ink-500)", display: "inline-block", padding: "6px 0" }}>{c.name}</Link> : <span style={{ color: "var(--navy-900)" }}>{c.name}</span>}
            </span>
          ))}
        </nav>
        <div className="svc-grid">
          <article style={{ minWidth: 0 }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-4xl)", color: "var(--navy-900)", margin: "0 0 16px" }}>{data.h1 || data.name}</h1>
            <p style={{ ...P, maxWidth: 640 }}>{data.intro}</p>

            {data.typicalTime && (
              <p style={{ ...P, fontSize: "var(--text-sm)", marginTop: 12 }}><strong style={{ color: "var(--navy-900)" }}>Typical time once your documents are complete: {data.typicalTime}.</strong> The department decides the final date, so we do not promise one.</p>
            )}
            {data.pricing && <PricingBlock p={data.pricing} />}
            {data.priceFrom && (
              <Link prefetch={false} href={data.priceFrom.href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", margin: "20px 0 0", padding: "14px 18px", borderRadius: "var(--radius-lg)", border: "1px solid var(--gold-200)", background: "var(--gold-050)", textDecoration: "none" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--text-lg)", color: "var(--navy-900)" }}>{data.priceFrom.from}</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--navy-800)" }}>See plans and what is included →</span>
                {data.priceFrom.note && (
                  <span style={{ width: "100%", fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-sm)", color: "var(--ink-500)" }}>{data.priceFrom.note}</span>
                )}
              </Link>
            )}
            {data.plans && data.priceFrom && (
              <section aria-label="Plans and prices" style={{ margin: "16px 0 0", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                <h2 style={{ margin: 0, padding: "10px 14px", background: "var(--navy-900)", color: "var(--white)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700 }}>Plans and prices{data.plans.per ? ` · ${data.plans.per}` : ""}</h2>
                {data.plans.rows.map((r) => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "10px 14px", borderTop: "1px solid var(--ink-100)", fontFamily: "var(--font-body)" }}>
                    <span style={{ fontSize: 15, lineHeight: 1.35, color: "var(--navy-900)", minWidth: 0 }}>{r.label}</span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "var(--navy-900)", whiteSpace: "nowrap", textAlign: "right" }}>{r.fee}{r.fee !== "Quoted" && !data.plans.final ? " + GST" : ""}{r.total && <span style={{ display: "block", fontSize: 13, fontWeight: 400, color: "var(--ink-500)" }}>{r.total} with GST</span>}</span>
                  </div>
                ))}
                <Link prefetch={false} href={data.priceFrom.href} style={{ display: "flex", alignItems: "center", minHeight: 44, padding: "0 14px", borderTop: "1px solid var(--ink-100)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, color: "var(--navy-800)", textDecoration: "underline" }}>What each plan includes, and how to start →</Link>
              </section>
            )}

            {data.whoNeeds && (<><h2 style={H2}>Who needs this</h2><List items={data.whoNeeds} /></>)}
            {data.included && (<><h2 style={H2}>What we do</h2><List items={data.included} /></>)}

            {data.sections && (() => {
              const one = (sec) => (
              <div key={sec.h}>
                <h2 style={H2}>{sec.h}</h2>
                {sec.text && <p style={{ ...P, marginBottom: sec.items ? 12 : 0 }}>{sec.text}</p>}
                {sec.items && (sec.ordered
                  ? <ol style={{ margin: 0, paddingLeft: 22 }}>{sec.items.map((t) => <li key={t} style={LI}>{t}</li>)}</ol>
                  : <List items={sec.items} />)}
                {sec.note && <p style={{ ...P, marginTop: 12 }}>{sec.note}</p>}
              </div>
              );
              // Phones: the first two sections show in full, the rest open with one tap.
              const head = data.sections.length > 3 ? data.sections.slice(0, 2) : data.sections;
              const rest = data.sections.length > 3 ? data.sections.slice(2) : [];
              return (<>{head.map(one)}{rest.length > 0 && <Fold label={`Read ${rest.length} more sections`}>{rest.map(one)}</Fold>}</>);
            })()}

            {data.services && (
              <>
                <h2 style={H2}>Services and prices in this category</h2>
                <div style={{ border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", background: "var(--white)", overflow: "hidden" }}>
                  {data.services.map((s, i) => (
                    <div key={s.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", padding: "12px 16px", borderTop: i ? "1px solid var(--ink-100)" : "none" }}>
                      <Link prefetch={false} href={s.to} style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", fontWeight: 600, color: "var(--navy-800)", padding: "6px 0" }}>{s.name}</Link>
                      {s.price ? (
                        <Link prefetch={false} href={s.price.href} style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--navy-900)", whiteSpace: "nowrap", padding: "6px 0" }}>{s.price.from} →</Link>
                      ) : (
                        <Link prefetch={false} href={s.quoteHref} style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--ink-500)", whiteSpace: "nowrap", padding: "6px 0" }}>Get a quote →</Link>
                      )}
                    </div>
                  ))}
                </div>
                <p style={{ ...P, fontSize: "var(--text-sm)", marginTop: 10 }}>Prices are our fee before government charges. Where no price is shown, we fix the fee in writing after seeing your case.</p>
              </>
            )}

            {data.docs && (<><h2 style={H2}>Documents usually needed</h2><List items={data.docs} /></>)}
            {data.deliverables && (<><h2 style={H2}>What you receive</h2><List items={data.deliverables} /></>)}
            {data.turnaround && (<><h2 style={H2}>Typical timeline</h2><p style={P}>{data.turnaround}. The exact time depends on how quickly documents are ready and on the authority concerned.</p></>)}

            {data.sources && data.sources.length > 0 && (
              <>
                <h2 style={H2}>Official sources</h2>
                <p style={{ ...P, marginBottom: 10 }}>Rules, forms and due dates on this page come from the authority that runs them. Check the latest position here:</p>
                <ul style={{ margin: 0, paddingLeft: 22 }}>
                  {data.sources.map((s) => (
                    <li key={s.href} style={LI}><a href={s.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--navy-700, var(--navy-900))", textDecoration: "underline" }}>{s.name}</a></li>
                  ))}
                </ul>
              </>
            )}

            {data.updated && <p style={{ ...P, marginTop: 16, fontSize: "var(--text-sm)" }}>Page last updated: {formatDate(data.updated)}</p>}

            {data.faqs && data.faqs.length > 0 && (
              <>
                <h2 style={H2}>Frequently asked questions</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {data.faqs.map((f) => (
                    <details key={f.q} open style={{ background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", padding: "16px 20px" }}>
                      <summary style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)", cursor: "pointer", minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
                      <p style={{ ...P, marginTop: 10 }}>{f.a}</p>
                    </details>
                  ))}
                </div>
              </>
            )}

            {data.guides && data.guides.length > 0 && (
              <>
                <h2 style={H2}>Helpful guides and tools</h2>
                <ul style={{ margin: 0, paddingLeft: 22 }}>
                  {data.guides.map((g) => (
                    <li key={g.href} style={LI}><Link prefetch={false} href={g.href} style={{ color: "var(--navy-800)", fontWeight: 600, display: "inline-block", padding: "7px 0" }}>{g.name}</Link></li>
                  ))}
                </ul>
              </>
            )}

            {data.checklist && <p style={{ ...P, marginTop: 24 }}><a href={`/downloads/${data.checklist}.pdf`} download style={{ color: "var(--navy-800)", fontWeight: 600 }}>Download the one-page document checklist (PDF) →</a></p>}
            {data.kind === "service" && <CallbackForm service={data.name} source="service_callback" title="Want a call back about this?" />}
            {data.cases && data.cases.length > 0 && (
              <>
                <h2 style={H2}>{data.cases.length > 1 ? "Cases we have handled" : "A case we have handled"}</h2>
                <CaseStrip cases={data.cases} />
              </>
            )}
            <ReviewStrip />

            {data.related && data.related.length > 0 && (
              <>
                <h2 style={H2}>Related services</h2>
                <ul style={{ margin: 0, paddingLeft: 22 }}>
                  {data.related.map((r) => (
                    <li key={r.href} style={LI}><Link prefetch={false} href={r.href} style={{ color: "var(--navy-800)", fontWeight: 600, display: "inline-block", padding: "7px 0" }}>{r.name}</Link></li>
                  ))}
                </ul>
              </>
            )}
          </article>
          <aside className="svc-aside" style={{ background: "var(--navy-900)", borderRadius: "var(--radius-xl)", padding: 20, color: "var(--white)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", marginBottom: 12 }}>Talk to an advisor</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ background: "var(--gold-500)", color: "var(--navy-900)", fontWeight: 700, fontSize: 14, textAlign: "center", padding: "10px 16px", borderRadius: 999, textDecoration: "none" }}>Book a 20-min call</a>
                <a href={whatsappFor(data.name)} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--navy-300)", color: "var(--white)", fontWeight: 600, fontSize: 14, textAlign: "center", padding: "10px 16px", borderRadius: 999, textDecoration: "none" }}>WhatsApp us</a>
              </div>
          </aside>
        </div>
      </section>
      <Footer />
    </div>
  );
}
