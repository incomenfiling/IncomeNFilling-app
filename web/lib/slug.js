// One slug rule for the whole site. It lived in five copies, which is how
// /pricing/gst/gst-return-filing-gstr-1-and-3b- ended up with a trailing
// hyphen: a name ending in a bracket leaves one behind. Sitemap, llms.txt,
// the route and the on-page anchors must all agree, or a listed URL 404s.
export const priceSlug = (n) =>
  String(n).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
