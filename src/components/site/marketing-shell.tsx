import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

type MarketingShellProps = {
  children: React.ReactNode;
};

export function MarketingShell({ children }: MarketingShellProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(93,226,191,0.18),transparent_65%)] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-64 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(239,159,103,0.14),transparent_60%)] blur-3xl" />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
