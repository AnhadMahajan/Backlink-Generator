"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { demoData } from "@/lib/data/demo";
import { formatScore } from "@/lib/utils";

const triggers = [
  { value: "prospects", label: "Prospects" },
  { value: "campaigns", label: "Campaigns" },
  { value: "reporting", label: "Reporting" },
];

export function DemoTabs() {
  return (
    <Tabs.Root defaultValue="prospects" className="surface-panel rounded-[2rem] p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="eyebrow">Interactive product story</div>
          <h2 className="mt-2 font-display text-4xl text-white">See how the workflow connects</h2>
        </div>
        <Tabs.List className="inline-flex rounded-full border border-white/10 bg-white/6 p-1">
          {triggers.map((trigger) => (
            <Tabs.Trigger
              key={trigger.value}
              value={trigger.value}
              className="rounded-full px-4 py-2 text-sm text-white/54 transition data-[state=active]:bg-white data-[state=active]:text-ink-950"
            >
              {trigger.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      <Tabs.Content value="prospects" className="mt-8">
        <div className="grid gap-4 md:grid-cols-3">
          {demoData.prospects.slice(0, 3).map((prospect) => (
            <div key={prospect.id} className="rounded-[1.5rem] border border-white/8 bg-black/18 p-5">
              <div className="eyebrow">{prospect.linkType.replace("_", " ")}</div>
              <div className="mt-3 font-display text-2xl text-white">{prospect.domain}</div>
              <div className="mt-2 text-sm text-white/48">{prospect.decisionMaker}</div>
              <div className="mt-6 flex items-end justify-between">
                <span className="text-sm text-white/44">Fit score</span>
                <span className="font-display text-3xl text-acid-300">
                  {formatScore(prospect.overallScore)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Tabs.Content>
      <Tabs.Content value="campaigns" className="mt-8">
        <div className="grid gap-4 lg:grid-cols-3">
          {demoData.campaigns.map((campaign) => (
            <div key={campaign.id} className="rounded-[1.5rem] border border-white/8 bg-black/18 p-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{campaign.status}</span>
                <span className="text-sm text-white/38">{campaign.targetCount} targets</span>
              </div>
              <div className="mt-3 font-display text-2xl text-white">{campaign.name}</div>
              <div className="mt-6 space-y-3">
                {campaign.steps.map((step) => (
                  <div key={step.id} className="rounded-2xl border border-white/8 bg-white/4 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/34">
                      Day +{step.dayOffset}
                    </div>
                    <div className="mt-2 font-medium text-white">{step.subject}</div>
                    <div className="mt-2 text-sm leading-6 text-white/48">{step.preview}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Tabs.Content>
      <Tabs.Content value="reporting" className="mt-8">
        <div className="grid gap-4 md:grid-cols-4">
          {demoData.workspaceMetrics.map((metric) => (
            <div key={metric.label} className="rounded-[1.5rem] border border-white/8 bg-black/18 p-5">
              <div className="text-sm text-white/46">{metric.label}</div>
              <div className="mt-5 font-display text-4xl text-white">{metric.value}</div>
              <div className="mt-3 text-sm text-acid-300">{metric.delta}</div>
              <div className="mt-3 text-sm leading-6 text-white/48">{metric.hint}</div>
            </div>
          ))}
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}
