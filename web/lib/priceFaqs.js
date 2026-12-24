import { planLabel } from "@/lib/plans";

// Short, answer-first questions for the price pages, built ONLY from PRICE_LIST, so
// the answer can never drift from the price shown on the same page. People search
// "<service> fees", "<service> charges", "<service> cost"; these answer that in the
// first sentence, for readers, Google and AI answer engines alike.
//
// Government fees: only facts checked against official or several agreeing sources
// go here. Anything not in this map gets the general "separate, at actual cost" line.
const GOV_FEE = {
  "GST Registration": "There is no government fee for GST registration. You pay only our fee.",
  "GST LUT Filing": "There is no government fee for filing an LUT (Form GST RFD-11). You pay only our fee.",
  "Udyam (MSME) Registration": "There is no government fee for Udyam registration. You pay only our fee.",
};

// One definition question per service, where people search for the meaning of a term
// used on that page. Checked 25 Dec 2026: the West Bengal Act of 1979 calls it a
// "certificate of enrolment"; PTEC is the usual short name.
const TERM_FAQ = {
  "Professional Tax Registration (PTRC / PTEC)": {
    q: "What is the full form of PTEC and PTRC?",
    a: "PTEC stands for Professional Tax Enrolment Certificate, and PTRC stands for Professional Tax Registration Certificate. In West Bengal, PTEC is for a company, firm or professional paying the tax in its own name. PTRC is for an employer who deducts the tax from staff salaries. A company with employees needs both.",
  },
};

const rupees = (v) => { const m = /^\s*₹\s*([\d,]+)/.exec(String(v || "")); return m ? Number(m[1].replace(/,/g, "")) : null; };
const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

const clean = (raw) => planLabel(raw).replace(/^[A-Z0-9]\s*·\s*/, "").replace(/\s*·\s*/g, ", ").replace(/,?\s*from\s*$/i, "").trim();

// The FIRST priced row is the main plan (the price lists are written that way);
// the cheapest row can be an add-on such as a reprint, so it is not the answer
// to "how much does it cost".
export function costAnswer(s) {
  const priced = (s.rows || []).map((r) => ({ fee: rupees(r[1]), total: rupees(r[2]), label: clean(r[0]) })).filter((r) => r.fee !== null);
  if (!priced.length) return null;
  // A final-price service (DSC) lists the dearer assisted plan first; quote its lowest price.
  const m = s.final ? priced.reduce((a, b) => (b.fee < a.fee ? b : a)) : priced[0];
  const unit = s.final ? "total price" : "+ 18% GST";
  let a = s.final
    ? `${s.name}: ${m.label} is ${inr(m.fee)}, total price with nothing added on top.`
    : `${s.name}: ${m.label} is ${inr(m.fee)} + 18% GST${m.total ? ` (${inr(m.total)} in total)` : ""}.`;
  if (s.fromPrice && !s.final) a += " This is a starting price: the final fee is confirmed after a consultation, in writing, before work starts.";
  if (priced.length > 1) {
    const fees = priced.map((r) => r.fee);
    const lo = Math.min(...fees), hi = Math.max(...fees);
    if (lo !== hi) a += ` The ${priced.length} plans on this page run from ${inr(lo)} to ${inr(hi)}, ${unit}, depending on the work involved.`;
  }
  return a;
}

export function priceFaqs(s, group) {
  const out = [];
  if (TERM_FAQ[s.name]) out.push(TERM_FAQ[s.name]);
  const cost = costAnswer(s);
  if (cost) out.push({ q: `How much does ${s.name} cost?`, a: cost });
  out.push(s.final
    ? { q: "Is GST extra on this price?", a: group === "DSC"
      ? "No. The price shown is the total you pay for the certificate, token and our fee. Courier outside Kolkata is charged at actual cost."
      : "No. The price shown is the total you pay. Nothing is added on top." }
    : { q: "Is GST extra on this price?", a: "Yes. Our fee is shown before 18% GST, and each plan also shows the total including GST. The fee is fixed in writing before work starts." });
  out.push({ q: "Is there a government fee as well?", a: GOV_FEE[s.name] || "Where a filing carries a government fee, it is separate from our fee and charged at actual cost. We tell you the amount before we file." });
  out.push({ q: `How do I start ${s.name} with Income N Filing?`, a: "Choose a plan on this page, book a 20-minute call, or message us on WhatsApp. One person prepares your file and a second person checks it before it is filed." });
  return out;
}

// For a group page: one cost question per priced service, capped so the block stays short.
export function groupFaqs(items, max = 8) {
  return items.map((s) => { const a = costAnswer(s); return a ? { q: `What is the price of ${s.name}?`, a } : null; }).filter(Boolean).slice(0, max);
}

export const faqLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
