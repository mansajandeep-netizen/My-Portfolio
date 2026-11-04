"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Tilt";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { architecture } from "@/content/projects";

const EASE = [0.16, 1, 0.3, 1] as const;
const src = (id: string) => `/images/circuits/${id}.svg`;

/**
 * Computer architecture coursework: a lab viewer that steps from simple gates up to the full CPU,
 * showing the real circuits exported from the lab files.
 */
export function ArchitectureShowcase() {
  const id = useId();
  const labs = architecture.labs;
  const [index, setIndex] = useState(labs.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const lab = labs[index];

  const go = (next: number, focus = false) => {
    const i = (next + labs.length) % labs.length;
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") go(index + 1, true);
    else if (e.key === "ArrowLeft") go(index - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(labs.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <Reveal y={40}>
      <Spotlight className="card overflow-hidden p-2">
        <article className="grid gap-2 lg:grid-cols-12" aria-labelledby={`${id}-title`}>
          {/* Details */}
          <div className="flex flex-col px-4 pb-6 pt-6 sm:px-6 lg:col-span-5 lg:py-8 lg:pl-8 lg:pr-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{architecture.kind}</p>
            <h3 id={`${id}-title`} className="mt-3 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight text-fg">
              {architecture.name}
            </h3>
            <div className="mt-3">
              <StatusBadge status="coursework" label="Coursework" />
            </div>
            <p className="mt-5 leading-relaxed text-fg-2">{architecture.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {architecture.features.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-snug text-fg-2">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-8" aria-label="Technology">
              {architecture.stack.map((s) => (
                <li key={s} className="chip h-6 text-[11px]">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Lab viewer: always dark, like a simulator window */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-white/[0.06] bg-[#060912] lg:col-span-7">
            <div
              role="tablist"
              aria-label="Circuits from my lab files"
              className="flex gap-1 overflow-x-auto border-b border-white/[0.06] p-2.5 [scrollbar-width:none]"
            >
              {labs.map((l, i) => {
                const selected = i === index;
                return (
                  <button
                    key={l.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${l.id}`}
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => go(i)}
                    onKeyDown={onKey}
                    className={`relative h-9 shrink-0 rounded-full px-4 text-[13px] transition-colors duration-300 ${
                      selected ? "text-[#f3efe6]" : "text-[#8d96aa] hover:text-[#f3efe6]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${id}-pill`}
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{l.name}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`${id}-panel`}
              aria-labelledby={`${id}-tab-${lab.id}`}
              className="relative min-h-[320px] flex-1 sm:min-h-[460px]"
            >
              {/* Soft cobalt light behind the circuit */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: "radial-gradient(60% 55% at 50% 50%, rgb(59 107 255 / 0.10), transparent 70%)" }}
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={lab.id}
                  src={src(lab.id)}
                  alt={`${lab.name} circuit from my lab files: ${lab.text}`}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-contain p-3 sm:p-5"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-4 border-t border-white/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={lab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="text-sm leading-relaxed text-[#c8ccd6]"
                  aria-live="polite"
                >
                  <span className="font-medium text-[#f3efe6]">{lab.name}.</span> {lab.text}
                </motion.p>
              </AnimatePresence>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={src(lab.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-1 inline-flex items-center gap-1 text-xs text-[#8d96aa] transition-colors hover:text-[#f3efe6]"
                >
                  Full size
                  <Icon name="arrow-up-right" size={13} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous circuit"
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-[#c8ccd6] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Icon name="arrow-right" size={15} className="rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next circuit"
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-[#c8ccd6] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Icon name="arrow-right" size={15} />
                </button>
              </div>
            </div>
          </div>
        </article>
      </Spotlight>
    </Reveal>
  );
}
