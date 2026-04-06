import { redirect } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { MarketingShell } from "@/components/site/marketing-shell";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Log In",
  description: "Access the Backlink Generator workspace.",
  path: "/login",
});

export default async function LoginPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.session && !runtime.session.isDemo) {
    redirect("/app");
  }

  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-18 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <div className="eyebrow">Workspace access</div>
            <h1 className="font-display text-6xl text-white">Log in to the agency command center</h1>
            <p className="max-w-xl text-lg leading-8 text-white/58">
              Demo mode is available immediately. For production login, wire Supabase auth and your
              preferred identity providers.
            </p>
          </div>
          <div className="surface-panel rounded-[2rem] p-8">
            <LoginForm />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
