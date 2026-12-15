"use client";
import { usePathname } from "next/navigation";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

// The WhatsApp corner button on every page (owner, 15 Dec 2026). Phones see the
// MobileActionBar instead (globals.css hides .wa-fab below 640px).
// Skipped where a page draws its own: /services (moves it above the picker tray),
// /services/apply (own button).
const SKIP = new Set(["/services", "/services/apply"]);

export function GlobalWhatsApp() {
  const path = usePathname() || "";
  if (SKIP.has(path.replace(/\/$/, "") || "/")) return null;
  return <WhatsAppButton />;
}
