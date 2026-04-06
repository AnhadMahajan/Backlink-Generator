import { ArrowRight, TrendingUp } from "lucide-react";
import type { Metric } from "@/types/app";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  metric: Metric;
};

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <div className="surface-panel rounded-[1.75rem] p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/54">{metric.label}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
            metric.trend === "up"
              ? "bg-acid-400/14 text-acid-300"
              : "bg-white/8 text-white/56",
          )}
        >
          {metric.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
          {metric.delta}
        </span>
      </div>
      <div className="mt-5 font-display text-4xl text-white">{metric.value}</div>
      <p className="mt-3 text-sm leading-6 text-white/52">{metric.hint}</p>
    </div>
  );
}
