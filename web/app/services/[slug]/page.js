import { notFound } from "next/navigation";
import { MODULE_EXTRAS } from "@/data/moduleExtras";
import { HUB_CATEGORIES } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { POSTS } from "@/data/posts";
import { PRICING, PRICE_LIST } from "@/data/pricing";
import { planLabel } from "@/lib/plans";
import { serviceLink, priceForSlug } from "@/data/serviceLinks";
import { SERVICE_PAGES, SERVICE_BY_SLUG } from "@/data/servicePages";
import { CASES } from "@/data/caseStudies";
import { ServicePageView } from "@/components/services/ServicePageView";
import { SITE_URL, ORG_ID, jsonLd } from "@/lib/site";
import { SERVICE_PAGE_SLUGS } from "@/data/servicePageIndex";
import { OG_SLUGS } from "@/data/ogImages";
import { officialSourcesFor } from "@/data/officialSources";

const clip = (t, n = 158) => {
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  const dot = cut.lastIndexOf(".");
  // Prefer ending on a real sentence so a long description never reads "... from 1."
  return dot > 80 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, "").replace(/[,;:]$/, "") + ".";
};

// A slug with no generated image falls back to the default card, so a new
// service page can never ship a blank WhatsApp/LinkedIn preview.
const ogFor = (slug) => (OG_SLUGS.has(slug) ? `/og/${slug}.png` : "/og/default.png");

export const dynamicParams = false;

const MODULES = HUB_CATEGORIES.filter((m) => MODULE_SLUGS[m.title]).map((m) => ({ ...m, slug: MODULE_SLUGS[m.title] }));
// Build-time guard: the small index used by browser code must match the service pages.
for (const sp of SERVICE_PAGES) if (SERVICE_PAGE_SLUGS[sp.listed] !== sp.slug) throw new Error(`data/servicePageIndex.js is out of date for "${sp.listed}"`);

// Registrations where the category's typical time applies to the service itself.
const TIME_SLUGS = new Set(["gst-registration", "private-limited-company-registration", "llp-registration", "msme-udyam-registration", "import-export-code", "fssai-license", "professional-tax"]);
const MODULE_BY_SLUG = Object.fromEntries(MODULES.map((m) => [m.slug, m]));
const MODULE_BY_TITLE = Object.fromEntries(MODULES.map((m) => [m.title, m]));

export function generateStaticParams() {
  return [...MODULES.map((m) => ({ slug: m.slug })), ...SERVICE_PAGES.map((s) => ({ slug: s.slug }))];
}

// Rows of the priced service behind this page: label, fee and total, read from data/pricing.js.
function servicePlans(info) {
  if (!info) return null;
  const p = PRICE_LIST.find((x) => x.name === info.name);
  if (!p) return null;
  const quoted = (c) => /^(quoted|custom)/i.test(c || "");
  return {
    final: !!p.final,
    per: p.per || "",
    rows: p.rows.map((r) => ({ label: planLabel(r[0]).replace(/,?\s*from$/i, ""), fee: quoted(r[1]) ? "Quoted" : r[1], total: p.final || r[2] === "Final price" || quoted(r[2]) ? "" : (String(r[2]).match(/₹\s?[\d,]+/) || [""])[0] })),
  };
}

function build(slug) {
  const mod = MODULE_BY_SLUG[slug];
  if (mod) {
    return {
      kind: "module",
      path: `/services/${slug}`,
      name: mod.title,
      metaTitle: `${mod.title} Services | Income N Filing`,
      metaDescription: `${mod.description} Income N Filing handles ${mod.title.toLowerCase()} for businesses and individuals across India.`,
      intro: `${mod.description} Income N Filing handles this end to end, from collecting your documents to filing and follow-up.`,
      services: mod.services.map((n) => serviceLink(n)),
      docs: mod.docs,
      deliverables: mod.deliverables,
      turnaround: mod.turnaround,
      ...(MODULE_EXTRAS[slug] || {}),
    };
  }
  const svc = SERVICE_BY_SLUG[slug];
  if (!svc) return null;
  const parent = MODULE_BY_TITLE[svc.module];
  const related = SERVICE_PAGES.filter((s) => s.module === svc.module && s.slug !== svc.slug).map((s) => ({ name: s.name, href: `/services/${s.slug}` }));
  return {
    kind: "service",
    path: `/services/${slug}`,
    name: svc.name,
    h1: svc.h1,
    sections: svc.sections,
    metaTitle: svc.metaTitle,
    metaDescription: svc.metaDescription,
    metaPrice: !!svc.metaPrice,
    intro: svc.intro,
    whoNeeds: svc.whoNeeds,
    included: svc.included,
    faqs: svc.faqs.map((f) => ({ q: f.q, a: f.a })),
    parent: { name: parent.title, href: `/services/${parent.slug}` },
    pricing: PRICING[slug] || null,
    priceFrom: PRICING[slug] ? null : priceForSlug(slug),
    // Every plan of this service, so the price is on the page people land on (20 Dec 2026).
    plans: PRICING[slug] ? null : servicePlans(priceForSlug(slug)),
    // The name of the PDF in public/downloads, or null. The link is a real download,
    // so this must stay in step with the files there and with data/checklists.js.
    checklist: { "gst-registration": "gst-registration-documents", "private-limited-company-registration": "company-llp-registration-documents", "llp-registration": "company-llp-registration-documents" }[slug] || null,
    typicalTime: TIME_SLUGS.has(slug) && /day/i.test(parent.turnaround || "") ? parent.turnaround : null,
    // Blog posts for this service, plus any tool or price page named on the
    // service entry itself. Those hand-picked links are how /tools/tds-rate-chart
    // and /pricing/dsc get reached from pages that already rank.
    guides: [
      ...POSTS.filter((b) => b.service === slug).map((b) => ({ name: b.title, href: `/blog/${b.slug}` })),
      ...(svc.guides || []),
    ],
    related: [{ name: `All ${parent.title} services`, href: `/services/${parent.slug}` }, ...related],
    sources: officialSourcesFor(slug),
    cases: CASES.filter((c) => c.services.includes(slug)),
    updated: svc.updated || null,
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = build(slug);
  if (!d) return {};
  // metaPrice: the "From" figure is read from the price list, so the snippet can
  // never show a price different from the one on the page.
  const desc = clip(d.metaPrice && d.priceFrom && d.priceFrom.from ? `${d.metaDescription} ${d.priceFrom.from}.` : d.metaDescription);
  return {
    title: { absolute: d.metaTitle },
    description: desc,
    alternates: { canonical: d.path },
    openGraph: { url: d.path, title: d.metaTitle, description: desc, images: [{ url: ogFor(slug), width: 1200, height: 630, alt: d.name }] },
    twitter: { card: "summary_large_image", images: [ogFor(slug)] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const d = build(slug);
  if (!d) notFound();

  const crumbs = [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Services", url: `${SITE_URL}/services` },
    ...(d.parent ? [{ name: d.parent.name, url: `${SITE_URL}${d.parent.href}` }] : []),
    { name: d.name, url: `${SITE_URL}${d.path}` },
  ];
  const graph = [
    {
      "@type": "Service",
      "@id": `${SITE_URL}${d.path}#service`,
      name: d.name,
      description: d.metaDescription,
      url: `${SITE_URL}${d.path}`,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "India" },
      // Same floor the page shows ("From Rs X + GST"): minPrice, never price.
      ...(d.priceFrom && d.priceFrom.min && {
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}${d.priceFrom.href.split("#")[0]}`,
          priceCurrency: "INR",
          priceSpecification: { "@type": "PriceSpecification", minPrice: d.priceFrom.min, priceCurrency: "INR", valueAddedTaxIncluded: d.priceFrom.final },
        },
      }),
      ...(d.kind === "module" && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: d.name,
          itemListElement: d.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
        },
      }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
    },
  ];
  if (d.faqs && d.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": graph }) }} />
      <ServicePageView data={d} />
    </>
  );
}
