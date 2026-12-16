"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";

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

function loadTawk() {
  if (document.getElementById("tawk-script")) return;
  if (!window.matchMedia("(min-width: 768px)").matches) return;
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();
  window.Tawk_API.onLoad = () => document.documentElement.classList.add("tawk-on");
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
