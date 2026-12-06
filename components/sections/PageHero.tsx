"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CharLines, type Line } from "@/components/motion/CharLines";
import { Spotlight } from "@/components/motion/Interactive";
import { LOGO_PATHS, LOGO_VIEWBOX } from "@/components/ui/Logo";
import { ease } from "@/lib/motion";

/** Shared, animated hero for inner pages. */
export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: Line[];
  intro?: ReactNode;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const markRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden border-b border-line pt-16 md:pt-[72px]">
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-20 hairline-grid [mask-image:radial-gradient(ellipse_at_80%_0%,black,transparent_65%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      <div aria-hidden className="hero-beam absolute inset-x-0 top-0 -z-10 h-px" />
      <Spotlight size={600} intensity={0.06} className="-z-10" />

      {/* Outline mark, drawn on arrival */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[30%] top-24 -z-10 w-[90%] md:-right-[8%] md:top-20 md:w-[46%]"
        style={{ rotate: markRotate, y: markY }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity, delay: 2.6 }}
        >
          <svg viewBox={LOGO_VIEWBOX} className="h-auto w-full overflow-visible">
            {LOGO_PATHS.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="white"
                stroke="white"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 0.6 }}
                animate={{ pathLength: 1, fillOpacity: 0.025, strokeOpacity: 0.14 }}
                transition={{
                  pathLength: { duration: 2.2, ease: ease.inOut, delay: 0.3 + i * 0.2 },
                  fillOpacity: { duration: 1.4, delay: 2.1 },
                  strokeOpacity: { duration: 1.4, delay: 2.1 },
                }}
              />
            ))}
          </svg>
        </motion.div>
      </motion.div>

      <div className="container-x pb-16 pt-20 md:pb-24 md:pt-32">
        <motion.p
          className="eyebrow flex items-center gap-3 text-muted"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.1 }}
        >
          <motion.span
            className="h-px w-6 origin-left bg-line-strong"
            aria-hidden
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: ease.out, delay: 0.2 }}
          />
          {label}
        </motion.p>
        <motion.div style={{ y: titleY }}>
          <CharLines
            delay={0.2}
            stagger={0.024}
            className="display mt-10 text-[clamp(2.55rem,6.66vw,6.48rem)] leading-[0.9] tracking-[-0.055em]"
            lines={title}
          />
        </motion.div>
        {intro && (
          <motion.div
            className="mt-12 grid md:grid-cols-12"
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: ease.out, delay: 0.75 }}
          >
            <p className="text-[17px] leading-relaxed text-white/75 md:col-span-6 md:col-start-7 md:text-xl">{intro}</p>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
