"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { ProductShot } from "./ProductShot";
import { ProductMotif } from "./ProductMotif";
import { StatusBadge } from "./StatusBadge";
import { Wordmark } from "./ProductArt";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Touch-first product carousel for phones and tablets: tall, swipeable
 * cards with real product screens, snapping into place, plus a live counter.
 */
export function ProductCarousel({ items, className }: { items: Product[]; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    if (!card) return;
    const w = card.getBoundingClientRect().width + 12;
    setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / w)));
  };

  const go = (i: number) => {
    const el = track.current;
    const card = el?.querySelectorAll("li")[i];
    if (el && card) el.scrollTo({ left: (card as HTMLElement).offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <div className={className}>
      <motion.ul
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: ease.out }}
        ref={track}
        onScroll={onScroll}
        aria-label="Products"
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3rem)] px-[clamp(1.25rem,4vw,3rem)] pb-2"
      >
        {items.map((p, i) => (
          <li key={p.slug} className="w-[78vw] max-w-[360px] shrink-0 snap-start md:w-[42vw]">
            <Link
              href={`/products/${p.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-[6px] border border-line bg-surface"
            >
              <div
                className={cn(
                  "absolute inset-0 transition-transform duration-1000 ease-[var(--ease-out-expo)]",
                  active === i ? "scale-100" : "scale-[1.06]",
                )}
              >
                {p.images ? (
                  <ProductShot src={p.images.mobile} alt={`${p.name} screen`} sizes="(min-width: 768px) 42vw, 78vw" />
                ) : (
                  <div className="absolute inset-0 hairline-grid">
                    <ProductMotif kind={p.motif} />
                  </div>
                )}
              </div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/0" />
              <div className="absolute inset-0 flex flex-col justify-between p-5">
                <span className="eyebrow self-start rounded-full bg-black/70 px-2.5 py-1.5 text-white/80 backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <StatusBadge status={p.status} />
                  <p className="eyebrow mt-4 text-white/60">{p.category}</p>
                  <Wordmark product={p} className="mt-3 block text-[2.3rem] leading-none" />
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <p className="text-[14px] leading-snug text-white/80">{p.tagline}</p>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-black">
                      <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </motion.ul>

      {/* Counter + progress */}
      <div className="mt-6 flex items-center justify-between gap-6">
        <p className="eyebrow flex items-center gap-2 text-muted" aria-live="polite">
          <span className="relative inline-block h-[1em] w-[2ch] overflow-hidden text-white">
            <motion.span
              key={active}
              className="absolute inset-0"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.5, ease: ease.out }}
            >
              {String(active + 1).padStart(2, "0")}
            </motion.span>
          </span>
          / {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex flex-1 items-center gap-1.5">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${p.name}`}
              className="group flex h-6 flex-1 items-center"
            >
              <span className="relative block h-px w-full overflow-hidden bg-line-strong">
                <motion.span
                  className="absolute inset-0 origin-left bg-white"
                  animate={{ scaleX: i <= active ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: ease.out }}
                />
              </span>
            </button>
          ))}
        </div>
        <p className="eyebrow text-muted">Swipe</p>
      </div>
    </div>
  );
}
