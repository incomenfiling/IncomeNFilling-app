import { LegalShell, H, P, ConsentBox } from "@/components/legal/LegalShell";

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Income N Filing collects, uses, stores and protects your personal data, who we share it with, how long we keep it, and how to reach our grievance contact.',
  alternates: { canonical: "/privacy" },
  openGraph: { images: [{ url: "/og/default.png", width: 1200, height: 630 }], url: "/privacy", title: 'Privacy Policy', description: 'How Income N Filing collects, uses, stores and protects your personal data, who we share it with, how long we keep it, and how to reach our grievance contact.' },
};

export default function Page() {
  return (
    <LegalShell updated="December 2026" title='Privacy Policy' path="/privacy">
      <P>This Privacy Policy explains how Income N Filing (&quot;we&quot;, &quot;us&quot;) handles personal data when you use our website, fill in a form, call or message us, or use our services. We handle personal data in line with the Digital Personal Data Protection Act, 2023 and other Indian law that applies to us.</P>
      <H>What we collect</H>
      <P>Details you give us: name, phone number, email address, the service you ask about, your message, and the documents you share so we can do the work (for example PAN, Aadhaar, bank, GST and income details). From your browser: the page you submitted a form on, the page or advertisement that brought you, device and browser type, and anonymous usage statistics. Calls with our team may be recorded for quality and training.</P>
      <H>Why we use it, and your consent</H>
            <ConsentBox />
      <P>We use your details to reply to your enquiry, prepare quotations, deliver the services you ask for, send you status updates, meet legal duties, and improve our website. We do not sell your personal data.</P>
      <H>Email updates</H>
      <P>If you type your email address into the &quot;rule changes by email&quot; form, we keep that address, the page you signed up on, the date, and the notice you were shown. We use it only to send you tax and GST updates, at most one email a week. The list is stored in a database on Cloudflare, which hosts this website. Every email carries an unsubscribe link, and you can also write to support@incomenfiling.com to be removed. After you unsubscribe we keep only the address and the date, so that we do not email you again by mistake.</P>
      <H>Who we share it with</H>
      <P>Only with those who help us deliver the service: Google (Sheets, Drive, Gmail and Analytics) to store records and measure usage, Google Ads (only if you allow cookies) to measure which ads bring enquiries, Microsoft (Clarity, only if you allow cookies) to understand how visitors use the site, Meta (pixel and Conversions API, only if you allow analytics) to measure our ads and enquiries, Cloudflare to host the website, WhatsApp for messaging, tawk.to for the live chat (it loads only when you click the chat button; your chat messages and the details you type into it are kept by tawk.to so our team can reply), and government portals (for example the GST, Income Tax and MCA portals) when we file on your behalf. Online payments are processed by Razorpay: when you pay through the website or a payment link, your name, phone number, email, the service and the amount are shared with Razorpay to create and confirm the payment. Your card, bank or UPI details are entered on Razorpay and are never seen or stored by Income N Filing. We also use trusted service providers for email, calling, enquiry follow-up and client record management. They receive only the details needed for that work. Call bookings are handled by Calendly. You can write to us to ask who has received your data. We may share data when the law requires it.</P>
      <H>How long we keep it</H>
      <P>Enquiries: one year from our last contact with you, if you do not become a client.</P>
      <P>Client records and documents: eight years from the end of the financial year the work relates to, or longer if a notice, appeal or law requires it. After that, we delete them or make them anonymous.</P>
      <H>How we protect it</H>
      <P>Documents are stored in Google Drive and on our own office server. Access is limited to the people who work on your file and the owner, and one person prepares the work while another checks it. No system is perfectly secure, but we take reasonable steps to protect your data.</P>
      <H>If there is a data breach</H>
      <P>If a breach affects your personal data, we will tell you without delay what happened, what it may mean for you, what we are doing and whom to contact. We will also inform the Data Protection Board as the law requires.</P>
      <H id="your-data-choices">Your data choices</H>
      <P>You can withdraw consent, or ask us to show, correct or delete your data. Write to support@incomenfiling.com or WhatsApp +91 78905 94600 from the email or number you gave us, and say what you want. To stop our SMS or RCS messages, you can also reply STOP. You may also nominate someone to use these rights if you die or cannot act yourself. We reply within a reasonable time, and never later than 90 days. Withdrawing consent does not affect work already done. We keep records that the law requires.</P>
      <H>Children</H>
      <P>Our services are for adults. We do not knowingly collect data from anyone under 18 without a parent or guardian.</P>
      <H>Cookies</H>
      <P>See our Cookie Policy for what we use and how to control it.</P>
      <H>Grievance contact</H>
      <P>For any concern about your data, write to us at support@incomenfiling.com or call +91 78905 94600 (Monday to Saturday, 10:00 to 19:00 IST). Our office is 38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment, Kolkata, West Bengal 700039. Please write to us first so we can put it right. We will acknowledge your message and reply with what we have done. If you are not satisfied with the reply, write to the founder, Anish Jhunjhunwala, at anisjhunjhunwala@incomenfiling.com. If you are still not satisfied, you can complain to the Data Protection Board of India.</P>
      <H>Changes</H>
      <P>We may update this policy. The date at the top shows when it was last changed.</P>
    </LegalShell>
  );
}
