import { MarketingShell } from "@/components/site/marketing-shell";
import { PricingGrid } from "@/components/site/pricing-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Pricing",
  description: "Review launch pricing aligned to workspaces, prospect volume, and outreach seats.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-18 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Pricing"
          title="Monetization that fits agency operations"
          description="Plans scale with client workspaces, scored prospect volume, and connected outreach seats so the business model stays realistic."
        />
        <div className="mt-12">
          <PricingGrid />
        </div>
      </section>
    </MarketingShell>
  );
}
