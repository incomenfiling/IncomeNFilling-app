import { CityLanding } from "@/components/landing/CityLanding";

const path = "/tax-consultant-kolkata";
const title = "Tax Consultant in Kolkata: ITR, GST, TDS, ROC Filing";
const description = "Tax consultant in Kolkata for income tax, GST, TDS, company and LLP filings. Office at New Ballygunge Palace, Kolkata, fixed fee in writing. Since 2017.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: path, title: "Tax consultant in Kolkata", description },
};

const faqs = [
  ["What should I look for in a tax consultant?", "Ask who prepares the work and who checks it, whether the fee is fixed in writing before the work starts, and whether government charges are quoted separately. Ask what happens if a due date is missed."],
  ["What does a tax consultant do for me?", "We prepare and file your income tax return, GST registration and returns, TDS returns and company or LLP filings, and we reply to notices. We also tell you what is due and when."],
  ["How do you charge?", "The fee is fixed in writing before we start. Government charges are separate. Prices for standard services are on our pricing pages."],
  ["Do I need to visit the office?", "No. Most of the work is done by phone, WhatsApp and shared folders. You can visit the New Ballygunge Palace office if you prefer."],
  ["Who will actually work on my file?", "Work is assigned by department, type of business and location, so the person handling your GST is not the person handling your ROC filings. You deal with a named contact either way."],
  ["Can you take over from my current consultant?", "Yes. We ask for your past returns, login details you are willing to share and any pending notices, then list what is outstanding before we quote."],
];

export default function Page() {
  return (
    <CityLanding
      path={path}
      name="Tax Consultant in Kolkata"
      description={description}
      eyebrow="New Ballygunge Palace, Kolkata · Since 2017"
      h1="Tax consultant in Kolkata"
      lead="Income tax, GST, TDS and company filings from a Kolkata office. Fees fixed in writing. Every file made by one person and checked by another."
      problems={[
        { q: "Unsure what is due?", a: "We list your filings and dates." },
        { q: "Need GST registered?", a: "We prepare and track the application." },
        { q: "Missed a filing?", a: "We check the options and fees." },
        { q: "Want one team?", a: "Tax, GST and ROC under one roof." },
      ]}
      tilesTitle="What we handle"
      tiles={[
        ["Income tax", "Returns for individuals, investors, traders, firms and LLPs, plus notice replies."],
        ["GST", "Registration, monthly or quarterly returns, amendments and notices."],
        ["TDS and bookkeeping", "TDS returns, monthly books and simple profit reports."],
        ["Company and LLP", "Registration and yearly ROC filings."],
      ]}
      steps={[
        "Call, WhatsApp or book a 20-minute call and tell us what you need.",
        "We confirm the scope, documents and fee in writing.",
        "One person prepares the work. A second person checks it.",
        "You approve. We file and send you the acknowledgement.",
      ]}
      priceNote="Salaried income tax returns start from ₹799 + 18% GST. GST and company prices are on their own pages."
      faqs={faqs}
      formTitle="Talk to a tax consultant"
      source="tax-consultant-kolkata"
      serviceOptions={["Income tax return", "GST registration", "GST returns", "TDS", "Company or LLP", "Notice reply", "Not sure"]}
    />
  );
}
