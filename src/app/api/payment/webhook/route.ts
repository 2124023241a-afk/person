import type Stripe from "stripe";
import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { db } from "@/lib/db";
import { getStripe } from "@/lib/stripe";

const ACTIVE_STATUSES = new Set(["active", "trialing", "past_due"]);

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripe = getStripe();
  if (!signature || !webhookSecret || !stripe) {
    return NextResponse.json({ error: "Stripe webhook is not configured" }, { status: 400 });
  }

  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId || session.client_reference_id;
      const reportKey = session.metadata?.reportKey;
      const customerId =
        typeof session.customer === "string" ? session.customer : (session.customer?.id ?? null);
      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : null;
      if (userId) {
        if (session.mode === "payment" && reportKey) {
          db.reportUnlocks.unlock(userId, reportKey, "stripe");
        }
        if (customerId) db.users.setStripe(userId, customerId, subscriptionId, "active");
        if (subscriptionId) db.users.setSubscription(userId, "pro", subscriptionId, "active");
      }
      break;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId =
        typeof subscription.customer === "string" ? subscription.customer : (subscription.customer?.id ?? null);
      if (!customerId) break;
      const user = db.users.findByStripeCustomer(customerId);
      if (!user) break;
      db.users.setSubscription(
        user.id,
        ACTIVE_STATUSES.has(subscription.status) ? "pro" : "free",
        subscription.id,
        subscription.status
      );
      break;
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId =
        typeof subscription.customer === "string" ? subscription.customer : (subscription.customer?.id ?? null);
      if (!customerId) break;
      const user = db.users.findByStripeCustomer(customerId);
      if (!user) break;
      db.users.setSubscription(user.id, "free", subscription.id, subscription.status);
      break;
    }
  }

  trackEvent("subscription_updated", { meta: { type: event.type } });
  return NextResponse.json({ received: true });
}
