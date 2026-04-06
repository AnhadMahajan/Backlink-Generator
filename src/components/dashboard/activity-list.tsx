import type { ActivityEvent } from "@/types/app";

type ActivityListProps = {
  items: ActivityEvent[];
};

export function ActivityList({ items }: ActivityListProps) {
  return (
    <div className="surface-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-2xl text-white">Recent activity</h3>
        <span className="text-xs uppercase tracking-[0.24em] text-white/34">Live sync</span>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/8 bg-white/4 p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p className="font-medium text-white">{item.title}</p>
              <span className="text-xs uppercase tracking-[0.22em] text-white/34">
                {item.timestamp}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-white/52">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
