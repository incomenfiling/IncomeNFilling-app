// City hubs. Only Kolkata has a hub page for now; add other cities only when a real office address is confirmed.
export const CITIES = {
  kolkata: {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    path: "/kolkata",
    filing: {
      h: "ITR and GST filing from our Kolkata head office",
      paras: [
        "Kolkata is where the firm started in 2017 and where most files are prepared and checked. From here we file income tax returns for salaried people, professionals, traders and firms, and handle GST registration and the monthly returns for businesses across the city.",
      ],
      send: [
        { h: "For an income tax return, send these first", items: [
          "The salary TDS certificate if you are salaried (Form 16; Form 130 from tax year 2026-27), or the year's bank statements and books if you run a business or practice",
          "Your Annual Information Statement (AIS) and Form 26AS, or access to the income tax portal so that we can download them",
          "Last year's return and computation, if another person filed it",
        ] },
        { h: "For GST registration, send these first", items: [
          "PAN and Aadhaar of the owner, partners or directors",
          "Proof of the business address in West Bengal: an electricity bill or property tax receipt, with the rent agreement or the owner's consent letter",
          "Bank account proof, and the partnership deed or incorporation certificate where there is one",
        ] },
      ],
    },
    faqs: [
      { q: "Where is the Income N Filing office in Kolkata?", a: "Our head office is at New Ballygunge Palace, Kolkata: 38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment, Kolkata, West Bengal 700039." },
      { q: "What are your office hours?", a: "Monday to Saturday, 10:00 to 19:00 IST." },
      { q: "Do you only work with clients in Kolkata?", a: "No. We serve clients across India. Most work is done online by phone, WhatsApp and shared folders, and you are welcome to visit the Kolkata office." },
      { q: "Is the fee different at the head office?", a: "No. The fee is the same in every city and is published on our price pages. You can choose a plan and pay online from the ITR filing page, or we confirm the fee in writing first and send a payment link." },
      { q: "How do I start?", a: "Book a 20-minute call or message us on WhatsApp. We confirm the scope, documents and fee in writing before we start." },
      { q: "How is my work checked?", a: "Every file is prepared by one person and checked by another, before and after filing." },
    ],
  },
};
