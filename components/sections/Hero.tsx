"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "@/components/ui/Logo";
import { CharLines } from "@/components/motion/CharLines";
import { Magnetic } from "@/components/motion/Interactive";
import { ButtonLink } from "@/components/ui/Button";
import { products, statusMeta } from "@/lib/products";
import { ease } from "@/lib/motion";

/** Cycles through the products currently in the Batcamp studio. */
function NowBuilding() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % products.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const p = products[i];
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
        <span className="relative size-2 rounded-full bg-white" />
      </span>
      <span>In the studio</span>
      <span className="relative inline-flex h-[1.2em] min-w-[9ch] overflow-hidden text-white sm:min-w-[34ch]" aria-live="off">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={p.slug}
            className="absolute left-0 top-0 whitespace-nowrap"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.7, ease: ease.out }}
          >
            {p.name} <span className="hidden text-muted sm:inline">/ {statusMeta[p.status].label}</span>
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked exit
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const markOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  // Pointer-linked depth: the mark tilts toward the cursor, text drifts away.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 60, damping: 20 });
  const spy = useSpring(py, { stiffness: 60, damping: 20 });
  const rotY = useTransform(spx, [-0.5, 0.5], [-16, 16]);
  const rotX = useTransform(spy, [-0.5, 0.5], [12, -12]);
  const markX = useTransform(spx, [-0.5, 0.5], [-30, 30]);
  const titleX = useTransform(spx, [-0.5, 0.5], [10, -10]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16 md:pt-[72px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      {/* ——— Atmosphere ——— */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-30 hairline-grid [mask-image:radial-gradient(ellipse_at_60%_40%,black_10%,transparent_72%)]"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: ease.out }}
      />
      {/* Drifting light */}
      <div aria-hidden className="hero-glow absolute -z-20" />
      {/* Scanning beam */}
      <div aria-hidden className="hero-beam absolute inset-x-0 top-0 -z-10 h-px" />
      {/* Cursor light */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden [@media(hover:hover)]:block"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 70%) var(--my, 40%), rgba(255,255,255,0.075), transparent 60%)",
        }}
      />

      {/* ——— The mark ——— */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-[24%] top-[44%] -z-10 w-[130%] sm:-right-[10%] sm:top-[12%] sm:w-[95%] lg:-right-[5%] lg:top-[9%] lg:w-[70%]"
        style={{ y: markY, opacity: markOpacity, scale: markScale, perspective: 1200 }}
      >
        <motion.div style={{ rotateX: rotX, rotateY: rotY, x: markX }}>
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 9, ease: "easeInOut", repeat: Infinity, delay: 3.4 }}
          >
            <svg viewBox={LOGO_VIEWBOX} className="h-auto w-full overflow-visible">
              <defs>
                <linearGradient id="hero-sheen" x1="95" y1="370" x2="1160" y2="885" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="white" stopOpacity="0" />
                  <stop offset="0.4" stopColor="white" stopOpacity="0" />
                  <stop offset="0.5" stopColor="white" stopOpacity="0.6" />
                  <stop offset="0.6" stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                  {!reduce && (
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      values="-1200 -580; 1200 580; 1200 580"
                      keyTimes="0; 0.55; 1"
                      dur="6s"
                      begin="3.2s"
                      repeatCount="indefinite"
                    />
                  )}
                </linearGradient>
              </defs>

              {/* Line drawing, then a quiet fill */}
              {LOGO_PATHS.map((d, i) => (
                <motion.path
                  key={`s${i}`}
                  d={d}
                  fill="white"
                  stroke="white"
                  strokeWidth={1.2}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 0.9 }}
                  animate={{ pathLength: 1, fillOpacity: 0.05, strokeOpacity: 0.22 }}
                  transition={{
                    pathLength: { duration: 2.4, ease: ease.inOut, delay: 0.2 + i * 0.22 },
                    fillOpacity: { duration: 1.6, ease: "easeOut", delay: 2.3 },
                    strokeOpacity: { duration: 1.6, ease: "easeOut", delay: 2.3 },
                  }}
                />
              ))}

              {/* Travelling light along the outline */}
              {!reduce &&
                LOGO_PATHS.map((d, i) => (
                  <motion.path
                    key={`t${i}`}
                    d={d}
                    fill="none"
                    stroke="white"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0.08, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: [0, 1], opacity: [0, 0.9, 0.9, 0] }}
                    transition={{
                      duration: 5 + i,
                      ease: "linear",
                      repeat: Infinity,
                      delay: 3 + i * 0.8,
                      opacity: { duration: 5 + i, times: [0, 0.1, 0.9, 1], repeat: Infinity, delay: 3 + i * 0.8 },
                    }}
                  />
                ))}

              {/* Sheen sweeping across the fill */}
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}>
                {LOGO_PATHS.map((d, i) => (
                  <path key={`g${i}`} d={d} fill="url(#hero-sheen)" opacity={0.35} />
                ))}
              </motion.g>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ——— Content ——— */}
      <motion.div
        className="container-x flex flex-1 flex-col justify-between pb-8 pt-12 md:pb-12 md:pt-16"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="eyebrow flex flex-wrap items-center justify-between gap-x-6 gap-y-4 text-muted">
          <motion.span
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: ease.out, delay: 0.2 }}
          >
            <span>Batcamp Technologies</span>
            <motion.span
              className="hidden h-px w-10 origin-left bg-line-strong sm:block"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: ease.out, delay: 0.5 }}
              aria-hidden
            />
            <span className="hidden sm:inline">Products · Ventures · Engineering</span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: ease.out, delay: 0.4 }}
          >
            <NowBuilding />
          </motion.span>
        </div>

        <motion.div className="py-14 md:py-8" style={{ x: titleX }}>
          <CharLines
            id="hero-title"
            delay={0.45}
            stagger={0.035}
            className="display text-[14.2vw] leading-[0.86] tracking-[-0.055em] lg:text-[clamp(3.15rem,9.62vw,9.72rem)]"
            lines={[
              [{ text: "Technology" }],
              [{ text: "at its " }, { text: "greatest.", className: "serif tracking-[-0.03em]" }],
            ]}
          />
        </motion.div>

        <div className="relative grid gap-10 pt-8 md:grid-cols-12 md:gap-6">
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, ease: ease.inOut, delay: 1.1 }}
          />
          <motion.p
            className="max-w-md text-[17px] leading-relaxed text-white/80 md:col-span-5 md:text-lg"
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: ease.out, delay: 1.35 }}
          >
            We build our own products and engineer software for ambitious businesses — with the patience to make
            things that last.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: ease.out, delay: 1.5 }}
          >
            <Magnetic>
              <ButtonLink href="/products">Explore our products</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/contact?type=project" variant="outline">
                Start a project
              </ButtonLink>
            </Magnetic>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#intro"
          className="eyebrow mt-10 hidden items-center gap-3 self-start text-muted transition-colors hover:text-white md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="relative block h-8 w-px overflow-hidden bg-line" aria-hidden>
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white" />
          </span>
          Scroll
        </motion.a>
      </motion.div>
    </section>
  );
}
