"use client";
import Link from "next/link";
import { CopyEmail } from "@/components/shared/CopyEmail";
import Image from "next/image";
import { SubscribeForm } from "@/components/shared/SubscribeForm";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { SOCIALS, CallIcon } from "@/components/shared/icons";
import { HUB_CATEGORIES } from "@/data/categories";
import { categoryHref } from "@/data/serviceSlugs";
import { POPULAR_SERVICES } from "@/data/menu";
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, OFFICES, SOCIAL_LINKS } from "@/data/content";

const QUICK_LINKS = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["Client reviews", "/reviews"],
  ["Who we serve", "/who-we-serve"],
  ["Client cases", "/case-studies"],
  ["FAQ", "/faq"],
  ["Kolkata office", "/kolkata"],
  ["Ahmedabad office", "/ahmedabad"],
  ["Bangalore office", "/bangalore"],
  ["Bhagalpur office", "/bhagalpur"],
  ["Hyderabad team", "/hyderabad"],
  ["Mumbai team", "/mumbai"],
  ["Tax consultant in Kolkata", "/tax-consultant-kolkata"],
  ["Ask Ira", "/chat"],
  ["Contact", "/contact"],
];

export function Footer() {
  const columns = [
    { title: "Quick Links", items: QUICK_LINKS },
    { title: "Service categories", items: HUB_CATEGORIES.map((c) => [c.title, categoryHref(c)]) },
    { title: "Popular services", items: POPULAR_SERVICES },
  ];

  return (
    <footer className="ft-shell" style={{ background: "var(--navy-950)", color: "var(--white)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, left: -40, width: 260, height: 260, borderRadius: "50%", background: "var(--gold-500)", opacity: 0.06 }} />
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", position: "relative" }}>
        <div className="ft-grid" style={{ paddingBottom: 28, borderBottom: "1px solid rgba(255,255,255,.1)" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Image src="/logo-mark.webp" alt="Income N Filing" width={48} height={48} />
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-lg)", color: "var(--white)", lineHeight: 1.1 }}>
                  Income N <span style={{ color: "var(--gold-400)" }}>Filing</span>
                </div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)" }}>Established 2017</div>
              </div>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", lineHeight: 1.6, maxWidth: 280, marginBottom: 18 }}>
              Simplifying compliance, empowering business: taxation, GST, incorporation and corporate law, handled end-to-end.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {SOCIALS.filter((s) => SOCIAL_LINKS[s.label]).map((s) => (
                <SocialIcon key={s.label} d={s.d} label={s.label} href={SOCIAL_LINKS[s.label]} />
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 16 }}>
                {col.title}
              </div>
              <div className="ft-links">
                {col.items.map((it, i) => (
                  <Link
                    prefetch={false}
                    key={it[0] + i}
                    href={it[1]}
                    style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", textDecoration: "none", transition: "color .15s", width: "fit-content", minWidth: 44, minHeight: 36, display: "flex", alignItems: "center" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--navy-300)")}
                  >
                    {it[0]}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 16 }}>
              Latest guides
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", lineHeight: 1.5, marginBottom: 12 }}>
              Due dates and rule changes, explained in plain words.
            </p>
            <Link prefetch={false} href="/blog" style={{ display: "inline-block", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, color: "var(--navy-950)", background: "var(--gold-500)", borderRadius: "var(--radius-md)", padding: "0 18px", minHeight: 44, display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Read our latest guides →</Link>
            <div style={{ marginTop: 22, fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "var(--tracking-widest)", textTransform: "uppercase", color: "var(--gold-400)", marginBottom: 10 }}>
              Rule changes by email
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", lineHeight: 1.5, margin: "0 0 12px", maxWidth: 260 }}>
              New tax and GST rules in plain words. At most one email a week.
            </p>
            <SubscribeForm source="footer" dark />
            <a href={PHONE_HREF} style={{ display: "inline-block", marginTop: 18, padding: "4px 0", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", textDecoration: "none" }}><span aria-hidden="true" style={{ display: "inline-flex", verticalAlign: "-2px", marginRight: 6 }}><CallIcon size={13} /></span>{PHONE_DISPLAY}</a>
            <span style={{ display: "block", marginTop: 2, padding: "4px 0" }}><CopyEmail email={EMAIL}
              linkStyle={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", textDecoration: "none" }}
              buttonStyle={{ background: "transparent", border: "1px solid var(--navy-600)", color: "var(--navy-300)" }} /></span>
            {OFFICES.map((o) => (
              <address key={o.city} style={{ marginTop: 8, fontStyle: "normal", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", lineHeight: 1.5, maxWidth: 260 }}>
                ⌖ <strong style={{ color: "var(--white)", fontWeight: 600 }}>{o.city}{o.head ? " (head office)" : ""}</strong><br />{o.addr}, {o.city}, {o.region}
              </address>
            ))}
            <p style={{ margin: "6px 0 0", fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", maxWidth: 260 }}>Mon–Sat, 10:00–19:00 IST</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", paddingTop: 22 }}>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)" }}>
            © {new Date().getFullYear()} Income N Filing. All rights reserved. GSTIN 19ASWPJ9651J1ZQ.
          </div>
          <div style={{ display: "flex", gap: "8px 22px", flexWrap: "wrap" }}>
            {[["Privacy Policy", "privacy"], ["Terms & Conditions", "terms"], ["Tools", "tools"], ["Online sellers", "ecommerce-sellers"], ["Partners", "partners"], ["Careers", "careers"], ["Refund and Cancellation Policy", "refund-policy"], ["Disclaimer", "disclaimer"], ["Cookies", "cookies"]].map(([label, hash]) => (
              <Link prefetch={false} key={label} href={`/${hash}`} style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", textDecoration: "none", minWidth: 44, minHeight: 36, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
