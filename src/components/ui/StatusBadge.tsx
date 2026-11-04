import type { ProjectStatus } from "@/content/projects";

const tone: Record<ProjectStatus, string> = {
  live: "text-signal border-signal/30 bg-signal/10",
  preview: "text-amber border-amber/30 bg-amber/10",
  unreleased: "text-accent-text border-accent/30 bg-accent-soft",
  coursework: "text-fg-2 border-line-strong bg-surface-2",
};

/** Project status pill. "Live" gets a pulsing dot. */
export function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span
      className={`inline-flex h-7 items-center gap-2 rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.12em] ${tone[status]}`}
    >
      {status === "live" ? (
        <span className="pulse-dot size-1.5" aria-hidden="true" />
      ) : (
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
