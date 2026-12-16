// Second, independent copy of an enquiry, used ONLY when the main lead sheet has failed
// three times. It goes to a separate Apps Script ("INF Website Lead BACKUP receiver")
// owned by a different Google account (incomenfiling@gmail.com) from the main receiver,
// so one script, sheet or account failing does not take both down. That script appends
// a row to "INF Website Lead BACKUP (failed enquiries)" and emails sales@ with the lead.
// The key below only stops random posts filling the backup sheet; it guards nothing else.
// This runs on the server only (app/api/leads/route.js); never import it in browser code.
const BACKUP_URL = "https://script.google.com/macros/s/AKfycbwgLPPpbXMdEp_xtWAHnFsg803EjFM_ugIjT1oC5xwSb-Zynxjn0-uIuaSAuDBX7jOCrQ/exec";
const BACKUP_KEY = "infbk-7k2q9x";

export async function sendLeadToBackup({ name, phone, email, property, notes, source }) {
  if (!BACKUP_URL) return false;
  try {
    const res = await fetch(BACKUP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        k: BACKUP_KEY,
        name,
        phone: phone || "",
        email: email || "",
        service: property || "",
        message: notes || "",
        source: source || "website",
      }),
    });
    const data = await res.json().catch(() => null);
    return !!(data && data.ok === true);
  } catch {
    return false;
  }
}
