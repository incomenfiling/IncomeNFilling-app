"use client";
import Link from "next/link";
import { ldScript, webPage } from "@/lib/schema";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { HeroV2 } from "@/components/home/HeroV2";
import { ServicePillars } from "@/components/home/ServicePillars";
import { FounderStrip } from "@/components/home/FounderStrip";
import { Stepper } from "@/components/home/Stepper";
import { ClientLogoGrid } from "@/components/home/ClientLogoGrid";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { DeadlineStrip } from "@/components/home/DeadlineStrip";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SectionHead } from "@/components/ui/Eyebrow";
import { Accordion } from "@/components/ui/Accordion";
import { OfficeMap } from "@/components/shared/OfficeMap";
import { FAQ } from "@/data/faq";
import { CaseStrip } from "@/components/shared/CaseCard";
import { CASES } from "@/data/caseStudies";
import { Fold } from "@/components/ui/Fold";

export default function HomePage() {
  // 8 sections (owner-approved dummy, 20 Dec 2026): hero, service pillars, how it works with
  // a short founder block, proof, offices, FAQ, contact, footer. Title and meta stay in app/layout.js.
  return (
    <div style={{ background: "var(--paper)" }}>
      <NavBar active="home" />

      <HeroV2 />
      <DeadlineStrip />

      <ServicePillars />

      <section className="home-sec" style={{ position: "relative", background: "var(--paper-alt)", borderTop: "1px solid var(--navy-100)", borderBottom: "1px solid var(--navy-100)", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead eyebrow="Simple Process" title="Three steps, two people on every file" sub="From your first message to the filed proof." />
          <Stepper />
          <FounderStrip />
        </div>
      </section>

      <ReviewsSection />

      <section className="home-sec" style={{ padding: "64px 20px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHead eyebrow="Real work" title="Client Cases" sub="What we found and what changed. Client names withheld, figures rounded down." />
          <Fold h={520} label="Show all 3 cases"><CaseStrip cases={CASES.filter((c) => ["monthly-accounts-first-month", "gst-scrutiny-reporting-error", "foreign-shares-updated-return"].includes(c.id))} /></Fold>
          <p style={{ margin: "20px 0 0", fontSize: 15 }}><Link prefetch={false} href="/case-studies" style={{ color: "var(--link)", textDecoration: "underline" }}>All case studies</Link> · <Link prefetch={false} href="/blog" style={{ color: "var(--link)", textDecoration: "underline" }}>Latest guides</Link></p>
          <div style={{ marginTop: 40 }}><ClientLogoGrid /></div>
        </div>
      </section>

      <section className="home-sec" style={{ padding: "64px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <SectionHead eyebrow="Pan-India Compliance Services" title="Our Offices" sub="Kolkata head office plus Bengaluru, Ahmedabad and Bhagalpur. Directions and each office's own page are below." />
        <OfficeMap />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/", "Income N Filing: tax and compliance consultants in Kolkata", "ITR, GST, TDS, company registration and accounting from Income N Filing, New Ballygunge Palace, Kolkata.")])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
      <section id="faq" className="home-sec" style={{ background: "var(--white)", padding: "80px 20px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <SectionHead eyebrow="Quick Answers" title="Frequently Asked Questions" />
          <Accordion defaultOpenIndex={0} items={FAQ} />
        </div>
      </section>

      <ContactCTA />

      <Footer />
    </div>
  );
}
