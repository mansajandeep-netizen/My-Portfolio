"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Copies an email address to the clipboard, with a quick confirmation. */
export function CopyEmail({ email, onPhoto = false }: { email: string; onPhoto?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`relative grid size-9 shrink-0 place-items-center rounded-md border transition-colors ${
        onPhoto ? "border-white/40 text-white hover:border-white" : "border-line-strong text-fg-2 hover:border-fg hover:text-fg"
      }`}
      aria-label={copied ? "Email address copied" : "Copy email address"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className={copied ? (onPhoto ? "text-[#7ee2a8]" : "text-signal") : ""}
        >
          <Icon name={copied ? "check" : "copy"} size={15} />
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
