import Image from "next/image";
import { ldScript, webPage, breadcrumb } from "@/lib/schema";
import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { WHATSAPP_URL, BOOKING_URL } from "@/data/content";
import { GOOGLE_REVIEWS } from "@/data/reviews";

export const metadata = {
  title: "About Us: Tax and Compliance in Kolkata",
  description: "Income N Filing is a tax and compliance firm in Kolkata, founded in 2017. Every file is made by one person and checked by another before it is filed.",
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/about", title: "About Income N Filing", description: "Tax and compliance in Kolkata since 2017. Every file is made by one person and checked by another." },
};

const h2 = { fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-2xl)", color: "var(--navy-900)", margin: "48px 0 14px" };
const p = { fontFamily: "var(--font-body)", fontSize: "var(--text-base)", lineHeight: 1.7, color: "var(--ink-500)", margin: "0 0 14px" };
const btn = { display: "inline-block", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: "var(--radius-pill)", textDecoration: "none" };

export default function AboutPage() {
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/about", "About Income N Filing", "Who we are, who works on your file and how we keep your documents safe. Income N Filing, Kolkata, since 2017.", "AboutPage"), breadcrumb([["About", "/about"]])])} />
      <NavBar active="about" />
      <section style={{ background: "linear-gradient(150deg,var(--navy-950) 0%,var(--navy-900) 55%,var(--navy-800) 100%)", padding: "clamp(48px,8vw,80px) 20px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--gold-400)", letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 14 }}>About us</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-bold)", fontSize: "clamp(30px,5.5vw,48px)", color: "var(--white)", margin: 0, lineHeight: 1.12 }}>Tax and compliance, built around a second pair of eyes</h1>
        </div>
      </section>

      <main style={{ maxWidth: 820, margin: "0 auto", padding: "8px 20px 96px" }}>
        <h2 style={h2}>Our story</h2>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
          <Image src="/images/anish-jhunjhunwala.webp" alt="Anish Jhunjhunwala, founder of Income N Filing" width={160} height={160} style={{ borderRadius: "50%", objectFit: "cover", flex: "0 0 auto" }} />
          <div style={{ flex: "1 1 300px" }}>
            <p style={p}>Before 2017 I had a job, and I saw from the inside how compliance work was checked, or not checked, in the firms I worked in. The owner rarely looked at the work, nobody checked it independently, and clients never knew where their work stood.</p>
            <p style={p}>I started Income N Filing in Kolkata in 2017 to do it differently. Today we are a team of 50+ people serving 500+ clients, and the rule has not changed: one person prepares your file and a different person checks it.</p>
            <p style={p}>I still check files at random myself. If something goes wrong with your work and the team has not sorted it out, you can take it up with me directly.</p>
            <p style={{ ...p, color: "var(--navy-900)", fontWeight: 600 }}>Anish Jhunjhunwala, Founder. <a href="https://www.linkedin.com/in/anish-jhunjhunwala" target="_blank" rel="noopener noreferrer" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>LinkedIn profile</a></p>
          </div>
        </div>

        <h2 style={h2}>How your file is handled</h2>
        <ol style={{ ...p, paddingLeft: 22 }}>
          <li>One person prepares your file.</li>
          <li>A different person checks it before filing.</li>
          <li>The file is checked again after filing.</li>
          <li>The owner spot-checks files at random.</li>
          <li>You see progress as it happens.</li>
        </ol>
        <p style={p}>See how this works on real files in our <Link prefetch={false} href="/case-studies" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>client cases</Link>.</p>

        <h2 style={h2}>Who works on your file</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li>We are a team of 50+ people, with our head office at New Ballygunge Palace, Kolkata.</li>
          <li>Your work goes to the people who handle your kind of case: by department (GST, income tax, company filings, accounts), by type of business and by location.</li>
          <li>Every file has one person who prepares it and a different person who checks it.</li>
          <li>We reply in working hours, Monday to Saturday, 10:00 to 19:00 IST. How fast depends on the question, so we do not promise a fixed reply time.</li>
        </ul>

        <h2 style={h2}>How we keep your documents safe</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li>Your documents are kept in Google Drive, in a folder for your work.</li>
          <li>Only the team working on your file and the owner can open it, along with the people from your side that you ask us to share it with.</li>
          <li>You can send documents on WhatsApp, by email, or by uploading them to the Drive folder we share with you.</li>
          <li>We keep them in that folder after the work is done, so next year&apos;s filing or a notice can be handled without asking you again. Retention and your right to ask for deletion are in our <Link prefetch={false} href="/privacy" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Privacy Policy</Link>.</li>
        </ul>

        <h2 style={h2}>Our promise, with its terms</h2>
        <div style={{ background: "var(--navy-050)", border: "1px solid var(--ink-100)", borderLeft: "4px solid var(--gold-500)", borderRadius: "var(--radius-md)", padding: "18px 22px" }}>
          <p style={{ ...p, margin: 0, color: "var(--navy-900)" }}>If our mistake costs you a penalty, late fee or interest, we pay it. This applies when you gave us accurate documents before the due date. Full terms are in our <Link prefetch={false} href="/#faq" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>FAQ</Link>.</p>
        </div>

        <h2 style={h2}>The firm in numbers</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li>Working since 2017, head office in Kolkata</li>
          <li>500+ clients across India</li>
          <li>A team of 50+ people</li>
          <li>{GOOGLE_REVIEWS.rating} on Google from {GOOGLE_REVIEWS.count} reviews (<Link prefetch={false} href="/reviews" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>read them</Link>)</li>
        </ul>

        <h2 style={h2}>What we do</h2>
        <ul style={{ ...p, paddingLeft: 22 }}>
          <li><Link prefetch={false} href="/services/income-tax" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Income tax</Link>: ITR filing for salaried, business and NRI clients, capital gains, foreign income and notices</li>
          <li><Link prefetch={false} href="/services/gst-compliance" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>GST</Link>: registration, monthly and annual returns, refunds and notices</li>
          <li><Link prefetch={false} href="/services/accounting-bookkeeping" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Accounting</Link>: monthly books in Tally, payroll, PF and ESI</li>
          <li><Link prefetch={false} href="/services/corporate-compliance" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Company annual filings</Link>: AOC-4, MGT-7A, LLP Form 8 and 11, DIR-3 KYC</li>
          <li><Link prefetch={false} href="/services/incorporation-registrations" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Company registration</Link>: Pvt Ltd, LLP, OPC and more</li>
          <li><Link prefetch={false} href="/services/licenses-registrations" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Licences and registrations</Link>: FSSAI, trademark, ISO, IEC, GeM, Udyam and professional tax</li>
          <li><Link prefetch={false} href="/tools/dsc-class-guide" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Digital signatures (DSC)</Link>, delivered across India</li>
        </ul>
        <p style={p}>Prices for most of these are published on our <Link prefetch={false} href="/pricing" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>pricing page</Link>.</p>

        <h2 style={h2}>Where we work</h2>
        <p style={p}>Our head office is at New Ballygunge Palace, Kolkata. We also have offices in Bengaluru, Ahmedabad and Bhagalpur, and teams in Hyderabad and Mumbai, and we serve clients across India. Addresses and directions are on the <Link prefetch={false} href="/kolkata" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Kolkata</Link>, <Link prefetch={false} href="/bangalore" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Bengaluru</Link>, <Link prefetch={false} href="/ahmedabad" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Ahmedabad</Link> and <Link prefetch={false} href="/bhagalpur" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Bhagalpur</Link> office pages. The <Link prefetch={false} href="/hyderabad" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Hyderabad</Link> and <Link prefetch={false} href="/mumbai" style={{ color: "var(--navy-700)", textDecoration: "underline" }}>Mumbai</Link> teams have their own pages.</p>

        <h2 style={h2}>Talk to us</h2>
        <p style={p}>Tell us your service and we will explain the process, documents and fees. We reply Monday to Saturday, 10:00 to 19:00.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--whatsapp-green)", color: "var(--navy-900)" }}>Chat on WhatsApp</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "var(--gold-500)", color: "var(--navy-950)" }}>Book a 20-min call</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
