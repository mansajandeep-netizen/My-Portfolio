"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "./Reveal";

/**
 * A gold highlighter stroke that draws itself under a word, left to right.
 * `immediate` plays it on page load (the hero); otherwise it plays when scrolled into view.
 */
export function Highlight({ children, delay = 0.25, immediate = false }: { children: ReactNode; delay?: number; immediate?: boolean }) {
  const done = { backgroundSize: "100% 100%" };
  const trigger = immediate
    ? { animate: done }
    : { whileInView: done, viewport: { once: true, margin: "0px 0px -15% 0px" } };
  return (
    <motion.span
      data-mark
      className="mark-draw"
      initial={{ backgroundSize: "0% 100%" }}
      {...trigger}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  );
}
