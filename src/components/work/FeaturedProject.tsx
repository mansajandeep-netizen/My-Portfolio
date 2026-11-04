import { Parallax } from "@/components/motion/Parallax";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { ButtonLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { displayUrl, type Project } from "@/content/projects";

/** One large, alternating showcase row: a live preview on one side, the details on the other. */
export function FeaturedProject({ project, reverse }: { project: Project; reverse: boolean }) {
  const p = project;

  return (
    <article className="grid items-center gap-20 lg:grid-cols-12 lg:gap-16" aria-labelledby={`${p.slug}-title`}>
      {/* Preview */}
      <Reveal className={`relative lg:col-span-7 ${reverse ? "lg:order-2" : ""}`} y={50}>
        <div
          aria-hidden="true"
          className="absolute -inset-x-4 -inset-y-10 -z-10 sm:-inset-x-8 rounded-[48px] opacity-60 blur-3xl"
          style={{ background: `radial-gradient(55% 55% at 50% 50%, color-mix(in srgb, ${p.accent} 32%, transparent), transparent 72%)` }}
        />
        {p.url && p.shot && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-[18px]"
            aria-label={`Visit the ${p.name} website (opens in a new tab)`}
          >
            <Tilt max={4}>
              <BrowserFrame url={displayUrl(p.url)}>
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/projects/${p.shot}-full.webp`}
                    alt={`The ${p.name} website`}
                    width={1280}
                    height={2400}
                    loading="lazy"
                    decoding="async"
                    className="pan-shot absolute inset-x-0 top-0 h-auto w-full"
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur transition-opacity duration-500 group-hover:opacity-0 [@media(hover:hover)]:inline-flex">
                    Hover to scroll
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                  </span>
                </div>
              </BrowserFrame>
            </Tilt>
          </a>
        )}
        {p.shot && (
          <Parallax
            offset={34}
            className={`pointer-events-none absolute -bottom-10 w-[24%] max-w-[170px] ${reverse ? "-left-2 sm:left-6" : "-right-2 sm:right-6"}`}
          >
            <PhoneFrame src={`/images/projects/${p.shot}-mobile.webp`} alt={`${p.name} on a phone`} />
          </Parallax>
        )}
      </Reveal>

      {/* Details */}
      <Stagger className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`} stagger={0.07}>
        <StaggerItem>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            {p.kind}
          </p>
        </StaggerItem>
        <StaggerItem>
          <h3 id={`${p.slug}-title`} className="mt-5 text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.05] text-fg">
            {p.name}
          </h3>
        </StaggerItem>
        <StaggerItem className="mt-4 flex flex-wrap items-center gap-3">
          <StatusBadge status={p.status} label={p.statusLabel} />
          {p.statusNote && <span className="text-sm text-muted">{p.statusNote}</span>}
        </StaggerItem>
        <StaggerItem>
          <p className="mt-6 leading-relaxed text-fg-2">{p.summary}</p>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-5 text-sm">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Role </span>
            <span className="text-fg">{p.role}</span>
          </p>
        </StaggerItem>
        <StaggerItem>
          <ul className="mt-6 space-y-2.5">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-snug text-fg-2">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
                  <Icon name="check" size={12} strokeWidth={2.6} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </StaggerItem>
        <StaggerItem>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technology">
            {p.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </StaggerItem>
        <StaggerItem className="mt-8 flex flex-wrap gap-3">
          {p.url && (
            <ButtonLink href={p.url} icon="arrow-up-right" size="sm">
              Visit live site
            </ButtonLink>
          )}
          {p.repo && (
            <ButtonLink href={p.repo} variant="ghost" iconLeft="github" size="sm">
              GitHub
            </ButtonLink>
          )}
        </StaggerItem>
      </Stagger>
    </article>
  );
}
