"use client";
import { useEffect, useRef, useState } from "react";
import { useBP } from "@/lib/useBP";
import { PinIcon } from "@/components/shared/icons";
import { OFFICES, METROS, MAPS_URL } from "@/data/content";
import { MAP_GEOMETRY as G } from "@/data/mapGeometry";

function arc(a, b) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const nx = -dy, ny = dx, len = Math.hypot(nx, ny) || 1;
  const k = 0.22;
  return "M" + a[0] + " " + a[1] + " Q" + (mx + (nx / len) * len * k) + " " + (my + (ny / len) * len * k) + " " + b[0] + " " + b[1];
}

// The outlines are projected once at build time into a fixed reference box
// (scripts/make-map-geometry.mjs writes data/mapGeometry.js). At runtime we
// only scale and translate that box, so no projection library is sent to the
// browser. Re-run that script if OFFICES, METROS or the projection change.
const SVG_BODY =
  '<path d="' + G.others + '" fill="rgba(15,42,66,0.04)" stroke="rgba(15,42,66,0.1)" stroke-width="0.5" vector-effect="non-scaling-stroke"/>' +
  '<path d="' + G.india + '" fill="rgba(239,168,46,0.16)" stroke="var(--gold-500)" stroke-width="1.4" vector-effect="non-scaling-stroke"/>';

const GEO_OFFICES = new Map(G.offices.map((o) => [o.city, o]));
const GEO_METROS = new Map(G.metros.map((m) => [m.city, m]));

function fitBox(w, h) {
  const pad = G.ref.pad;
  const iw = Math.max(w - pad * 2, 1), ih = Math.max(h - pad * 2, 1);
  const s = Math.min(iw / G.bbox.w, ih / G.bbox.h);
  return {
    s,
    tx: pad + (iw - G.bbox.w * s) / 2 - G.bbox.x * s,
    ty: pad + (ih - G.bbox.h * s) / 2 - G.bbox.y * s,
  };
}

function place(list, lookup, s, tx, ty) {
  return list.map((p) => {
    const g = lookup.get(p.city);
    // A city with no precomputed point still shows in the list beside the map.
    return g ? { ...p, x: g.x * s + tx, y: g.y * s + ty, onMap: true } : { ...p, x: 0, y: 0, onMap: false };
  });
}

export function OfficeMap({ contactChannels } = {}) {
  const wrap = useRef(null);
  const mapRef = useRef(null);
  const [geo, setGeo] = useState(null);
  const [sel, setSel] = useState(0);
  const [hoverMetro, setHoverMetro] = useState(null);
  const bp = useBP();

  useEffect(() => {
    const compute = () => {
      const w = wrap.current ? wrap.current.clientWidth : 620;
      const h = wrap.current && wrap.current.clientHeight ? wrap.current.clientHeight : 468;
      const { s, tx, ty } = fitBox(w, h);
      if (mapRef.current) {
        mapRef.current.innerHTML =
          '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" style="display:block">' +
          '<g transform="translate(' + tx + "," + ty + ") scale(" + s + ')">' + SVG_BODY + "</g></svg>";
      }
      const offices = place(OFFICES, GEO_OFFICES, s, tx, ty);
      const metros = place(METROS, GEO_METROS, s, tx, ty).filter((m) => m.onMap);
      // Two city labels sitting side by side ran into each other (Bengaluru and
      // Chennai, Mumbai and Pune). Lift the right-hand one above its dot.
      metros.forEach((m, i) => {
        m.above = metros.some((n, j) => j < i && Math.abs(n.x - m.x) < 78 && Math.abs(n.y - m.y) < 24);
      });
      const src = offices.find((o) => o.onMap);
      const arcs = src ? metros.map((m) => arc([src.x, src.y], [m.x, m.y])) : [];
      setGeo({ offices, metros, arcs });
    };
    compute();
    let raf = null;
    const onResize = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [bp.ltDesktop]);

  const offices = geo ? geo.offices : [];

  return (
    <div className="map-grid">
      <div
        className="map-canvas"
        role="group" aria-label="Map of India showing our Kolkata head office and cities we serve. Office details are listed beside the map."
        ref={wrap}
        style={{
          position: "relative", boxSizing: "border-box", borderRadius: "var(--radius-xl)", overflow: "hidden",
          background: "var(--white)", border: "1px solid var(--ink-100)",
          backgroundImage: "radial-gradient(var(--navy-050) 1.2px,transparent 1.2px)", backgroundSize: "24px 24px", boxShadow: "var(--shadow-md)",
        }}
      >
        <div ref={mapRef} aria-hidden="true" style={{ position: "absolute", inset: 0 }} />
        {geo && (
          <svg aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2 }} width="100%" height="100%">
            {geo.arcs.map((d, i) => (
              <g key={i}>
                <path d={d} fill="none" stroke="var(--navy-300)" strokeWidth="1" strokeDasharray="3 6" opacity="0.5" />
                <circle r="2.6" fill="var(--gold-500)">
                  <animateMotion dur={3.5 + i * 0.4 + "s"} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            ))}
            {offices.length === 2 && (
              <line x1={offices[0].x} y1={offices[0].y} x2={offices[1].x} y2={offices[1].y} stroke="var(--gold-500)" strokeWidth="1.4" strokeDasharray="4 5" opacity="0.8" />
            )}
          </svg>
        )}
        {geo &&
          geo.metros.map((m, i) => (
            <div key={m.city} aria-hidden="true" onMouseEnter={() => setHoverMetro(i)} onMouseLeave={() => setHoverMetro(null)} style={{ position: "absolute", left: m.x, top: m.y, transform: "translate(-50%,-50%)", zIndex: 3 }}>
              <span style={{ display: "block", width: 6, height: 6, borderRadius: "50%", background: "var(--navy-400)", cursor: "default" }} />
              {!bp.ltDesktop && (
                <span style={{ position: "absolute", left: "50%", top: m.above ? -20 : 11, transform: "translateX(-50%)", fontFamily: "var(--font-body)", fontSize: 13, color: hoverMetro === i ? "var(--navy-900)" : "var(--ink-300)", whiteSpace: "nowrap", transition: "color .2s" }}>
                  {m.city}
                </span>
              )}
            </div>
          ))}
        {offices.map((o, i) => (!o.onMap ? null : (
          <div key={o.city} aria-hidden="true" onClick={() => setSel(i)} style={{ position: "absolute", left: o.x, top: o.y, transform: "translate(-50%,-50%)", zIndex: sel === i ? 6 : 5, cursor: "pointer" }}>
            <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 18, height: 18, borderRadius: "50%", border: "2px solid var(--gold-500)", animation: "pulse-ring 2s infinite" }} />
            {sel === i && (
              <span
                style={{
                  position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 58, height: 58, borderRadius: "50%",
                  background: "conic-gradient(from 0deg,transparent,rgba(239,168,46,.5))", animation: "spin-slow 3s linear infinite",
                  WebkitMaskImage: "radial-gradient(circle,black 60%,transparent 61%)", maskImage: "radial-gradient(circle,black 60%,transparent 61%)",
                }}
              />
            )}
            <span
              style={{
                position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
                width: sel === i ? 22 : 16, height: sel === i ? 22 : 16, borderRadius: "50%", background: "var(--gold-500)",
                border: "2px solid var(--white)", boxShadow: "var(--shadow-md)", transition: "all .2s", fontSize: 13, fontWeight: 700, color: "var(--navy-950)",
              }}
            >
              {sel === i ? "★" : ""}
            </span>
            <span
              style={{
                position: "absolute", left: "50%",
                top: offices.some((q, j) => j !== i && Math.abs(q.x - o.x) < 95 && Math.abs(q.y - o.y) < 55 && q.y > o.y) ? (sel === i ? -30 : -24) : (sel === i ? 26 : 20),
                transform: "translateX(-50%)", fontFamily: "var(--font-display)",
                fontWeight: "var(--weight-semibold)", fontSize: 13, color: "var(--navy-900)", whiteSpace: "nowrap", background: "var(--white)",
                padding: "2px 8px", borderRadius: "var(--radius-pill)", boxShadow: "var(--shadow-sm)",
              }}
            >
              {o.city}
            </span>
          </div>
        )))}
        <div style={{ position: "absolute", left: 16, top: 16, zIndex: 7, display: "inline-flex", alignItems: "center", gap: 7, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "6px 13px", boxShadow: "var(--shadow-sm)" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
          <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-800)", letterSpacing: ".04em" }}>Serving clients across India</span>
        </div>
      </div>
      <div style={{ height: "auto", boxSizing: "border-box", borderRadius: "var(--radius-xl)", background: "var(--white)", border: "1px solid var(--ink-100)", display: "flex", flexDirection: "column", boxShadow: "var(--shadow-md)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", padding: "20px 22px 18px", background: "var(--navy-900)", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -30, right: -20, width: 120, height: 120, borderRadius: "50%", border: "18px solid rgba(255,255,255,.07)" }} />
          <span style={{ position: "absolute", right: 20, bottom: 16, opacity: 0.25 }}>
            <PinIcon size={22} color="var(--gold-400)" />
          </span>
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.14)", borderRadius: "var(--radius-pill)", padding: "3px 10px", fontFamily: "var(--font-body)", fontSize: 14, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--white)", fontWeight: "var(--weight-semibold)" }}>
              Mon–Sat · 10:00–19:00 IST
            </span>
          </div>
          <div style={{ position: "relative", fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--white)", lineHeight: 1.1 }}>Visit or reach us</div>
          <div style={{ position: "relative", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", marginTop: 3 }}>All three offices · clients across India</div>
        </div>
        <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
          {offices.map((o, i) => (
            <div
              key={o.city}
              style={{
                position: "relative", overflow: "hidden", borderRadius: "var(--radius-lg)",
                border: "1.5px solid " + (sel === i ? "var(--gold-500)" : "var(--ink-100)"), background: sel === i ? "var(--navy-050)" : "var(--white)",
                boxShadow: sel === i ? "var(--shadow-sm)" : "none", padding: "13px 15px", transition: "all .25s var(--ease-standard)", flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <span style={{ position: "relative", width: 34, height: 34, flexShrink: 0, borderRadius: "50%", background: sel === i ? "var(--gold-500)" : "var(--navy-050)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .25s" }}>
                  <PinIcon size={16} color={sel === i ? "var(--navy-950)" : "var(--navy-500)"} />
                  {sel === i && <span style={{ position: "absolute", inset: -4, borderRadius: "50%", border: "2px solid var(--gold-400)", animation: "pulse-ring 2s infinite" }} />}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-base)", color: "var(--navy-900)" }}>{o.city}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)" }}>{o.region}{o.head ? " · Head office" : ""}</div>
                </div>
                <button
                  type="button"
                  aria-pressed={sel === i}
                  onClick={() => setSel(i)}
                  className="map-showbtn"
                  style={{ flexShrink: 0, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", color: sel === i ? "var(--gold-700)" : "var(--navy-700)", background: "none", border: "none", padding: "0 4px", minHeight: 44, cursor: "pointer", textDecoration: "underline" }}
                >
                  {sel === i ? "Shown on map" : "Show on map"}
                </button>
              </div>
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-500)", lineHeight: 1.5, margin: "12px 0 10px" }}>{o.addr}</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {o.phone && (
                    <a href={`tel:${String(o.phone).replace(/[^+0-9]/g, "")}`} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 13, color: "var(--navy-800)", background: "var(--paper-alt)", padding: "0 14px", minHeight: 44, borderRadius: "var(--radius-pill)", textDecoration: "none" }}>
                      <span aria-hidden="true">☎</span>
                      Call {o.city}
                    </a>
                  )}
                  <a href={o.maps || MAPS_URL} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 13, color: "var(--white)", background: "var(--navy-900)", padding: "0 14px", minHeight: 44, borderRadius: "var(--radius-pill)", textDecoration: "none" }}>
                    Directions →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        {contactChannels ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--ink-100)" }}>
            {contactChannels.map((c, ci) => (
              <a
                key={c.key}
                href={c.href}
                target={c.key === "wa" ? "_blank" : undefined}
                rel="noreferrer"
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--navy-050)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--white)")}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, padding: "15px 6px", textDecoration: "none", borderLeft: ci ? "1px solid var(--ink-100)" : "none", background: "var(--white)", transition: "background .15s" }}
              >
                <span style={{ width: 36, height: 36, borderRadius: 11, background: c.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.icon}</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--navy-800)", fontWeight: 600 }}>{c.footLabel || c.label}</span>
              </a>
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--ink-100)" }}>
            {[["2017", "Established"], ["New Ballygunge Palace", "Head office"], ["Pan-India", "Clients"]].map((s, si) => (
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
