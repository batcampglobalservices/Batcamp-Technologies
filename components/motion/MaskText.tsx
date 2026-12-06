"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode, ElementType } from "react";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

const line: Variants = {
  hidden: { y: "110%", rotate: 4 },
  visible: (i: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 1.2, ease: ease.out, delay: i },
  }),
};

type MaskLinesProps = {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** "mount" animates immediately, "view" waits for the viewport. */
  trigger?: "mount" | "view";
};

/**
 * Each line slides up from behind a mask. Pure transforms, so no layout shift.
 * The full text is always in the DOM for screen readers and SEO.
 */
export function MaskLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
  trigger = "view",
}: MaskLinesProps) {
  const animateProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.4 } };

  return (
    <Tag className={className}>
      <motion.span className="block" {...animateProps}>
        {lines.map((content, i) => (
          <span key={i} className={cn("block overflow-hidden pb-[0.2em] -mb-[0.2em]", lineClassName)}>
            <motion.span className="block origin-[0%_100%] will-change-transform" variants={line} custom={delay + i * stagger}>
              {content}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Word-by-word masked reveal for a plain string. */
export function MaskWords({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  stagger = 0.025,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
            <motion.span className="inline-block" variants={line} custom={delay + i * stagger}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
