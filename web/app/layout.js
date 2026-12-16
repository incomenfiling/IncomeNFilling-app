import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { siteGraph, jsonLd } from "@/lib/site";
import Analytics from "@/components/shared/Analytics";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { GlobalWhatsApp } from "@/components/layout/GlobalWhatsApp";
import { TawkChat } from "@/components/layout/TawkChat";

const display = Space_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = IBM_Plex_Sans({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE = "https://incomenfiling.com";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "ITR and GST Filing in Kolkata | Income N Filing",
    template: "%s | Income N Filing",
  },
  description:
    "Tax and compliance in Kolkata since 2017, 500+ clients. Every file is made by one person and checked by another before filing. Get a fixed quote in writing.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Income N Filing",
    locale: "en_IN",
    url: "/",
    title: "ITR and GST Filing in Kolkata | Income N Filing",
    description:
      "ITR and GST filing in Kolkata. Every file made by one, checked by another, with the fee fixed in writing.",
    images: [{ url: "/og/default.png", width: 1200, height: 630, alt: "Income N Filing: ITR and GST filing in Kolkata" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Income N Filing — GST, Income Tax & Compliance",
    description:
      "ITR and GST filing in Kolkata. Every file made by one, checked by another, with the fee fixed in writing.",
    images: ["/og/default.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <head>
        {/* WhatsApp and Calendly are the two conversion exits, and both were opening slowly:
            every tap paid a fresh DNS lookup plus TCP and TLS handshake to an origin the
            browser had never seen, which on a phone is commonly several hundred ms of nothing
            happening after the tap. Preconnect does that handshake while the page is idle.
            Preconnect is limited to the two origins actually tapped; the rest are dns-prefetch,
            because each preconnect holds a real socket open. */}
        <link rel="preconnect" href="https://wa.me" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link rel="dns-prefetch" href="https://web.whatsapp.com" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteGraph()) }} />
        <main>{children}</main>
        <MobileActionBar />
        <GlobalWhatsApp />
        <TawkChat />
        <Analytics />
      </body>
    </html>
  );
}
