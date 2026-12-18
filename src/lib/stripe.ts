import Stripe from "stripe";

let client: Stripe | null = null;

/** Server-only Stripe client (sandbox sk_test_* key from Vercel env). */
export function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error("STRIPE_SECRET_KEY is required");
  client ??= new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2026-11-18.endive" });
  return client;
}
