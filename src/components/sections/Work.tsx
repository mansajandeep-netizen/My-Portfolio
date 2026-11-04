import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Tilt";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureShowcase } from "@/components/work/ArchitectureShowcase";
import { FeaturedProject } from "@/components/work/FeaturedProject";
import { ProjectCard } from "@/components/work/ProjectCard";
import { MazeVisual, TerminalVisual } from "@/components/work/Visuals";
import { engineering, featured, more } from "@/content/projects";
import { site } from "@/content/site";

function SubHeading({ title, text }: { title: string; text: string }) {
  return (
    <Reveal className="flex flex-col gap-3 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
      <h3 className="text-2xl font-semibold text-fg sm:text-3xl">{title}</h3>
      <p className="max-w-md text-muted">{text}</p>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="section overflow-x-clip">
      <div className="container-x">
        <SectionHeading
          kicker="Selected work"
          align="split"
          title={[{ text: "Real projects," }, { text: "live on the web.", accent: true, break: true }]}
          intro="Websites and business systems for real businesses, from booking and admin portals to inventories and the APIs behind them. Each project lists my role, what I built and where it stands today."
        />

        <div className="mt-24 space-y-32 lg:mt-32 lg:space-y-44">
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-36 lg:mt-48">
          <SubHeading
            title="More websites"
            text="Client sites and preview builds. Preview means the site is live but a form isn't connected yet; each card says which."
          />
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {more.map((p) => (
              <StaggerItem key={p.slug} className="h-full min-w-0">
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
              <Spotlight className="card relative flex h-full flex-col justify-between overflow-hidden p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 size-72 rounded-full opacity-70 blur-3xl"
                  style={{ background: "radial-gradient(circle, var(--accent-glow), transparent 70%)" }}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">Your project</p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight text-fg">Your business could be next.</h3>
                  <p className="mt-4 leading-relaxed text-muted">
                    Need a website, a booking system or custom software? Rocky Tech builds them for local businesses,
                    with a free, no-commitment quote.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={site.rockyTech.buildUrl} icon="arrow-up-right" size="sm">
                    Start a project
                  </ButtonLink>
                  <ButtonLink href="/#contact" variant="ghost" size="sm">
                    Talk to me
                  </ButtonLink>
                </div>
              </Spotlight>
            </StaggerItem>
          </Stagger>
        </div>

        <div className="mt-28">
          <SubHeading
            title="Engineering & open source"
            text="Deeper technical work: a full booking platform on GitHub, AI search agents, and the CPU I built gate by gate for my diploma."
          />
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2" stagger={0.08}>
            {engineering.map((p) => (
              <StaggerItem key={p.slug} className="h-full min-w-0">
                <ProjectCard
                  project={p}
                  visual={p.slug === "salon-booking-platform" ? <TerminalVisual /> : <MazeVisual />}
                />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-5">
            <ArchitectureShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
