"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Counter } from "@/components/motion/Counter";
import { EASE } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { liveSiteCount } from "@/content/projects";
import { site } from "@/content/site";
import { CodeBlock } from "./CodeLines";

const CODE = [
  "export const requireAdmin = createMiddleware(",
  "  async (c, next) => {",
  "    const password = c.env.ADMIN_PASSWORD",
  "    if (!isSetUp(password))",
  "      return c.json({ error: NOT_SET_UP }, 503)",
  "    if (!(await hasSession(c, password)))",
  "      return c.json({ error: SIGNED_OUT }, 401)",
  "    return next()",
  "  })",
];

/** When the intro curtain is playing, hold the hero animations until it lifts. */
function useStartDelay() {
  const [delay] = useState(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("intro") ? 1.15 : 0.1,
  );
  return delay;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const start = useStartDelay();

  // Pointer position over the hero, -0.5…0.5, smoothed.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${e.clientX - r.left}px`);
    el.style.setProperty("--hy", `${e.clientY - r.top}px`);
    if (reduce) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const fade = (delay: number, y = 24) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay: start + delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="noise relative isolate overflow-hidden pt-32 sm:pt-40 lg:pt-44"
      aria-label="Introduction"
    >
      {/* Background: blueprint grid, drifting cobalt aurora and a soft cursor light */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora aurora-a -left-[12%] -top-[18%]" />
        <div className="aurora aurora-b right-[-8%] top-[22%]" />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-700 [@media(hover:hover)]:opacity-100"
          style={{ background: "radial-gradient(520px circle at var(--hx, 70%) var(--hy, 30%), var(--accent-soft), transparent 65%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x">
        <motion.div style={reduce ? undefined : { y: copyY }}>
          <motion.div {...fade(0, 12)} data-reveal className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-9 items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 text-[13px] text-fg-2 backdrop-blur">
              <span className="pulse-dot" aria-hidden="true" />
              {site.availability}
            </span>
            <span className="inline-flex h-9 items-center gap-2 rounded-full px-2 font-mono text-xs text-muted">
              <Icon name="pin" size={14} />
              {site.location}
            </span>
          </motion.div>

          <motion.p {...fade(0.08, 12)} data-reveal className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Software developer <span className="text-accent-text">·</span> Founder,{" "}
            <a href={site.rockyTech.url} target="_blank" rel="noopener noreferrer" className="link-underline text-fg-2 hover:text-fg">
              Rocky Tech
            </a>
          </motion.p>

          <RevealText
            as="h1"
            immediate
            delay={start + 0.12}
            stagger={0.06}
            className="mt-5 max-w-[17ch] text-[clamp(2.75rem,7vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg"
            segments={[{ text: "I build digital experiences that" }, { text: "move businesses forward.", accent: true }]}
          />
        </motion.div>

        <div className="mt-12 grid items-start gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <motion.div className="lg:col-span-5" style={reduce ? undefined : { y: copyY }}>
            <motion.p {...fade(0.55)} data-reveal className="max-w-xl text-lg leading-relaxed text-fg-2 sm:text-xl">
              I&apos;m {site.name}, a software developer and entrepreneur focused on building modern websites, intelligent
              applications, and practical technology solutions for real businesses.
            </motion.p>
            <motion.div {...fade(0.7)} data-reveal className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/#work" icon="arrow-right">
                View my work
              </ButtonLink>
              <ButtonLink href="/#contact" variant="ghost">
                Let&apos;s work together
              </ButtonLink>
            </motion.div>
          </motion.div>

          <motion.div className="relative lg:col-span-7" style={reduce ? undefined : { y: visualY }}>
            <HeroVisual start={start} sx={sx} sy={sy} />
          </motion.div>
        </div>

        <Stats start={start} />
      </div>
    </section>
  );
}

function Layer({
  children,
  className,
  depth,
  sx,
  sy,
  delay,
}: {
  children: ReactNode;
  className: string;
  depth: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  delay: number;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return (
    <motion.div className={className} style={{ x, y }}>
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Three floating cards based on real features from ABC Auto and True Value Mattress. */
function HeroVisual({ start, sx, sy }: { start: number; sx: MotionValue<number>; sy: MotionValue<number> }) {
  return (
    <figure className="relative">
      <div className="relative h-[330px] sm:h-[460px]" style={{ perspective: 1600 }}>
        {/* Code editor */}
        <Layer className="absolute left-0 top-20 w-full sm:w-[84%] sm:top-16" depth={-18} sx={sx} sy={sy} delay={start + 0.6}>
          <div className="card overflow-hidden !rounded-[18px]">
            <div className="flex h-10 items-center gap-3 border-b border-line bg-surface-2/70 px-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="size-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <span className="rounded-md border border-line bg-bg/50 px-2.5 py-0.5 font-mono text-[11px] text-fg-2">worker/auth.ts</span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-muted">TypeScript</span>
            </div>
            <CodeBlock lines={CODE} caretLine={7} className="px-4 py-4 sm:px-5" />
          </div>
        </Layer>

        {/* Booking notification */}
        <Layer className="absolute -top-3 right-0 w-[82%] sm:w-[54%]" depth={26} sx={sx} sy={sy} delay={start + 0.85}>
          <div className="card glass !rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
                <Icon name="calendar" size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-fg">New booking</p>
                  <span className="font-mono text-[10px] text-muted">just now</span>
                </div>
                <p className="truncate text-[13px] text-muted">Sleep consultation · True Value Mattress</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Confirmation emailed", "Owner texted"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-1 text-[11px] text-signal">
                  <Icon name="check" size={12} strokeWidth={2.4} />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Layer>

        {/* Deployment status */}
        <Layer className="absolute bottom-0 right-2 hidden w-[52%] sm:block" depth={40} sx={sx} sy={sy} delay={start + 1}>
          <div className="card glass !rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-signal">
                <span className="pulse-dot" aria-hidden="true" /> Live
              </span>
              <span className="font-mono text-[11px] text-muted">abcautorepair.ca</span>
            </div>
            <p className="mt-3 text-sm font-medium text-fg">Inventory API deployed</p>
            <p className="text-[13px] text-muted">Cloudflare Workers · D1 · R2</p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-surface-3">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ originX: 0 }}
                transition={{ duration: 1.6, ease: EASE, delay: start + 1.3 }}
              />
            </div>
          </div>
        </Layer>
      </div>
      <figcaption className="mt-4 font-mono text-[11px] text-muted lg:text-right">
        Illustration based on real features: ABC Auto&apos;s admin sign-in and True Value Mattress booking alerts.
      </figcaption>
    </figure>
  );
}

function Stats({ start }: { start: number }) {
  const stats = [
    { value: liveSiteCount, label: "Live websites I've built" },
    { value: 5, label: "Client businesses running on my work" },
    { value: 3, label: "Admin portals in production" },
  ];
  return (
    <motion.dl
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: start + 1.1 }}
      data-reveal
      className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-4"
    >
      {stats.map((s) => (
        <div key={s.label} className="bg-bg px-5 py-7 sm:px-7">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
            <Counter value={s.value} />
          </dd>
          <dd className="mt-3 text-sm text-muted">{s.label}</dd>
        </div>
      ))}
      <div className="bg-bg px-5 py-7 sm:px-7">
        <dt className="sr-only">Rocky Tech</dt>
        <dd className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-fg">
          {site.rockyTech.founded}
        </dd>
        <dd className="mt-3 text-sm text-muted">
          Founded{" "}
          <Link href="/#rocky-tech" className="link-underline text-fg-2 hover:text-fg">
            Rocky Tech
          </Link>
        </dd>
      </div>
    </motion.dl>
  );
}
