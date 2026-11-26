import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureShowcase } from "@/components/work/ArchitectureShowcase";
import { FeaturedProject } from "@/components/work/FeaturedProject";
import { ProjectCard } from "@/components/work/ProjectCard";
import { MazeVisual, TerminalVisual } from "@/components/work/Visuals";
import { engineering, featured, more } from "@/content/projects";
import { site } from "@/content/site";

function SubHeading({ title, text }: { title: string; text: string }) {
  return (
    <Reveal className="flex flex-col gap-3 border-t border-line pt-10 md:flex-row md:items-end md:justify-between md:gap-10">
      <h3 className="display text-[2rem] leading-tight text-fg sm:text-[2.4rem]">{title}</h3>
      <p className="max-w-md text-fg-2">{text}</p>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="page-section section overflow-x-clip">
      <div className="container-x">
        <SectionHeading
          align="split"
          title="Selected work"
          intro="Websites and business systems I've built, most of them for businesses here in Grande Prairie. Each one says what I did and whether it's live."
        />

        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-28 lg:mt-36">
          <SubHeading
            title="More websites"
            text="Client sites and preview builds. A preview is live, but its form isn't connected yet; each card says which."
          />
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {more.map((p) => (
              <StaggerItem key={p.slug} className="h-full min-w-0">
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
              <div className="flex h-full flex-col justify-between rounded-[10px] bg-[#1b4c8a] p-7 text-[#fffdf9] sm:p-8">
                <div>
                  <h3 className="display text-[2rem] leading-tight">Need something like this?</h3>
                  <p className="mt-4 leading-relaxed text-[#fffdf9]/85">
                    Rocky Tech builds websites, booking systems and custom software for local businesses. Quotes are free
                    and there&apos;s no commitment.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={site.rockyTech.buildUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm bg-[#fffdf9] text-[#1b4c8a] hover:bg-white"
                  >
                    Start a project
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href="#contact" className="btn btn-sm border border-[#fffdf9]/40 text-[#fffdf9] hover:border-[#fffdf9]">
                    Contact me
                  </a>
                </div>
              </div>
            </StaggerItem>
          </Stagger>
        </div>

        <div className="mt-24">
          <SubHeading
            title="Engineering and coursework"
            text="A booking platform on GitHub, AI search agents, and the CPU I built gate by gate for my diploma."
          />
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2" stagger={0.07}>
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
