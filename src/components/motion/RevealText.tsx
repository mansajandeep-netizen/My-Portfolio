"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { EASE } from "./Reveal";

export interface TextSegment {
  text: string;
  /** Render this part in the italic serif accent. */
  accent?: boolean;
  /** Start this part on a new line. */
  break?: boolean;
}

/**
 * Splits a heading into words that slide up from behind a mask, one after another.
 * Plays once when scrolled into view, or straight away when `immediate` is set (the hero).
 */
export function RevealText({
  segments,
  className,
  as: Tag = "h2",
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: {
  segments: TextSegment[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const label = segments.map((s) => s.text).join(" ");

  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className} aria-label={label}>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        {...trigger}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {segments.map((segment, s) => (
          <Fragment key={s}>
            {segment.break && <br />}
            {segment.text.split(" ").map((word, w) => {
              return (
                <Fragment key={`${s}-${w}`}>
                  <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
                    <motion.span
                      data-reveal
                      className={`inline-block ${segment.accent ? "serif-accent" : ""}`}
                      variants={{
                        hidden: { y: "105%", opacity: 0 },
                        show: { y: "0%", opacity: 1, transition: { duration: 0.95, ease: EASE } },
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
