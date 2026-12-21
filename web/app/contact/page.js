"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { postLead } from "@/lib/postLead";
import { LeadError } from "@/components/forms/LeadError";
import { useBP } from "@/lib/useBP";
import { NavBar } from "@/components/layout/NavBar";
import { ldScript, webPage } from "@/lib/schema";
import { Footer } from "@/components/layout/Footer";
import { OfficeMap } from "@/components/shared/OfficeMap";
import { GoogleMapEmbed } from "@/components/shared/GoogleMapEmbed";
import { CallIcon, WhatsAppIcon, EmailIcon, CheckCircleIcon } from "@/components/shared/icons";
import { WHATSAPP_URL, PHONE_HREF, BOOKING_URL } from "@/data/content";
import { track } from "@/lib/track";
import { ConsentNote } from "@/components/ui/ConsentNote";

const CAT = ["GST", "Income Tax", "Company Registration", "Company Annual Filings", "Digital Signature (DSC)", "Accounting", "Licences & Registrations", "Notices & Advisory"];

const CHANNELS = [
  { key: "call", label: "Call us", footLabel: "Call", href: PHONE_HREF, accent: "var(--gold-500)", icon: <CallIcon size={19} color="#fff" /> },
  { key: "wa", label: "WhatsApp", href: WHATSAPP_URL, accent: "var(--whatsapp-green)", icon: <WhatsAppIcon size={19} color="#fff" /> },
  { key: "email", label: "Email", footLabel: "Email", href: `mailto:support@incomenfiling.com`, accent: "var(--navy-600)", icon: <EmailIcon size={19} color="#fff" /> },
];

function Label({ children, htmlFor }) {
  return <label htmlFor={htmlFor} style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--ink-500)" }}>{children}</label>;
}

export default function ContactPage() {
  const bp = useBP();
  const [cat, setCat] = useState("");
  const [f, setF] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [rcs, setRcs] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  // The visitor typed in the box themselves, so we never overwrite it.
  const typedMsg = useRef(false);
  // The last message WE auto-filled, so arriving again with a different service replaces it.
  const lastAuto = useRef("");
  useEffect(() => {
    // This used to run once on mount with `msg: o.msg || ...`, which meant the first
    // service name stuck for the life of the page. Next's client router can restore this
    // page from its cache with the old state, so someone who asked for a GST quote and
    // then asked for a Company Annual Filings quote still saw the GST service name.
    // Now the URL is re-read on every arrival and the stale autofill is replaced.
    const apply = () => {
      const q = new URLSearchParams(window.location.search);
      const svc = (q.get("service") || "").slice(0, 80);
      const plan = (q.get("plan") || "").slice(0, 80);
      const g = { gst: "GST", "income-tax": "Income Tax", incorporation: "Company Registration", roc: "Company Annual Filings", accounting: "Accounting", dsc: "Digital Signature (DSC)", "professional-tax": "Licences & Registrations", udyam: "Licences & Registrations" }[q.get("group")];
      if (g) setCat(g);
      // No service in the URL means the visitor came from a whole group, which holds many
      // services, so the box is left empty for them to say what they actually want.
      const next = svc ? `I want a quote for ${svc}${plan ? " (" + plan + ")" : ""}.` : "";
      setF((o) => {
        if (typedMsg.current && o.msg && o.msg !== lastAuto.current) return o;
        lastAuto.current = next;
        return { ...o, msg: next };
      });
    };
    const id = requestAnimationFrame(apply);
    // pageshow covers a back/forward restore, where the effect would not run again.
    const onShow = () => apply();
    window.addEventListener("pageshow", onShow);
    window.addEventListener("popstate", onShow);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pageshow", onShow);
      window.removeEventListener("popstate", onShow);
    };
  }, []);
  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));
  const iStyle = { width: "100%", boxSizing: "border-box", fontFamily: "var(--font-body)", fontSize: 14.5, padding: "13px 16px", minHeight: 44, borderRadius: "var(--radius-md)", border: "1.5px solid var(--ink-100)", background: "var(--navy-050)", color: "var(--navy-900)", outline: "none", transition: "border-color .15s,box-shadow .15s" };
  const foc = (e) => {
    e.currentTarget.style.borderColor = "var(--gold-500)";
    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(212,167,71,.15)";
    e.currentTarget.style.background = "var(--white)";
  };
  const blur = (e) => {
    e.currentTarget.style.borderColor = "var(--ink-100)";
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.background = "var(--navy-050)";
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!rcs || submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await postLead({ name: f.name, phone: f.phone, email: f.email, property: cat, notes: f.msg, source: "contact", consent: rcs, website: e?.target?.elements?.company_url_2?.value || "" });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Could not send");
      }
      track("generate_lead", { source: "contact" });
      setSent(true);
    } catch (x) {
      setError(x.message || "Could not send");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([
        webPage("/contact", "Contact Income N Filing", "Call, WhatsApp or email Income N Filing, or visit one of our offices in Kolkata, Bengaluru, Ahmedabad or Bhagalpur.", "ContactPage"),
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://incomenfiling.com/" },
          { "@type": "ListItem", position: 2, name: "Contact", item: "https://incomenfiling.com/contact" },
        ] },
      ])} />
      <NavBar active="contact" />
      <section className="ct-hero" style={{ background: "linear-gradient(150deg,var(--navy-950) 0%,var(--navy-900) 55%,var(--navy-800) 100%)", position: "relative", overflow: "hidden", textAlign: "center" }}>
        <div style={{ position: "absolute", top: -80, left: "6%", width: 230, height: 230, borderRadius: 46, background: "radial-gradient(circle,rgba(212,167,71,.3),transparent 68%)", transform: "rotate(-14deg)", animation: "float-y 7s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 20, right: "10%", width: 130, height: 130, border: "2px dashed rgba(212,167,71,.28)", borderRadius: "50%", transform: "rotate(18deg)", animation: "float-y 5.5s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px)", backgroundSize: "26px 26px", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--gold-400)", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 18, background: "rgba(212,167,71,.1)", border: "1px solid rgba(212,167,71,.25)", padding: "6px 15px", borderRadius: "var(--radius-pill)" }}>
            <span style={{ position: "relative", width: 8, height: 8, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <span aria-hidden style={{ position: "absolute", inset: -3, borderRadius: "50%", border: "1.5px solid var(--status-positive)", opacity: 0.5, animation: "pulse-ring 2s infinite" }} />
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--status-positive)" }} />
            </span>
            Mon–Sat · 10:00–19:00 IST
          </div>
          <h1 className="ct-h1" style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", color: "var(--white)", margin: "0 0 14px", letterSpacing: "var(--tracking-tight)", lineHeight: 1.08 }}>
            Let&apos;s start a <span style={{ color: "var(--gold-400)", whiteSpace: "nowrap" }}>conversation</span>
          </h1>
          <p style={{ color: "var(--navy-300)", margin: "0 auto 30px", maxWidth: 520, fontFamily: "var(--font-body)", fontSize: "var(--text-lg)", lineHeight: 1.5 }}>
            Tell us what you&apos;re working on and the right advisor will take it from here — call, WhatsApp, email or visit one of our offices.
          </p>
          <div style={{ display: "inline-flex", flexWrap: "wrap", gap: 0, justifyContent: "center", alignItems: "center", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "var(--radius-pill)", padding: "6px 6px" }}>
            {[["A 20-minute first call"], ["Replies Mon–Sat, 10:00–19:00"], ["No obligation, ever"]].map((s, i, arr) => (
              <Fragment key={s[0]}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--white)" }}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--gold-400)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {s[0]}
                </span>
                {i < arr.length - 1 && <span aria-hidden style={{ width: 1, height: 18, background: "rgba(255,255,255,.14)" }} />}
              </Fragment>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <a href={BOOKING_URL} target="_blank" rel="noopener" onClick={() => track("booking_click", { source: "contact_hero" })}
              style={{ display: "inline-block", background: "var(--gold-500)", color: "var(--navy-900)", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" }}>
              Book a 20-min call
            </a>
            <p style={{ fontSize: 14, marginTop: 12, opacity: 0.85 }}>Tell us your service and we will explain the process, documents and fees.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", marginTop: 30 }}>
            {[["500+", "businesses served"], ["Pan-India", "service delivery"], ["2017", "serving since"]].map((s, i, arr) => (
              <Fragment key={s[1]}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--gold-400)" }}>{s[0]}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)" }}>{s[1]}</span>
                </div>
                {i < arr.length - 1 && <span aria-hidden style={{ width: 1, height: 22, background: "rgba(255,255,255,.14)" }} />}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "0 32px 90px", maxWidth: "var(--container-max)", margin: "0 auto", marginTop: -80, position: "relative" }}>
        <div id="contact-form" style={{ maxWidth: 820, margin: "0 auto 34px", scrollMarginTop: 90 }}>
          <div className="ct-card" style={{ background: "var(--white)", borderRadius: "var(--radius-xl)", boxShadow: "0 24px 55px rgba(11,31,58,.14)", position: "relative", overflow: "hidden", minHeight: 520 }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: "linear-gradient(90deg,var(--gold-400),var(--gold-600))" }} />
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", minHeight: 460, animation: "fade-in-up .4s var(--ease-standard) both" }}>
                <div style={{ position: "relative", width: 88, height: 88, marginBottom: 22 }}>
                  <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "var(--gold-100)" }} />
                  <span style={{ position: "absolute", inset: -8, borderRadius: "50%", border: "2px solid var(--gold-300)", animation: "pulse-ring 2s infinite" }} />
                  <span style={{ position: "relative", display: "block" }}>
                    <CheckCircleIcon size={88} color="var(--gold-600)" />
                  </span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "0 0 10px" }}>
                  Thanks{f.name ? ", " + f.name.split(" ")[0] : ""}! 🎉
                </h2>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--ink-500)", margin: "0 0 26px", maxWidth: 360, lineHeight: 1.55 }}>
                  Your request{cat ? " about " + cat : ""} is in. An advisor from our team will get back to you in working hours, Mon–Sat 10:00–19:00 IST.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, padding: "12px 22px", borderRadius: "var(--radius-pill)", background: "var(--whatsapp-green)", color: "var(--navy-900)", textDecoration: "none", boxShadow: "0 4px 14px rgba(37,211,102,.32)" }}>
                    Continue on WhatsApp ›
                  </a>
                  <button
                    onClick={() => {
                      setSent(false);
                      setF({ name: "", email: "", phone: "", msg: "" });
                      typedMsg.current = false;
                      lastAuto.current = "";
                      setCat("");
                      setRcs(false);
                    }}
                    style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, padding: "12px 22px", borderRadius: "var(--radius-pill)", border: "1.5px solid var(--ink-100)", background: "var(--white)", color: "var(--navy-800)", cursor: "pointer" }}
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
<input type="text" name="company_url_2" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                <div>
                  <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-xl)", color: "var(--navy-900)" }}>Request a consultation</h2>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink-500)", marginTop: 4 }}>No obligation — we&apos;ll scope it on a quick call.</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  <Label>What do you need help with?</Label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {CAT.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => setCat(c)}
                        style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, padding: "0 15px", minHeight: 44, display: "inline-flex", alignItems: "center", borderRadius: "var(--radius-pill)", border: "1.5px solid " + (cat === c ? "var(--gold-500)" : "var(--ink-100)"), background: cat === c ? "var(--gold-050)" : "var(--white)", color: cat === c ? "var(--gold-600)" : "var(--navy-700)", cursor: "pointer", transition: "all .15s" }}
                      >
                        {cat === c ? "✓ " : ""}
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="two-col">
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    <Label htmlFor="c-name">Full name</Label>
                    <input id="c-name" required value={f.name} onChange={(e) => set("name", e.target.value)} onFocus={foc} onBlur={blur} placeholder="Jane Doe" style={iStyle} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    <Label htmlFor="c-phone">Phone</Label>
                    <input id="c-phone" value={f.phone} onChange={(e) => set("phone", e.target.value)} onFocus={foc} onBlur={blur} placeholder="+91 …" style={iStyle} />
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  <Label htmlFor="c-email">Email address</Label>
                  <input id="c-email" required type="email" value={f.email} onChange={(e) => set("email", e.target.value)} onFocus={foc} onBlur={blur} placeholder="jane@company.com" style={iStyle} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  <Label htmlFor="c-msg">Briefly describe your requirement</Label>
                  <textarea id="c-msg" value={f.msg} onChange={(e) => { typedMsg.current = true; set("msg", e.target.value); }} onFocus={foc} onBlur={blur} rows={3} placeholder="e.g. need GST registration for a new LLP" style={{ ...iStyle, resize: "vertical", minHeight: 88 }} />
                </div>
                <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: "var(--navy-800)" }}>
                  <input type="checkbox" required checked={rcs} onChange={(e) => setRcs(e.target.checked)} style={{ marginTop: 2, width: 17, height: 17, flexShrink: 0, accentColor: "var(--gold-600)", cursor: "pointer" }} />
                  <span>
                    I agree that Income N Filing may contact me by phone, WhatsApp or email about this enquiry. See the Privacy Policy.
                    <span style={{ color: "var(--status-negative)" }}> *</span>
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 10px 26px rgba(212,167,71,.42)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "0 4px 14px rgba(212,167,71,.32)";
                  }}
                  style={{ marginTop: 4, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, fontFamily: "var(--font-body)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-base)", padding: 15, borderRadius: "var(--radius-pill)", border: "none", background: "linear-gradient(135deg,var(--gold-400),var(--gold-500))", color: "var(--navy-950)", cursor: submitting ? "default" : "pointer", opacity: submitting ? 0.7 : 1, boxShadow: "0 4px 14px rgba(212,167,71,.32)", transition: "transform .18s,box-shadow .18s" }}
                >
                  {submitting ? "Sending…" : "Send my request"}
                  {!submitting && (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  )}
                </button>
                <LeadError message={error} style={{ textAlign: "center" }} />
                <p style={{ margin: 0, textAlign: "center", fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.5, color: "var(--ink-500)" }}>What happens next: we call or WhatsApp you in working hours (Mon–Sat, 10:00–19:00 IST) to understand your case, then send you the fee in writing before any work starts.</p>
                <div style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-300)" }}>🔒 Your details stay private — used only to contact you back.</div>
                <ConsentNote />
              </form>
            )}
          </div>
        </div>
        <p style={{ maxWidth: 820, margin: "0 auto 16px", fontFamily: "var(--font-body)", fontSize: 15, color: "var(--ink-500)", textAlign: "center" }}>Planning to visit an office? Please call or WhatsApp first, so the right person is there to meet you.</p>
        <div style={{ marginBottom: 26 }}>
          <OfficeMap contactChannels={CHANNELS} />
        </div>
        <div style={{ maxWidth: 820, margin: "0 auto 26px" }}>
          <GoogleMapEmbed />
        </div>
      </section>
      <Footer />
    </div>
  );
}
