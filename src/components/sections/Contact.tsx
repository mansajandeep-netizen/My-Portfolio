import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/content/site";

export function Contact() {
  const channels: { icon: IconName; label: string; value: string; href: string; copy?: boolean }[] = [
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}`, copy: true },
    { icon: "phone", label: "Phone", value: site.phone.display, href: site.phone.href },
    { icon: "github", label: "GitHub", value: "mansajandeep-netizen", href: site.github },
    ...(site.linkedin
      ? [{ icon: "linkedin" as const, label: "LinkedIn", value: "Connect on LinkedIn", href: site.linkedin }]
      : []),
    { icon: "globe", label: "Rocky Tech", value: "rockytech.ca", href: site.rockyTech.url },
  ];

  return (
    <section id="contact" className="section noise relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora aurora-a left-[-20%] top-[-10%]" />
      </div>

      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker">Contact</p>
            </Reveal>
            <RevealText
              className="mt-6 text-[clamp(2.4rem,5.2vw,4.25rem)] font-semibold leading-[1.02] text-fg"
              segments={[
                { text: "Have an idea?" },
                { text: "Let's build something great.", accent: true, break: true },
              ]}
            />
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-fg-2">
                Hiring a developer, or need a website or booking system for your business? Tell me about it. I read
                every message myself.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2 text-sm text-fg-2">
                <span className="pulse-dot" aria-hidden="true" />
                {site.availability}
              </p>
            </Reveal>

            <Stagger className="mt-10 space-y-2" stagger={0.06} as="ul">
              {channels.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <StaggerItem
                    key={c.label}
                    as="li"
                    className="group flex items-center gap-3 rounded-2xl border border-transparent p-2 transition-colors hover:border-line hover:bg-surface/60"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent-text transition-transform duration-500 group-hover:scale-105">
                      <Icon name={c.icon} size={18} />
                    </span>
                    <a
                      href={c.href}
                      className="min-w-0 flex-1"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {c.label}
                      </span>
                      <span className="block truncate text-[15px] text-fg">
                        {c.value}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </span>
                    </a>
                    {c.copy ? (
                      <CopyEmail email={c.value} />
                    ) : (
                      <Icon
                        name="arrow-up-right"
                        size={16}
                        className="mr-2 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      />
                    )}
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1} y={40}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
