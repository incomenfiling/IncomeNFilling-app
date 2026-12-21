export const STEPS = [
  { n: "01", t: "Tell us what you need", d: "Tell us what you need by call, WhatsApp or the form. We note your case and fix the fee in writing." },
  { n: "02", t: "We prepare and check", d: "We collect your documents, prepare the filing and have a second person check it. You get an update at each step." },
  { n: "03", t: "You get the proof", d: "You get the acknowledgement or certificate as proof, and a reminder before the next due date." },
];

export const WHY_CHOOSE_US = [
  { icon: "VER", title: "Two people check every file", description: "One person prepares your file and a second person checks it, before filing and again after. The owner also checks files at random." },
  { icon: "CMP", title: "Always in the loop", description: "Your documents in one place, progress you can see, and proof sent once your work is filed." },
  { icon: "LNG", title: "No language gap", description: "Explain your requirement in the language you are most comfortable with, and we will walk you through the process in plain words." },
];

export const ABOUT_CHECKS = [
  { icon: "M9 12l2 2 4-4", t: "Comprehensive Filings & Registrations" },
  { icon: "M9 12l2 2 4-4", t: "Dedicated Tax & Compliance Advisors" },
  { icon: "M9 12l2 2 4-4", t: "End-to-End Business Support" },
  { icon: "M9 12l2 2 4-4", t: "Transparent, Fixed Pricing" },
];

export const ABOUT_STATS = [
  { n: "2017", l: "Established" },
  { n: "500+", l: "Clients served" },
  { n: "4.9★", l: "Google rating" },
];

// Offices with a verified Google Business Profile, plus Bengaluru: the owner confirmed on
// 21 Dec 2026 that it is a staffed office and chose to keep its address published while
// Google verification is pending. Hyderabad and Mumbai are teams with no published address.
// Addresses and phone must match the GBP exactly (NAP consistency).
export const OFFICES = [
  { city: "Kolkata", region: "West Bengal 700039", addr: "38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment", phone: "+91 78905 94600", head: true, page: "/kolkata", lnglat: [88.3794836, 22.5234814], maps: "https://maps.google.com/maps?cid=14165944841428699660" },
  { city: "Ahmedabad", region: "Gujarat 380061", addr: "6, Shri Nath Nagar Society, Near Karmachari Char Rasta, Karmachari Nagar, Near Panchdev Mahadev Mandir, Ghatlodia", phone: "+91 78905 94600", page: "/ahmedabad", lnglat: [72.542292, 23.065305], maps: "https://maps.google.com/maps?cid=7106912742210531539" },
  { city: "Bengaluru", region: "Karnataka 560103", addr: "J402A, Rohan Iksha, Bhoganahalli Road, Bhoganhalli", phone: "+91 78905 94600", page: "/bangalore", maps: "https://www.google.com/maps/search/?api=1&query=Income+N+Filing+J402A+Rohan+Iksha+Bhoganahalli+Road+Bengaluru+560103" },
  { city: "Bhagalpur", region: "Bihar 812001", addr: "Opposite Dr R N Jha Clinic, Near Head Post Office", phone: "+91 78905 94600", page: "/bhagalpur", lnglat: [86.941155, 25.2429452], maps: "https://maps.google.com/maps?cid=13444683956699863702" },
];

export const METROS = [
  { city: "Delhi", lnglat: [77.209, 28.6139] },
  { city: "Mumbai", lnglat: [72.8777, 19.076] },
  { city: "Bengaluru", lnglat: [77.5946, 12.9716] },
  { city: "Chennai", lnglat: [80.2707, 13.0827] },
  { city: "Hyderabad", lnglat: [78.4867, 17.385] },
  { city: "Ahmedabad", lnglat: [72.5714, 23.0225] },
  { city: "Pune", lnglat: [73.8567, 18.5204] },
  { city: "Jaipur", lnglat: [75.7873, 26.9124] },
];

export const WHATSAPP_NUMBER = "917890594600";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "+91 78905 94600";
// Razorpay Payment Page "Make Payment to Income N Filing" (customer enters the amount in our written quote).
export const PAY_URL = "https://rzp.io/rzp/7K45UHY";
export const BOOKING_URL = "https://calendly.com/incomenfiling_/20min";

// WhatsApp links that open with the subject already written, because a blank chat makes the
// visitor explain themselves and makes the team ask what they were looking at.
// Rule: prefill wherever the page knows its subject (a service, group, plan, tool or city).
// Leave the bare URL for the global floating button and the sticky bar, which have none.
export const whatsappWith = (text) => (text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL);
export const whatsappFor = (what) => whatsappWith(what ? `Hi, I would like a quote for ${what}.` : "");
export const PHONE_HREF = "tel:+917890594600";
export const EMAIL = "support@incomenfiling.com";
export const ADDRESS_LINE = "38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment, Kolkata, West Bengal 700039";
export const MAPS_URL = "https://www.google.com/maps?cid=14165944841428699660";
export const SOCIAL_LINKS = {
  Facebook: "https://www.facebook.com/INCOMENFILING",
  Instagram: "https://www.instagram.com/incomenfiling/",
  LinkedIn: "https://www.linkedin.com/company/incomenfiling/",
  X: "https://x.com/incomenfiling",
  YouTube: "https://www.youtube.com/channel/UCEOCg1sR6gl1nGg5XkytcPg",
};
