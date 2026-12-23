import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/subscribers";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v, n) => String(v ?? "").trim().slice(0, n);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  // Same bot checks as the enquiry form: a hidden field real visitors never fill,
  // and a timer our own form always sends. Bots get a success they cannot tell apart.
  if (body?.website) return NextResponse.json({ ok: true });
  const elapsed = Number(body?.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < 800) return NextResponse.json({ ok: true });

  const email = clip(body?.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const source = body?.source === "blog" ? "blog" : "footer";
  const page = clip(body?.page, 120).replace(/[^\w\-/.]/g, "") || "/";

  try {
    await addSubscriber({ email, source, page });
    // The answer is the same whether the address is new or already listed, so the
    // form cannot be used to find out who is on the list.
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Subscribe failed:", err?.message || "unknown");
    // Last-resort copy in the Worker log, so the address can be added by hand.
    console.error("SUBSCRIBE_BACKUP " + JSON.stringify({ at: new Date().toISOString(), email, source, page }));
    return NextResponse.json({ error: "We could not add you just now. Please try again in a minute." }, { status: 502 });
  }
}
