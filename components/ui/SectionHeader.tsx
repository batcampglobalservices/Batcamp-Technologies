import type { ReactNode } from "react";
import { MaskLines } from "@/components/motion/MaskText";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

/**
 * Editorial section header: index + label on a hairline, then a large title.
 */
export function SectionHeader({
  index,
  label,
  title,
  intro,
  tone = "dark",
  className,
  aside,
}: {
  index?: string;
  label: string;
  title: ReactNode[];
  intro?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  aside?: ReactNode;
}) {
  const muted = tone === "dark" ? "text-muted" : "text-black/55";
  return (
    <header className={cn("grid gap-10 md:grid-cols-12 md:gap-6", className)}>
      <div className={cn("eyebrow flex items-center gap-3 self-start md:col-span-3 md:pt-[1.2em]", muted)}>
        {index && <span>{index}</span>}
        <span className={cn("h-px w-6", tone === "dark" ? "bg-line-strong" : "bg-black/25")} aria-hidden />
        <span>{label}</span>
      </div>
      <div className="md:col-span-9">
        <MaskLines
          lines={title}
          className="display text-[clamp(2.12rem,4.44vw,3.96rem)]"
        />
        {(intro || aside) && (
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            {intro && (
              <Reveal delay={0.15}>
                <p className={cn("max-w-xl text-[17px] leading-relaxed md:text-lg", muted)}>{intro}</p>
              </Reveal>
            )}
            {aside && <Reveal delay={0.25}>{aside}</Reveal>}
          </div>
        )}
      </div>
    </header>
  );
}
