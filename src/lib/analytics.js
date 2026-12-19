import { track as vercelTrack } from "@vercel/analytics";

// Custom events show up in Vercel Analytics (enable it in the Vercel dashboard).
export function track(eventName, properties) {
  try {
    vercelTrack(eventName, properties);
  } catch {
    /* analytics must never break the page */
  }
}
