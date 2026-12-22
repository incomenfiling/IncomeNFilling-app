// Serve the pages that Next.js builds ahead of time straight from Cloudflare's static files,
// instead of rendering them again on every visit. Read-only: nothing is revalidated at run time,
// so every change still goes live through a normal deploy. See the playbook, 22 Dec 2026.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
