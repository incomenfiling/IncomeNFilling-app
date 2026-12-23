"use client";
import { useState } from "react";
import { EmailIcon } from "@/components/shared/icons";

// A mailto link alone strands a large share of visitors. Clicking one hands off to whatever
// the operating system has registered as the mail handler, which on Windows is usually
// Outlook, frequently unconfigured, so the visitor gets a setup wizard and assumes our site
// is broken. Anyone who reads mail in a browser, which is most small-business owners in
// India, gets nothing useful at all. That is their machine's configuration rather than our
// bug, but it still loses the contact, so the address is shown in full and can be copied in
// one click. The mailto is kept for people whose mail client does work.
export function CopyEmail({ email, linkStyle, buttonStyle }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      // Clipboard access can be refused on an insecure origin or by a permission policy.
      // Nothing to recover: the address is visible on screen and the mailto link still works.
    }
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <a href={`mailto:${email}`} style={{ ...linkStyle, display: "inline-flex", alignItems: "center", gap: 6, minHeight: 24 }}><span aria-hidden="true" style={{ display: "inline-flex" }}><EmailIcon size={14} /></span>{email}</a>
      <button
        type="button"
        onClick={copy}
        aria-live="polite"
        aria-label={done ? `${email} copied` : `Copy the address ${email}`}
        style={{ font: "inherit", fontSize: 12, lineHeight: 1, cursor: "pointer", minHeight: 28, padding: "6px 10px", borderRadius: 999, ...buttonStyle }}
      >
        {done ? "Copied" : "Copy"}
      </button>
    </span>
  );
}
