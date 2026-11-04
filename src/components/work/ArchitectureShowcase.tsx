"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { EASE, Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { architecture } from "@/content/projects";

const src = (id: string) => `/images/circuits/${id}.svg`;

/**
 * Computer architecture coursework: the labs listed as a path from logic gates to a CPU, and a viewer
 * that shows the real circuit from each lab file.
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
    if (e.key === "ArrowDown" || e.key === "ArrowRight") go(index + 1, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") go(index - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(labs.length - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <Reveal y={32}>
      <article className="card overflow-hidden" aria-labelledby={`${id}-title`}>
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col border-b border-line p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
            <p className="text-sm text-muted">{architecture.kind}</p>
            <h3 id={`${id}-title`} className="display mt-1.5 text-[clamp(1.8rem,2.6vw,2.2rem)] leading-tight text-fg">
              {architecture.name}
            </h3>
            <div className="mt-2">
              <StatusBadge status="coursework" label="Coursework" />
            </div>
            <p className="mt-4 leading-relaxed text-fg-2">{architecture.summary}</p>

            <p className="mt-7 text-sm font-semibold text-fg-2" id={`${id}-labs`}>
              From logic gates to a CPU
            </p>
            <div role="tablist" aria-labelledby={`${id}-labs`} aria-orientation="vertical" className="relative mt-2">
              {/* Rail joining the steps */}
              <span aria-hidden="true" className="absolute bottom-4 left-[17px] top-4 w-px bg-line-strong" />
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
                    className={`relative flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-[15px] transition-colors ${
                      selected ? "text-fg" : "text-fg-2 hover:bg-surface-2"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${id}-step`}
                        className="absolute inset-0 rounded-md bg-lavender-soft"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`relative size-2.5 shrink-0 rounded-full border-2 transition-colors duration-300 ${
                        i <= index ? "border-lavender bg-lavender" : "border-line-strong bg-surface"
                      }`}
                    />
                    <span className={`relative flex-1 ${selected ? "font-semibold" : ""}`}>{l.name}</span>
                    <span className="relative text-sm text-muted">{l.lab}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted lg:mt-auto lg:pt-8">
              <span className="font-semibold text-fg-2">Built with </span>
              {architecture.stack.join(", ")}
            </p>
          </div>

          <div className="flex min-w-0 flex-col lg:col-span-8">
            <div
              role="tabpanel"
              id={`${id}-panel`}
              aria-labelledby={`${id}-tab-${lab.id}`}
              className="relative min-h-[300px] flex-1 sm:min-h-[460px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={lab.id}
                  src={src(lab.id)}
                  alt={`${lab.name} circuit from my lab files: ${lab.text}`}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-contain p-4 sm:p-7"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-4 border-t border-line bg-surface-2/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-[15px] leading-relaxed text-fg-2" aria-live="polite">
                <span className="font-semibold text-fg">
                  {lab.lab}: {lab.name}.
                </span>{" "}
                {lab.text}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a href={src(lab.id)} target="_blank" rel="noopener noreferrer" className="link mr-2 text-sm">
                  Full size
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous circuit"
                  className="grid size-9 place-items-center rounded-md border border-line-strong text-fg-2 transition-colors hover:border-fg hover:text-fg"
                >
                  <Icon name="arrow-right" size={15} className="rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next circuit"
                  className="grid size-9 place-items-center rounded-md border border-line-strong text-fg-2 transition-colors hover:border-fg hover:text-fg"
                >
                  <Icon name="arrow-right" size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
