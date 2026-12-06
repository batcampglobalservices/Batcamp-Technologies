"use client";

import Link from "next/link";
import { VelocityMarquee } from "@/components/motion/Marquee";
import { ProductShot } from "@/components/products/ProductShot";
import { products, statusMeta } from "@/lib/products";

/**
 * A moving reel of real product screens on phones. It reacts to scroll
 * velocity, and each screen blooms into colour as it's touched or hovered.
 */
export function ProductReel() {
  const shown = products.filter((p) => p.images);
  return (
    <section aria-label="Product reel" className="relative overflow-hidden border-t border-line py-14 md:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-black to-transparent md:w-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-black to-transparent md:w-40"
      />
      <VelocityMarquee baseVelocity={-1.6}>
        {shown.map((p, i) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group mx-2.5 block w-[150px] shrink-0 md:mx-4 md:w-[210px]"
            style={{ transform: `translateY(${i % 2 ? 28 : 0}px)` }}
            tabIndex={-1}
          >
            <div className="rounded-[26px] border border-line-strong bg-black p-1.5 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 md:rounded-[32px]">
              <div className="relative aspect-[390/844] overflow-hidden rounded-[20px] md:rounded-[26px]">
                <ProductShot src={p.images!.mobile} alt={`${p.name} on mobile`} sizes="210px" />
              </div>
            </div>
            <p className="mt-4 flex items-baseline justify-between gap-2 px-1">
              <span className="text-[15px] font-medium tracking-[-0.02em]">{p.name}</span>
              <span className="eyebrow text-[9px] text-muted">{statusMeta[p.status].label}</span>
            </p>
          </Link>
        ))}
      </VelocityMarquee>
    </section>
  );
}
