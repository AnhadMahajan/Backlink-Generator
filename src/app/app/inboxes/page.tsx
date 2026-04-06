import * as Progress from "@radix-ui/react-progress";
import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { createMetadata } from "@/lib/seo";
import { connectInboxAction } from "@/lib/actions/inboxes";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Inboxes",
  description: "Track connected mailboxes, warmup state, and safe daily send caps.",
  path: "/app/inboxes",
});

function getStatusMessage(status: string | undefined) {
  switch (status) {
    case "connected":
      return "Inbox connected successfully. Warmup starts at a conservative daily cap.";
    case "connection-error":
      return "The inbox callback completed, but the connection could not be saved.";
    case "missing-config":
      return "Nylas credentials are missing from the environment.";
    case "invalid-state":
      return "The Nylas callback state was invalid.";
    case "missing-code":
      return "Nylas did not return an authorization code.";
    default:
      return null;
  }
}

export default async function InboxesPage({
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
        title="No workspace ready for inboxes"
        description="Create a workspace first, then connect Google or Microsoft inboxes for tracked outreach."
        ctaHref="/app/onboarding"
        ctaLabel="Start onboarding"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Inboxes</div>
        <h1 className="mt-3 font-display text-4xl text-white">Connected sending with compliance defaults</h1>
        {statusMessage ? <p className="mt-4 text-sm text-copper-400">{statusMessage}</p> : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <form action={connectInboxAction}>
            <input type="hidden" name="provider" value="google" />
            <button className="inline-flex h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-acid-400),var(--color-copper-500))] px-5 text-sm font-medium text-ink-950">
              Connect Google inbox
            </button>
          </form>
          <form action={connectInboxAction}>
            <input type="hidden" name="provider" value="microsoft" />
            <button className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/6 px-5 text-sm font-medium text-white">
              Connect Microsoft inbox
            </button>
          </form>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {runtime.inboxConnections.map((inbox) => {
          const percent = Math.round((inbox.sentToday / inbox.dailyCap) * 100);

          return (
            <div key={inbox.id} className="surface-panel rounded-[1.7rem] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-white">{inbox.label}</div>
                  <div className="mt-1 text-sm text-white/44">{inbox.provider} inbox</div>
                </div>
                <div className="rounded-full border border-white/8 px-3 py-1 text-xs uppercase tracking-[0.22em] text-acid-300">
                  {inbox.warmupState}
                </div>
              </div>
              <div className="mt-6 rounded-[1.4rem] border border-white/8 bg-black/18 p-4">
                <div className="flex items-center justify-between text-sm text-white/58">
                  <span>Daily cap used</span>
                  <span>
                    {inbox.sentToday} / {inbox.dailyCap}
                  </span>
                </div>
                <Progress.Root className="mt-4 h-2 overflow-hidden rounded-full bg-white/8" value={percent}>
                  <Progress.Indicator
                    className="h-full rounded-full bg-[linear-gradient(90deg,#c4ff6e,#5de2bf)] transition-all"
                    style={{ transform: `translateX(-${100 - percent}%)` }}
                  />
                </Progress.Root>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
