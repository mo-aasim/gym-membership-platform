import Stripe from "stripe";
import { config } from "../utils/config";

let client: Stripe | null = null;

export function getStripe(): Stripe {
  if (!client) {
    if (!config.stripeSecretKey) {
      throw new Error("Stripe secret key is not configured");
    }
    client = new Stripe(config.stripeSecretKey, {
      apiVersion: "2024-12-18.acacia" as any,
    });
  }
  return client;
}

export async function createPaymentIntent(
  amount: number,
  metadata: Record<string, string> = {}
): Promise<{ clientSecret: string; id: string }> {
  const stripe = getStripe();
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: "inr",
    automatic_payment_methods: { enabled: true },
    metadata,
    description: "Gym membership",
  });

  return {
    clientSecret: paymentIntent.client_secret!,
    id: paymentIntent.id,
  };
}
