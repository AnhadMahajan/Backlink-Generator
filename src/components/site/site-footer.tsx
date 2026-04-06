import Link from "next/link";
import { Separator } from "@radix-ui/react-separator";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-7xl px-4 pb-10 md:px-8">
      <div className="surface-panel rounded-[2rem] p-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xl text-sm leading-7 text-white/56">
              Backlink Generator helps agencies turn backlink acquisition into an operating system
              with cleaner prospecting, sharper outreach, and client-ready reporting.
            </p>
          </div>
          <div className="grid gap-2 text-sm text-white/58 md:text-right">
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/demo">Demo</Link>
            <Link href="/app">Product</Link>
          </div>
        </div>
        <Separator className="my-8 h-px bg-white/8" />
        <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.24em] text-white/34 md:flex-row md:justify-between">
          <span>Deploy-ready Next.js SaaS scaffold</span>
          <span>White-hat prospecting • connected inboxes • client workspaces</span>
        </div>
      </div>
    </footer>
  );
}
