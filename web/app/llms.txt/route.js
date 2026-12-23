import { SERVICE_PAGES } from "@/data/servicePages";
import { POSTS } from "@/data/posts";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { PRICE_LIST } from "@/data/pricing";
import { SERVICE_COUNT, HUB_CATEGORIES } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { OFFICES } from "@/data/content";

import { PRICE_GROUPS } from "@/components/pricing/PriceGroupPage";
import { PRICE_DETAILS } from "@/data/pricingDetails";

import { priceSlug } from "@/lib/slug";
// Each priced service has its own page with inclusions, exclusions and terms.
function servicePriceLines() {
  const out = [];
  for (const [key, g] of Object.entries(PRICE_GROUPS)) {
    for (const s of PRICE_LIST.filter((x) => (x.group || "GST") === g.group)) {
      if (PRICE_DETAILS[s.name]) out.push(`- [${s.display || s.name}: price, inclusions and terms](${SITE}/pricing/${key}/${priceSlug(s.name)})`);
    }
  }
  return out.join("\n");
}

export const dynamic = "force-static";
const SITE = "https://incomenfiling.com";

export function GET() {
  const services = SERVICE_PAGES.map((s) => `- [${s.h1 || s.name}](${SITE}/services/${s.slug}): ${s.metaDescription}`).join("\n");
  const posts = POSTS.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`).join("\n");
  const categories = HUB_CATEGORIES.filter((c) => MODULE_SLUGS[c.title]).map((c) => `- [${c.title}](${SITE}/services/${MODULE_SLUGS[c.title]}): ${c.description}`).join("\n");
  const offices = OFFICES.map((o) => `- ${o.city}${o.head ? " (head office)" : ""}: ${o.addr}, ${o.city}, ${o.region}, India`).join("\n");
  const clean = (l) => l.replace(/\s*\(?recommended\)?/i, "").trim();
  const prices = PRICE_LIST.map((p) => `- ${p.display || p.name} (${p.per}): ` + p.rows.slice(0, 6).map((r) => `${clean(r[0])} ${r[1]}${r[2] === "Final price" ? " (total price)" : ""}`).join("; ")).join("\n");
  const body = `# Income N Filing

> Income N Filing is a tax and compliance firm at New Ballygunge Palace, Kolkata, West Bengal, India, serving individuals and businesses across India. Founded in 2017 by Anish Jhunjhunwala. A team of 50+ people serving 500+ clients; every file is prepared by one person and checked by a second before filing. Services: income tax returns (ITR), including NRI and foreign income, income tax notice replies, GST registration and returns, TDS, accounting in Tally, payroll, company and LLP registration, ROC filing, digital signature certificates (DSC), licences and registrations. Rated ${GOOGLE_REVIEWS.rating} from ${GOOGLE_REVIEWS.count} Google reviews.

## Contact
- Website: ${SITE}
- Phone / WhatsApp: +91 78905 94600
- Email: support@incomenfiling.com
- Hours: Monday to Saturday, 10:00 to 19:00 IST

## Offices
${offices}
- Teams, no public office address: Hyderabad and Mumbai

## Service categories
${categories}

## Services
- [All services](${SITE}/services): full list of ${SERVICE_COUNT} services across GST, income tax, incorporation and compliance
- [ITR Filing](${SITE}/services/itr-filing): income tax return filing for individuals, professionals and businesses
${services}

## Blog
- [All guides](${SITE}/blog): due dates and rule changes explained in plain words
${posts || "- Coming soon"}

## Prices (rupees; fee before 18% GST unless marked total price; government charges are separate and the fee is fixed in writing before work starts)
${prices}
Full tables with what each plan includes: ${SITE}/pricing

## Tools and guides
- [GST late fee calculator](${SITE}/tools/gst-late-fee-calculator)
- [TDS rate chart FY 2026-27](${SITE}/tools/tds-rate-chart)
- [Which DSC do I need](${SITE}/tools/dsc-class-guide)
- [Tax and compliance due dates](${SITE}/tools/due-date-calendar)
- [Document checklists for GST registration, ITR and company registration](${SITE}/tools/document-checklists)
- [GST and tax filing for online sellers](${SITE}/ecommerce-sellers)

## Official sources we rely on
- GST portal: https://www.gst.gov.in
- Income Tax Department: https://incometaxindia.gov.in
- Ministry of Corporate Affairs: https://www.mca.gov.in
- Controller of Certifying Authorities: https://cca.gov.in

## About and policies
- [Prices overview](${SITE}/pricing)
- [Frequently asked questions](${SITE}/faq)
- [Client reviews](${SITE}/reviews)
- [Client cases: GST scrutiny, GST appeal, foreign shares, monthly accounts](${SITE}/case-studies)
- [Who we serve: services by type of client, from salaried individuals to growing companies](${SITE}/who-we-serve)
- [GST service prices](${SITE}/pricing/gst)
- [DSC prices](${SITE}/pricing/dsc)
- [Accounting prices](${SITE}/pricing/accounting)
- [Income tax return prices](${SITE}/pricing/income-tax)
- [Professional tax prices, West Bengal](${SITE}/pricing/professional-tax)
- [Udyam (MSME) registration prices](${SITE}/pricing/udyam)
- [ROC annual compliance prices](${SITE}/pricing/roc)
${servicePriceLines()}
- [Kolkata office and services](${SITE}/kolkata)
- [Tax consultant in Kolkata](${SITE}/tax-consultant-kolkata)
- [Ahmedabad office: services and Gujarat rules](${SITE}/ahmedabad)
- [Bangalore office: services and Karnataka rules](${SITE}/bangalore)
- [Bhagalpur office: services and Bihar rules](${SITE}/bhagalpur)
- [Mumbai team: services and Maharashtra rules](${SITE}/mumbai)
- [Hyderabad team: services and Telangana rules, including the Rs 20 lakh GST limit for goods](${SITE}/hyderabad)
- [GST registration in Tripura: the Rs 10 lakh turnover limit](${SITE}/gst-registration-tripura)
- [GST registration in Telangana: the Rs 20 lakh limit for goods](${SITE}/gst-registration-telangana)
- [Contact](${SITE}/contact)
- [About Income N Filing](${SITE}/about)
- [Partner program for accountants and tax professionals](${SITE}/partners)
- [Careers](${SITE}/careers)
- [Privacy Policy](${SITE}/privacy)
- [Terms and Conditions](${SITE}/terms)
- [Refund and Cancellation Policy](${SITE}/refund-policy)
- [Disclaimer](${SITE}/disclaimer)
- [Cookie Policy](${SITE}/cookies)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
