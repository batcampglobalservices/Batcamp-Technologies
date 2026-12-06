"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ease } from "@/lib/motion";

/**
 * Floating action pill for phones and tablets. Appears once the visitor
 * has scrolled past the opening screen; steps aside near the footer and
 * on the contact page.
 */
export function MobileDock() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    setShow(y > window.innerHeight * 0.8 && y < max - 900);
  });

  if (pathname.startsWith("/contact")) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-5 lg:hidden"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.6, ease: ease.out }}
        >
          <Link
            href="/contact?type=project"
            className="flex h-14 items-center gap-4 rounded-full border border-white/15 bg-black/85 py-2 pl-5 pr-2 text-[14px] font-medium shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
              <span className="relative size-2 rounded-full bg-white" />
            </span>
            Have something to build?
            <span className="flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-black">
              Let&rsquo;s talk
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
