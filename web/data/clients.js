// Clients from the "Our Clients" page of the company brochure.
//
// Only entries with `brand: true` are shown. Those six carry the company's own
// logo (a wordmark or a designed mark) taken from the brochure. The rest were
// printed in the brochure with generic stock clipart - a drawing of a saree, a
// plain anchor, a caduceus - which is not those companies' artwork and reads as
// filler on a logo wall. Their names are kept here so the list is not lost: set
// `brand: true` once the client sends a real logo file.
//
// Display names follow the wordmark in the logo rather than the legal name, so
// the picture and the caption say the same thing.
export const CLIENT_LOGOS = [
  { name: "SMND Developers", logo: "/clients/smnd-developers.webp", brand: true },
  { name: "Farming India", logo: "/clients/farming-india.webp", brand: true },
  { name: "Kesharwani Interiors", logo: "/clients/kesharwani-interiors.webp", brand: true },
  { name: "Gowebbly", logo: "/clients/gowebbly.webp", brand: true },
  { name: "Sher Bazzar", logo: "/clients/sher-bazzar.webp", brand: true },
  { name: "Npk-knots Marine Services", logo: "/clients/npk-knots-marine.webp", brand: true },

  // Awaiting a real logo file from the client.
  { name: "Vulmac Electrical Industries", logo: "/clients/vulmac-electrical.webp" },
  { name: "Bina Saree Center", logo: "/clients/bina-saree-center.webp" },
  { name: "Tirupati Vastralaya", logo: "/clients/tirupati-vastralaya.webp" },
  { name: "Skyrise Traders and Industries", logo: "/clients/skyrise-traders.webp" },
  { name: "Seavision Maritime Pvt. Ltd.", logo: "/clients/seavision-maritime.webp" },
  { name: "Sensea Mercantile Academy Pvt. Ltd.", logo: "/clients/sensea-mercantile.webp" },
  { name: "JP Electrical", logo: "/clients/jp-electrical.webp" },
  { name: "Loknath Medical", logo: "/clients/loknath-medical.webp" },
  { name: "RGV Agro Pvt. Ltd.", logo: "/clients/rgv-agro.webp" },
];

// The wall shows only real logos.
export const BRAND_CLIENTS = CLIENT_LOGOS.filter((c) => c.brand);
