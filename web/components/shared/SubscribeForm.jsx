"use client";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import { SUBSCRIBE_NOTICE } from "@/lib/subscribeNotice";

// Email signup. `dark` is the footer version (navy background); the default is the
// light card used under blog posts. Posts to /api/subscribe, which stores the address
// in the D1 database. The notice text is stored with the signup as the consent record.
export function SubscribeForm({ source = "footer", dark = false }) {
  const id = useId();
  const startedAt = useRef(0);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, page: window.location.pathname, website: trap, elapsed: startedAt.current ? Date.now() - startedAt.current : 0 }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState("error");
        setMessage(j.error || "We could not add you just now. Please try again in a minute.");
        return;
      }
      setState("done");
      track("newsletter_signup", { source, page_path: window.location.pathname });
    } catch {
      setState("error");
      setMessage("We could not add you just now. Please check your connection and try again.");
    }
  }

  const text = dark ? "var(--navy-300)" : "var(--ink-500)";
  const strong = dark ? "var(--white)" : "var(--navy-900)";
  const link = dark ? "var(--white)" : "var(--navy-800)";

  if (state === "done") {
    return (
      <p role="status" style={{ margin: 0, fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: strong }}>
        You are on the list. We will email you when a tax or GST rule changes.
      </p>
    );
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: dark ? 260 : 460 }}>
      <label htmlFor={id} style={{ display: "block", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, color: strong, marginBottom: 6 }}>
        Your email address
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <input
          id={id}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          placeholder="name@example.com"
          value={email}
          onFocus={() => { if (!startedAt.current) startedAt.current = Date.now(); }}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={`${id}-note`}
          style={{ flex: "1 1 180px", minWidth: 0, minHeight: 44, padding: "0 12px", fontFamily: "var(--font-body)", fontSize: 16, color: "var(--navy-900)", background: "var(--white)", border: "1px solid var(--ink-300)", borderRadius: "var(--radius-md)" }}
        />
        {/* Hidden from people and screen readers; only bots fill it. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <button
          type="submit"
          disabled={state === "sending"}
          style={{ flex: "0 0 auto", minHeight: 44, padding: "0 18px", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, color: "var(--navy-950)", background: "var(--gold-500)", border: "none", borderRadius: "var(--radius-md)", cursor: state === "sending" ? "wait" : "pointer" }}
        >
          {state === "sending" ? "Adding you…" : "Email me updates"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" style={{ margin: "8px 0 0", fontFamily: "var(--font-body)", fontSize: 14, color: dark ? "var(--gold-400)" : "var(--navy-900)", fontWeight: 600 }}>{message}</p>
      )}
      <p id={`${id}-note`} style={{ margin: "8px 0 0", fontFamily: "var(--font-body)", fontSize: 13, lineHeight: 1.5, color: text }}>
        {SUBSCRIBE_NOTICE} See <Link prefetch={false} href="/privacy#your-data-choices" style={{ color: link, textDecoration: "underline" }}>Your data choices</Link> and our <Link prefetch={false} href="/privacy" style={{ color: link, textDecoration: "underline" }}>Privacy Policy</Link>.
      </p>
    </form>
  );
}
