"use client";
import Link from "next/link";
import Image from "next/image";
import { useBP } from "@/lib/useBP";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { SOCIALS } from "@/components/shared/icons";
import { HUB_CATEGORIES } from "@/data/categories";
import { MODULE_SLUGS } from "@/data/serviceSlugs";
import { POPULAR_SERVICES } from "@/data/menu";
import { PHONE_DISPLAY, EMAIL, OFFICES, SOCIAL_LINKS } from "@/data/content";

const QUICK_LINKS = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Blog", "/blog"],
  ["Client reviews", "/#testimonials"],
  ["Kolkata office", "/kolkata"],
  ["GST registration in Kolkata", "/gst-registration-kolkata"],
  ["Tax consultant in Kolkata", "/tax-consultant-kolkata"],
  ["Ask Ira", "/chat"],
  ["Contact", "/contact"],
];

export function Footer() {
  const bp = useBP();
  const columns = [
    { title: "Quick Links", items: QUICK_LINKS },
    { title: "Service categories", items: HUB_CATEGORIES.map((c) => [c.title, `/services/${MODULE_SLUGS[c.title]}`]) },
    { title: "Popular services", items: POPULAR_SERVICES },
  ];

  return (
    <footer style={{ background: "var(--navy-950)", color: "var(--white)", padding: bp.mobile ? "48px 20px 88px" : "64px 32px 26px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, left: -40, width: 260, height: 260, borderRadius: "50%", background: "var(--gold-500)", opacity: 0.06 }} />
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: bp.mobile ? "1fr" : bp.tablet ? "1fr 1fr" : "1.3fr 1fr 1fr 1fr 1.2fr", gap: bp.mobile ? 32 : 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,.1)" }}>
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
              Simplifying compliance, empowering business — taxation, GST, incorporation and corporate law, handled end-to-end.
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
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {col.items.map((it, i) => (
                  <Link
                    prefetch={false}
                    key={it[0] + i}
                    href={it[1]}
                    style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--navy-300)", textDecoration: "none", transition: "color .15s", width: "fit-content", padding: "9px 0" }}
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
            <Link prefetch={false} href="/blog" style={{ display: "inline-block", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, color: "var(--navy-950)", background: "var(--gold-500)", borderRadius: "var(--radius-md)", padding: "11px 18px", textDecoration: "none" }}>Read our latest guides →</Link>
            <div style={{ marginTop: 18, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)" }}>☎ {PHONE_DISPLAY}</div>
            <div style={{ marginTop: 6, fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)" }}>✉ {EMAIL}</div>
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
            {[["Privacy Policy", "privacy"], ["Terms & Conditions", "terms"], ["Tools", "tools"], ["Online sellers", "ecommerce-sellers"], ["Partners", "partners"], ["Careers", "careers"], ["Refund Policy", "refund-policy"], ["Disclaimer", "disclaimer"], ["Cookies", "cookies"]].map(([label, hash]) => (
              <Link prefetch={false} key={label} href={`/${hash}`} style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--navy-300)", textDecoration: "none", padding: "10px 0", display: "inline-block" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
