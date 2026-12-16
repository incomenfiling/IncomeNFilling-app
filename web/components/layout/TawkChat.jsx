"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";

// Tawk live chat (owner, 16 Dec 2026): desktop and tablet only (768px and up).
// Phones keep the bottom Call / WhatsApp / Book bar, because WhatsApp opens the
// app directly there, while on a computer it asks for a QR scan.
// - Loads only after the visitor allows analytics and chat in the cookie banner,
//   and only after the page has finished loading, so it never slows the first view.
// - Until Tawk has loaded (no consent, slow network, Tawk down) the WhatsApp corner
//   button stays, so a desktop visitor always has a way to reach us. Once Tawk is
//   ready, html.tawk-on hides the WhatsApp corner button (globals.css): one chat
//   button per corner.
// - Every team member answers from their own Tawk login; nothing here names agents.
const SRC = "https://embed.tawk.to/670fe2bd2480f5b4f58e7744/1iab0rdcg";
const SKIP = new Set(["/services/apply"]);

export function TawkChat() {
  const consent = useConsent();
  const path = usePathname() || "";
  const skip = SKIP.has(path.replace(/\/$/, "") || "/");

  useEffect(() => {
    if (consent !== "all" || skip) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (document.getElementById("tawk-script")) return;

    const load = () => {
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
    };

    if (document.readyState === "complete") {
      const id = "requestIdleCallback" in window ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2000);
      return () => ("cancelIdleCallback" in window ? window.cancelIdleCallback(id) : clearTimeout(id));
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, [consent, skip]);

  return null;
}
