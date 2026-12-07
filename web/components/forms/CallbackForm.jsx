"use client";
import { useId, useState } from "react";
import { postLead } from "@/lib/postLead";
import { track } from "@/lib/track";
import { ConsentNote } from "@/components/ui/ConsentNote";

// Two-field call-back form (name, phone) for service pages and the phone home page. Posts to /api/leads.
const lbl = { fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, color: "var(--ink-700)" };
// width 100%, NOT flex. The label and the field sit in a COLUMN flex wrapper, so a
// row-style `flex: 1 1 150px` here was read on the vertical axis: every field grew to
// about 150px tall. Reported from a phone, 7 Dec 2026.
const input = { width: "100%", minWidth: 0, boxSizing: "border-box", fontFamily: "var(--font-body)", fontSize: 15, padding: "12px 14px", minHeight: 46, borderRadius: "var(--radius-md)", border: "1px solid var(--ink-100)", background: "var(--white)", color: "var(--navy-900)" };

export function CallbackForm({ service, source = "callback", title = "Want a call back?" }) {
  // This form renders more than once on a page, so the label ids must be unique.
  const formId = useId();
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (state === "sending") return;
    const fd = new FormData(e.currentTarget);
    const get = (k) => String(fd.get(k) || "").trim();
    setState("sending");
    setErr("");
    try {
      const res = await postLead({ name: get("name"), phone: get("phone"), property: service || "Call back", notes: "Call-back request" + (service ? " for " + service : ""), source, website: get("company_url_2") });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Could not send");
      }
      track("generate_lead", { source });
      setState("done");
    } catch (x) {
      setErr(x.message || "Could not send. Please WhatsApp us.");
      setState("idle");
    }
  }
  const box = { margin: "20px 0 0", padding: "16px 18px", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", fontFamily: "var(--font-body)", textAlign: "left" };
  if (state === "done") return <div role="status" aria-live="polite" style={{ ...box, color: "var(--navy-900)" }}><strong>Thank you.</strong> We will call you in working hours (Monday to Saturday, 10:00 to 19:00 IST).</div>;
  return (
    <form onSubmit={submit} style={box} aria-label={title}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "var(--text-lg)", color: "var(--navy-900)", marginBottom: 10 }}>{title}</div>
      {/* Visible labels, not placeholders. A placeholder disappears the moment the
          person types, so they lose track of which box is which - and the rest of the
          site (home, /contact) already uses visible labels with ids. */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
        <span style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 1 160px", minWidth: 0 }}>
          <label htmlFor={`${formId}-name`} style={lbl}>Your name</label>
          <input id={`${formId}-name`} name="name" required placeholder="Your name" autoComplete="name" style={input} />
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 1 160px", minWidth: 0 }}>
          <label htmlFor={`${formId}-phone`} style={lbl}>Phone or landline</label>
          <input id={`${formId}-phone`} name="phone" required type="tel" inputMode="tel" placeholder="Phone or landline" autoComplete="tel" style={input} />
        </span>
        <input name="company_url_2" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, opacity: 0 }} />
        <button type="submit" disabled={state === "sending"} style={{ flex: "0 0 auto", minHeight: 46, padding: "0 22px", borderRadius: 999, border: "none", background: "var(--gold-500)", color: "var(--navy-950)", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>{state === "sending" ? "Sending…" : "Call me back"}</button>
      </div>
      {err && <div role="alert" style={{ marginTop: 8, fontSize: 14, color: "var(--status-negative)" }}>{err}</div>}
      <ConsentNote style={{ textAlign: "left", marginTop: 8 }} />
    </form>
  );
}
