import { NextResponse } from "next/server";
import { removeSubscriber } from "@/lib/subscribers";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const token = String(body?.token ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(token)) {
    return NextResponse.json({ error: "This link is not valid. Write to support@incomenfiling.com and we will remove you." }, { status: 400 });
  }
  try {
    const found = await removeSubscriber(token);
    if (!found) {
      return NextResponse.json({ error: "This link is not valid. Write to support@incomenfiling.com and we will remove you." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Unsubscribe failed:", err?.message || "unknown");
    return NextResponse.json({ error: "We could not do that just now. Write to support@incomenfiling.com and we will remove you." }, { status: 502 });
  }
}
