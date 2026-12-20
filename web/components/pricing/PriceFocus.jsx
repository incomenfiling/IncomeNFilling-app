"use client";
import { useEffect, useState } from "react";

// When the page is opened for one service (/pricing/gst#gst-refund), show only that service's card,
// with a bar to show all prices again. Works for links from other pages and for the chips on this page.
export function PriceFocus({ ids, total, label }) {
  const [id, setId] = useState(null);
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      setId(ids[h] ? h : null);
      if (ids[h]) window.scrollTo({ top: 0 });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [ids]);
  if (!id) return null;
  const showAll = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setId(null);
  };
  return (
    <>
      <style>{`.price-svc:not([id="${id}"]),.price-chips{display:none}.price-boxed .price-svc[id="${id}"]{display:block!important}`}</style>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", background: "var(--gold-050)", border: "1px solid var(--gold-200)", borderRadius: "var(--radius-lg)", padding: "12px 16px", marginBottom: 20, fontFamily: "var(--font-body)" }}>
        <span style={{ fontSize: 14, color: "var(--navy-900)" }}>Showing prices for <strong>{ids[id]}</strong> only.</span>
        <button onClick={showAll} style={{ minHeight: 44, padding: "0 18px", borderRadius: 999, border: "1px solid var(--navy-800)", background: "var(--white)", color: "var(--navy-900)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Show all {total} {label} prices</button>
      </div>
    </>
  );
}
