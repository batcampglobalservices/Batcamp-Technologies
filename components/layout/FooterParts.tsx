"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Interactive";
import { ease } from "@/lib/motion";

/** Footer content eases up from beneath the page as it scrolls into view. */
export function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.2, 1]);
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </div>
  );
}

/** Rotating circular call-to-action. */
export function CircleCTA() {
  const label = "Start a project · Start a project · ";
  return (
    <Magnetic strength={0.25}>
      <Link
        href="/contact?type=project"
        aria-label="Start a project"
        className="group relative flex size-40 items-center justify-center rounded-full md:size-48"
      >
        <span
          aria-hidden
          className="absolute inset-0 scale-[0.42] rounded-full bg-white transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-100"
        />
        <svg viewBox="0 0 200 200" aria-hidden className="motif-spin absolute inset-0 size-full [animation-duration:22s]">
          <defs>
            <path id="footer-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
          </defs>
          <text className="fill-white font-mono text-[13.5px] uppercase tracking-[0.32em] transition-colors duration-500 group-hover:fill-black">
            <textPath href="#footer-circle">{label}</textPath>
          </text>
        </svg>
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.5}
          className="relative size-7 text-black transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-45"
        />
      </Link>
    </Magnetic>
  );
}

export function BackToTop() {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
      className="group inline-flex items-center gap-3 text-[13px] text-muted transition-colors hover:text-white"
    >
      Back to top
      <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-line-strong transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
        <ArrowUp
          aria-hidden
          strokeWidth={1.5}
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-8"
        />
        <ArrowUp
          aria-hidden
          strokeWidth={1.5}
          className="absolute size-4 translate-y-8 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0"
        />
      </span>
    </button>
  );
}

const WORD = "Batcamp".split("");

function useLetterY(progress: MotionValue<number>, i: number) {
  const start = i * 0.06;
  return useTransform(progress, [start, start + 0.55], ["70%", "0%"]);
}

function Letters({ ys, className, letterClass = "" }: { ys: MotionValue<string>[]; className: string; letterClass?: string }) {
  return (
    <span className={className}>
      {WORD.map((c, i) => (
        <motion.span key={i} className={`inline-block pr-[0.08em] -mr-[0.08em] will-change-transform ${letterClass}`} style={{ y: ys[i] }}>
          {c}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Oversized wordmark. Letters rise in sequence as the footer arrives;
 * a flashlight following the cursor reveals them in full white.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  /* eslint-disable react-hooks/rules-of-hooks -- fixed-length list, stable order */
  const ys = WORD.map((_, i) => useLetterY(scrollYProgress, i));
  /* eslint-enable react-hooks/rules-of-hooks */

  const row =
    "display flex w-full justify-center whitespace-nowrap text-[26.6vw] leading-[0.8] tracking-[-0.065em] select-none min-[1480px]:text-[385px]";

  return (
    <div
      ref={ref}
      aria-hidden
      className="container-x relative overflow-hidden pt-[2vw]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
        e.currentTarget.style.setProperty("--fo", "1");
      }}
      onPointerLeave={(e) => e.currentTarget.style.setProperty("--fo", "0")}
    >
      {/* Base: barely-there, fading into the floor */}
      <Letters
        ys={ys}
        className={row}
        letterClass="bg-gradient-to-b from-white/[0.16] to-white/[0.015] bg-clip-text text-transparent"
      />
      {/* Highlight: revealed only around the cursor */}
      <div
        className="container-x pointer-events-none absolute inset-0 pt-[2vw] opacity-[var(--fo,0)] transition-opacity duration-500"
        style={{
          maskImage: "radial-gradient(260px circle at var(--fx, 50%) var(--fy, 50%), black 10%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(260px circle at var(--fx, 50%) var(--fy, 50%), black 10%, transparent 70%)",
        }}
      >
        <Letters ys={ys} className={`${row} text-white`} />
      </div>
    </div>
  );
}

/** Statement line with a masked word-by-word rise. */
export function FooterStatement() {
  const words: Array<{ t: string; serif?: boolean }> = [
    { t: "Building" },
    { t: "technology" },
    { t: "for" },
    { t: "the" },
    { t: "long", serif: true },
    { t: "term.", serif: true },
  ];
  return (
    <motion.p
      className="display max-w-[14ch] text-[clamp(2.21rem,4.44vw,4.03rem)] leading-[0.95]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
          <motion.span
            className={`inline-block origin-[0%_100%] ${w.serif ? "serif text-muted" : ""}`}
            variants={{
              hidden: { y: "110%", rotate: 5 },
              visible: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: ease.out, delay: i * 0.06 } },
            }}
          >
            {w.t}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}
