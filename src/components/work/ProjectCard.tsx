import type { ReactNode } from "react";
import { Spotlight } from "@/components/motion/Tilt";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { displayUrl, type Project } from "@/content/projects";

/** Compact project card with a screenshot (or custom visual), features, stack and one link. */
export function ProjectCard({ project, visual }: { project: Project; visual?: ReactNode }) {
  const p = project;
  const href = p.url ?? p.repo;

  return (
    <Spotlight className="card group h-full overflow-hidden p-2">
      <article className="flex h-full flex-col" aria-labelledby={`${p.slug}-card-title`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] border border-line bg-surface-2">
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
                className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
              />
            ) : null)}
          {p.url && (
            <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/85 backdrop-blur">
              {displayUrl(p.url)}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{p.kind}</p>
          <h3 id={`${p.slug}-card-title`} className="mt-3 text-xl font-semibold leading-tight text-fg">
            {p.name}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={p.status} label={p.statusLabel} />
            {p.statusNote && <span className="text-xs text-muted">{p.statusNote}</span>}
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{p.summary}</p>
          <ul className="mt-4 space-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm leading-snug text-muted">
                <Icon name="check" size={14} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent-text" />
                {f}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology">
            {p.stack.map((s) => (
              <li key={s} className="chip h-6 text-[11px]">
                {s}
              </li>
            ))}
          </ul>
          {href && (
            <div className="mt-auto pt-6">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent-text"
              >
                {p.url ? (
                  "Visit live site"
                ) : (
                  <>
                    <Icon name="github" size={15} /> View on GitHub
                  </>
                )}
                <Icon name="arrow-up-right" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </article>
    </Spotlight>
  );
}
