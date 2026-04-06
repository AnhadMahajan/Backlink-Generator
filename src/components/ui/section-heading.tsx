import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto max-w-3xl text-center")}>
      <Badge>{eyebrow}</Badge>
      <div className="space-y-3">
        <h2 className="font-display text-4xl leading-tight text-white md:text-5xl">{title}</h2>
        <p className="max-w-2xl text-base leading-7 text-white/64 md:text-lg">{description}</p>
      </div>
    </div>
  );
}
