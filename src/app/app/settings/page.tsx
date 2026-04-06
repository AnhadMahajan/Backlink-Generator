import { env } from "@/lib/env";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Settings",
  description: "Review provider readiness and deployment configuration.",
  path: "/app/settings",
});

const checks: [string, boolean][] = [
  ["Supabase", env.hasSupabase],
  ["Stripe", env.hasStripe],
  ["DataForSEO", env.hasDataForSeo],
  ["Hunter", env.hasHunter],
  ["Nylas", env.hasNylas],
];

export default async function SettingsPage() {
  const runtime = await getWorkspaceRuntime();

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Settings</div>
        <h1 className="mt-3 font-display text-4xl text-white">Deployment and provider readiness</h1>
        {runtime.reason ? <p className="mt-4 text-sm text-copper-400">{runtime.reason}</p> : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {checks.map(([label, ready]) => (
          <div key={label} className="surface-panel rounded-[1.6rem] p-5">
            <div className="eyebrow">{label}</div>
            <div className="mt-4 font-display text-3xl text-white">{ready ? "Ready" : "Pending"}</div>
            <div className="mt-3 text-sm text-white/48">
              {ready ? "Credentials detected in env." : "Add credentials in `.env.local` or Vercel settings."}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
