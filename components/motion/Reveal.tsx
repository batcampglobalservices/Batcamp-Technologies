"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { ease, duration } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  /** Start when this fraction of the viewport has been passed. */
  amount?: number;
};

/** Fades and lifts content once as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, amount = 0.2, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: duration.slow, ease: ease.out, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Thin horizontal rule that draws in from the left. */
export function RevealRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      className={className ?? "h-px w-full bg-line"}
      style={{ transformOrigin: "0% 50%" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.4, ease: ease.out, delay }}
    />
  );
}
