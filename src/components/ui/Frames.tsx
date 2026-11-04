import type { ReactNode } from "react";

/** A minimal browser window around a website preview. */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] border border-line-strong bg-surface shadow-[var(--shadow-lg)] ${className}`}
    >
      <div className="flex h-10 items-center gap-3 border-b border-line bg-surface-2 px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex h-6 max-w-[70%] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-bg/60 px-3 font-mono text-[11px] text-muted">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="truncate">{url}</span>
        </div>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

/** A phone outline around a mobile screenshot. */
export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[26px] border border-line-strong bg-surface p-[5px] shadow-[var(--shadow-lg)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[21px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={440} height={952} loading="lazy" decoding="async" className="block h-auto w-full" />
        <span className="absolute left-1/2 top-1.5 h-[14px] w-[34%] -translate-x-1/2 rounded-full bg-black/85" aria-hidden="true" />
      </div>
    </div>
  );
}
