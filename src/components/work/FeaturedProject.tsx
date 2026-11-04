import { Parallax } from "@/components/motion/Parallax";
import { Stagger, StaggerItem, Unfold } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { displayUrl, type Project } from "@/content/projects";

/** One large showcase row: the live site on a tinted mat on one side, the details on the other. */
export function FeaturedProject({ project, reverse }: { project: Project; reverse: boolean }) {
  const p = project;

  return (
    <article className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14" aria-labelledby={`${p.slug}-title`}>
      <Unfold className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
        <div
          className="relative rounded-xl px-4 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-8"
          style={{ background: `color-mix(in srgb, ${p.accent} 9%, var(--bg-2))` }}
        >
          {p.url && p.shot && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-lg"
              aria-label={`Visit the ${p.name} website (opens in a new tab)`}
            >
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
                  <span className="pointer-events-none absolute bottom-3 left-3 hidden rounded bg-fg/80 px-2.5 py-1 text-xs text-white transition-opacity duration-500 group-hover:opacity-0 [@media(hover:hover)]:inline-block">
                    Hover to scroll the page
                  </span>
                </div>
              </BrowserFrame>
            </a>
          )}
          {p.shot && (
            <Parallax
              offset={24}
              className={`pointer-events-none absolute -bottom-4 w-[22%] max-w-[150px] sm:-bottom-8 ${reverse ? "left-3 sm:left-6" : "right-3 sm:right-6"}`}
            >
              <PhoneFrame src={`/images/projects/${p.shot}-mobile.webp`} alt={`${p.name} on a phone`} />
            </Parallax>
          )}
        </div>
      </Unfold>

      <Stagger className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`} stagger={0.06}>
        <StaggerItem>
          <p className="text-[15px] text-muted">{p.kind}</p>
        </StaggerItem>
        <StaggerItem>
          <h3 id={`${p.slug}-title`} className="display mt-2 text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.08] text-fg">
            {p.name}
          </h3>
        </StaggerItem>
        <StaggerItem className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <StatusBadge status={p.status} label={p.statusLabel} />
          {p.statusNote && <span className="text-sm text-muted">{p.statusNote}</span>}
        </StaggerItem>
        <StaggerItem>
          <p className="mt-5 leading-relaxed text-fg-2">{p.summary}</p>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-4 text-[15px] text-fg-2">
            <span className="font-semibold text-fg">My role: </span>
            {p.role}
          </p>
        </StaggerItem>
        <StaggerItem>
          <ul className="mt-5 space-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-snug text-fg-2">
                <Icon name="check" size={16} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>
        </StaggerItem>
        <StaggerItem>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            <span className="font-semibold text-fg-2">Built with </span>
            {p.stack.join(", ")}
          </p>
        </StaggerItem>
        <StaggerItem className="mt-7 flex flex-wrap gap-3">
          {p.url && (
            <ButtonLink href={p.url} icon="arrow-up-right" size="sm">
              Visit the site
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
