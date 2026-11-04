import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { displayUrl, type Project } from "@/content/projects";

/** Compact project card with a screenshot (or custom visual), features, stack and one link. */
export function ProjectCard({ project, visual }: { project: Project; visual?: ReactNode }) {
  const p = project;
  const href = p.url ?? p.repo;

  return (
    <article className="card lift group flex h-full flex-col overflow-hidden" aria-labelledby={`${p.slug}-card-title`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        {visual ??
          (p.shot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/images/projects/${p.shot}-hero-sm.webp`}
              alt={`The ${p.name} website`}
              width={720}
              height={450}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          ) : null)}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-muted">{p.kind}</p>
        <h3 id={`${p.slug}-card-title`} className="display mt-1.5 text-[1.6rem] leading-tight text-fg">
          {p.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <StatusBadge status={p.status} label={p.statusLabel} />
          {p.statusNote && <span className="text-sm text-muted">{p.statusNote}</span>}
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{p.summary}</p>
        <ul className="mt-4 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-fg-2">
              <Icon name="check" size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          <span className="font-semibold text-fg-2">Built with </span>
          {p.stack.join(", ")}
        </p>
        {href && (
          <div className="mt-auto pt-5">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5 text-[15px] font-semibold"
            >
              {p.url ? (
                displayUrl(p.url)
              ) : (
                <>
                  <Icon name="github" size={15} /> View on GitHub
                </>
              )}
              <Icon name="arrow-up-right" size={15} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
