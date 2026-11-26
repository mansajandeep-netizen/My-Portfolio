"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect } from "react";

/** Height of the fixed header; sections line up just below it. */
const HEADER = 68;
/** When a section's end is this close, the next scroll goes straight to the next section. */
const NEAR = 80;

/** Converts a wheel delta to pixels (some mice report lines or pages). */
const pixels = (e: WheelEvent) => (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);

/**
 * Makes the home page's sections behave like pages for mouse and trackpad users.
 * Inside a section the page scrolls normally. Scrolling past a section's end first stops at the end,
 * and the next scroll glides to the start of the next section (and the same going up).
 * Phones, tablets and anyone who prefers reduced motion keep ordinary scrolling.
 * Sections opt in with the `page-section` class.
 */
export function SectionPager() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    let moving = false;
    let lastWheel = 0;
    let timer = 0;
    let stop: (() => void) | undefined;

    const sections = () => Array.from(document.querySelectorAll<HTMLElement>(".page-section"));

    const go = (to: number) => {
      const from = window.scrollY;
      const distance = Math.abs(to - from);
      if (distance < 1) return;
      moving = true;
      const controls = animate(from, to, {
        duration: Math.min(0.8, Math.max(0.3, distance / 1400)),
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (v) => window.scrollTo(0, v),
      });
      stop = () => controls.stop();
      // After the glide, wait for the wheel to go quiet so a trackpad's momentum doesn't trigger another jump.
      controls.then(() => {
        const release = () => {
          if (performance.now() - lastWheel > 220) moving = false;
          else timer = window.setTimeout(release, 60);
        };
        release();
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (!desktop.matches || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (document.documentElement.style.overflow === "hidden") return; // mobile menu open
      if ((e.target as Element | null)?.closest?.("textarea, select")) return;
      lastWheel = performance.now();
      if (moving) {
        e.preventDefault();
        return;
      }

      const list = sections();
      if (list.length === 0) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const found = list.findIndex((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= HEADER + 1 && r.bottom > HEADER + 1;
      });
      const i = found === -1 ? 0 : found;
      const current = list[i].getBoundingClientRect();
      const delta = pixels(e);

      if (delta > 0) {
        const toEnd = current.bottom - vh; // how far until this section's end reaches the bottom of the screen
        if (toEnd <= NEAR) {
          const next = list[i + 1];
          if (!next) return;
          e.preventDefault();
          go(y + next.getBoundingClientRect().top - HEADER);
        } else if (delta >= toEnd) {
          e.preventDefault();
          go(y + toEnd);
        }
      } else {
        const toStart = current.top - HEADER; // zero at the start of the section, negative further down
        if (toStart >= -NEAR) {
          const prev = list[i - 1];
          if (!prev) return;
          e.preventDefault();
          const r = prev.getBoundingClientRect();
          // Land at the end of the previous section, or its start if it fits on one screen.
          go(Math.max(0, r.height + HEADER <= vh ? y + r.top - HEADER : y + r.bottom - vh));
        } else if (-delta >= -toStart) {
          e.preventDefault();
          go(y + toStart);
        }
      }
    };

    // Any click or key press (like a tab click) takes over from a glide in progress.
    const interrupt = () => {
      stop?.();
      moving = false;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("mousedown", interrupt);
    window.addEventListener("keydown", interrupt);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousedown", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.clearTimeout(timer);
      stop?.();
    };
  }, [reduce]);

  return null;
}
