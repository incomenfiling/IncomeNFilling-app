import { NextResponse } from "next/server";

// Where the Content-Security-Policy-Report-Only policy in next.config.mjs sends
// its violations. Without this the policy reported to nobody: the browser wrote
// to its own console and the report was gone, so "read the reports before
// enforcing script-src" could never actually happen.
//
// Browsers send either the old `application/csp-report` shape (one report under
// "csp-report") or the newer Reporting API shape (an array of reports). Both are
// handled. The endpoint only logs: it stores nothing and answers every request
// the same way, so it cannot be used to probe the site.
export const runtime = "edge";

const FIELDS = ["blocked-uri", "violated-directive", "effective-directive", "document-uri", "disposition"];

function line(r) {
  if (!r || typeof r !== "object") return null;
  const b = r.body && typeof r.body === "object" ? r.body : r;
  const out = {};
  for (const f of FIELDS) {
    const v = b[f] ?? b[f.replace(/-([a-z])/g, (m, c) => c.toUpperCase())];
    if (v) out[f] = String(v).slice(0, 300);
  }
  return Object.keys(out).length ? out : null;
}

export async function POST(request) {
  try {
    // Cap the body: a report is small, and this endpoint is public.
    const raw = (await request.text()).slice(0, 16000);
    const data = JSON.parse(raw);
    const reports = Array.isArray(data) ? data : [data["csp-report"] ?? data];
    for (const r of reports.slice(0, 10)) {
      const l = line(r);
      if (l) console.warn("CSP violation:", JSON.stringify(l));
    }
  } catch {
    // A malformed or oversized report is not worth an error response.
  }
  return new NextResponse(null, { status: 204 });
}
