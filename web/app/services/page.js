"use client";
import { useEffect, useState } from "react";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { useBP } from "@/lib/useBP";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServicePicker } from "@/components/services/ServicePicker";
import { SearchIcon } from "@/components/shared/icons";
import { HUB_CATEGORIES, GROUPS, GROUP_ACCENT, GROUP_ID } from "@/data/categories";
import { saveSelection, loadSelection, clearSelection } from "@/lib/selectionStorage";

export default function ServicesPage() {
  const router = useRouter();
  const bp = useBP();
  const [q, setQ] = useState("");
  const [grp, setGrp] = useState("All");
  const [sort, setSort] = useState("recommended");
  const [focus, setFocus] = useState(false);
  const [picker, setPicker] = useState(null);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    const o = {};
    loadSelection().forEach((s) => {
      o[s] = true;
    });
    const id = requestAnimationFrame(() => setSelected(o));
    return () => cancelAnimationFrame(id);
  }, []);

  // The header menu links here as /services#<division id>: open with that division's
  // filter already on, and follow the hash if it changes while the page is open.
  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.slice(1);
      const g = GROUPS.find((x) => GROUP_ID[x] === id);
      if (g) setGrp(g);
    };
    const raf = requestAnimationFrame(apply);
    window.addEventListener("hashchange", apply);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", apply);
    };
  }, []);

  let filtered = HUB_CATEGORIES.filter(
    (c) =>
      (grp === "All" || c.group === grp) &&
      (c.title.toLowerCase().includes(q.toLowerCase()) ||
        c.description.toLowerCase().includes(q.toLowerCase()) ||
        c.group.toLowerCase().includes(q.toLowerCase()) ||
        c.services.some((s) => s.toLowerCase().includes(q.toLowerCase())))
  );
  if (sort === "most") filtered = [...filtered].sort((a, b) => b.count - a.count);
  if (sort === "az") filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  const total = HUB_CATEGORIES.reduce((n, c) => n + c.count, 0);
  const shown = filtered.reduce((n, c) => n + c.count, 0);
  const chips = ["All", ...GROUPS];
  const suggestions = ["GST", "Income Tax", "Company Registration", "Accounting"];
  const catSelCount = (c) => c.services.filter((s) => selected[s]).length;
  const totalSel = Object.keys(selected).length;

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh", paddingBottom: bp.ltDesktop && totalSel > 0 && picker === null ? 86 : 0 }}>
      <WhatsAppButton bottom={bp.ltDesktop && totalSel > 0 && picker === null ? 92 : undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/services", "Tax, GST and compliance services", "Every service Income N Filing offers, grouped by category, with documents and timelines on each service page."), breadcrumb([["Services", "/services"]])])} />
      <NavBar active="services" />
      <section className="svc-hub-hero" style={{ background: "linear-gradient(150deg,var(--navy-950) 40%,var(--navy-800))", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px)", backgroundSize: "26px 26px", opacity: 0.6 }} />
        <div style={{ position: "absolute", top: -70, right: "6%", width: 280, height: 280, background: "var(--gold-500)", opacity: 0.16, borderRadius: 46, transform: "rotate(18deg)" }} />
        <div style={{ position: "absolute", bottom: -90, left: "-4%", width: 320, height: 320, borderRadius: "50%", border: "2px dashed rgba(255,255,255,.12)", animation: "spin-slow 50s linear infinite" }} />
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: "var(--radius-pill)", background: "rgba(255,255,255,.08)", fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--status-positive)", animation: "pulse-dot 2s infinite" }} />
            Services Directory
          </div>
          <h1 className="svc-hub-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", color: "var(--white)", margin: "0 0 12px", letterSpacing: "var(--tracking-tight)", lineHeight: 1.08 }}>
            Find the right service
            <br />
            in <span style={{ color: "var(--gold-400)" }}>seconds</span>.
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--navy-300)", margin: "0 0 30px", maxWidth: 560, fontSize: "var(--text-lg)" }}>
            All <b style={{ color: "var(--white)" }}>{total} services</b> across <b style={{ color: "var(--white)" }}>{GROUPS.length} divisions</b>, Search, filter, and open any one to see what it covers, the documents and the timeline. Prices live on the pricing pages.
          </p>
          <div style={{ maxWidth: 660, position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "var(--white)", borderRadius: "var(--radius-pill)", padding: "8px 8px 8px 22px", boxShadow: focus ? "0 0 0 4px rgba(239,168,46,.35),var(--shadow-lg)" : "var(--shadow-lg)", transition: "box-shadow .25s" }}>
              <SearchIcon size={22} color="var(--ink-300)" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
                placeholder={`Search ${total} services, e.g. GST refund or company registration`}
                style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "none", fontFamily: "var(--font-body)", fontSize: "var(--text-base)", minHeight: 44, color: "var(--navy-900)" }}
              />
              {q && (
                <button onClick={() => setQ("")} style={{ flexShrink: 0, width: 32, height: 32, borderRadius: "50%", border: "none", background: "var(--paper-alt)", color: "var(--ink-500)", cursor: "pointer", fontSize: 15 }} aria-label="Clear search">×</button>
              )}
              <span style={{ flexShrink: 0, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 700, color: "var(--navy-950)", background: "var(--gold-500)", borderRadius: "var(--radius-pill)", padding: "9px 16px" }}>{shown} found</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--navy-300)" }}>Popular:</span>
              {suggestions.map((s) => (
                <button key={s} onClick={() => setQ(s)} style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-medium)", padding: "5px 13px", borderRadius: "var(--radius-pill)", border: "1px solid rgba(255,255,255,.22)", background: "rgba(255,255,255,.06)", color: "var(--white)", cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="svc-list" style={{ maxWidth: "var(--container-max)", margin: "0 auto", marginTop: -64 }}>
        <div className="svc-filter" style={{ background: "var(--white)", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-md)", border: "1px solid var(--ink-100)", padding: "14px 18px", marginBottom: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", flex: 1, minWidth: 0 }}>
            {chips.map((ch) => {
              const n = HUB_CATEGORIES.filter((c) => ch === "All" || c.group === ch).reduce((sum, c) => sum + c.services.length, 0);
              const on = grp === ch;
              const ac = ch === "All" ? "var(--navy-900)" : GROUP_ACCENT[ch] || "var(--gold-500)";
              return (
                <button
                  key={ch}
                  onClick={() => setGrp(ch)}
                  style={{ display: "inline-flex", alignItems: "center", gap: 7, fontFamily: "var(--font-body)", fontSize: 14, fontWeight: "var(--weight-medium)", padding: "0 14px", minHeight: 44, borderRadius: "var(--radius-pill)", border: "1px solid " + (on ? ac : "var(--ink-100)"), background: on ? ac : "var(--white)", color: on ? (ac === "var(--gold-500)" ? "var(--navy-900)" : "var(--white)") : "var(--navy-800)", cursor: "pointer", transition: "all .2s" }}
                >
                  {ch}
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 13, padding: "1px 6px", borderRadius: "var(--radius-pill)", background: on ? "rgba(255,255,255,.2)" : "var(--paper-alt)", color: on ? "inherit" : "var(--ink-500)" }}>{n}</span>
                </button>
              );
            })}
          </div>
          <div className="svc-sort">
            <span style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--ink-300)" }}>Sort</span>
            <select aria-label="Sort services" value={sort} onChange={(e) => setSort(e.target.value)} style={{ fontFamily: "var(--font-body)", fontSize: 14, padding: "8px 12px", minHeight: 44, borderRadius: "var(--radius-md)", border: "1px solid var(--ink-100)", background: "var(--white)", color: "var(--navy-900)", cursor: "pointer", outline: "none" }}>
              <option value="recommended">Recommended</option>
              <option value="most">Most services</option>
              <option value="az">A – Z</option>
            </select>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--ink-500)" }}>
            Showing <b style={{ color: "var(--navy-900)" }}>{filtered.length}</b> {grp === "All" ? "categories" : grp + " categories"}
            {q && (
              <span>
                {" "}
                for “<b style={{ color: "var(--navy-900)" }}>{q}</b>”
              </span>
            )}{" "}
            · <b style={{ color: "var(--navy-900)" }}>{shown}</b> services
          </span>
          {(grp !== "All" || q) && (
            <button
              onClick={() => {
                setGrp("All");
                setQ("");
              }}
              style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: "var(--weight-semibold)", color: "var(--gold-600)", background: "none", border: "none", cursor: "pointer" }}
            >
              Clear filters ×
            </button>
          )}
        </div>
        {filtered.length > 0 ? (
          <div className="svc-hub-grid">
            {filtered.map((c, i) => (
              <ServiceCard key={c.title} c={c} i={i} selCount={catSelCount(c)} onPick={() => setPicker(HUB_CATEGORIES.indexOf(c))} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "70px 20px", background: "var(--white)", borderRadius: "var(--radius-xl)", border: "1px dashed var(--ink-100)" }}>
            <div style={{ width: 64, height: 64, margin: "0 auto 16px", borderRadius: "50%", background: "var(--paper-alt)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SearchIcon size={28} color="var(--ink-300)" />
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--navy-900)", marginBottom: 6 }}>No services match your search</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--ink-500)", marginBottom: 18 }}>Try a different term or clear the filters.</div>
            <button
              onClick={() => {
                setGrp("All");
                setQ("");
              }}
              style={{ fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 14, padding: "11px 22px", borderRadius: "var(--radius-pill)", border: "none", background: "var(--gold-500)", color: "var(--navy-950)", cursor: "pointer" }}
            >
              Reset search
            </button>
          </div>
        )}
      </section>
      {totalSel > 0 && picker === null && (
        <div
          style={{
            position: "fixed", zIndex: 85, display: "flex", alignItems: "center", background: "var(--navy-950)", color: "var(--white)",
            boxShadow: "0 20px 50px rgba(6,18,36,.4)", fontFamily: "var(--font-body)",
            ...(bp.ltDesktop
              ? { left: 12, right: 12, bottom: "calc(60px + env(safe-area-inset-bottom))", borderRadius: "var(--radius-lg)", justifyContent: "space-between", gap: 10, padding: "11px 11px 11px 18px" }
              : { bottom: 26, left: "50%", transform: "translateX(-50%)", gap: 16, borderRadius: "var(--radius-pill)", padding: "12px 14px 12px 22px" }),
          }}
        >
          <span style={{ fontSize: 14 }}>
            <b style={{ fontFamily: "var(--font-display)", fontSize: 17 }}>{totalSel}</b> service{totalSel > 1 ? "s" : ""} selected
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => {
                saveSelection(selected);
                router.push("/services/apply");
              }}
              style={{ fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 14, padding: bp.ltDesktop ? "10px 16px" : "10px 20px", borderRadius: "var(--radius-pill)", border: "none", background: "var(--gold-500)", color: "var(--navy-950)", cursor: "pointer", whiteSpace: "nowrap" }}
            >
              Request quote →
            </button>
            <button
              onClick={() => {
                setSelected({});
                clearSelection();
              }}
              aria-label="Clear selection" style={{ flexShrink: 0, width: 44, height: 44, borderRadius: "50%", border: "1px solid rgba(255,255,255,.2)", background: "transparent", color: "var(--navy-300)", cursor: "pointer", fontSize: 16, lineHeight: 1 }}
            >
              ×
            </button>
          </div>
        </div>
      )}
      {picker !== null && <ServicePicker startCat={picker} selected={selected} setSelected={setSelected} onClose={() => setPicker(null)} />}
      <Footer />
    </div>
  );
}
