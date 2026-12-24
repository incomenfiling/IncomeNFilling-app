import { CityLanding } from "@/components/landing/CityLanding";
import { PRICING } from "@/data/pricing";

const path = "/gst-registration-kolkata";
const title = "GST Registration in Kolkata | From ₹999 + GST | Income N Filing";
const description = "GST registration in Kolkata for proprietors, firms, LLPs and companies. Fee fixed in writing, documents checked first, ARN tracked. Office at New Ballygunge Palace, Kolkata.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  // Sales page for ads and links. The long guide under /services ranks in search, so this page stays out of the index.
  robots: { index: false, follow: true },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: path, title: "GST registration in Kolkata", description },
};

const reg = PRICING["gst-registration"];
// The ad promises "from ₹999 + GST", so the plans come from the price list and the headings repeat the ad.
const groupNames = ["For proprietors and individuals", "For partnership firms, LLPs and companies"];
const planGroups = reg.groups.map((g, i) => ({ ...g, title: groupNames[i] }));

const faqs = [
  ["Who needs GST registration?", "Businesses whose turnover crosses the threshold for their state and type of supply, and those who must register whatever the turnover, such as inter-state suppliers of goods in many cases and e-commerce sellers. Tell us what you sell and where, and we confirm whether you need it."],
  ["What documents are needed?", "PAN and Aadhaar of the proprietor, partners or directors, a photograph, proof of the business address (rent agreement and the owner's electricity bill, or ownership proof) and bank account proof. Firms, LLPs and companies also need their deed or incorporation papers. We confirm the exact list for your case."],
  ["What is Rule 14A simplified registration?", "A simplified route on the GST portal for eligible small applicants. Eligibility depends on your output tax liability and your case, so we check it against the current rules before choosing the route."],
  ["How long does it take?", "It depends on the department's verification, which we do not control. Once your documents are complete we file the application, track the ARN and tell you the status at each step."],
  ["What happens if the department raises a query?", "We read it, tell you what it asks and prepare the reply for your approval. A routine registration query reply is part of the plans listed under Fees."],
  ["What is Rule 10A bank updation?", "After registration is granted, the bank account details must be added on the GST portal within the time the rule allows. Without it the GSTIN can be cancelled. It is included in our Launchpad Complete plans."],
  ["Do I need to visit your Kolkata office?", "No. Most work is done by phone, WhatsApp and shared folders. You are welcome to visit our office at New Ballygunge Palace, Kolkata, Monday to Saturday, 10:00 to 19:00 IST."],
];

export default function Page() {
  return (
    <CityLanding
      path={path}
      name="GST Registration in Kolkata"
      description={description}
      eyebrow="GST registration · Kolkata"
      h1={"GST registration in Kolkata, from ₹999\u00a0+\u00a0GST"}
      lead="₹999 + GST is for proprietors. Firms, LLPs and companies start at ₹1,499 + GST. One person prepares your application, another checks it, and we track it until the department decides. We are a private consultancy, not a government office."
      problems={[
        { q: "Documents unclear?", a: "We check them before we apply." },
        { q: "Department query?", a: "We read it and prepare the reply." },
        { q: "GSTIN at risk?", a: "Bank updation is in Launchpad Complete." },
        { q: "Where is my ARN?", a: "We track it and tell you." },
      ]}
      tilesTitle="Who we register for GST"
      tiles={[
        ["Proprietors and individuals", "Shops, traders, freelancers and service providers."],
        ["Partnership firms and LLPs", "With the deed or LLP agreement and partner details."],
        ["Private limited companies", "With incorporation papers and director details."],
        ["Online sellers", "Marketplace and e-commerce sellers who need GST to sell."],
      ]}
      steps={[
        "Book a call or send your details. We confirm the route, documents and fee in writing.",
        "You share documents on WhatsApp or a shared folder.",
        "One person prepares the application. A second person checks it.",
        "We file, track the ARN, answer any query and send you the certificate.",
      ]}
      planGroups={planGroups}
      planNotes={reg.footnotes}
      feesTitle="GST registration fees"
      documents={{ title: "Documents needed for GST registration", items: reg.need, note: "We confirm the exact list for your case before you send anything." }}
      stepsTitle="How your GST registration works"
      faqTitle="Common questions about GST registration"
      govtFeeNote="the government itself charges no fee for GST registration."
      disclosure="Income N Filing is a private consultancy and is not linked to the government. You can also apply yourself, at no fee, on the official GST portal, gst.gov.in. Our fee is for checking your documents, preparing and filing the application, and following it up."
      faqs={faqs}
      formTitle="Get your GST registration quote"
      source="gst-registration-kolkata"
      pricingHref="/pricing/gst"
      pricingLabel="See all GST prices"
      serviceOptions={["GST registration, proprietor", "GST registration, firm or LLP", "GST registration, company", "Online seller GST", "GST notice or query", "Not sure"]}
    />
  );
}
