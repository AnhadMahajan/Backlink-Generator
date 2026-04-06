import { DashboardPreview } from "@/components/site/dashboard-preview";
import { MarketingShell } from "@/components/site/marketing-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { featureCards, workflowSteps } from "@/lib/site";

export const metadata = createMetadata({
  title: "Features",
  description: "Explore the core product surfaces for prospecting, outreach, workspaces, and reporting.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-18 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Features"
          title="Backlink acquisition software with operations behind it"
          description="Every feature is mapped to real delivery work: sourcing opportunities, enriching contacts, executing outreach, and proving ROI."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {featureCards.map((feature) => (
            <div key={feature.title} className="surface-panel rounded-[1.8rem] p-6">
              <div className="eyebrow">{feature.kicker}</div>
              <h2 className="mt-4 font-display text-3xl text-white">{feature.title}</h2>
              <p className="mt-4 text-base leading-7 text-white/58">{feature.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <DashboardPreview />
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <div key={step} className="surface-panel rounded-[1.7rem] p-5">
              <div className="eyebrow">Stage {index + 1}</div>
              <p className="mt-4 text-base leading-7 text-white/58">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
