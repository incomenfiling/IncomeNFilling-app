// Email list, kept in the Cloudflare D1 database "inf-subscribers" (binding
// SUBSCRIBERS_DB in wrangler.jsonc, table in db/subscribers.sql).
// Server only. To move the list elsewhere later, change only this file.
import { getCloudflareContext } from "@opennextjs/cloudflare";

import { SUBSCRIBE_NOTICE } from "@/lib/subscribeNotice";

function db() {
  const d = getCloudflareContext().env.SUBSCRIBERS_DB;
  if (!d) throw new Error("SUBSCRIBERS_DB binding is missing");
  return d;
}

// Adds the address, or switches it back on if it had unsubscribed. An address
// already on the list is left exactly as it is.
export async function addSubscriber({ email, source, page }) {
  const now = new Date().toISOString();
  await db()
    .prepare(
      `INSERT INTO subscribers (email, status, source, page, consent_text, token, created_at)
       VALUES (?1, 'active', ?2, ?3, ?4, ?5, ?6)
       ON CONFLICT(email) DO UPDATE SET status = 'active', resubscribed_at = ?6, consent_text = ?4
       WHERE subscribers.status = 'unsubscribed'`
    )
    .bind(email, source, page, SUBSCRIBE_NOTICE, crypto.randomUUID(), now)
    .run();
}

// True when a row was switched off (or already was); false for an unknown token.
export async function removeSubscriber(token) {
  const r = await db()
    .prepare(
      `UPDATE subscribers SET unsubscribed_at = CASE WHEN status = 'active' THEN ?2 ELSE unsubscribed_at END, status = 'unsubscribed'
       WHERE token = ?1`
    )
    .bind(token, new Date().toISOString())
    .run();
  return (r.meta?.changes || 0) > 0;
}
