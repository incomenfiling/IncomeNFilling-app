// Ira answers from what the site already publishes: service-page FAQs, the home FAQ, the ITR FAQ,
// the price list and the document lists. No AI and no live backend. When nothing published matches,
// Ira says so and hands over to an advisor instead of guessing.
import { FAQ } from "@/data/faq";
import { ITR_FAQ } from "@/data/itrPage";
import { SERVICE_PAGES } from "@/data/servicePages";
import { PRICE_LIST } from "@/data/pricing";
import { HUB_CATEGORIES } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { serviceLink } from "@/data/serviceLinks";
import { ADDRESS_LINE } from "@/data/content";
import { POSTS } from "@/data/posts";

const STOP = new Set("a an the is are was were be been am do does did i me my we our you your it its of in on at to for from with by and or but if so as that this these those what which who whom when where why how can could should would will shall may might have has had need needs want wants get got please tell about there any some much many kya hai ka ki ke ko se mera meri hum main".split(" "));
const ALIAS = { gstin: "gst", gstr: "gst", "pvt": "private", ltd: "limited", company: "company", firm: "firm", itr: "itr", returns: "return", udyam: "msme", fees: "price", fee: "price", charges: "price", charge: "price", cost: "price", costs: "price", rate: "price", rates: "price", prices: "price", pricing: "price", documents: "document", docs: "document", papers: "document", notices: "notice", penalties: "penalty", refunds: "refund", days: "time", long: "time", timeline: "time" };

function tokens(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => ALIAS[w] || (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
}

// ---- Corpus of published answers ----
const DOCS = [];
const add = (q, a, title, href) => DOCS.push({ q, a, title, href, qt: new Set(tokens(q)), tt: new Set(tokens(title)), at: new Set(tokens(a)) });
for (const f of FAQ) add(f.question, f.answer, "Common questions", "/#faq");
for (const f of ITR_FAQ) add(f.q || f.question, f.a || f.answer, "ITR filing", "/services/itr-filing");
for (const s of SERVICE_PAGES) for (const f of s.faqs || []) add(f.q, f.a, s.name, `/services/${s.slug}`);
for (const p of POSTS) for (const b of p.body) for (const f of b.faq || []) add(f.q, f.a, p.title, `/blog/${p.slug}`);
const norm = (t) => tokens(t).join(" ");
const EXACT = Object.fromEntries(DOCS.map((d) => [norm(d.q), d]));

const DF = {};
for (const d of DOCS) for (const t of new Set([...d.qt, ...d.tt])) DF[t] = (DF[t] || 0) + 1;
const idf = (t) => Math.log(1 + DOCS.length / (1 + (DF[t] || 0)));

function search(text) {
  const qs = [...new Set(tokens(text))];
  if (!qs.length) return null;
  if (EXACT[norm(text)]) return EXACT[norm(text)];
  let best = null;
  for (const d of DOCS) {
    let score = 0;
    let hits = 0;
    for (const t of qs) {
      const w = idf(t);
      if (d.qt.has(t)) { score += 2 * w; hits++; }
      else if (d.tt.has(t)) { score += 1.5 * w; hits++; }
      else if (d.at.has(t)) score += 0.4 * w;
    }
    score = score / Math.sqrt(4 + d.qt.size);
    if (hits && (!best || score > best.score)) best = { d, score, hits, cover: hits / qs.length };
  }
  return best && best.cover >= 0.5 && best.score >= 1.1 ? best.d : null;
}

// ---- Prices ----
const PRICE_ITEMS = PRICE_LIST.map((p) => ({ p, tt: new Set(tokens(p.name)) }));
const DIRECTORY = HUB_CATEGORIES.flatMap((c) => c.services.map((n) => ({ info: serviceLink(n), tt: new Set(tokens(n)) })));
const GENERIC = new Set(["return", "filing", "registration", "service", "compliance", "annual", "tax", "new", "online"]);
const overlap = (set, qs) => (qs.some((t) => set.has(t) && !GENERIC.has(t)) ? qs.reduce((n, t) => n + (set.has(t) ? idf(t) || 1 : 0), 0) : 0);

function priceReply(text) {
  const qs = [...new Set(tokens(text))].filter((t) => t !== "price");
  let best = null;
  for (const it of DIRECTORY) {
    if (!it.info.price) continue;
    const s = overlap(it.tt, qs) / Math.sqrt(it.tt.size);
    if (s > 0 && (!best || s > best.s)) best = { s, name: it.info.name, price: it.info.price };
  }
  for (const it of PRICE_ITEMS) {
    const s = overlap(it.tt, qs) / Math.sqrt(it.tt.size);
    if (s > 0 && (!best || s > best.s)) {
      const hit = DIRECTORY.find((d) => d.info.price && d.info.price.name === it.p.name);
      if (hit) best = { s, name: it.p.name, price: hit.info.price, rows: it.p.rows };
    }
  }
  if (best) {
    const p = PRICE_LIST.find((x) => x.name === best.price.name);
    const plans = p.rows.slice(0, 4).map((r) => `• ${r[0].replace(" (recommended)", "")}: ${r[1]}${p.final || /quoted/i.test(r[1]) ? "" : " + 18% GST"}`).join("\n");
    return {
      text: `${p.name} (${p.per}):\n${plans}\n\nThe fee is fixed in writing before we start. Government charges, if any, are separate.`,
      link: { label: "See plans and what is included", href: best.price.href },
      chips: ["What documents do I need?", "Talk to an advisor"],
    };
  }
  const starts = ["GST Registration", "ITR-1 (Salaried)", "Private Limited Company", "LLP Registration", "Monthly Bookkeeping"].map(serviceLink).filter((s) => s.price);
  return {
    text: `Our published starting prices:\n${starts.map((s) => `• ${s.name}: ${s.price.from}`).join("\n")}\n\nFor a service not listed here, the fee is fixed in writing after we see your case. Name a service and I will show its plans.`,
    link: { label: "See the full price list", href: "/pricing" },
    chips: ["GST registration price", "ITR filing price", "Company registration price"],
  };
}

// ---- Documents ----
const CAT_KW = [
  ["GST Compliance", ["gst"]],
  ["Income Tax", ["itr", "income", "tds", "tax"]],
  ["Incorporation & Registrations", ["company", "private", "llp", "opc", "incorporation", "partnership", "firm"]],
  ["Corporate Compliance", ["roc", "annual", "director", "mgt", "aoc"]],
  ["Accounting & Bookkeeping", ["accounting", "bookkeeping", "books", "payroll", "tally"]],
  ["Licenses & Registrations", ["msme", "fssai", "iec", "trade", "licence", "license", "pf", "esi", "shop"]],
  ["Advisory & Notices", ["notice", "scrutiny", "appeal"]],
];
function docsReply(text) {
  const qs = new Set(tokens(text));
  const hit = CAT_KW.find(([, kws]) => kws.some((k) => qs.has(k)));
  if (!hit) return { text: "Documents depend on the service. Which one do you need?", chips: ["Documents for GST registration", "Documents for ITR filing", "Documents for company registration"] };
  const c = HUB_CATEGORIES.find((x) => x.title === hit[0]);
  return {
    text: `For ${c.title.toLowerCase()} we usually need:\n${c.docs.map((d) => `• ${d}`).join("\n")}\n\nTypical time: ${c.turnaround}. The exact list depends on your case.`,
    link: { label: `${c.title}: services and prices`, href: `/services/${MODULE_SLUGS[c.title]}` },
    chips: [`${c.title.split(" ")[0]} price`, "Talk to an advisor"],
  };
}

const TOPIC_CHIPS = ["GST registration", "File my ITR", "Start a company", "I got a tax notice"];
const TOPICS = {
  "gst registration": { slug: "gst-registration", name: "GST Registration" },
  "file my itr": { href: "/services/itr-filing", name: "ITR-1 (Salaried)", label: "ITR filing" },
  "start a company": { slug: "private-limited-company-registration", name: "Private Limited Company" },
  "i got a tax notice": { slug: "income-tax-notice-handling", name: "Income Tax Notice Handling" },
};
function topicReply(t) {
  const href = t.href || `/services/${t.slug}`;
  const info = serviceLink(t.name);
  const qs = DOCS.filter((d) => d.href === href).slice(0, 3).map((d) => d.q);
  return {
    text: `${t.label || t.name}${info.price ? `: ${info.price.from.replace("From", "from")}` : ": the fee is fixed in writing after we see your case"}. Pick a question below, or type your own.`,
    link: { label: `${t.label || t.name}: full guide`, href },
    chips: [...qs, `${t.label || t.name} price`],
  };
}

export function botReply(raw) {
  const s = raw.toLowerCase().trim();
  if (TOPICS[s]) return topicReply(TOPICS[s]);
  if (/^(hi|hey|hello|good (morning|evening|afternoon)|namaste|hii?)\b/.test(s) || s === "") {
    return { text: "Hello. Ask me about GST, income tax, company registration, notices, documents or our prices. I answer from our published guides and price list.", chips: TOPIC_CHIPS };
  }
  if (/\b(human|advisor|agent|person|talk to|call me|call back|whatsapp|expert|baat)\b/.test(s)) {
    return { text: "Sure. An advisor replies on WhatsApp in working hours (Mon–Sat, 10 AM – 7 PM), or you can book a 20-minute call.", wa: true, lead: true, chips: ["Chat on WhatsApp", "Book a call"] };
  }
  if (/\b(address|location|office|where are you|kahan|kaha|map)\b/.test(s)) {
    return { text: `Our office is in Kasba, Kolkata: ${ADDRESS_LINE}. We serve clients across India online.`, link: { label: "Kolkata office and map", href: "/kolkata" } };
  }
  if (/\b(timing|timings|working hours|office hours|open|khula|khule)\b/.test(s)) {
    return { text: "We work Monday to Saturday, 10 AM – 7 PM. Message any time and we reply in working hours." };
  }
  if (s.split(/\s+/).length <= 4 && /\b(thank|thanks|thx|ok|okay|cool|got it|nice|shukriya|dhanyavad)\b/.test(s)) {
    return { text: "You are welcome. Ask another question any time.", chips: TOPIC_CHIPS };
  }
  if (/\b(price|prices|pricing|cost|costs|fees?|charges?|quote|how much|rates?|kitna|kitne|paisa|paise)\b/.test(s) && !/\b(late fees?|penalt|interest|government fees?)/.test(s)) return priceReply(s);
  if (/\b(documents?|docs?|papers?|kagaz|kagzat|checklist)\b/.test(s) && !EXACT[norm(s)]) return docsReply(s);
  const d = search(s);
  if (d) {
    const more = DOCS.filter((x) => x.href === d.href && x !== d).slice(0, 2).map((x) => x.q);
    return { text: d.a, asked: d.q, link: { label: d.href.startsWith("/services/") ? `${d.title}: full guide` : d.href.startsWith("/blog/") ? "Read the full article" : "More common questions", href: d.href }, chips: [...more, "Talk to an advisor"] };
  }
  return {
    text: "I do not have a published answer for that, and I would rather not guess. An advisor can answer it on WhatsApp or a 20-minute call. You can also leave your number below.",
    wa: true, lead: true, chips: ["Chat on WhatsApp", "Book a call"],
  };
}

export function nowTime() {
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes();
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")} ${ap}`;
}

export const TILES = [
  { emoji: "🧾", title: "GST registration", sub: "Who needs it, documents, price", send: "GST registration" },
  { emoji: "💰", title: "ITR filing", sub: "Which form, price, due dates", send: "File my ITR" },
  { emoji: "🏢", title: "Start a company", sub: "Pvt Ltd or LLP, time, price", send: "Start a company" },
  { emoji: "🛡️", title: "I got a tax notice", sub: "What to do first", send: "I got a tax notice" },
];
