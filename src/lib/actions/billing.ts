"use server";

import Stripe from "stripe";
import { redirect } from "next/navigation";
import { env } from "@/lib/env";
import { getActionContext } from "@/lib/workspace-data";

function getPriceId(planKey: string) {
  switch (planKey) {
    case "starter":
      return env.STRIPE_STARTER_PRICE_ID;
    case "growth":
      return env.STRIPE_GROWTH_PRICE_ID;
    case "scale":
      return env.STRIPE_SCALE_PRICE_ID;
    default:
      return null;
  }
}

export async function createCheckoutAction(formData: FormData) {
  const planKey = String(formData.get("plan") ?? "");

  if (env.isDemoMode) {
    redirect(`/app/billing?status=missing-config&plan=${planKey}`);
  }

  const context = await getActionContext();

  if (!context) {
    redirect("/login");
  }

  if (!context.workspace || !context.membership) {
    redirect("/app/onboarding");
  }

  const priceId = getPriceId(planKey);

  if (!env.hasStripe || !env.STRIPE_SECRET_KEY || !priceId) {
    redirect("/app/billing?status=missing-config");
  }

  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    client_reference_id: context.workspace.id,
    customer_email: context.user.email ?? undefined,
    success_url: `${env.APP_URL}/app/billing?status=success`,
    cancel_url: `${env.APP_URL}/app/billing?status=cancelled`,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    metadata: {
      workspaceId: context.workspace.id,
      planKey,
      appUserId: context.appUser.id,
    },
    subscription_data: {
      metadata: {
        workspaceId: context.workspace.id,
        planKey,
        appUserId: context.appUser.id,
      },
    },
  });

  if (!session.url) {
    redirect("/app/billing?status=session-error");
  }

  redirect(session.url);
}

export async function openBillingPortalAction() {
  if (env.isDemoMode) {
    redirect("/app/billing?status=no-portal");
  }

  const context = await getActionContext();

  if (!context) {
    redirect("/login");
  }

  if (!context.workspace || !env.hasStripe || !env.STRIPE_SECRET_KEY) {
    redirect("/app/billing?status=no-portal");
  }

  const { data: subscription } = await context.admin
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("workspace_id", context.workspace.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle<{ stripe_customer_id: string }>();

  if (!subscription?.stripe_customer_id) {
    redirect("/app/billing?status=no-subscription");
  }

  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const session = await stripe.billingPortal.sessions.create({
    customer: subscription.stripe_customer_id,
    return_url: `${env.APP_URL}/app/billing`,
  });

  redirect(session.url);
}
