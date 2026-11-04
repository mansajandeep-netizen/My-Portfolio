"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Monogram } from "@/components/ui/Monogram";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Glass background once scrolled; hide while scrolling down, show again on the way up.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 560 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  // Track which section is in the middle of the screen.
  useEffect(() => {
    if (!isHome) return;
    const sections = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const top = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "0px 0px -60% 0px" });
    const hero = document.getElementById("top");
    if (hero) top.observe(hero);
    return () => {
      observer.disconnect();
      top.disconnect();
    };
  }, [isHome]);

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="container-x">
          <div
            className={`mt-3 flex h-16 items-center justify-between gap-4 rounded-full border pl-3 pr-2 transition-[background-color,border-color,box-shadow] duration-500 ${
              scrolled ? "glass border-line shadow-[var(--shadow)]" : "border-transparent"
            }`}
          >
            <Link href="/#top" className="group flex items-center gap-3 rounded-full pr-2" aria-label={`${site.name}, back to top`}>
              <Monogram size={36} className="transition-transform duration-500 group-hover:rotate-[-6deg]" />
              <span className="hidden text-[15px] font-semibold tracking-tight text-fg sm:block">{site.name}</span>
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id} className="relative">
                      <Link
                        href={`/#${item.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                          isActive ? "text-fg" : "text-muted hover:text-fg"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full border border-line-strong bg-surface-2"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/#contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
                <span>Let&apos;s talk</span>
                <Icon name="arrow-right" size={16} className="btn-arrow" />
              </Link>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid size-10 place-items-center rounded-full border border-line text-fg lg:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 8h16M4 16h10" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-bg lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-x flex h-[76px] items-center justify-between pt-3">
              <span className="flex items-center gap-3">
                <Monogram size={36} />
                <span className="text-[15px] font-semibold tracking-tight">{site.name}</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-full border border-line text-fg"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: EASE }}
                  >
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-2 text-[clamp(2.2rem,10vw,3.5rem)] font-semibold tracking-tight text-fg"
                    >
                      <span className="transition-transform duration-500 group-hover:translate-x-2">{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x space-y-2 pb-10 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href={`mailto:${site.email}`} className="block text-fg">
                {site.email}
              </a>
              <p>{site.location}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
