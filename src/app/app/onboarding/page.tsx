import { OnboardingForm } from "@/components/forms/onboarding-form";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Onboarding",
  description: "Set up agency, workspace, and target domains for a new client motion.",
  path: "/app/onboarding",
});

export default async function OnboardingPage() {
  const runtime = await getWorkspaceRuntime();
  const workspace = runtime.workspace;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Workspace brief</div>
        <h1 className="mt-3 font-display text-4xl text-white">Create a delivery-ready client workspace</h1>
        <p className="mt-4 text-base leading-7 text-white/58">
          Capture the operating context up front so prospecting, enrichment, campaigns, and reporting
          all start from the same client brief.
        </p>
        <div className="mt-8 space-y-4">
          <div className="rounded-[1.5rem] border border-white/8 bg-white/4 p-4">
            <div className="eyebrow">{workspace ? "Current workspace" : "No workspace yet"}</div>
            <div className="mt-3 font-display text-2xl text-white">
              {workspace?.workspace ?? "Provision the first client"}
            </div>
            <p className="mt-3 text-sm leading-6 text-white/52">
              Primary domain: {workspace?.domain ?? "Waiting for onboarding input"}
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/8 bg-white/4 p-4">
            <div className="eyebrow">Client goals</div>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-white/56">
              {(workspace?.goals.length ? workspace.goals : ["Define outreach and pipeline goals during setup."]).map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="surface-panel rounded-[1.75rem] p-6">
        <OnboardingForm />
      </div>
    </div>
  );
}
