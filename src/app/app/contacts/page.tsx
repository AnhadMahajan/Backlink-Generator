import { WorkspaceEmptyState } from "@/components/dashboard/workspace-empty-state";
import { createMetadata } from "@/lib/seo";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export const metadata = createMetadata({
  title: "Contacts",
  description: "Review enriched decision makers and contact confidence.",
  path: "/app/contacts",
});

export default async function ContactsPage() {
  const runtime = await getWorkspaceRuntime();

  if (runtime.status !== "ready" || !runtime.workspace) {
    return (
      <WorkspaceEmptyState
        title="No contacts available"
        description="Contacts appear after prospects are seeded and enrichment runs against the first domains."
        ctaHref="/app/onboarding"
        ctaLabel="Create workspace"
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="surface-panel rounded-[1.75rem] p-6">
        <div className="eyebrow">Contacts</div>
        <h1 className="mt-3 font-display text-4xl text-white">Enriched contact paths</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {runtime.contacts.map((contact) => (
          <div key={contact.id} className="surface-panel rounded-[1.6rem] p-5">
            <div className="eyebrow">{contact.sourceDomain}</div>
            <div className="mt-3 font-display text-2xl text-white">{contact.name}</div>
            <div className="mt-2 text-sm text-white/52">{contact.role}</div>
            <div className="mt-6 rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-white/72">
              {contact.email}
            </div>
            <div className="mt-4 text-xs uppercase tracking-[0.22em] text-acid-300">
              Confidence {contact.confidence}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
