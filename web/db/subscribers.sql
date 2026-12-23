-- Email list for incomenfiling.com (Cloudflare D1 database "inf-subscribers").
-- One row per email address. Nothing is ever deleted by the site: an unsubscribe
-- changes status, so the same address is never mailed again by mistake.
CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'active',      -- active | unsubscribed
  source TEXT NOT NULL DEFAULT 'footer',      -- which form: footer | blog
  page TEXT NOT NULL DEFAULT '/',             -- page the visitor signed up on
  consent_text TEXT NOT NULL,                 -- the exact notice shown at signup
  token TEXT NOT NULL UNIQUE,                 -- used in the unsubscribe link
  created_at TEXT NOT NULL,                   -- UTC, ISO 8601
  unsubscribed_at TEXT,
  resubscribed_at TEXT
);
CREATE INDEX IF NOT EXISTS subscribers_status ON subscribers (status);
