import { ArrowUpRight, Link2, Mail, ShieldCheck } from "lucide-react";
import { demoData } from "@/lib/data/demo";
import { formatScore } from "@/lib/utils";

export function DashboardPreview() {
  const topProspects = demoData.prospects.slice(0, 3);

  return (
    <div className="surface-panel rounded-[2rem] p-6 md:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-[1.6rem] border border-white/8 bg-black/16 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="eyebrow">Campaign command center</div>
              <h3 className="mt-2 font-display text-3xl text-white">Prospects worth contacting</h3>
            </div>
            <span className="rounded-full border border-white/8 px-3 py-1 text-xs uppercase tracking-[0.22em] text-white/42">
              Growth workspace
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {topProspects.map((prospect) => (
              <div
                key={prospect.id}
                className="grid gap-4 rounded-[1.35rem] border border-white/8 bg-white/4 p-4 md:grid-cols-[1.4fr_0.6fr_0.6fr]"
              >
                <div>
                  <div className="font-medium text-white">{prospect.domain}</div>
                  <div className="mt-1 text-sm text-white/40">{prospect.sourceUrl}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/34">Fit score</div>
                  <div className="mt-2 font-display text-2xl text-acid-300">
                    {formatScore(prospect.overallScore)}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/34">Owner</div>
                  <div className="mt-2 text-sm text-white">{prospect.decisionMaker}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-[1.6rem] border border-white/8 bg-[linear-gradient(180deg,rgba(93,226,191,0.14),rgba(93,226,191,0.03))] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-teal-400/14 p-3 text-teal-400">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-white">Competitor gap sync</div>
                <div className="text-sm text-white/48">26 new opportunities scored</div>
              </div>
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-white/8 bg-[linear-gradient(180deg,rgba(239,159,103,0.14),rgba(239,159,103,0.03))] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-copper-400/14 p-3 text-copper-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-white">Reply-aware outreach</div>
                <div className="text-sm text-white/48">Follow-ups stop automatically on reply</div>
              </div>
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-white/8 bg-white/4 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-acid-400/14 p-3 text-acid-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium text-white">Guardrails baked in</div>
                <div className="text-sm text-white/48">Send caps, opt-out support, and bounce flags</div>
              </div>
            </div>
            <div className="mt-6 rounded-[1.2rem] border border-white/8 bg-black/18 p-4">
              <div className="flex items-center justify-between text-sm text-white/58">
                <span>Outreach capacity today</span>
                <span>23 / 55</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/6">
                <div className="h-2 w-[42%] rounded-full bg-[linear-gradient(90deg,#c4ff6e,#5de2bf)]" />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/34">
                <ArrowUpRight className="h-3 w-3" />
                Warmer inboxes unlock higher caps
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
