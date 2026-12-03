"use client";
import { track } from "@/lib/track";

// Google's "preferred sources" deeplink (Search Central). No Google script is loaded, so no extra consent is needed.
export const PREFERRED_SOURCE_URL = "https://www.google.com/preferences/source?q=incomenfiling.com";

export function PreferredSource({ source = "footer", dark = false }) {
  return (
    <a
      href={PREFERRED_SOURCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("preferred_source_click", { source })}
      style={{ display: "inline-block", padding: "12px 0", fontFamily: "var(--font-body)", fontSize: 13, color: dark ? "var(--navy-300)" : "var(--ink-500)", textDecoration: "underline" }}
    >
      See more from Income N Filing in Google results
    </a>
  );
}
