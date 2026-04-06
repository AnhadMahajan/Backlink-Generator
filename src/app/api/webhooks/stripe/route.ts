import Stripe from "stripe";
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { env } from "@/lib/env";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const payload = await request.text();
  const admin = getSupabaseAdminClient();

  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );

    if (admin) {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session;
          const workspaceId = session.client_reference_id ?? session.metadata?.workspaceId;

          if (workspaceId && typeof session.subscription === "string") {
            await admin.from("subscriptions").upsert(
              {
                workspace_id: workspaceId,
                stripe_customer_id: String(session.customer ?? ""),
                stripe_subscription_id: session.subscription,
                plan_key: session.metadata?.planKey ?? "growth",
                status: "active",
              },
              {
                onConflict: "stripe_subscription_id",
              },
            );

            await admin.from("activity_events").insert({
              workspace_id: workspaceId,
              title: "Stripe checkout completed",
              detail: `Subscription activated on plan ${session.metadata?.planKey ?? "growth"}.`,
              event_type: "subscription_activated",
            });
          }

          break;
        }
        case "customer.subscription.updated":
        case "customer.subscription.deleted": {
          const subscription = event.data.object as Stripe.Subscription;
          const workspaceId = subscription.metadata?.workspaceId;
          const planKey =
            subscription.items.data[0]?.price.lookup_key ??
            subscription.items.data[0]?.price.nickname ??
            subscription.metadata?.planKey ??
            "growth";

          if (workspaceId) {
            await admin.from("subscriptions").upsert(
              {
                workspace_id: workspaceId,
                stripe_customer_id: String(subscription.customer),
                stripe_subscription_id: subscription.id,
                plan_key: planKey,
                status:
                  subscription.status === "trialing" ||
                  subscription.status === "active" ||
                  subscription.status === "past_due"
                    ? subscription.status
                    : "canceled",
                trial_ends_at: subscription.trial_end
                  ? new Date(subscription.trial_end * 1000).toISOString()
                  : null,
                current_period_ends_at: subscription.items.data[0]?.current_period_end
                  ? new Date(
                      subscription.items.data[0].current_period_end * 1000,
                    ).toISOString()
                  : null,
              },
              {
                onConflict: "stripe_subscription_id",
              },
            );
          }

          break;
        }
      }
    }

    return NextResponse.json({ received: true, type: event.type });
  } catch {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }
}
