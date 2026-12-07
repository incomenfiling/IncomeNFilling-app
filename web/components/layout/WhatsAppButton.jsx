"use client";
import { WhatsAppIcon } from "@/components/shared/icons";
import { WHATSAPP_URL } from "@/data/content";

// Floating WhatsApp shortcut used on every page except Home.
export function WhatsAppButton({ bottom }) {
  return (
    <a
      href={WHATSAPP_URL}
      aria-label="Chat with Income N Filing on WhatsApp (opens in a new tab)"
      target="_blank"
      rel="noreferrer"
      className="wa-fab"
      style={{
        position: "fixed", bottom: bottom ?? 26, right: 26,
        width: 56, height: 56, borderRadius: "50%",
        // NO inline `display` here. globals.css hides .wa-fab below 639px and shows the
        // mobile action bar instead, but an inline display beats a stylesheet rule, so
        // the bubble stayed on phones and sat on top of the reviews link, the Quick
        // Answers pill and the open menu's Book-a-call button. Reported 7 Dec 2026.
        background: "var(--whatsapp-green)", alignItems: "center", justifyContent: "center",
        boxShadow: "var(--shadow-lg)", zIndex: 80, textDecoration: "none",
      }}
    >
      <span aria-hidden="true" className="fab-pulse" style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid var(--whatsapp-green)", animation: "pulse-ring 2s infinite" }} />
      <WhatsAppIcon aria-hidden="true" size={28} color="var(--white)" />
    </a>
  );
}
