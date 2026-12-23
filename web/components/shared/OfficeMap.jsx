"use client";
import { PinIcon, CallIcon } from "@/components/shared/icons";
import { OFFICES, METROS, MAPS_URL } from "@/data/content";

// Ahmedabad is in both lists: it is an office AND a metro. Listing it under
// "we also work with clients in" put the same city on screen twice and read as
// if we had no office there.
const OFFICE_CITIES = new Set(OFFICES.map((o) => o.city));
// Bengaluru and Hyderabad have staffed branch teams (owner, 6 Dec 2026), so they are
// named as branches, not as "clients in". Their addresses stay off the site until
// Google approves those profiles. Keep this in step with /about and lib/site.js.
// Mumbai added 21 Dec 2026: the owner confirmed a team works there. No address published.
const BRANCH_TEAMS = ["Bengaluru", "Hyderabad", "Mumbai"];
const CLIENT_CITIES = METROS.filter((m) => !OFFICE_CITIES.has(m.city) && !BRANCH_TEAMS.includes(m.city));

// 7 Dec 2026: the India outline was removed, owner's decision.
//
// It was projected from world-atlas/countries-110m.json, which is Natural Earth
// data. Natural Earth draws India at the de-facto line of control rather than
// India's official boundary, so the shape we were publishing was not the correct
// map of India - not something a compliance firm should have on its own site.
// Redrawing the boundary by hand would be worse than leaving it, so the outline
// is gone rather than patched. If an official Survey of India outline is ever
// supplied, it can come back; until then do NOT reintroduce a world-atlas,
// Natural Earth or any other third-party India polygon.
//
// It also cost a great deal of room for what it said: the block ran 810px on
// desktop with ~270px of dead space under the map, and 1,295px on a phone for
// three addresses, because OfficeMapLazy reserved that height to avoid CLS.
// The offices are a three-up card grid now and the reach claim is carried by
// the city row, which states clients, not offices.

const CARD = {
  position: "relative", borderRadius: "var(--radius-lg)", border: "1px solid var(--ink-100)",
  background: "var(--white)", padding: "15px 16px", display: "flex", flexDirection: "column", gap: 10,
};
const BTN = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-body)",
  fontWeight: "var(--weight-semibold)", fontSize: 13, padding: "0 14px", minHeight: 44,
  borderRadius: "var(--radius-pill)", textDecoration: "none",
};

export function OfficeMap({ contactChannels }) {
  // On /contact this block follows the H1 directly, so its heading is an h2; on the home page it sits under a section h2.
  const Head = contactChannels ? "h2" : "h3";
  return (
    <div className="map-grid">
      <div style={{ boxSizing: "border-box", borderRadius: "var(--radius-xl)", background: "var(--white)", border: "1px solid var(--ink-100)", display: "flex", flexDirection: "column", boxShadow: "var(--shadow-md)", position: "relative", overflow: "hidden" }}>

        <div style={{ position: "relative", padding: "20px 22px 18px", background: "var(--navy-900)", overflow: "hidden" }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.14)", borderRadius: "var(--radius-pill)", padding: "3px 10px", fontFamily: "var(--font-body)", fontSize: 14, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--white)", fontWeight: "var(--weight-semibold)" }}>
              Mon–Sat · 10:00–19:00 IST
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,.1)", borderRadius: "var(--radius-pill)", padding: "3px 11px" }}>
              <span aria-hidden="true" className="fab-pulse" style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--status-positive)" }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--white)", letterSpacing: ".04em" }}>Serving clients across India</span>
            </span>
          </div>
          <Head style={{ position: "relative", margin: 0, fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--white)", lineHeight: 1.1 }}>Visit or reach us</Head>
          <p style={{ position: "relative", margin: "3px 0 0", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)" }}>Offices in Kolkata, Bengaluru, Ahmedabad and Bhagalpur · branch teams in Hyderabad and Mumbai</p>
        </div>

        <div className={contactChannels ? "off-cards" : "off-cards off-compact"}>
          {OFFICES.map((o) => (
            <div key={o.city} style={CARD}>
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <span aria-hidden="true" style={{ width: 34, height: 34, flexShrink: 0, borderRadius: "50%", background: o.head ? "var(--gold-500)" : "var(--navy-050)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PinIcon size={16} color={o.head ? "var(--navy-950)" : "var(--navy-500)"} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-base)", color: "var(--navy-900)" }}>{o.city}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>{o.region}{o.head ? " · Head office" : ""}</div>
                </div>
              </div>
              <div className="off-addr" style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)", lineHeight: 1.5 }}>{o.addr}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: "auto" }}>
                {o.phone && (
                  <a href={`tel:${String(o.phone).replace(/[^+0-9]/g, "")}`} aria-label={`Call ${o.city} office`} className="off-call" style={{ ...BTN, color: "var(--navy-800)", background: "var(--paper-alt)" }}>
                    <span aria-hidden="true" style={{ display: "inline-flex" }}><CallIcon size={14} /></span>Call
                  </a>
                )}
                <a href={o.maps || MAPS_URL} target="_blank" rel="noreferrer" style={{ ...BTN, color: "var(--white)", background: "var(--navy-900)" }} aria-label={`Directions to ${o.city} office`}>Directions →</a>
                {o.page && <a href={o.page} className="off-page" style={{ ...BTN, gridColumn: "1 / -1", color: "var(--navy-800)", background: "var(--paper-alt)", border: "1px solid var(--ink-100)" }}>{o.city} office page</a>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: "0 18px 18px", display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>We also work with clients in</span>
          {CLIENT_CITIES.map((m) => (
            <span key={m.city} style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, color: "var(--navy-800)", background: "var(--paper-alt)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-pill)", padding: "3px 11px" }}>{m.city}</span>
          ))}
        </div>

        {contactChannels ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--ink-100)" }}>
            {contactChannels.map((c, ci) => (
              <a key={c.key} href={c.href} target="_blank" rel="noreferrer" style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 7, padding: "14px 8px", borderLeft: ci ? "1px solid var(--ink-100)" : "none" }}>
                <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: 11, background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.icon}</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--navy-800)", fontWeight: 600, textAlign: "center" }}>{c.footLabel || c.label}</span>
              </a>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--ink-100)" }}>
            {[["2017", "Established"], ["Kolkata", "Head office"], ["Pan-India", "Clients"]].map((s, si) => (
              <div key={s[1]} style={{ textAlign: "center", padding: "14px 10px", borderLeft: si ? "1px solid var(--ink-100)" : "none", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 4 }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: s[0].length > 14 ? "var(--text-lg)" : "var(--text-xl)", lineHeight: 1.2, textWrap: "balance", color: "var(--navy-900)" }}>{s[0]}</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--ink-500)" }}>{s[1]}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
