import { redirect } from "next/navigation";
import { SignupForm } from "@/components/forms/signup-form";
import { MarketingShell } from "@/components/site/marketing-shell";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Start Trial",
  description: "Start the Backlink Generator trial and provision your first agency workspace.",
  path: "/signup",
});

export default async function SignupPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.session && !runtime.session.isDemo) {
    redirect("/app");
  }

  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-18 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="space-y-6">
            <div className="eyebrow">Start trial</div>
            <h1 className="font-display text-6xl text-white">Launch the workspace before you wire every provider</h1>
            <p className="max-w-xl text-lg leading-8 text-white/58">
              The product boots in demo mode, so the landing site, onboarding flow, and dashboards
              are all explorable before Supabase, Stripe, Nylas, and DataForSEO are configured.
            </p>
          </div>
          <div className="surface-panel rounded-[2rem] p-8">
            <SignupForm />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
