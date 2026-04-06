import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { marketingNav } from "@/lib/site";
import { MobileNav } from "@/components/site/mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 px-4 pt-4 md:px-8">
      <div className="surface-panel mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex">
          {marketingNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost">
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup" className="inline-flex items-center gap-2">
              Start Trial
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
