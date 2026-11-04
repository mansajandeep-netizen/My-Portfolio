import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, mainRoles, otherRoles } from "@/content/experience";
import { site } from "@/content/site";
import { TimelineLine } from "./TimelineLine";

export function Experience() {
  return (
    <section id="experience" className="section bg-bg-2">
      <div className="container-x">
        <SectionHeading
          kicker="Experience & education"
          title={[{ text: "Where I've been" }, { text: "building.", accent: true }]}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Timeline */}
          <div className="lg:col-span-7">
            <TimelineLine>
              <ol className="space-y-14">
                {mainRoles.map((role) => (
                  <li key={role.org} className="relative pl-10 sm:pl-12">
                    <span className="absolute left-0 top-1.5 grid size-[22px] place-items-center rounded-full border border-line-strong bg-bg">
                      <span className={`size-2 rounded-full ${role.current ? "pulse-dot" : "bg-muted"}`} />
                    </span>
                    <Reveal>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{role.dates}</p>
                      <h3 className="mt-3 text-2xl font-semibold text-fg">{role.title}</h3>
                      <p className="mt-1 text-fg-2">
                        {role.org}
                        {role.location && <span className="text-muted"> · {role.location}</span>}
                      </p>
                    </Reveal>
                    <Stagger className="mt-5 space-y-3" stagger={0.06} as="ul">
                      {role.points.map((pt) => (
                        <StaggerItem key={pt} as="li" className="flex gap-3 leading-relaxed text-fg-2">
                          <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {pt}
                        </StaggerItem>
                      ))}
                    </Stagger>
                    {role.tags && (
                      <Reveal delay={0.1}>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {role.tags.map((t) => (
                            <li key={t} className="chip">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    )}
                  </li>
                ))}

                <li className="relative pl-10 sm:pl-12">
                  <span className="absolute left-0 top-1.5 grid size-[22px] place-items-center rounded-full border border-line-strong bg-bg">
                    <span className="size-2 rounded-full bg-muted" />
                  </span>
                  <Reveal>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Also</p>
                    <h3 className="mt-3 text-xl font-semibold text-fg">Other work experience</h3>
                  </Reveal>
                  <Stagger className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface/50" stagger={0.06} as="ul">
                    {otherRoles.map((r) => (
                      <StaggerItem key={r.org} as="li" className="p-5">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <p className="font-medium text-fg">
                            {r.title} <span className="font-normal text-muted">· {r.org}</span>
                          </p>
                          <p className="shrink-0 font-mono text-xs text-muted">{r.dates}</p>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{r.points[0]}</p>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </li>
              </ol>
            </TimelineLine>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="card overflow-hidden">
                <div className="relative border-b border-line p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 size-48 rounded-full opacity-80 blur-3xl"
                    style={{ background: "radial-gradient(circle, var(--accent-glow), transparent 70%)" }}
                  />
                  <span className="relative grid size-12 place-items-center rounded-2xl border border-line bg-accent-soft text-accent-text">
                    <Icon name="cap" size={22} />
                  </span>
                  <p className="relative mt-6 font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{education.dates}</p>
                  <h3 className="relative mt-3 text-2xl font-semibold leading-tight text-fg">{education.credential}</h3>
                  <p className="relative mt-1 text-fg-2">
                    {education.school} <span className="text-muted">· {education.location}</span>
                  </p>
                </div>
                <ul className="space-y-3.5 p-7 sm:p-8">
                  {education.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fg-2">
                      <Icon name="check" size={15} strokeWidth={2.4} className="mt-1 shrink-0 text-accent-text" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line p-5">
                  <ButtonLink href={site.resume} variant="ghost" iconLeft="download" className="w-full" download>
                    Download résumé (PDF)
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
