"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

/**
 * Route transition. A template re-mounts on every navigation, so each page
 * eases in with the same timing. Opacity + transform only.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      id="main"
      tabIndex={-1}
      className="outline-none"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: ease.out }}
    >
      {children}
    </motion.main>
  );
}
