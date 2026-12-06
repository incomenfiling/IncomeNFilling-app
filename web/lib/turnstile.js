// The Cloudflare Turnstile site key, shared by the browser form and the API route.
//
// Empty means Turnstile is OFF. It is off on purpose: the widget was tried and did
// not return a token in real browsers (key 0x4AAAAAAGFlivQ27t0neXIO).
//
// TO TURN IT ON, IN THIS ORDER, OR EVERY LEAD IS LOST:
//   1. Create a Turnstile widget in Cloudflare and copy BOTH keys.
//   2. Put the site key here and deploy. A site key is public; it belongs in the code.
//   3. Submit the live form and confirm a token actually reaches /api/leads.
//   4. Only then add TURNSTILE_SECRET_KEY as a Worker secret.
//
// Adding the secret while this is empty used to make the route demand a token the page
// never sends, so every enquiry would have been rejected with a 403. The route now
// refuses to enforce unless this key is set too, so that mistake can no longer happen.
export const TURNSTILE_SITE_KEY = "";
