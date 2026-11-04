import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Tilt";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

const glance: { k: string; v: string; icon: IconName }[] = [
  { k: "Based in", v: "Grande Prairie, Alberta", icon: "pin" },
  { k: "Studying", v: "Computer Systems Technology, Northwestern Polytechnic (Dec 2026)", icon: "cap" },
  { k: "Building", v: "Full Stack Developer & IT Support, Elevate GP", icon: "code" },
  { k: "Running", v: `Rocky Tech, est. ${site.rockyTech.founded}`, icon: "briefcase" },
  { k: "Focus", v: "Full-stack web, business systems, automation", icon: "sparkles" },
];

const principles: { title: string; text: string; icon: IconName }[] = [
  {
    icon: "briefcase",
    title: "Built for the business",
    text: "Every feature should save the owner time or bring in customers. Booking flows, admin portals and inventories come before decoration.",
  },
  {
    icon: "shield",
    title: "Secure by default",
    text: "Admin areas stay locked until a strong password is set, sessions expire, and forms are validated on the server, not just in the browser.",
  },
  {
    icon: "gauge",
    title: "Fast on every device",
    text: "Static where possible, responsive from the first line of CSS, and deployed on platforms like Netlify and Cloudflare.",
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          kicker="About"
          title={[{ text: "Developer by training." }, { text: "Business owner by choice.", accent: true, break: true }]}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-fg-2 lg:col-span-7">
            <Reveal>
              <p>
                I&apos;m studying <strong className="font-medium text-fg">Computer Systems Technology</strong> at Northwestern
                Polytechnic in Grande Prairie, Alberta, and graduate in December 2026. The program gave me the
                fundamentals: programming in Java, Python and C++, databases, networking, and computer architecture right
                down to the logic gate.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                Since July 2025 I&apos;ve been putting that to work for real clients. At{" "}
                <strong className="font-medium text-fg">Elevate GP</strong> I build and support booking systems, admin
                portals and PostgreSQL-backed websites for local businesses, along with hands-on IT support. In 2026 I
                started <strong className="font-medium text-fg">Rocky Tech</strong>, my own technology business, so I can
                take projects from the first conversation to launch, and keep supporting them after.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                The part I care about most comes after launch: bookings that actually arrive, an owner who can update
                their own inventory without calling me, and a site that&apos;s quick on a phone. I&apos;m drawn to
                automation and to building useful products, the kind of software a business stops having to think about.
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="card p-2">
              <p className="px-5 pb-2 pt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">At a glance</p>
              <dl>
                {glance.map((g, i) => (
                  <div
                    key={g.k}
                    className={`flex items-start gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-surface-2 ${
                      i > 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-accent-text">
                      <Icon name={g.icon} size={15} />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{g.k}</dt>
                      <dd className="mt-1 text-[15px] text-fg">{g.v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-4 md:grid-cols-3" stagger={0.1}>
          {principles.map((p) => (
            <StaggerItem key={p.title} className="h-full">
              <Spotlight className="card h-full p-7">
                <div>
                  <span className="grid size-11 place-items-center rounded-xl border border-line bg-accent-soft text-accent-text shadow-[0_0_30px_-6px_var(--accent-glow)]">
                    <Icon name={p.icon} size={19} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-fg">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
                </div>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
