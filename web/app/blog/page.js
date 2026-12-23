import Image from "next/image";
import Link from "next/link";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { POSTS } from "@/data/posts";
import { ldScript, webPage, itemList, breadcrumb } from "@/lib/schema";
import { formatDate } from "@/lib/formatDate";

export const metadata = {
  title: "Tax & Compliance Blog",
  description: "Practical guides on income tax, GST and company compliance in India from Income N Filing, Kolkata.",
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", siteName: "Income N Filing", locale: "en_IN", url: "/blog", title: "Tax & Compliance Blog | Income N Filing", description: "Practical guides on income tax, GST and company compliance in India from Income N Filing, Kolkata.", images: [{ url: "/og/default.png", width: 1200, height: 630 }] },
  robots: POSTS.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function BlogIndex() {
  return (
    <div style={{ background: "var(--paper)", minHeight: "100vh" }}>
      <NavBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript([webPage("/blog", "Tax & Compliance Blog", metadata.description, "CollectionPage"), itemList("Blog posts", POSTS.map((p) => ({ name: p.title, url: `/blog/${p.slug}` }))), breadcrumb([["Blog", "/blog"]])])} />
      <section style={{ padding: "48px 20px 80px", maxWidth: 820, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", color: "var(--navy-900)", margin: "0 0 12px" }}>Tax & Compliance Blog</h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--ink-500)", margin: "0 0 32px" }}>Plain-language guides on income tax, GST and company compliance, by Anish Jhunjhunwala and the Income N Filing team in Kolkata.</p>
        {POSTS.length === 0 && <p style={{ fontFamily: "var(--font-body)", color: "var(--ink-500)" }}>Our first guides are coming soon.</p>}
        {POSTS.map((p, i) => (
          <article key={p.slug} className="blog-row" style={{ padding: "20px 0", borderTop: "1px solid var(--ink-100)" }}>
            {p.image && (
              <Link prefetch={false} href={`/blog/${p.slug}`} aria-hidden="true" tabIndex={-1} className="blog-thumb" style={{ position: "relative", display: "block", aspectRatio: "1200 / 630", borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
                {/* The first cover is the largest thing painted on a phone. Left
                    lazy it was only fetched after hydration and took 3.6s to
                    arrive; priority preloads it so it starts with the page. */}
                <Image src={p.image} alt="" fill priority={i === 0} sizes="(max-width: 640px) 100vw, 260px" style={{ objectFit: "cover" }} />
              </Link>
            )}
            <div style={{ minWidth: 0 }}>
              <h2 style={{ margin: 0 }}><Link prefetch={false} href={`/blog/${p.slug}`} style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", color: "var(--navy-900)", textDecoration: "none", fontWeight: 600, display: "inline-block", padding: "4px 0" }}>{p.title}</Link></h2>
              <p style={{ fontFamily: "var(--font-body)", color: "var(--ink-500)", margin: "8px 0 0" }}>{p.description}</p>
              <time dateTime={p.date} style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--ink-400)" }}>{formatDate(p.date)}</time>
            </div>
          </article>
        ))}
      </section>
      <Footer />
    </div>
  );
}
