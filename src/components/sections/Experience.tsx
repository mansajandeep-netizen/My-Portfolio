import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PhotoBackground } from "@/components/ui/PhotoBackground";
import { education, mainRoles, otherRoles } from "@/content/experience";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { TimelineLine } from "./TimelineLine";

export function Experience() {
  return (
    <section id="experience" className="page-section bg-blue-tint">
      <PhotoBackground
        photo={photos.bearCreek}
        position="50% 60%"
        fadeTop="110px"
        fadeBottom="150px"
        backdrop="linear-gradient(180deg, var(--bg) 0%, var(--blue-tint) 100%)"
        className="flex min-h-[clamp(440px,66vh,640px)] items-center"
      >
        <div className="container-x pb-[180px] pt-[140px] text-white">
          <Reveal>
            <h2 className="display max-w-3xl text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] [text-shadow:0_2px_20px_rgb(0_0_0_/_0.25)]">
              Experience and education
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
              Running my own business, building for clients, and finishing my diploma at Northwestern Polytechnic, across
              the creek in this photo.
            </p>
          </Reveal>
        </div>
      </PhotoBackground>

      <div className="container-x pb-[clamp(80px,10vw,128px)] pt-4">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <TimelineLine>
              <ol className="space-y-12">
                {mainRoles.map((role, i) => (
                  <li key={role.org} className="relative pl-9 sm:pl-11">
                    <span
                      aria-hidden="true"
                      className={`absolute left-[5px] top-2 size-3 rounded-full border-2 ${
                        i === 0 ? "border-accent bg-accent" : "border-blue bg-blue"
                      }`}
                    />
                    <Reveal>
                      <p className={`text-[15px] font-semibold ${i === 0 ? "text-accent" : "text-blue"}`}>
                        {role.dates}
                      </p>
                      <h3 className="display mt-1.5 text-[1.8rem] leading-tight text-fg">{role.title}</h3>
                      <p className="mt-0.5 text-fg-2">
                        {role.org}
                        {role.location && <span className="text-muted">, {role.location}</span>}
                      </p>
                    </Reveal>
                    <Stagger className="mt-4 space-y-2.5" stagger={0.05} as="ul">
                      {role.points.map((pt) => (
                        <StaggerItem key={pt} as="li" className="flex gap-3 leading-relaxed text-fg-2">
                          <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-fg-2/60" aria-hidden="true" />
                          {pt}
                        </StaggerItem>
                      ))}
                    </Stagger>
                    {role.tags && (
                      <Reveal delay={0.08}>
                        <ul className="mt-4 flex flex-wrap gap-2">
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

                <li className="relative pl-9 sm:pl-11">
                  <span aria-hidden="true" className="absolute left-[5px] top-2 size-3 rounded-full border-2 border-line-strong bg-blue-tint" />
                  <Reveal>
                    <h3 className="display text-[1.5rem] leading-tight text-fg">Other work</h3>
                  </Reveal>
                  <Stagger className="mt-4 divide-y divide-line border-y border-line" stagger={0.05} as="ul">
                    {otherRoles.map((r) => (
                      <StaggerItem key={r.org} as="li" className="py-4">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <p className="font-semibold text-fg">
                            {r.title} <span className="font-normal text-fg-2">at {r.org}</span>
                          </p>
                          <p className="shrink-0 text-[15px] text-muted">{r.dates}</p>
                        </div>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">{r.points[0]}</p>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </li>
              </ol>
            </TimelineLine>
          </div>

          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-24">
              <div className="card overflow-hidden">
                <div className="p-6 sm:p-7">
                  <p className="text-[15px] font-semibold text-lavender">{education.dates}</p>
                  <h3 className="display mt-1.5 text-[1.7rem] leading-tight text-fg">{education.credential}</h3>
                  <p className="mt-0.5 text-fg-2">
                    {education.school}
                    <span className="text-muted">, {education.location}</span>
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {education.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-fg-2">
                        <Icon name="check" size={16} strokeWidth={2.4} className="mt-1 shrink-0 text-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-line p-5">
                  <ButtonLink href={site.resume} variant="ghost" iconLeft="download" className="w-full" download>
                    Download my résumé (PDF)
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
