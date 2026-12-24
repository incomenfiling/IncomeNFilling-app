// Posts a lead to /api/leads with a Cloudflare Turnstile token (invisible; a challenge
// only appears for suspicious visitors). The key lives in lib/turnstile.js, which the
// API route reads too, so the browser and the server can never disagree about whether
// Turnstile is on. Read that file before switching it on.
export { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { whatsappWith } from "@/data/content";

let scriptPromise;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

async function getToken() {
  if (!TURNSTILE_SITE_KEY || typeof window === "undefined") return "";
  try {
    await loadTurnstile();
  } catch {
    return "";
  }
  return new Promise((resolve) => {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000";
    document.body.appendChild(box);
    const done = (t) => {
      try { window.turnstile.remove(id); } catch {}
      box.remove();
      resolve(t || "");
    };
    const id = window.turnstile.render(box, {
      sitekey: TURNSTILE_SITE_KEY,
      execution: "execute",
      appearance: "interaction-only",
      callback: done,
      "error-callback": () => done(""),
      "timeout-callback": () => done(""),
    });
    window.turnstile.execute(id);
    setTimeout(() => done(""), 20000);
  });
}

export const POLICY_VERSION = "2026-12-25";

// Google click ids are longer than 60 characters. A cut id cannot be matched back to
// the ad click, so these keep their full length (the API route does the same).
const CLICK_IDS = ["gclid", "gbraid", "wbraid"];

function pageMeta() {
  if (typeof window === "undefined") return {};
  let utm = {};
  try {
    const saved = sessionStorage.getItem("inf_utm");
    if (saved) utm = JSON.parse(saved);
    const q = new URLSearchParams(window.location.search);
    const found = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid", "src"].forEach((k) => { if (q.get(k)) found[k] = q.get(k).slice(0, CLICK_IDS.includes(k) ? 200 : 60); });
    if (Object.keys(found).length) { utm = found; sessionStorage.setItem("inf_utm", JSON.stringify(found)); }
  } catch {}
  return { pageUrl: window.location.pathname, referrer: (document.referrer || "").slice(0, 120), utm, ua: (navigator.userAgent || "").slice(0, 100) };
}

// Second way through. If the enquiry cannot be saved (the server gave up after its
// retries, or the request never reached it), the form offers the same details as a
// ready-written WhatsApp message, so the person does not have to type them again
// and the enquiry is not lost. Cleared on every new attempt.
let failedLead = null;
export function failedLeadWhatsApp() {
  return failedLead;
}
function whatsappFor(p) {
  const need = String(p.property || "").trim();
  const notes = String(p.notes || "").trim();
  const lines = [
    "Hello, I filled the form on incomenfiling.com but it did not go through.",
    p.name ? "Name: " + String(p.name).trim() : "",
    p.phone ? "Phone: " + String(p.phone).trim() : "",
    p.email ? "Email: " + String(p.email).trim() : "",
    need ? "I need: " + need : "",
    notes && notes !== need ? notes : "",
  ].filter(Boolean).join("\n").slice(0, 700);
  return whatsappWith(lines);
}

export async function postLead(payload) {
  failedLead = null;
  const token = await getToken();
  const eventId = "lead_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  window.__infLeadId = eventId;
  let adsConsent = false;
  try { adsConsent = localStorage.getItem("inf_consent") === "all"; } catch {}
  const cookie = (n) => { const m = document.cookie.match(new RegExp("(?:^|; )" + n + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; };
  let res;
  try {
    res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, ...pageMeta(), eventId, adsConsent, fbp: cookie("_fbp"), fbc: cookie("_fbc"), policyVersion: POLICY_VERSION, turnstileToken: token, elapsed: Math.round(performance.now()) }),
    });
  } catch {
    // Offline, or the request was cut off. The browser's own text ("Failed to fetch")
    // tells a customer nothing.
    failedLead = whatsappFor(payload);
    throw new Error("We could not send your request.");
  }
  // 5xx only: a 400 is a typing mistake the person can fix in the form.
  if (res.status >= 500) failedLead = whatsappFor(payload);
  return res;
}
