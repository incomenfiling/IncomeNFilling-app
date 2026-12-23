export const SITE_URL = "https://incomenfiling.com";
export const SITE_NAME = "Income N Filing";
export const PHONE_E164 = "+917890594600";
export const EMAIL_ADDR = "support@incomenfiling.com";

// Address and coordinates come from the Google Business Profile (New Ballygunge Palace, Kolkata).
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment",
  addressLocality: "Kolkata",
  addressRegion: "West Bengal",
  postalCode: "700039",
  addressCountry: "IN",
};
const GEO = { "@type": "GeoCoordinates", latitude: 22.5234814, longitude: 88.3794836 };
const MAPS_URL = "https://www.google.com/maps?cid=14165944841428699660";

export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
// Founder as one node, reused as blog author. Never add a credential or "CA" here (owner rule).
export const FOUNDER = { "@type": "Person", "@id": FOUNDER_ID, name: "Anish Jhunjhunwala", jobTitle: "Founder", url: `${SITE_URL}/about` };

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "AccountingService", "Organization"],
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: "IncomeNFiling",
        knowsAbout: [
          "Income tax return filing", "GST registration", "GST return filing", "TDS return filing",
          "Accounting in Tally", "ROC annual filing", "Company registration", "LLP registration",
          "Digital Signature Certificate", "Professional tax", "NRI income tax", "FSSAI licence",
          "Import Export Code", "Trademark registration", "Udyam MSME registration", "Payroll", "ISO certification",
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/logo.jpg`,
        image: `${SITE_URL}/logo.jpg`,
        description:
          "Income N Filing is a tax and compliance firm at New Ballygunge Palace, Kolkata, founded in 2017 by Anish Jhunjhunwala. Every client file has a maker and a separate checker, reviewed before and after filing. Services: ITR and GST filing, TDS, company registration and accounting for individuals and businesses across India.",
        telephone: PHONE_E164,
        email: EMAIL_ADDR,
        foundingDate: "2017",
        taxID: "19ASWPJ9651J1ZQ",
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50 },
        founder: {
          ...FOUNDER,
          sameAs: [
            "https://www.linkedin.com/in/anish-jhunjhunwala",
            "https://www.youtube.com/@anisjhunjhunwala22",
          ],
        },
        areaServed: [
          { "@type": "City", name: "Kolkata" },
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "City", name: "Bhagalpur" },
          { "@type": "City", name: "Bengaluru" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "AdministrativeArea", name: "West Bengal" },
          { "@type": "AdministrativeArea", name: "Gujarat" },
          { "@type": "AdministrativeArea", name: "Bihar" },
          { "@type": "AdministrativeArea", name: "Karnataka" },
          { "@type": "Country", name: "India" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        address: ADDRESS,
        geo: GEO,
        hasMap: MAPS_URL,
        sameAs: [
          "https://www.facebook.com/INCOMENFILING",
          "https://www.instagram.com/incomenfiling/",
          "https://www.linkedin.com/company/incomenfiling/", "https://clutch.co/profile/income-n-filing",
          "https://www.youtube.com/channel/UCEOCg1sR6gl1nGg5XkytcPg",
          "https://x.com/incomenfiling",
          MAPS_URL,
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: PHONE_E164,
            email: EMAIL_ADDR,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "IncomeNFiling",
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function jsonLd(obj) {
  // Escape "<" so content can never close the script tag.
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}
