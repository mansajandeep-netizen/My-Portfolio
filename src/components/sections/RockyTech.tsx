import { Parallax } from "@/components/motion/Parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { Icon } from "@/components/ui/Icon";
import { rockyTechClients, rockyTechServices } from "@/content/rockytech";
import { site } from "@/content/site";

const TEAL = "#0d8379";

/** Rocky Tech, my business: what it offers, with its package builder alongside. */
export function RockyTech() {
  const clients = rockyTechClients;
  const clientList = `${clients.slice(0, -1).join(", ")} and ${clients[clients.length - 1]}`;

  return (
    <section id="rocky-tech" className="page-section section overflow-x-clip">
      <div className="container-x">
        <div className="card px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/rockytech-mark.svg" alt="" width={64} height={37} loading="lazy" className="h-9 w-auto" />
                <span className="text-xl font-bold tracking-tight text-[#0f2b46]">
                  ROCKY<span style={{ color: TEAL }}>TECH</span>
                </span>
                <span className="text-[15px] text-muted">My business</span>
              </Reveal>

              <Reveal delay={0.04}>
                <h2 className="display mt-7 text-[clamp(2.1rem,4.2vw,3.3rem)] leading-[1.06] text-fg">
                  Websites and software for local businesses.
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">
                  I started Rocky Tech after leaving Elevate GP. It&apos;s based in Grande Prairie and helps businesses
                  get online and run better, from a first website to booking systems, dashboards and custom software,
                  plus the IT support that keeps it all running.
                </p>
              </Reveal>

              <Stagger className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2" stagger={0.04}>
                {rockyTechServices.map((s) => (
                  <StaggerItem key={s.title} className="flex gap-3">
                    <Icon name={s.icon} size={18} className="mt-0.5 shrink-0" style={{ color: TEAL }} />
                    <div>
                      <h3 className="text-[15px] font-semibold text-fg">{s.title}</h3>
                      <p className="mt-0.5 text-[15px] leading-snug text-fg-2">{s.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href={site.rockyTech.url} icon="arrow-up-right">
                  Explore Rocky Tech
                </ButtonLink>
                <ButtonLink href={site.rockyTech.buildUrl} variant="ghost">
                  Build your package
                </ButtonLink>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 text-[15px] text-fg-2">
                  <a href={`mailto:${site.rockyTech.email}`} className="link">
                    {site.rockyTech.email}
                  </a>
                  <span className="text-muted">. Free quote, no commitment.</span>
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:self-center">
              <div className="relative rounded-xl bg-bg-2 px-4 pb-12 pt-5 sm:px-7 sm:pb-14 sm:pt-7">
                <Reveal y={32}>
                  <a
                    href={site.rockyTech.buildUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg"
                    aria-label="Open the Rocky Tech package builder (opens in a new tab)"
                  >
                    <BrowserFrame url="rockytech.ca/build">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/projects/rockytech-build.webp"
                        alt="The Rocky Tech package builder, step one: choosing a business type"
                        width={1280}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </BrowserFrame>
                  </a>
                </Reveal>
                <Parallax offset={22} className="pointer-events-none absolute -bottom-8 right-3 w-[24%] max-w-[150px] sm:right-6">
                  <PhoneFrame src="/images/projects/rockytech-mobile.webp" alt="rockytech.ca on a phone" />
                </Parallax>
              </div>
              <Reveal delay={0.15}>
                <p className="mt-14 max-w-[60%] text-[15px] leading-relaxed text-fg-2 sm:max-w-sm">
                  <span className="font-semibold text-fg">Clients include </span>
                  {clientList}.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
