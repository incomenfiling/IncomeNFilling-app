"use client";
import { failedLeadWhatsApp } from "@/lib/postLead";

// The one error line every lead form shows. When the enquiry could not be saved at
// all, it adds a button that opens WhatsApp with the same details already written,
// so a failed form never costs the enquiry. A typing mistake (wrong phone number)
// shows the message alone.
export function LeadError({ message, style }) {
  if (!message) return null;
  const wa = failedLeadWhatsApp();
  return (
    <div role="alert" style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--status-negative)", ...style }}>
      {message}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 44, marginTop: 8, padding: "0 18px", borderRadius: 999, background: "var(--navy-900)", color: "var(--white)", fontWeight: 700, textDecoration: "none" }}>
          Send these details on WhatsApp
        </a>
      )}
    </div>
  );
}
