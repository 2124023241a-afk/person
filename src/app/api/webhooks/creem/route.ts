// Creem webhook payloads are external JSON without generated types.
/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { db } from "@/lib/db";
import { verifyCreemWebhook } from "@/lib/creem";

const ACTIVE_STATUSES = new Set(["active", "trialing", "past_due"]);

function metadataOf(obj: Record<string, any> | undefined): Record<string, string> {
  return obj?.metadata || {};
}

function customerEmailOf(obj: Record<string, any> | undefined): string {
  return typeof obj?.customer?.email === "string" ? obj.customer.email : "";
}

function customerIdOf(obj: Record<string, any> | undefined): string | null {
  if (!obj) return null;
  return typeof obj.customer === "string" ? obj.customer : obj.customer?.id ?? null;
}

async function findUserId(
  obj: Record<string, any> | undefined,
  metadata: Record<string, string>,
): Promise<string> {
  if (metadata.userId) return metadata.userId;
  const email = customerEmailOf(obj);
  if (!email) return "";
  return db.users.findByEmail(email)?.id ?? "";
}

async function handleCheckoutCompleted(obj: Record<string, any>) {
  const metadata = metadataOf(obj);
  const userId = await findUserId(obj, metadata);
  if (!userId) return;

  if (metadata.reportKey) {
    db.reportUnlocks.unlock(userId, metadata.reportKey, "creem");
  }

  const customerId = customerIdOf(obj);
  const subscription = obj.subscription;
  if (subscription?.id && customerId) {
    db.users.setCreem(userId, customerId, subscription.id, subscription.status || "active");
    db.users.setCreemSubscription(
      userId,
      ACTIVE_STATUSES.has(subscription.status || "active") ? "pro" : "free",
      subscription.id,
      subscription.status || "active",
    );
  }
}

async function handleSubscriptionActive(obj: Record<string, any>) {
  const metadata = metadataOf(obj);
  const userId = await findUserId(obj, metadata);
  const status = obj.status === "scheduled_cancel" ? "active" : obj.status || "active";
  if (!userId || !obj.id) return;
  db.users.setCreemSubscription(
    userId,
    ACTIVE_STATUSES.has(status) ? "pro" : "free",
    obj.id,
    status,
  );
  const customerId = customerIdOf(obj);
  if (customerId) db.users.setCreem(userId, customerId, obj.id, status);
}

async function handleSubscriptionEnded(obj: Record<string, any>, status: string) {
  const metadata = metadataOf(obj);
  const userId = await findUserId(obj, metadata);
  if (!userId || !obj.id) return;
  db.users.setCreemSubscription(userId, "free", obj.id, status);
}

export async function POST(req: Request) {
  const payload = await req.text();
  const signature = req.headers.get("creem-signature") ?? "";
  if (!verifyCreemWebhook(payload, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: { id: string; eventType: string; object: Record<string, any> };
  try {
    event = JSON.parse(payload);
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    switch (event.eventType) {
      case "checkout.completed":
        await handleCheckoutCompleted(event.object);
        break;
      case "subscription.active":
      case "subscription.paid":
      case "subscription.scheduled_cancel":
      case "subscription.past_due":
        await handleSubscriptionActive(event.object);
        break;
      case "subscription.canceled":
        await handleSubscriptionEnded(event.object, "canceled");
        break;
      case "subscription.expired":
        await handleSubscriptionEnded(event.object, "expired");
        break;
    }
  } catch (error) {
    console.error("Creem webhook error", error);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }

  trackEvent("subscription_updated", { meta: { type: event.eventType, provider: "creem" } });
  return NextResponse.json({ received: true });
}
