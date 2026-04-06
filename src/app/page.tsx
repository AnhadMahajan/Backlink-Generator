import Link from "next/link";
import { ArrowRight, ChartColumnIncreasing, Sparkles, Zap } from "lucide-react";
import { DashboardPreview } from "@/components/site/dashboard-preview";
import { HeroLinkReactor } from "@/components/site/hero-link-reactor";
import { MarketingShell } from "@/components/site/marketing-shell";
import { PricingGrid } from "@/components/site/pricing-grid";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { faqItems, featureCards, workflowSteps } from "@/lib/site";

export const metadata = createMetadata({
  title: "Backlink Generator for SEO Agencies",
  description:
    "Generate qualified backlink opportunities, enrich contact paths, and launch outreach campaigns from a deployable Next.js SaaS.",
});

export default function Home() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 pb-18 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/64">
              <Sparkles className="h-4 w-4 text-acid-300" />
              White-hat backlink prospecting for agencies
            </div>
            <div className="space-y-6">
              <h1 className="hero-title text-6xl text-white md:text-7xl xl:text-[5.6rem]">
                Backlink Generator with
                <span className="gradient-text"> actual agency value.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/60">
                Generate qualified backlink opportunities, find the right contacts, and run
                outreach from connected inboxes without shipping a spammy toy product.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/signup" className="inline-flex items-center gap-2">
                  Start 14-day trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/demo">Explore the workflow</Link>
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="surface-panel rounded-[1.4rem] p-4">
                <div className="eyebrow">Prospecting</div>
                <div className="mt-3 font-display text-3xl text-white">1.2k</div>
                <p className="mt-2 text-sm text-white/48">Qualified domains surfaced this month.</p>
              </div>
              <div className="surface-panel rounded-[1.4rem] p-4">
                <div className="eyebrow">Reply rate</div>
                <div className="mt-3 font-display text-3xl text-white">24.1%</div>
                <p className="mt-2 text-sm text-white/48">Protected by reply-aware follow-up logic.</p>
              </div>
              <div className="surface-panel rounded-[1.4rem] p-4">
                <div className="eyebrow">Revenue story</div>
                <div className="mt-3 font-display text-3xl text-white">$84k</div>
                <p className="mt-2 text-sm text-white/48">Pipeline influence tied to link campaigns.</p>
              </div>
            </div>
          </div>
          <HeroLinkReactor />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <SectionHeading
          eyebrow="Built for delivery teams"
          title="A workflow agencies can actually sell"
          description="Backlink Generator is positioned like a high-conviction service platform, not a cosmetic SEO checker."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featureCards.map((feature, index) => (
            <div key={feature.title} className="surface-panel rounded-[1.8rem] p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{feature.kicker}</span>
                {index === 0 ? (
                  <ChartColumnIncreasing className="h-5 w-5 text-teal-400" />
                ) : index === 1 ? (
                  <Zap className="h-5 w-5 text-acid-300" />
                ) : (
                  <Sparkles className="h-5 w-5 text-copper-400" />
                )}
              </div>
              <h2 className="mt-5 font-display text-3xl text-white">{feature.title}</h2>
              <p className="mt-4 text-base leading-7 text-white/56">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <SectionHeading
          eyebrow="Command center"
          title="Move from backlink idea to outreach sequence in one system"
          description="The product experience is structured around client workspaces, scored opportunities, and campaign execution instead of disconnected SEO widgets."
        />
        <div className="mt-10">
          <DashboardPreview />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="Designed around the way agencies operate"
          description="Each stage reinforces a real business motion: source better opportunities, contact them faster, and prove the work to clients."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <div key={step} className="surface-panel rounded-[1.7rem] p-5">
              <div className="eyebrow">Step {index + 1}</div>
              <p className="mt-5 text-base leading-7 text-white/60">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Structured like a self-serve SaaS, not a template demo"
          description="Plan limits are mapped to client workspaces, prospect capacity, and outreach seats so the monetization model holds up in production."
        />
        <div className="mt-10">
          <PricingGrid />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Clean positioning for the keyword, honest positioning for the product"
          description="The product keeps the commercial search term while staying credible, white-hat, and actually usable."
          align="center"
        />
        <div className="mt-10 space-y-4">
          {faqItems.map((item) => (
            <div key={item.question} className="surface-panel rounded-[1.6rem] p-6">
              <h3 className="font-display text-2xl text-white">{item.question}</h3>
              <p className="mt-3 text-base leading-7 text-white/58">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
