// Tells Bing (and the search and AI tools that use IndexNow) which blog URLs changed.
// Run by .github/workflows/indexnow.yml after data/posts.js changes. No secret is needed:
// the key is the public file web/public/<KEY>.txt.
// Usage: node scripts/indexnow.mjs <current posts file> [previous posts file]
//        with no previous file, every blog URL is sent.
import { pathToFileURL } from "node:url";

const HOST = "incomenfiling.com";
const KEY = "87ff48890886f6c705b226f64c7d21de";
const [curFile, prevFile] = process.argv.slice(2);
if (!curFile) { console.error("current posts file missing"); process.exit(1); }

const load = async (f) => (await import(pathToFileURL(f).href)).POSTS;
const cur = await load(curFile);
let prev = null;
if (prevFile) { try { prev = await load(prevFile); } catch { prev = null; } }

const slugs = new Set();
if (!prev) cur.forEach((p) => slugs.add(p.slug));
else {
  const before = new Map(prev.map((p) => [p.slug, JSON.stringify({ ...p, image: undefined })]));
  for (const p of cur) {
    if (before.get(p.slug) !== JSON.stringify({ ...p, image: undefined })) slugs.add(p.slug);
    before.delete(p.slug);
  }
  for (const gone of before.keys()) slugs.add(gone); // removed post: its URL now redirects
}
if (slugs.size === 0) { console.log("No blog URL changed. Nothing sent."); process.exit(0); }

const urlList = [`https://${HOST}/blog`, ...[...slugs].map((s) => `https://${HOST}/blog/${s}`)];
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow answered ${res.status} for ${urlList.length} URLs:`);
urlList.forEach((u) => console.log("  " + u));
if (res.status !== 200 && res.status !== 202) { console.error(await res.text()); process.exit(1); }
