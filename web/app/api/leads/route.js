import { NextResponse } from "next/server";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { sendLeadToCRM } from "@/lib/crm";
import { sendLeadToBackup } from "@/lib/leadBackup";
import { sendMetaLead } from "@/lib/capi";

const clip = (v, n) => String(v ?? "").trim().slice(0, n);
// Stop spreadsheet formula injection: a leading = + - @ would run as a formula in Sheets.
const safe = (v) => (/^[=+\-@\t\r]/.test(v) ? "'" + v : v);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (body && body.website) {
    return NextResponse.json({ ok: true });
  }

  // Cloudflare Turnstile: enforced only when BOTH halves are configured - the Worker
  // secret AND the site key the browser needs to mint a token. With the secret alone the
  // route would demand a token no page ever sends and reject every genuine enquiry with
  // a 403, silently. See lib/turnstile.js for the order to switch it on.
  const secretKey = TURNSTILE_SITE_KEY ? process.env.TURNSTILE_SECRET_KEY : null;
  if (secretKey) {
    const token = clip(body?.turnstileToken, 2048);
    let pass = false;
    if (token) {
      try {
        const ip = request.headers.get("CF-Connecting-IP") || "";
        const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ secret: secretKey, response: token, remoteip: ip }),
        });
        pass = (await r.json()).success === true;
      } catch {
        pass = false;
      }
    }
    if (!pass) {
      return NextResponse.json({ error: "Verification failed. Please retry." }, { status: 403 });
    }
  }

  // Timing check. Our own forms always send `elapsed` (lib/postLead.js), so a post with
  // no timing at all did not come from a page of ours: pretend success and drop it.
  const elapsed = Number(body?.elapsed);
  if (!Number.isFinite(elapsed)) {
    return NextResponse.json({ ok: true });
  }
  // Under 0.8s nobody has read the form, let alone typed in it.
  if (elapsed < 800) {
    return NextResponse.json({ ok: true });
  }
  // Between 0.8s and 3s a real person using browser autofill can submit. The old floor
  // was 3s and threw those away behind a success message, so the enquiry vanished and
  // the customer thought it had been sent. Deliver them now, flagged for the caller.
  const fastSubmit = elapsed < 3000;

  // Link spam: real enquiries rarely contain more than one link.
  if ((String(body?.notes ?? "").match(/https?:\/\//gi) || []).length > 2) {
    return NextResponse.json({ ok: true });
  }

  const name = safe(clip(body?.name, 120));
  const phone = clip(body?.phone, 30);
  const consentNote = body?.consent === true ? "consent ticked" : "consent notice shown";
  const email = safe(clip(body?.email, 120));
  const property = safe(clip(body?.property, 600));
  const notes0 = safe(clip(body?.notes, 1800));
  const utm = body?.utm && typeof body.utm === "object" ? Object.entries(body.utm).slice(0, 8).map(([k, v]) => `${clip(k, 20)}=${clip(v, ["gclid", "gbraid", "wbraid"].includes(k) ? 200 : 60)}`).join(" ") : "";
  // The caller reads this column, so keep it short: the page, any campaign, the
  // consent record and the lead id. The browser string, referrer and policy
  // version used to be glued on here and buried the customer's own words.
  // Same id on the retry, so a duplicate row can be spotted and removed in the Sheet.
  const leadId = Math.random().toString(36).slice(2, 8);
  const meta = `[${clip(body?.pageUrl, 60) || "/"}${utm ? " | " + utm : ""} | ${consentNote === "consent ticked" ? "consent" : "notice shown"}${fastSubmit ? ` | CHECK: submitted in ${Math.round(elapsed)}ms` : ""} | id ${leadId}]`;
  const notes = (notes0 ? notes0 + " " : "") + meta;
  const source = clip(body?.source, 40) || "website";

  if (!name || (!phone && !email)) {
    return NextResponse.json({ error: "name and (phone or email) are required" }, { status: 400 });
  }
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (phone) {
    let d = phone.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    const intl = phone.trim().startsWith("+") && !phone.trim().startsWith("+91");
    // Once the 0 or the +91 is off, an Indian number is 10 digits: a mobile
    // starts 6-9, a landline starts with its STD code (1-8). The old rule
    // allowed mobiles only, so a client who gave the office landline was
    // turned away with no way through and the lead was simply lost.
    const repeated = /^(\d)\1{9}$/.test(d);
    if ((intl && (d.length < 8 || d.length > 15)) || (!intl && (!/^[1-9]\d{9}$/.test(d) || repeated))) {
      return NextResponse.json({ error: "Please enter a valid 10-digit phone number: a mobile, or a landline with its STD code" }, { status: 400 });
    }
  }

  // A lead must not be lost to a webhook hiccup. Two back-to-back attempts were
  // effectively one: a webhook that is briefly down is still down a millisecond
  // later. Three attempts with a short, growing wait ride out the usual blips.
  const RETRY_WAIT_MS = [0, 400, 1200];
  for (let attempt = 0; attempt < RETRY_WAIT_MS.length; attempt++) {
    if (RETRY_WAIT_MS[attempt]) await new Promise((r) => setTimeout(r, RETRY_WAIT_MS[attempt]));
    try {
      await sendLeadToCRM({ name, phone, email, property, notes, source });
      // Server-side Meta Conversions API lead (only when the visitor allowed analytics and the secret is set). Never blocks the lead.
      if (body?.adsConsent === true) {
        await sendMetaLead({
          eventId: clip(body?.eventId, 60), phone, email, name, source,
          url: "https://incomenfiling.com" + (clip(body?.pageUrl, 120) || "/"),
          fbp: clip(body?.fbp, 100), fbc: clip(body?.fbc, 200),
          ip: request.headers.get("CF-Connecting-IP") || "", ua: request.headers.get("user-agent") || "",
        }).catch(() => {});
      }
      return NextResponse.json({ ok: true });
    } catch (err) {
      if (attempt === RETRY_WAIT_MS.length - 1) {
        console.error("Lead submission failed after retries:", err?.message || "unknown");
        // Last-resort copy. The sheet never got this enquiry, so write it to the Worker's
        // own log, where it can be read back and entered by hand. One line, one marker
        // to search for. The form also offers the customer a ready-written WhatsApp.
        console.error("LEAD_BACKUP " + JSON.stringify({ at: new Date().toISOString(), name, phone, email, service: property, message: notes, source }));
        // Second copy, through a separate receiver on a different Google account. If it
        // lands, the enquiry is safe and sales@ has been emailed, so the customer sees the
        // normal success message instead of an error.
        if (await sendLeadToBackup({ name, phone, email, property, notes, source })) {
          return NextResponse.json({ ok: true });
        }
      }
    }
  }
  return NextResponse.json({ error: "We could not save your request. Please WhatsApp us on +91 78905 94600." }, { status: 502 });
}
