"use client";
import { useState } from "react";

const P = { fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.6, color: "var(--ink-700, var(--navy-900))", margin: "0 0 18px" };

// The visitor must press the button: mail scanners open links on their own, and a
// link that unsubscribed by itself would remove people who never asked.
export function UnsubscribeBox({ token }) {
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [message, setMessage] = useState("");

  if (!token) {
    return <p style={P}>Please use the unsubscribe link at the bottom of any email from us. Or write to <a href="mailto:support@incomenfiling.com" style={{ color: "var(--navy-800)", textDecoration: "underline" }}>support@incomenfiling.com</a> and we will remove you.</p>;
  }
  if (state === "done") {
    return <p role="status" style={P}>Done. You will not get these emails from us again.</p>;
  }
  async function go() {
    setState("sending");
    try {
      const res = await fetch("/api/unsubscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      const j = await res.json().catch(() => ({}));
      if (res.ok) setState("done");
      else { setState("error"); setMessage(j.error || "We could not do that just now."); }
    } catch {
      setState("error");
      setMessage("We could not do that just now. Please check your connection and try again.");
    }
  }
  return (
    <>
      <p style={P}>Press the button and we will stop sending you tax and GST updates by email.</p>
      <button type="button" onClick={go} disabled={state === "sending"} style={{ minHeight: 44, padding: "0 20px", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15, color: "var(--white)", background: "var(--navy-900)", border: "none", borderRadius: "var(--radius-md)", cursor: "pointer" }}>
        {state === "sending" ? "Removing you…" : "Unsubscribe"}
      </button>
      {state === "error" && <p role="alert" style={{ ...P, marginTop: 14, fontWeight: 600 }}>{message}</p>}
    </>
  );
}
