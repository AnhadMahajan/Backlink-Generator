import { ProspectsTable } from "@/components/dashboard/prospects-table";
import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Prospects",
  description: "Review backlink opportunities, owner context, and fit scores.",
  path: "/app/prospects",
});

export default async function ProspectsPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.status !== "ready" || !runtime.workspace) {
    return (
      <WorkspaceEmptyState
        title="No prospect queue yet"
        description="Create a workspace and run onboarding to seed backlink opportunities from competitor data."
        ctaHref="/app/onboarding"
        ctaLabel="Start onboarding"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Prospects</div>
        <h1 className="mt-3 font-display text-4xl text-white">Prioritized backlink opportunities</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-white/58">
          This queue combines authority, traffic, topical fit, contactability, and execution
          difficulty into one score so the team can work the best accounts first.
        </p>
      </div>
      <ProspectsTable prospects={runtime.prospects} />
    </div>
  );
}
