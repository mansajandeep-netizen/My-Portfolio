import type { ProjectStatus } from "@/content/projects";

const tone: Record<ProjectStatus, string> = {
  live: "text-signal",
  preview: "text-amber",
  unreleased: "text-blue",
  coursework: "text-lavender",
};

/** Project status: a small coloured dot and a label. */
export function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${tone[status]}`}>
      <span className="size-2 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}
