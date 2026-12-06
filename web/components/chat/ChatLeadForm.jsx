"use client";
import { useState } from "react";
import { postLead } from "@/lib/postLead";
import { track } from "@/lib/track";
import { ConsentNote } from "@/components/ui/ConsentNote";

// Small name + phone card shown under Ira's answers. Posts to /api/leads (Google Sheet + email).
export function ChatLeadForm({ topic }) {
  const [state, setState] = useState("idle"); // idle | busy | done | err
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("busy");
    setErr("");
    try {
      const res = await postLead({ name: fd.get("name"), phone: fd.get("phone"), property: topic || "Ira chat", notes: "Lead from Ira chat", website: fd.get("website"), source: "ira_chat" });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Could not send");
      }
      track("generate_lead", { source: "ira_chat" });
      setState("done");
    } catch (x) {
      setErr(x.message || "Could not send");
      setState("err");
    }
  };
  const box = { marginTop: 4, maxWidth: "92%", marginLeft: 39, background: "var(--white)", border: "1px solid var(--gold-200)", borderRadius: 14, padding: 14, fontFamily: "var(--font-body)" };
  const input = { width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 10, border: "1px solid var(--ink-100)", fontSize: 14, marginTop: 8, fontFamily: "inherit" };
  if (state === "done") return <div style={{ ...box, fontSize: 14, color: "var(--navy-900)" }}>Thank you! ✅ Our advisor will call you in working hours (Mon–Sat, 10 AM – 7 PM).</div>;
  return (
    <form onSubmit={submit} style={box}>
      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy-900)" }}>Want a call back? Leave your details 📞</div>
      <input name="name" required id="cl-name" aria-label="Your name" placeholder="Your name" autoComplete="name" style={input} />
      <input name="phone" required type="tel" inputMode="tel" id="cl-phone" aria-label="Phone number" placeholder="Phone number" autoComplete="tel" style={input} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, opacity: 0 }} />
      <button type="submit" disabled={state === "busy"} style={{ marginTop: 10, padding: "10px 18px", borderRadius: 999, border: "none", background: "var(--gold-500)", color: "var(--navy-950)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>{state === "busy" ? "Sending…" : "Request a call back"}</button>
      {state === "err" && <div role="alert" style={{ marginTop: 8, fontSize: 13, color: "var(--status-negative)" }}>{err} Or try WhatsApp instead.</div>}
      <ConsentNote style={{ textAlign: "left" }} />
    </form>
  );
}
