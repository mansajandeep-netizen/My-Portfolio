import type { ReactNode } from "react";

/** A plain browser window around a website preview. */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line-strong bg-surface shadow-[var(--shadow)] ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-line bg-surface-2 px-3.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
        </div>
        <span className="truncate text-xs text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

/** A phone outline around a mobile screenshot. */
export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[22px] border border-line-strong bg-fg p-[4px] shadow-[var(--shadow)] ${className}`}>
      <div className="overflow-hidden rounded-[18px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={440} height={952} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
    </div>
  );
}
