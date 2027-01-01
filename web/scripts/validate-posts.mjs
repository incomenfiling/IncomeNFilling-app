// Checks data/posts.js before a blog push. Run: node scripts/validate-posts.mjs
// Exits 1 with a list of problems if any post would break the build or the page.
import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const { POSTS } = await import(join(root, "data/posts.js"));
const { SERVICE_PAGES } = await import(join(root, "data/servicePages.js"));

const errors = [];
const err = (slug, msg) => errors.push(`${slug || "(no slug)"}: ${msg}`);
const warnings = [];
const warn = (slug, msg) => warnings.push(`${slug}: ${msg}`);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const BLOCKS = new Set(["h2", "p", "ul", "faq", "takeaways", "table", "sources"]);
const BANNED = /\b(chartered accountant|CA firm|guarantee[ds]?|no\.?\s?1|number one|100%|hassle[- ]free|cheapest)\b/i;
const { MODULE_EXTRAS } = await import(join(root, "data/moduleExtras.js"));
// Service pages plus the module hub pages (/services/gst-compliance, /services/income-tax, ...).
const serviceSlugs = new Set([...SERVICE_PAGES.map((s) => s.slug), ...Object.keys(MODULE_EXTRAS || {})]);
const postSlugs = new Set();

// Internal paths that exist as routes (top-level app folders) plus dynamic ones checked below.
const appDirs = new Set(readdirSync(join(root, "app"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name));
const LINK_RE = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)/g;
const allSlugs = new Set(POSTS.map((p) => p.slug));

function checkLinks(slug, text) {
  if (typeof text !== "string") return;
  for (const m of text.matchAll(LINK_RE)) {
    const href = m[2];
    if (!href.startsWith("/")) continue;
    const parts = href.split(/[?#]/)[0].split("/").filter(Boolean);
    if (!parts.length) continue;
    if (parts[0] === "blog" && parts[1] && !allSlugs.has(parts[1])) err(slug, `link to missing post ${href}`);
    else if (parts[0] === "services" && parts[1] && !serviceSlugs.has(parts[1]) && !existsSync(join(root, "app/services", parts[1]))) {
      // module hub pages are generated from categories; only flag when no static page and no service page match
      err(slug, `check link ${href} (not a service page slug)`);
    } else if (!appDirs.has(parts[0])) err(slug, `link to unknown page ${href}`);
  }
  if (/\]\(http:\/\//.test(text)) err(slug, "use https links only");
}

function texts(b) {
  if (b.p) return [b.p];
  if (b.ul) return b.ul;
  if (b.takeaways) return b.takeaways;
  if (b.faq) return b.faq.flatMap((f) => [f.q, f.a]);
  if (b.table) return [b.table.caption, ...b.table.head, ...b.table.rows.flat()];
  if (b.h2) return [b.h2];
  return [];
}

for (const p of POSTS) {
  const s = p.slug;
  if (!s || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) err(s, "slug missing or not lowercase-hyphen");
  if (postSlugs.has(s)) err(s, "duplicate slug");
  postSlugs.add(s);
  for (const k of ["title", "description", "date"]) if (!p[k] || typeof p[k] !== "string") err(s, `missing ${k}`);
  if (p.date && !DATE.test(p.date)) err(s, "date must be YYYY-MM-DD");
  if (p.updated && !DATE.test(p.updated)) err(s, "updated must be YYYY-MM-DD");
  if (p.updated && p.date && p.updated < p.date) err(s, "updated is before date");
  if (p.description && p.description.length > 160) warn(s, `description is ${p.description.length} chars (max 160)`);
  if (p.metaTitle && p.metaTitle.length > 70) warn(s, `metaTitle is ${p.metaTitle.length} chars (max 70)`);
  if (p.service && !serviceSlugs.has(p.service)) err(s, `service "${p.service}" is not a slug in data/servicePages.js`);
  if (!Array.isArray(p.body) || !p.body.length) { err(s, "body missing or empty"); continue; }
  const words = [];
  const heads = [];
  let faqCount = 0;
  for (const [i, b] of p.body.entries()) {
    const keys = Object.keys(b);
    if (keys.length !== 1 || !BLOCKS.has(keys[0])) { err(s, `block ${i} has unknown type ${keys.join(",")}`); continue; }
    if (b.ul && !Array.isArray(b.ul)) err(s, `block ${i} ul must be an array`);
    if (b.takeaways && !Array.isArray(b.takeaways)) err(s, `block ${i} takeaways must be an array`);
    if (b.faq) {
      if (!Array.isArray(b.faq) || b.faq.some((f) => !f.q || !f.a)) err(s, `block ${i} faq needs q and a`);
      else { faqCount += b.faq.length; if (new Set(b.faq.map((f) => f.q)).size !== b.faq.length) err(s, "duplicate FAQ question"); }
    }
    if (b.table && (!Array.isArray(b.table.head) || !Array.isArray(b.table.rows) || b.table.rows.some((r) => r.length !== b.table.head.length))) err(s, `block ${i} table rows must match head length`);
    if (b.sources && (!Array.isArray(b.sources) || b.sources.some((x) => !x.name || !/^https:\/\//.test(x.url || "")))) err(s, `block ${i} sources need name and https url`);
    for (const t of texts(b)) {
      if (typeof t !== "string") continue;
      words.push(t);
      if (b.h2) heads.push(t);
      checkLinks(s, t);
      if (/—/.test(t)) err(s, "em dash found");
      if (/[​-‍ ﻿]/.test(t)) err(s, "hidden or non-breaking space found");
      if (BANNED.test(t)) err(s, `banned wording: "${t.match(BANNED)[0]}"`);
    }
  }
  // Title and description are read by Google and by people: same wording rules as the body.
  for (const t of [p.title, p.metaTitle, p.description]) {
    if (typeof t !== "string") continue;
    if (/—/.test(t)) err(s, "em dash found in title or description");
    if (BANNED.test(t)) err(s, `banned wording in title or description: "${t.match(BANNED)[0]}"`);
  }
  p.wordCount = words.join(" ").replace(LINK_RE, "$1").split(/\s+/).filter(Boolean).length;
  p._texts = words;
  p._heads = heads;
  if (faqCount > 0 && faqCount < 3) err(s, "FAQ needs at least 3 questions if present");
}

const top = POSTS[0];
// --check=<slug>: the post just written or refreshed must have at least 700 words.
const arg = process.argv.find((a) => a.startsWith("--check="));
if (arg) {
  const t = POSTS.find((p) => p.slug === arg.slice(8));
  if (!t) err(arg.slice(8), "post not found in data/posts.js");
  else {
    if (t.wordCount < 700) err(t.slug, `only ${t.wordCount} words (min 700)`);
    else if (t.wordCount < 900) warn(t.slug, `${t.wordCount} words: a NEW post needs 900 (700 is allowed only for a deadline post)`);
    // Stricter wording and voice checks, applied only to the post being published,
    // so older posts never block a new one.
    const STRICT = /(?<![-\w])free\b|\bbest\b|\btop[- ]rated\b|\bgst practitioner\b|\baudit firm\b|\bkasba\b/i;
    // Words that go out of date while the post stays live (a new post fails, an older one warns).
    const fresh = t.date && (Date.now() - new Date(t.date).getTime()) < 4 * 86400000;
    const newErr = fresh ? err : warn;
    const STALE = /\b(this month|last month|next month|last week|next week|(?:date|deadline|instalment|window) is close|coming soon|recently announced)\b/i;
    for (const x of [t.title, t.metaTitle, t.description].filter(Boolean)) {
      const m = x.match(STRICT);
      if (m) err(t.slug, `banned wording in title or description: "${m[0]}"`);
      if (STALE.test(x)) newErr(t.slug, `wording that goes out of date in title or description: "${x.match(STALE)[0]}"`);
    }
    for (const x of t._texts) {
      const st = x.match(STALE);
      if (st) newErr(t.slug, `wording that goes out of date: "${st[0]}" in "${x.slice(0, 60)}" (write the date)`);
    }
    for (const x of t._texts) {
      const plain = x.replace(LINK_RE, "$1");
      const m = plain.match(STRICT);
      if (m) err(t.slug, `banned wording: "${m[0]}" in "${plain.slice(0, 60)}"`);
      if (/ {2,}/.test(plain)) err(t.slug, `double space in "${plain.slice(0, 60)}"`);
      if (/\u2026|\.\.\./.test(plain)) err(t.slug, `ellipsis in "${plain.slice(0, 60)}"`);
      if (/!/.test(plain)) err(t.slug, `exclamation mark in "${plain.slice(0, 60)}"`);
      if (/\bwe see\b|\bin our files\b|\bin our experience\b/i.test(plain)) warn(t.slug, `experience claim, allowed only if the owner gave it: "${plain.slice(0, 60)}"`);
    }
    // Linkage: a new post must name its service page and link to it in the text.
    const body = t._texts.join(" ");
    const inner = [...body.matchAll(LINK_RE)].map((m) => m[2]).filter((h) => h.startsWith("/"));
    const linkFlag = t.date && (Date.now() - new Date(t.date).getTime()) < 4 * 86400000 ? err : warn;
    if (!t.service) linkFlag(t.slug, "no service field: the post will not show on any service page");
    else if (!inner.some((h) => h.split(/[?#]/)[0] === `/services/${t.service}`)) linkFlag(t.slug, `no in-text link to /services/${t.service}`);
    // The paid service page must be linked in the first half of the article (sources and FAQ not counted).
    if (t.service) {
      const art = t.body.filter((b) => !b.faq && !b.sources && !b.takeaways).flatMap(texts).filter((x) => typeof x === "string").join(" ");
      const at = art.indexOf(`](/services/${t.service}`);
      if (at >= 0 && at > art.length / 2) newErr(t.slug, `first link to /services/${t.service} is ${Math.round((at / art.length) * 100)}% down (must be in the first half)`);
      const n = [...body.matchAll(LINK_RE)].filter((m) => m[2].split(/[?#]/)[0] === `/services/${t.service}`).length;
      if (n > 2) warn(t.slug, `${n} links to its own service page (2 at most)`);
    }
    // Required parts of a new post.
    const has = (k) => t.body.some((b) => b[k]);
    if (!has("takeaways")) newErr(t.slug, "no key takeaways block");
    if (!has("sources")) newErr(t.slug, "no official sources block");
    if (!has("faq")) newErr(t.slug, "no FAQ block");
    if (!has("table")) warn(t.slug, "no table");
    if (!/\b(example|illustration)\b/i.test(body)) warn(t.slug, "no worked example (give the reason in Blog Queue column P)");
    if (!/\bmistakes?\b/i.test(t._heads.join(" "))) warn(t.slug, "no common mistakes heading (give the reason in Blog Queue column P)");
    if (new Set(inner).size < 2) linkFlag(t.slug, `only ${new Set(inner).size} internal link(s) in the text (need 2 or more)`);
    const q = t._heads.filter((h) => h.trim().endsWith("?")).length;
    // A new post fails on this; an older post being refreshed or re-titled only warns,
    // because the body of a ranking post is not rewritten for it.
    const isNew = t.date && (Date.now() - new Date(t.date).getTime()) < 4 * 86400000;
    const flag = isNew ? err : warn;
    if (t._heads.length && q * 2 > t._heads.length) flag(t.slug, `${q} of ${t._heads.length} headings are questions (max half)`);
  }
}
console.log(`Posts: ${POSTS.length}. Newest: ${top?.slug} (${top?.wordCount} words).`);
if (warnings.length) console.log("WARN (does not block)\n- " + warnings.join("\n- "));
if (errors.length) {
  console.error("FAIL\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("PASS");
