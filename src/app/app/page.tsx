import { ActivityList } from "@/components/dashboard/activity-list";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ProspectsTable } from "@/components/dashboard/prospects-table";
import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Workspace Overview",
  description: "Review scored prospects, campaign performance, and workspace activity.",
  path: "/app",
});

export default async function AppOverviewPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.status !== "ready" || !runtime.workspace) {
    return (
      <WorkspaceEmptyState
        title="Create the first client workspace"
        description={
          runtime.reason ??
          "The app is live, but there is no workspace connected to this account yet. Start with onboarding to seed prospects and campaigns."
        }
        ctaHref="/app/onboarding"
        ctaLabel="Start onboarding"
      />
    );
  }

  return (
    <div className="space-y-5">
      <section className="grid gap-4 xl:grid-cols-4">
        {runtime.workspaceMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <ProspectsTable prospects={runtime.prospects} />
        <div className="space-y-5">
          <ActivityList items={runtime.activityFeed} />
          <div className="surface-panel rounded-[1.75rem] p-6">
            <div className="eyebrow">Revenue motion</div>
            <h2 className="mt-3 font-display text-3xl text-white">Client-ready reporting</h2>
            <p className="mt-3 text-sm leading-6 text-white/54">
              Connect links won, campaigns, and top target pages into one report before exporting or
              pushing into a client review deck.
            </p>
            <Button className="mt-6">Export performance snapshot</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
