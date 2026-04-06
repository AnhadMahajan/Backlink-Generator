import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-[radial-gradient(circle_at_top,#c4ff6e,transparent_55%),linear-gradient(180deg,#0f2435,#081019)] shadow-[0_0_40px_rgba(96,224,184,0.18)]">
        <span className="absolute inset-[7px] rounded-xl border border-white/10" />
        <span className="font-display text-lg text-white">BG</span>
      </span>
      <span className="flex flex-col">
        <span className="font-display text-lg leading-none tracking-tight text-white">
          Backlink Generator
        </span>
        <span className="text-[11px] uppercase tracking-[0.28em] text-white/42">
          Agency Growth Stack
        </span>
      </span>
    </Link>
  );
}
