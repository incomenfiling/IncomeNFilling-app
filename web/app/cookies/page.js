import { LegalShell, H, P } from "@/components/legal/LegalShell";

export const metadata = {
  title: 'Cookie Policy',
  description: 'What cookies and similar tools incomenfiling.com uses, why, and how to control or switch them off in your browser.',
  alternates: { canonical: "/cookies" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/cookies", title: 'Cookie Policy', description: 'What cookies and similar tools incomenfiling.com uses, why, and how to control or switch them off in your browser.' },
};

export default function Page() {
  return (
    <LegalShell title='Cookie Policy' path="/cookies">
      <P>Cookies are small files a website stores in your browser. We use few of them.</P>
      <H>What we use</H>
      <P>Essential storage that keeps forms and your chosen services working during a visit. Analytics and advertising tools (Google Analytics, Microsoft Clarity and the Meta pixel) that count visits and show which pages are useful and how visitors move around the site, which can include anonymous session recordings. On computers and tablets, the tawk.to live chat, which stores a cookie so your conversation stays open as you move between pages. We do not use these tools to name you.</P>
      <H>Your choices</H>
      <P>When you first visit, a notice asks whether to allow analytics. If you choose Essential only, Microsoft Clarity, the Meta pixel and the tawk.to chat do not load (the WhatsApp button stays available) and Google Analytics runs without storing cookies. You can change your mind by clearing this site&apos;s data in your browser. </P>
      <P>You can block or delete cookies in your browser settings. The website still works, but some features, such as remembering your selected services, may not. You can also install the Google Analytics opt-out add-on from Google.</P>
      <H>Questions</H>
      <P>Write to us at support@incomenfiling.com or call +91 78905 94600 (Monday to Saturday, 10:00 to 19:00 IST). Our office is 38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment, Kolkata, West Bengal 700039.</P>
    </LegalShell>
  );
}
