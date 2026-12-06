"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType } from "react";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** A run of text within a line, optionally styled (e.g. the serif accent). */
export type Segment = { text: string; className?: string };
export type Line = Segment[];

const char: Variants = {
  hidden: { y: "115%", rotate: 8, opacity: 0 },
  visible: (d: number) => ({
    y: "0%",
    rotate: 0,
    opacity: 1,
    transition: {
      y: { duration: 1.2, ease: ease.out, delay: d },
      rotate: { duration: 1.4, ease: ease.out, delay: d },
      opacity: { duration: 0.5, ease: "easeOut", delay: d },
    },
  }),
};

/**
 * Character-by-character headline reveal. Letters rise and settle from
 * behind a per-line mask; on hover each letter lifts slightly.
 * Words never break mid-word and the full text stays available to
 * screen readers.
 */
export function CharLines({
  lines,
  as: Tag = "h1",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.028,
  trigger = "mount",
  interactive = true,
  id,
}: {
  lines: Line[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "view";
  interactive?: boolean;
  id?: string;
}) {
  const label = lines.map((l) => l.map((s) => s.text).join("")).join(" ");
  const animateProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.35 } };

  let i = 0;
  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{label}</span>
      <motion.span aria-hidden className="block" {...animateProps}>
        {lines.map((line, li) => (
          <span key={li} className={cn("block overflow-hidden pb-[0.18em] -mb-[0.18em] pr-[0.08em]", lineClassName)}>
            {line.map((seg, si) => (
              <span key={si} className={seg.className}>
                {seg.text.split(/(\s+)/).map((word, wi) =>
                  /^\s+$/.test(word) ? (
                    <span key={wi}> </span>
                  ) : (
                    <span key={wi} className="inline-block whitespace-nowrap">
                      {Array.from(word).map((c, ci) => {
                        const d = delay + i++ * stagger;
                        return (
                          <span
                            key={ci}
                            className={cn(
                              "inline-block",
                              interactive &&
                                "transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-[0.08em]",
                            )}
                          >
                            <motion.span
                              className="inline-block origin-[0%_100%] will-change-transform"
                              variants={char}
                              custom={d}
                            >
                              {c}
                            </motion.span>
                          </span>
                        );
                      })}
                    </span>
                  ),
                )}
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
