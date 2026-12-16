"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { postLead } from "@/lib/postLead";
import { WHATSAPP_URL } from "@/data/content";

// Tawk live chat (owner, 16 Dec 2026, second version).
// The first version loaded tawk only after the cookie banner's "Allow", only at
// 768px and up, and only after a 2 s timer. Measured on the live site: visitors who
// pressed "Essential only" or ignored the banner never saw a chat, phones never saw
// it, and those who did see it waited about 4 s. Owner chose this instead:
// - A light "Chat with us" button drawn by the site itself shows at once on every
//   page and every screen size. It costs no network request.
// - tawk.to's script loads only when the visitor clicks it (their click is the
//   request for chat, so the cookie banner no longer decides it), then opens.
// - A visitor who has opened chat before (inf_chat in localStorage) gets tawk
//   loaded quietly on later visits, so their conversation carries on.
// - If tawk has not loaded 8 s after the click, WhatsApp opens instead.
// - Trade-off accepted by the owner: agents see a visitor in the tawk dashboard only
//   after that visitor opens chat, and tawk's automatic greetings do not fire.
const SRC = "https://embed.tawk.to/670fe2bd2480f5b4f58e7744/1iab0rdcg";
const SKIP = new Set(["/services/apply"]);

// Chat leads go into the same pipeline as every website form (owner, 16 Dec 2026):
// /api/leads -> Apps Script -> Website Leads sheet -> INF | Meta Leads - MASTER,
// plus the email to sales@, Payel and Shubham. tawk.to's own webhooks carry no phone
// number, so the details are taken here, from the pre-chat and offline forms.
// tawk.to passes the answers as [{label, answer}] (pre-chat) or as
// {name, email, message, questions:[{label, answer}]} (offline); both are read.
function answers(data) {
  const out = [];
  const add = (label, answer) => {
    if (answer == null || answer === "") return;
    out.push([String(label || "").toLowerCase(), String(answer).trim()]);
  };
  const walk = (d) => {
    if (!d) return;
    if (Array.isArray(d)) {
      d.forEach((q) => q && typeof q === "object" && add(q.label || q.name || q.question, q.answer ?? q.value));
      return;
    }
    if (typeof d === "object") {
      Object.entries(d).forEach(([k, v]) => (k === "questions" ? walk(v) : typeof v !== "object" && add(k, v)));
    }
  };
  walk(data);
  return out;
}

function chatLead(data, kind) {
  const list = answers(data);
  const pick = (re) => (list.find(([l]) => re.test(l)) || [])[1] || "";
  const name = pick(/name/);
  const email = pick(/e-?mail/) || (list.find(([, a]) => /^\S+@\S+\.\S+$/.test(a)) || [])[1] || "";
  const phone = pick(/phone|mobile|whatsapp|number/) || (list.find(([, a]) => /^\+?[\d\s-]{8,}$/.test(a)) || [])[1] || "";
  const service = pick(/service|need|help/);
  const message = pick(/message/);
  if (!name || (!phone && !email)) return;
  const notes = [kind === "offline" ? "Live chat, offline form (nobody was online)" : "Live chat, pre-chat form", message].filter(Boolean).join(": ");
  postLead({ name, phone, email, property: service, notes, source: kind === "offline" ? "live_chat_offline" : "live_chat" }).catch(() => {});
}

const FLAG = "inf_chat";
function seen() {
  try { return localStorage.getItem(FLAG) === "1"; } catch { return false; }
}

// open = true when the visitor clicked; false for the quiet reload on a later visit.
function loadTawk(open) {
  const api = (window.Tawk_API = window.Tawk_API || {});
  if (open) api.__open = true;
  if (document.getElementById("tawk-script")) {
    if (open && api.maximize && document.documentElement.classList.contains("tawk-on")) api.maximize();
    return;
  }
  window.Tawk_LoadStart = new Date();
  // Put tawk's own bubble where our button sits: above the WhatsApp button on
  // computers and tablets, above the Call / WhatsApp / Book bar on phones.
  api.customStyle = { visibility: {
    desktop: { position: "br", xOffset: 20, yOffset: 92 },
    mobile: { position: "br", xOffset: 12, yOffset: 62 },
  } };
  api.onLoad = () => {
    document.documentElement.classList.add("tawk-on");
    if (api.__open && api.maximize) api.maximize();
  };
  api.onPrechatSubmit = (data) => chatLead(data, "prechat");
  api.onOfflineSubmit = (data) => chatLead(data, "offline");
  const s = document.createElement("script");
  s.id = "tawk-script";
  s.async = true;
  s.src = SRC;
  s.charset = "UTF-8";
  s.setAttribute("crossorigin", "*");
  document.body.appendChild(s);
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
    </svg>
  );
}

export function TawkChat() {
  const path = usePathname() || "";
  const skip = SKIP.has(path.replace(/\/$/, "") || "/");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!skip && seen()) loadTawk(false);
  }, [skip]);

  if (skip) return null;

  const open = () => {
    try { localStorage.setItem(FLAG, "1"); } catch {}
    setBusy(true);
    loadTawk(true);
    setTimeout(() => {
      if (!document.documentElement.classList.contains("tawk-on")) {
        setBusy(false);
        window.open(WHATSAPP_URL, "_blank", "noopener");
      }
    }, 8000);
  };

  return (
    <button
      type="button"
      onClick={open}
      aria-label="Chat with us"
      title="Chat with us"
      aria-busy={busy}
      className="chat-fab"
      style={{
        position: "fixed", borderRadius: "50%", border: "2px solid var(--white)", padding: 0, cursor: "pointer",
        background: "var(--navy-900)", color: "var(--white)",
        alignItems: "center", justifyContent: "center",
        boxShadow: "var(--shadow-lg)", zIndex: 80,
      }}
    >
      {busy ? <span aria-hidden="true" className="chat-fab-spin" /> : <ChatIcon />}
    </button>
  );
}
