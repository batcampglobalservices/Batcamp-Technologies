"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { ProductArt, Wordmark } from "./ProductArt";
import { StatusBadge } from "./StatusBadge";
import { ease } from "@/lib/motion";

/**
 * Editorial product index. On pointer devices a preview of the hovered
 * product follows the cursor; on touch, each row carries its own thumbnail.
 */
export function ProductIndex({ items }: { items: Product[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.6 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="relative isolate border-t border-line">
        {items.map((p, i) => (
          <motion.li
            key={p.slug}
            className="border-b border-line"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: ease.out, delay: i * 0.06 }}
          >
            <Link
              href={`/products/${p.slug}`}
              className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-7 md:grid-cols-12 md:py-9"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(null)}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 inset-y-0 -z-10 origin-bottom scale-y-0 bg-white/[0.035] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100"
              />
              <span className="eyebrow hidden text-muted transition-colors duration-500 group-hover:text-white md:col-span-1 md:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="md:col-span-4">
                <Wordmark
                  product={p}
                  className="block text-[2.6rem] leading-none transition-transform duration-700 ease-[var(--ease-out-expo)] md:text-[3.4rem] md:group-hover:translate-x-3"
                />
              </span>
              <span className="col-span-2 row-start-2 text-[15px] text-muted md:col-span-4 md:row-start-auto">
                <span className="text-white">{p.category}.</span> {p.tagline}
              </span>
              <span className="col-start-2 row-start-1 flex items-center justify-end gap-4 md:col-span-3 md:col-start-auto md:row-start-auto">
                <span className="hidden sm:block">
                  <StatusBadge status={p.status} />
                </span>
                <span className="flex size-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
                </span>
              </span>
              <span className="col-span-2 sm:hidden">
                <StatusBadge status={p.status} />
              </span>
              <ProductArt product={p} showMeta={false} className="col-span-2 aspect-[16/9] md:hidden" />
            </Link>
          </motion.li>
        ))}
      </ul>

      {/* Cursor-following preview — pointer devices only */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              className="-translate-x-1/2 -translate-y-1/2 overflow-hidden"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: ease.out }}
            >
              <div className="relative h-[240px] w-[340px]">
                {items.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    className="absolute inset-0"
                    animate={{ opacity: i === active ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <ProductArt product={p} showMeta={false} className="h-full w-full border border-line" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
