import { toast } from "sonner";
import { track } from "@/lib/analytics";

export const INTRO_SEEN_KEY = "amanda_intro_seen_v1";

export const PRICES = {
  first: 80,
  firstOriginal: 100,
  followUp: 200,
};

// Amanda's Stripe Payment Links (Stripe dashboard > Payment Links).
// Set them in Vercel as VITE_STRIPE_FIRST_CHAT_LINK / VITE_STRIPE_FOLLOW_UP_LINK,
// or paste them directly between the quotes below.
export const PAYMENT_LINKS = {
  firstChat: import.meta.env.VITE_STRIPE_FIRST_CHAT_LINK || "",
  followUp: import.meta.env.VITE_STRIPE_FOLLOW_UP_LINK || "",
};

export function openCheckout(kind) {
  track("purchase_click", { product: kind });
  const url = PAYMENT_LINKS[kind];
  if (!url) {
    toast("My payment link is getting set up! Send me a DM and I'll get you booked 🧡");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

// Page background. Options: "gingham", "paper", "sunset", "notebook", "polka", "tangerine", "sky", "sage"
export const BACKGROUND = "gingham";

export const BACKGROUND_OPTIONS = [
  { id: "gingham", label: "Gingham" },
  { id: "paper", label: "Dot paper" },
  { id: "sunset", label: "Sunset glow" },
  { id: "notebook", label: "Notebook" },
  { id: "polka", label: "Polka dots" },
  { id: "tangerine", label: "Bold tangerine" },
  { id: "sky", label: "Cloudy sky" },
  { id: "sage", label: "Sage stripes" },
];
