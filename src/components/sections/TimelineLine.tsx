"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/** A vertical rail beside the timeline that fills with cobalt as you scroll through it. */
export function TimelineLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute bottom-2 left-[10.5px] top-2 w-px bg-line-strong">
        <motion.div
          className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent-2 to-accent shadow-[0_0_12px_var(--accent-glow)]"
          style={reduce ? undefined : { scaleY }}
        />
      </div>
      {children}
    </div>
  );
}
