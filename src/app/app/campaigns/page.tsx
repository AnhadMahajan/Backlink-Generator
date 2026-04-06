import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Campaigns",
  description: "Monitor outreach sequences, step timing, and reply performance.",
  path: "/app/campaigns",
});

export default async function CampaignsPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.status !== "ready" || !runtime.workspace) {
    return (
      <WorkspaceEmptyState
        title="No campaigns created yet"
        description="Campaigns are created during onboarding when the first prospect seed is generated."
        ctaHref="/app/onboarding"
        ctaLabel="Seed first campaign"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Campaigns</div>
        <h1 className="mt-3 font-display text-4xl text-white">Sequence logic with client-grade guardrails</h1>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        {runtime.campaigns.map((campaign) => (
          <div key={campaign.id} className="surface-panel rounded-[1.7rem] p-5">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{campaign.status}</span>
              <span className="text-sm text-white/38">{campaign.sentCount} sent</span>
            </div>
            <h2 className="mt-3 font-display text-3xl text-white">{campaign.name}</h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-white/34">Reply rate</div>
                <div className="mt-2 font-display text-3xl text-acid-300">{campaign.replyRate}%</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/4 p-4">
                <div className="text-xs uppercase tracking-[0.22em] text-white/34">Positive</div>
                <div className="mt-2 font-display text-3xl text-teal-400">{campaign.positiveRate}%</div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {campaign.steps.map((step) => (
                <div key={step.id} className="rounded-2xl border border-white/8 bg-black/18 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-white/34">Day +{step.dayOffset}</div>
                  <div className="mt-2 font-medium text-white">{step.subject}</div>
                  <div className="mt-2 text-sm leading-6 text-white/48">{step.preview}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
