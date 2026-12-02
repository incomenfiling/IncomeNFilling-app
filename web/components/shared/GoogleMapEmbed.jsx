import { MAPS_URL } from "@/data/content";

// Google Maps embed of the verified Google Business Profile listing (cid from GBP).
// Lazy-loaded iframe so it does not slow the first paint.
export function GoogleMapEmbed({ height = 320 }) {
  return (
    <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", border: "1px solid var(--ink-100)" }}>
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
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "10px 14px", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--link)", background: "var(--white)" }}>Open Income N Filing in Google Maps</a>
    </div>
  );
}
