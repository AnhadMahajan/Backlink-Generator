import Link from "next/link";
import { Button } from "@/components/ui/button";

type WorkspaceEmptyStateProps = {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function WorkspaceEmptyState({
  title,
  description,
  ctaHref,
  ctaLabel,
}: WorkspaceEmptyStateProps) {
  return (
    <div className="surface-panel rounded-[1.75rem] p-8">
      <div className="eyebrow">Workspace setup</div>
      <h2 className="mt-3 font-display text-4xl text-white">{title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-white/58">{description}</p>
      {ctaHref && ctaLabel ? (
        <Button asChild className="mt-6">
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      ) : null}
    </div>
  );
}
