// Headline starting price per home category, read from the published price list.
import { PRICE_LIST } from "@/data/pricing";

const HEADLINE = {
  GST: ["GST registration", "GST Registration"],
  ITR: ["ITR filing", "ITR-1 Salaried"],
  // INC omitted on purpose: company registration is quoted, not published (owner, 7 Dec 2026).
  ROC: ["LLP annual compliance", "LLP ROC Annual Compliance"],
  ACC: ["Monthly accounts", "Accounting and Cash-Flow Desk"],
  DOC: ["Digital signature", "Digital Signature Certificate (DSC)"],
};

export function categoryFrom(icon) {
  const h = HEADLINE[icon];
  const p = h && PRICE_LIST.find((x) => x.name === h[1]);
  if (!p) return null;
  const nums = p.rows.map((r) => Number(String(r[1]).replace(/[^0-9]/g, ""))).filter((n) => n > 0);
  if (!nums.length) return null;
  const n = h[2] ? nums[0] : Math.min(...nums);
  return `${h[0]} from ₹${n.toLocaleString("en-IN")}${p.final ? "" : " + GST"}`;
}
