import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Tilt";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/content/expertise";

const span: Record<string, string> = {
  frontend: "lg:col-span-3",
  backend: "lg:col-span-3",
  data: "lg:col-span-2",
  cs: "lg:col-span-2",
  business: "lg:col-span-2",
  tools: "lg:col-span-6",
};

export function Expertise() {
  return (
    <section id="expertise" className="section bg-bg-2">
      <div className="container-x relative">
        <SectionHeading
          kicker="Technical expertise"
          align="split"
          title={[{ text: "A full-stack toolkit," }, { text: "proven in production.", accent: true, break: true }]}
          intro="Grouped by what it does for a project. Everything here has been used in client work, my own business or my diploma, and each group names where."
        />

        <Stagger className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6" stagger={0.07}>
          {expertise.map((g) => (
            <StaggerItem key={g.id} className={`h-full min-w-0 ${span[g.id]} ${g.id === "tools" ? "md:col-span-2" : ""}`}>
              <Spotlight className="card group h-full p-7 sm:p-8">
                <div className={`flex h-full flex-col ${g.id === "tools" ? "lg:flex-row lg:items-start lg:gap-12" : ""}`}>
                  <div className={g.id === "tools" ? "lg:w-[34%] lg:shrink-0" : ""}>
                    <span className="grid size-12 place-items-center rounded-2xl border border-line bg-accent-soft text-accent-text shadow-[0_0_32px_-8px_var(--accent-glow)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
                      <Icon name={g.icon} size={21} />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold text-fg">{g.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{g.blurb}</p>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <ul className={`flex flex-wrap gap-2 ${g.id === "tools" ? "mt-6 lg:mt-1" : "mt-6"}`}>
                      {g.skills.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-6 text-sm text-muted">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">Used in </span>
                      {g.usedIn.join(" · ")}
                    </p>
                  </div>
                </div>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
