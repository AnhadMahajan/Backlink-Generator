import { createCheckoutAction, openBillingPortalAction } from "@/lib/actions/billing";
import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { PricingGrid } from "@/components/site/pricing-grid";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Billing",
  description: "Review plan tiers and workspace-aligned monetization scaffolding.",
  path: "/app/billing",
});

function getStatusMessage(status: string | undefined) {
  switch (status) {
    case "success":
      return "Checkout completed. Stripe webhook sync should persist the subscription shortly.";
    case "cancelled":
      return "Checkout was cancelled before payment completed.";
    case "missing-config":
      return "Stripe price IDs or credentials are missing from the environment.";
    case "no-subscription":
      return "No Stripe customer record is stored for this workspace yet.";
    case "no-portal":
      return "Billing portal is unavailable until Stripe is configured and a subscription exists.";
    case "session-error":
      return "Stripe checkout could not generate a redirect URL.";
    default:
      return null;
  }
}

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const runtime = await getWorkspaceRuntime();
  const params = await searchParams;
  const statusMessage = getStatusMessage(
    Array.isArray(params.status) ? params.status[0] : params.status,
  );

  if (runtime.status !== "ready" || !runtime.workspace) {
    return (
      <WorkspaceEmptyState
        title="No workspace attached to billing"
        description="Create the first workspace before launching checkout or managing subscriptions."
        ctaHref="/app/onboarding"
        ctaLabel="Create workspace"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Billing</div>
        <h1 className="mt-3 font-display text-4xl text-white">Stripe-ready subscriptions and plan enforcement</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/58">
          The current scaffold is ready for checkout, webhook processing, and workspace-level usage
          gates once Stripe credentials are configured.
        </p>
        {runtime.subscription ? (
          <div className="mt-6 rounded-[1.4rem] border border-white/8 bg-white/4 p-4">
            <div className="eyebrow">Current subscription</div>
            <div className="mt-3 font-display text-2xl text-white">
              {runtime.subscription.planKey} • {runtime.subscription.status}
            </div>
          </div>
        ) : null}
        {statusMessage ? <p className="mt-4 text-sm text-copper-400">{statusMessage}</p> : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <form action={openBillingPortalAction}>
            <button className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/6 px-5 text-sm font-medium text-white">
              Open billing portal
            </button>
          </form>
          {["starter", "growth", "scale"].map((plan) => (
            <form action={createCheckoutAction} key={plan}>
              <input type="hidden" name="plan" value={plan} />
              <button className="inline-flex h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-acid-400),var(--color-copper-500))] px-5 text-sm font-medium capitalize text-ink-950">
                Start {plan}
              </button>
            </form>
          ))}
        </div>
      </div>
      <PricingGrid />
    </div>
  );
}
