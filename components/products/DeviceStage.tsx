"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Product } from "@/lib/products";
import { ProductShot } from "./ProductShot";
import { ease } from "@/lib/motion";

/**
 * Product presented on a browser window and a phone, composed on a
 * gridded stage. The two devices drift at different speeds while scrolling.
 */
export function DeviceStage({ product }: { product: Product & { images: NonNullable<Product["images"]> } }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const browserY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [160, -140]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [6, -4]);
  const host = product.url ? new URL(product.url).host : `${product.slug}`;

  return (
    <div ref={ref} className="relative isolate overflow-hidden border-b border-line bg-surface">
      <div aria-hidden className="absolute inset-0 -z-10 hairline-grid opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]"
      />
      <div className="container-x relative py-16 md:py-28">
        {/* Browser */}
        <motion.div
          className="relative mx-auto w-full max-w-5xl md:w-[86%]"
          style={{ y: browserY }}
          initial={{ opacity: 0, y: 80, rotateX: 12 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: ease.out }}
        >
          <div className="overflow-hidden rounded-[10px] border border-line-strong bg-black shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
              </span>
              <span className="mx-auto truncate rounded-full bg-white/[0.06] px-4 py-1 font-mono text-[11px] text-muted">
                {host}
              </span>
              <span className="w-10" aria-hidden />
            </div>
            <div className="group relative aspect-[16/10]">
              <ProductShot
                src={product.images.desktop}
                alt={`${product.name} on desktop`}
                sizes="(min-width: 1024px) 860px, 92vw"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Phone */}
        <motion.div
          className="absolute bottom-6 right-[6%] w-[30%] max-w-[260px] md:bottom-10 md:right-[8%] md:w-[22%]"
          style={{ y: phoneY, rotate: phoneRotate }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <div className="rounded-[28px] border border-line-strong bg-black p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] md:rounded-[36px] md:p-2">
            <div className="group relative aspect-[390/844] overflow-hidden rounded-[22px] md:rounded-[28px]">
              <ProductShot src={product.images.mobile} alt={`${product.name} on mobile`} sizes="260px" />
              <span
                aria-hidden
                className="absolute left-1/2 top-1.5 h-4 w-1/3 -translate-x-1/2 rounded-full bg-black md:top-2"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
