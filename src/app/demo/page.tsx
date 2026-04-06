import { DemoTabs } from "@/components/site/demo-tabs";
import { MarketingShell } from "@/components/site/marketing-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Demo",
  description: "Walk through the product workflow from backlink prospecting to outreach reporting.",
  path: "/demo",
});

export default function DemoPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-18 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Product demo"
          title="A guided story from backlink gap to link won"
          description="This experience shows how the product stacks prospect discovery, contact enrichment, campaign orchestration, and reporting inside one app."
        />
        <div className="mt-12">
          <DemoTabs />
        </div>
      </section>
    </MarketingShell>
  );
}
