import Link from "next/link";
import { ToolShell } from "@/components/tools/ToolShell";
import { Sec, T, Bullets } from "@/components/layout/InfoPage";
import { CHECKLISTS, CHECKLIST_NOTE } from "@/data/checklists";

export const metadata = {
  title: { absolute: "Document Checklists: GST, ITR, Company Registration | Income N Filing" },
  description: "One-page document checklists for GST registration, income tax return filing and company or LLP registration. Read them here or download the PDF.",
  alternates: { canonical: "/tools/document-checklists" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/tools/document-checklists", title: "Document Checklists | Income N Filing", description: "Documents to keep ready for GST registration, ITR filing and company registration." },
};

const btn = { display: "inline-block", marginTop: 14, background: "var(--navy-900)", color: "var(--white)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14, padding: "12px 20px", borderRadius: 999, textDecoration: "none" };

export default function Page() {
  return (
    <ToolShell
      slug="document-checklists"
      name="Document checklists"
      eyebrow="Checklists"
      h1="Document checklists for GST, ITR and company registration"
      lead="Keep these ready before you start. Each list is one page, and you can download it as a PDF to print or share."
      updated="December 2026"
      faqs={[
        ["Is this the complete list for my case?", "It is the usual list. The exact documents depend on your business type and your situation, so we confirm the list with you before we start."],
        ["How do I send the documents?", "Send them on WhatsApp or by email, or upload them to the Google Drive folder we share with you."],
      ]}
    >
      {CHECKLISTS.map((c) => (
        <Sec key={c.slug} h={c.title}>
          <Bullets items={c.items} />
          <p style={{ ...T, fontSize: "var(--text-sm)", marginTop: 10 }}>{CHECKLIST_NOTE} See <Link prefetch={false} href={c.service[1]} style={{ color: "var(--navy-700)", fontWeight: 600 }}>{c.service[0]}</Link> for steps and prices.</p>
          <a href={`/downloads/${c.slug}.pdf`} download style={btn}>Download the PDF</a>
        </Sec>
      ))}
    </ToolShell>
  );
}
