import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Highlight } from "@/components/motion/Highlight";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/content/site";

export function Contact() {
  const channels: { icon: IconName; label: string; value: string; href: string; copy?: boolean }[] = [
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}`, copy: true },
    { icon: "phone", label: "Phone", value: site.phone.display, href: site.phone.href },
    ...(site.linkedin
      ? [{ icon: "linkedin" as const, label: "LinkedIn", value: "Mansajandeep Singh", href: site.linkedin }]
      : []),
    { icon: "github", label: "GitHub", value: "mansajandeep-netizen", href: site.github },
    { icon: "globe", label: "Rocky Tech", value: "rockytech.ca", href: site.rockyTech.url },
  ];

  return (
    <section id="contact" className="page-section section">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="display text-[clamp(2.4rem,5vw,4rem)] leading-[1.03] text-fg">
                Have an idea? Let&apos;s build something <Highlight delay={0.5}>great</Highlight>.
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-fg-2">
                Hiring a developer, or need a website or booking system for your business? Tell me about it. I read every
                message myself.
              </p>
            </Reveal>

            <Stagger className="mt-9 divide-y divide-line border-y border-line" stagger={0.05} as="ul">
              {channels.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <StaggerItem key={c.label} as="li" className="flex items-center gap-4 py-3.5">
                    <Icon name={c.icon} size={18} className="shrink-0 text-accent" />
                    <a
                      href={c.href}
                      className="group min-w-0 flex-1"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="block text-sm text-muted">{c.label}</span>
                      <span className="link-quiet block truncate text-[16px] text-fg group-hover:text-accent">
                        {c.value}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </span>
                    </a>
                    {c.copy && <CopyEmail email={c.value} />}
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <Reveal className="lg:col-span-7" delay={0.08} y={28}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
