import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/content/expertise";

/** Each group gets one of the three accent colours, so the groups read apart at a glance. */
const tone: Record<string, { chip: string; dot: string }> = {
  frontend: { chip: "chip-blue", dot: "bg-blue" },
  backend: { chip: "chip-lavender", dot: "bg-lavender" },
  data: { chip: "chip-green", dot: "bg-accent" },
  cs: { chip: "chip-blue", dot: "bg-blue" },
  business: { chip: "chip-lavender", dot: "bg-lavender" },
  tools: { chip: "chip-green", dot: "bg-accent" },
};

export function Expertise() {
  return (
    <section id="expertise" className="page-section section">
      <div className="container-x">
        <SectionHeading
          align="split"
          title="Skills and tools"
          intro="Everything here has been used in client work, my own business or my diploma, and each group says where."
        />

        <Stagger as="ul" className="mt-14 border-t border-line" stagger={0.06}>
          {expertise.map((g) => (
            <StaggerItem as="li" key={g.id} className="grid gap-5 border-b border-line py-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h3 className="display flex items-center gap-3 text-[1.65rem] leading-tight text-fg">
                  <span className={`size-2.5 shrink-0 rounded-full ${tone[g.id]?.dot ?? "bg-accent"}`} aria-hidden="true" />
                  {g.title}
                </h3>
                <p className="mt-2 leading-relaxed text-fg-2">{g.blurb}</p>
              </div>
              <div className="min-w-0 lg:col-span-8">
                <Stagger as="ul" className="flex flex-wrap gap-2" stagger={0.03} delay={0.1}>
                  {g.skills.map((s) => (
                    <StaggerItem as="li" key={s} className={`chip ${tone[g.id]?.chip ?? ""}`}>
                      {s}
                    </StaggerItem>
                  ))}
                </Stagger>
                <p className="mt-4 text-[15px] text-muted">
                  <span className="font-semibold text-fg-2">Used in </span>
                  {g.usedIn.join(", ")}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
