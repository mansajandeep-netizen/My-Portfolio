"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** How far below the fold an element is when it starts revealing. */
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

type Tag = "div" | "section" | "li" | "ul" | "dl" | "p" | "span" | "article" | "header";

/**
 * Fades and lifts its children into place the first time they scroll into view.
 * `data-reveal` lets the <noscript> style show everything when JavaScript is off.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
}) {
  const M = motion[as];
  return (
    <M
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

const groupVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Reveals its <StaggerItem> children one after another. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: Tag;
}) {
  const M = motion[as];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={groupVariants(stagger, delay)}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const M = motion[as];
  return (
    <M data-reveal className={className} variants={itemVariants}>
      {children}
    </M>
  );
}

/**
 * Opens up from a slightly inset, rounded window to full size the first time it scrolls into view.
 * It ends with a negative inset, so children that hang over the edges (like a phone mockup) still show.
 */
export function Unfold({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, clipPath: "inset(9% 7% 9% 7% round 18px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(-20% -20% -20% -20% round 0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.15, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
