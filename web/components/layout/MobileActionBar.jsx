"use client";
import { WhatsAppIcon } from "@/components/shared/icons";
import { WHATSAPP_URL, BOOKING_URL, PHONE_HREF } from "@/data/content";

// Sticky Call / WhatsApp / Book bar, phones only.
// NO inline display here: an inline style beats .mab{display:none}, which is what made
// this bar show on tablets and desktops too. globals.css owns the display at each width.
// Click tracking is handled by the delegated listener in Analytics.
export function MobileActionBar() {
  const item = { flex: 1, minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, textDecoration: "none", color: "var(--white)" };
  return (
    <nav aria-label="Quick contact" className="mab" style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 85, background: "var(--navy-900)", borderTop: "1px solid var(--navy-700)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href={PHONE_HREF} style={item}>Call</a>
      <button type="button" onClick={() => { const b = document.querySelector(".chat-fab"); if (b) b.click(); else window.open(WHATSAPP_URL, "_blank", "noopener"); }} style={{ ...item, background: "var(--navy-700)", border: 0, borderLeft: "1px solid var(--navy-500)", cursor: "pointer" }}>Chat</button>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ ...item, background: "var(--brand-whatsapp)" }}>
        <WhatsAppIcon size={18} color="var(--white)" /> WhatsApp
      </a>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...item, background: "var(--gold-500)", color: "var(--navy-900)" }}>Book a call</a>
    </nav>
  );
}
