"use client";
import { ldScript, webPage } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { CategoryExplorer } from "@/components/home/CategoryExplorer";
import { Stepper } from "@/components/home/Stepper";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ClientLogoGrid } from "@/components/home/ClientLogoGrid";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ITRPromo } from "@/components/home/ITRPromo";
import { DeadlineStrip } from "@/components/home/DeadlineStrip";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Eyebrow, SectionHead } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { OfficeMap } from "@/components/shared/OfficeMap";
import { HOME_CATEGORIES } from "@/data/categories";
import { FAQ } from "@/data/faq";
import { SERVICE_COUNT } from "@/data/categories";
import { CaseStrip } from "@/components/shared/CaseCard";
import { CASES } from "@/data/caseStudies";
import { CallbackForm } from "@/components/forms/CallbackForm";

export default function HomePage() {
  const router = useRouter();
  const goServices = () => router.push("/services");

  return (
    <div style={{ background: "var(--paper)" }}>
      <NavBar active="home" />

      <Hero />
      <DeadlineStrip />
      <ReviewsSection />
      <About />
      <div className="show-m" style={{ padding: "0 20px 28px", background: "var(--white)" }}><CallbackForm source="home_callback" /></div>

      <section className="home-sec" style={{ padding: "90px 32px", maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-3xl)", color: "var(--navy-900)", margin: "16px 0 0" }}>Our services</h2>
          </div>
          <Button variant="ghost" onClick={goServices}>View all {SERVICE_COUNT} services</Button>
        </div>
        <CategoryExplorer categories={HOME_CATEGORIES} onSelect={(path) => router.push(path || "/services")} />
      </section>

      <section className="home-sec" style={{ position: "relative", background: "var(--paper-alt)", borderTop: "1px solid var(--navy-100)", borderBottom: "1px solid var(--navy-100)", padding: "96px 32px" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <SectionHead eyebrow="Simple Process" title="How It Works" sub="Three steps from your first message to the filed proof." />
          <Stepper />
        </div>
      </section>

      <WhyChooseUs />

      <section className="home-sec" style={{ padding: "80px 32px 40px" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <SectionHead eyebrow="Real work" title="Client Cases" sub="What we found and what changed. Client names withheld, figures rounded down." />
          <CaseStrip cases={CASES.filter((c) => ["gst-scrutiny-reporting-error", "foreign-shares-updated-return", "monthly-accounts-first-month"].includes(c.id))} />
        </div>
      </section>

      <section className="home-sec" style={{ padding: "80px 32px 90px" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <SectionHead eyebrow="And Many More" title="Our Clients" sub="As a client, it matters who handles your compliance. Here is who trusts us." />
          <ClientLogoGrid />
        </div>
      </section>

      <section className="home-sec" style={{ padding: "90px 32px", maxWidth: "var(--container-max)", margin: "0 auto" }}>
        <SectionHead eyebrow="Pan-India Compliance Services" title="Our Offices" sub="Kolkata head office plus Bengaluru, Ahmedabad and Bhagalpur. Full address, phone and directions for each are listed below." />
        <OfficeMap />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/", "Income N Filing: tax and compliance consultants in Kolkata", "ITR, GST, TDS, company registration and accounting from Income N Filing, New Ballygunge Palace, Kolkata.")])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
      <section id="faq" className="home-sec" style={{ background: "var(--white)", padding: "96px 32px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <SectionHead eyebrow="Quick Answers" title="Frequently Asked Questions" />
          <Accordion defaultOpenIndex={0} items={FAQ} />
        </div>
      </section>

      <ITRPromo />

      <ContactCTA />

      <Footer />
    </div>
  );
}
