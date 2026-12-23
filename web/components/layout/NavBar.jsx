"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useBP } from "@/lib/useBP";
import { BOOKING_URL, PHONE_HREF, PHONE_DISPLAY } from "@/data/content";
import { track } from "@/lib/track";
import { SERVICE_MENU } from "@/data/menu";
import { CallIcon } from "@/components/shared/icons";

// No "Home" item: the logo is the home link, and "Who We Serve" needs the room.
const ITEMS = [
  { k: "services", label: "Services", href: "/services" },
  { k: "who", label: "Who We Serve", href: "/who-we-serve" },
  { k: "pricing", label: "Pricing", href: "/pricing" },
  { k: "blog", label: "Blog", href: "/blog" },
  { k: "about", label: "About", href: "/about" },
  { k: "contact", label: "Contact", href: "/contact" },
];

export function NavBar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [bookHover, setBookHover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  // The four-column panel is wider than the gap beside the Services link, so it is
  // centred on the window, not on the link: measure the link and shift the panel.
  const [svcShift, setSvcShift] = useState(0);
  const openSvc = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const w = Math.min(980, window.innerWidth * 0.94);
    setSvcShift(Math.round((window.innerWidth - w) / 2 - r.left));
    setSvcOpen(true);
  };
  const bp = useBP();
  const compact = bp.ltDesktop;
  const [prevCompact, setPrevCompact] = useState(compact);
  if (compact !== prevCompact) {
    setPrevCompact(compact);
    if (!compact) setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="site-nav"
      style={{
        position: "sticky", top: 0, zIndex: 60, alignItems: "center",
        background: scrolled || menuOpen ? "rgba(255,255,255,.92)" : "var(--white)",
        backdropFilter: scrolled ? "saturate(180%) blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(180%) blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.55)" : "1px solid var(--ink-100)",
        boxShadow: scrolled ? "0 10px 34px rgba(11,31,58,.13)" : "none",
        fontFamily: "var(--font-body)", transition: "background .28s ease,box-shadow .28s ease,backdrop-filter .28s ease",
      }}
    >
      <Link
        href="/"
        onClick={() => {
          // Tapping the logo while already on the home page is a no-op for the
          // router, so nothing moves and it reads as a dead control - people tap
          // it again and again. Always take them to the top.
          setMenuOpen(false);
          if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
      >
        <Image className="nav-logo" src="/logo-mark.webp" alt="Income N Filing" width={60} height={60} priority style={{ flexShrink: 0 }} />
        <div>
          <div className="nav-brand" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", color: "var(--navy-900)", lineHeight: 1.2, whiteSpace: "nowrap" }}>
            Income N <span style={{ color: "var(--gold-600)" }}>Filing</span>
          </div>
          <div style={{ fontSize: 13, color: "var(--ink-500)", lineHeight: 1.2 }}>Established 2017</div>
        </div>
      </Link>
      <div className="nav-desktop" style={{ gap: 28, justifyContent: "center" }}>
          {ITEMS.map((it) => {
            const st = {
              fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)",
              color: active === it.k ? "var(--gold-600)" : "var(--navy-800)",
              textDecoration: "none", borderBottom: active === it.k ? "2px solid var(--gold-600)" : "2px solid transparent",
              padding: "12px 2px", lineHeight: 1.2, whiteSpace: "nowrap",
            };
            if (it.k !== "services") return <Link key={it.k} href={it.href} style={st}>{it.label}</Link>;
            return (
              <div key={it.k} style={{ position: "relative" }} onMouseEnter={openSvc} onMouseLeave={() => setSvcOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSvcOpen(false); }}>
                <Link href={it.href} aria-haspopup="true" aria-expanded={svcOpen} onFocus={openSvc} onClick={() => setSvcOpen(false)} style={{ ...st, display: "inline-block" }}>{it.label} <span aria-hidden="true" style={{ fontSize: 13 }}>▾</span></Link>
                {svcOpen && (
                  <div style={{ position: "absolute", top: "100%", left: svcShift, zIndex: 70, width: "min(980px, 94vw)", background: "var(--white)", border: "1px solid var(--ink-100)", borderRadius: "var(--radius-lg)", boxShadow: "0 18px 44px rgba(11,31,58,.16)", padding: "20px 22px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 22 }}>
                    {SERVICE_MENU.map((g) => (
                      <div key={g.id}>
                        <Link prefetch={false} href={`/services#${g.id}`} onClick={() => setSvcOpen(false)} style={{ display: "block", fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--navy-900)", textDecoration: "none", lineHeight: 1.25, paddingBottom: 8, marginBottom: 4, borderBottom: "2px solid var(--gold-500)" }}>{g.title}</Link>
                        {g.subs.map((sub) => (
                          <div key={sub.href}>
                            <Link prefetch={false} href={sub.href} onClick={() => setSvcOpen(false)} style={{ display: "block", fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--gold-600)", fontWeight: 600, textDecoration: "none", padding: "10px 0 2px" }}>{sub.label}</Link>
                            {sub.items.map(([name, href]) => (
                              <Link prefetch={false} key={href} href={href} onClick={() => setSvcOpen(false)} style={{ display: "block", padding: "6px 0", fontSize: 14, fontWeight: 500, color: "var(--navy-900)", textDecoration: "none" }}>{name}</Link>
                            ))}
                          </div>
                        ))}
                        <Link prefetch={false} href={`/services#${g.id}`} onClick={() => setSvcOpen(false)} style={{ display: "block", padding: "10px 0 0", fontSize: 14, fontWeight: 600, color: "var(--navy-700)" }}>All in this division →</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <a className="nav-desktop-tel" href={PHONE_HREF} style={{ alignItems: "center", gap: 7, fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 14, color: "var(--navy-900)", textDecoration: "none", whiteSpace: "nowrap", justifySelf: "end", minHeight: 44 }}>
          <span aria-hidden="true" style={{ display: "inline-flex" }}><CallIcon size={15} /></span>{PHONE_DISPLAY}
        </a>
        <a
          className="nav-desktop-cta"
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("booking_click", { source: "header" })}
          onMouseEnter={() => setBookHover(true)}
          onMouseLeave={() => setBookHover(false)}
          style={{
            fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 14, padding: "11px 22px",
            borderRadius: "var(--radius-pill)", border: "none", background: "var(--gold-500)", color: "var(--navy-950)",
            cursor: "pointer", whiteSpace: "nowrap", textDecoration: "none", justifySelf: "end",
            transform: bookHover ? "translateY(-2px)" : "none", boxShadow: bookHover ? "var(--shadow-md)" : "none", transition: "all .15s",
          }}
        >
          Book a 20-min call
        </a>
        <button
          className="nav-burger"
          aria-label="Menu"
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            width: 44, height: 44, flexDirection: "column", alignItems: "center", justifyContent: "center",
            gap: 5, borderRadius: "var(--radius-md)", border: "1px solid var(--ink-100)", background: "var(--white)",
            cursor: "pointer", padding: 0, justifySelf: "end",
          }}
        >
          <span style={{ width: 20, height: 2, borderRadius: 2, background: "var(--navy-900)", transition: "transform .25s", transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
          <span style={{ width: 20, height: 2, borderRadius: 2, background: "var(--navy-900)", opacity: menuOpen ? 0 : 1, transition: "opacity .2s" }} />
          <span style={{ width: 20, height: 2, borderRadius: 2, background: "var(--navy-900)", transition: "transform .25s", transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
        </button>
      {menuOpen && (
        <div className="nav-burger" style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 2, paddingTop: 10, marginTop: 4, borderTop: "1px solid var(--ink-100)" }}>
          {ITEMS.map((it) => (
            <div key={it.k}>
              <Link
                href={it.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block", fontSize: "var(--text-base)", fontWeight: "var(--weight-medium)",
                  color: active === it.k ? "var(--gold-600)" : "var(--navy-800)",
                  textDecoration: "none", padding: "12px 8px", borderRadius: "var(--radius-md)", lineHeight: 1.2,
                }}
              >
                {it.label}
              </Link>
              {it.k === "services" && (
                // The four divisions, not individual services. Each row opens /services
                // already filtered to that division's categories.
                <div style={{ display: "flex", flexDirection: "column", gap: 2, padding: "2px 8px 10px" }}>
                  {SERVICE_MENU.map((g) => (
                    <Link prefetch={false} key={g.id} href={`/services#${g.id}`} onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 44, fontSize: 15, fontWeight: 600, color: "var(--navy-800)", textDecoration: "none", padding: "0 4px" }}>
                      <span>{g.title}</span>
                      <span aria-hidden="true" style={{ color: "var(--ink-300)" }}>→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => { track("booking_click", { source: "header_menu" }); setMenuOpen(false); }}
            style={{
              marginTop: 8, fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: 14, padding: "13px 22px",
              borderRadius: "var(--radius-pill)", border: "none", background: "var(--gold-500)", color: "var(--navy-950)",
              textDecoration: "none", textAlign: "center", cursor: "pointer",
            }}
          >
            Book a 20-min call
          </a>
        </div>
      )}
    </nav>
  );
}
