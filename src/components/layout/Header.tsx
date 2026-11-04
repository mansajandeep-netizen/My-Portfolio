"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { nav, site } from "@/content/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Solid background once scrolled; hide while scrolling down, show again on the way up.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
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
        className={`fixed inset-x-0 top-0 z-50 border-b text-fg transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-line bg-bg/95 backdrop-blur-sm" : "border-transparent bg-transparent"
        }`}
        animate={{ y: hidden && !open ? -90 : 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-6">
          <Link href="/#top" className="display text-[1.35rem] leading-none" aria-label={`${site.name}, back to top`}>
            {site.name}
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="relative">
                    <Link
                      href={`/#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`block py-2 text-[15px] transition-colors duration-200 ${
                        isActive ? "text-fg" : "text-fg-2 hover:text-fg"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {isActive && (
                      <motion.span
                        layoutId="nav-line"
                        className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/#contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Get in touch
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-md border border-line-strong bg-bg/70 lg:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-x flex h-[68px] items-center justify-between border-b border-line">
              <span className="display text-[1.35rem] leading-none">{site.name}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-md border border-line-strong text-fg"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center">
              <ul className="divide-y divide-line">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.04, duration: 0.45, ease: EASE }}
                  >
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="display flex items-center justify-between py-4 text-[2rem] text-fg"
                    >
                      {item.label}
                      <Icon name="arrow-right" size={20} className="text-muted" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x space-y-1 pb-10 text-[15px] text-fg-2">
              <a href={`mailto:${site.email}`} className="link block">
                {site.email}
              </a>
              <p className="text-muted">{site.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
