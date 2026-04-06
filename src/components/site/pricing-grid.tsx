import Link from "next/link";
import { pricingTiers } from "@/lib/site";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PricingGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {pricingTiers.map((tier) => (
        <div
          key={tier.name}
          className={`surface-panel rounded-[2rem] p-6 ${tier.highlight ? "relative overflow-hidden border-acid-400/24" : ""}`}
        >
          {tier.highlight ? (
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(196,255,110,0.18),transparent_55%)]" />
          ) : null}
          <div className="relative">
            <div className="eyebrow">{tier.highlight ? "Most chosen" : "Plan"}</div>
            <h3 className="mt-3 font-display text-3xl text-white">{tier.name}</h3>
            <p className="mt-3 text-sm leading-6 text-white/54">{tier.description}</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="font-display text-5xl text-white">{formatCurrency(tier.monthly)}</span>
              <span className="pb-1 text-sm text-white/42">/ month</span>
            </div>
            <div className="mt-6 space-y-3 text-sm text-white/64">
              {tier.limits.map((limit) => (
                <div key={limit} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3">
                  {limit}
                </div>
              ))}
            </div>
            <Button asChild className="mt-8 w-full">
              <Link href="/signup">Start {tier.name}</Link>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
