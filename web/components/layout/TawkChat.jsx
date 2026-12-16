"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";
import { postLead } from "@/lib/postLead";

// Tawk live chat (owner, 16 Dec 2026): desktop and tablet only (768px and up).
// Phones keep the bottom Call / WhatsApp / Book bar, because WhatsApp opens the
// app directly there, while on a computer it asks for a QR scan.
// - Loads only after the visitor allows analytics and chat in the cookie banner,
//   and about 2 seconds after the page is up, so it never slows the first view.
// - Until Tawk has loaded (no consent, slow network, Tawk down) the WhatsApp corner
//   button stays, so a desktop visitor always has a way to reach us. Once Tawk is
//   ready, html.tawk-on hides the WhatsApp corner button (globals.css).
// - The first version waited for requestIdleCallback / the load event inside the
//   effect and never fired in production (16 Dec 2026). This version reads the
//   stored choice directly and uses a plain timer, which cannot be missed.
const SRC = "https://embed.tawk.to/670fe2bd2480f5b4f58e7744/1iab0rdcg";
const SKIP = new Set(["/services/apply"]);

function allowed() {
  try {
    return localStorage.getItem("inf_consent") === "all";
  } catch {
    return false;
  }
}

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

function loadTawk() {
  if (document.getElementById("tawk-script")) return;
  if (!window.matchMedia("(min-width: 768px)").matches) return;
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();
  window.Tawk_API.onLoad = () => document.documentElement.classList.add("tawk-on");
  window.Tawk_API.onPrechatSubmit = (data) => chatLead(data, "prechat");
  window.Tawk_API.onOfflineSubmit = (data) => chatLead(data, "offline");
  const s = document.createElement("script");
  s.id = "tawk-script";
  s.async = true;
  s.src = SRC;
  s.charset = "UTF-8";
  s.setAttribute("crossorigin", "*");
  document.body.appendChild(s);
}

export function TawkChat() {
  const consent = useConsent();
  const path = usePathname() || "";
  const skip = SKIP.has(path.replace(/\/$/, "") || "/");

  useEffect(() => {
    if (skip) return;
    if (consent !== "all" && !allowed()) return;
    const id = setTimeout(loadTawk, 2000);
    return () => clearTimeout(id);
  }, [consent, skip]);

  return null;
}
