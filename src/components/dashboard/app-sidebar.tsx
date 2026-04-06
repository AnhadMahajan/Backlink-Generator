"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Avatar from "@radix-ui/react-avatar";
import { dashboardNav } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  user: {
    name: string;
    email: string;
  };
  isDemo: boolean;
  workspaceName?: string;
};

export function AppSidebar({ user, isDemo, workspaceName }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="surface-panel hidden w-72 shrink-0 rounded-[2rem] p-5 lg:flex lg:flex-col">
      <Logo />
      <div className="mt-10 space-y-2">
        {dashboardNav.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-2xl px-4 py-3 text-sm transition",
                isActive
                  ? "bg-[linear-gradient(135deg,rgba(196,255,110,0.14),rgba(93,226,191,0.12))] text-white"
                  : "text-white/56 hover:bg-white/6 hover:text-white",
              )}
            >
              {item.title}
            </Link>
          );
        })}
      </div>
      <div className="mt-auto rounded-[1.5rem] border border-white/8 bg-white/4 p-4">
        <div className="flex items-center gap-3">
          <Avatar.Root className="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#5de2bf,#ef9f67)] text-sm font-semibold text-ink-950">
            <Avatar.Fallback>{user.name.slice(0, 2).toUpperCase()}</Avatar.Fallback>
          </Avatar.Root>
          <div className="min-w-0">
            <div className="truncate font-medium text-white">{user.name}</div>
            <div className="truncate text-sm text-white/46">{user.email}</div>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-white/8 bg-black/18 px-3 py-2 text-xs uppercase tracking-[0.22em] text-acid-300">
          {isDemo ? "Demo mode active" : "Supabase session"}
        </div>
        {workspaceName ? (
          <div className="mt-3 text-sm text-white/42">Primary workspace: {workspaceName}</div>
        ) : null}
      </div>
    </aside>
  );
}
