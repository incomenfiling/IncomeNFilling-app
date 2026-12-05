"use client";
import { useState } from "react";
import { MAPS_URL, OFFICES } from "@/data/content";

// The Google Maps iframe pulls in the Maps JavaScript API: 327 KB across four files,
// measured on /contact (Lighthouse mobile, 4 Dec 2026, 993 KB page, 1,550 ms blocked).
// loading="lazy" did not help because the map sits near the top of a short page.
// So nothing loads until the visitor asks for the map. The address and the direct
// Google Maps link are there without it, which is what most visitors actually want.
export function GoogleMapEmbed({ height = 320 }) {
  const [show, setShow] = useState(false);
  const head = OFFICES && OFFICES[0];
  const wrap = { borderRadius: "var(--radius-xl)", overflow: "hidden", border: "1px solid var(--ink-100)", background: "var(--white)" };
  const link = { display: "block", padding: "10px 14px", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--link)", background: "var(--white)" };

  if (show) {
    return (
      <div style={wrap}>
        <iframe
          title="Income N Filing office on Google Maps"
          src="https://maps.google.com/maps?cid=14165944841428699660&output=embed"
          width="100%"
          height={height}
          style={{ border: 0, display: "block" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={link}>Open Income N Filing in Google Maps</a>
      </div>
    );
  }

  return (
    <div style={wrap}>
      <div style={{ padding: "18px 16px", display: "flex", flexDirection: "column", gap: 10, minHeight: 150, justifyContent: "center" }}>
        {head && (
          <div style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.6, color: "var(--ink-500)" }}>
            <strong style={{ color: "var(--navy-900)" }}>{head.city}</strong><br />
            {head.addr}
          </div>
        )}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setShow(true)}
            style={{ background: "var(--navy-900)", color: "var(--white)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 18px", borderRadius: 999, border: "none", cursor: "pointer" }}
          >
            Show map
          </button>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--ink-100)", color: "var(--navy-900)", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, minHeight: 44, display: "inline-flex", alignItems: "center", padding: "0 18px", borderRadius: 999, textDecoration: "none" }}>
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
