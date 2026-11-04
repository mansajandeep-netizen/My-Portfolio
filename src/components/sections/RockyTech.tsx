import { Parallax } from "@/components/motion/Parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { Tilt } from "@/components/motion/Tilt";
import { ButtonLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { Icon } from "@/components/ui/Icon";
import { rockyTechClients, rockyTechServices } from "@/content/rockytech";
import { site } from "@/content/site";

/**
 * Rocky Tech gets its own always-dark panel (data-theme="dark" re-scopes every colour token),
 * so it reads as a separate brand in both themes.
 */
export function RockyTech() {
  return (
    <section id="rocky-tech" className="section pt-0">
      <div className="container-x">
        <div
          data-theme="dark"
          className="noise relative isolate overflow-hidden rounded-[36px] border border-line bg-bg px-6 py-16 text-fg shadow-[var(--shadow-lg)] sm:px-12 sm:py-20 lg:px-16 lg:py-24"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="aurora aurora-a right-[-15%] top-[-30%]" />
            <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_100%,rgb(61_214_198_/_0.10),transparent_70%)]" />
          </div>

          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/rockytech-mark-on-dark.svg" alt="" width={64} height={37} className="h-9 w-auto" />
                <span className="text-xl font-semibold tracking-tight">
                  ROCKY<span className="text-[#3dd6c6]">TECH</span>
                </span>
                <span className="ml-1 rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  My business
                </span>
              </Reveal>

              <RevealText
                className="mt-8 text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.03] text-fg"
                segments={[{ text: "Building digital solutions" }, { text: "for real businesses.", accent: true }]}
              />

              <Reveal delay={0.1}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-2">
                  Rocky Tech is my technology business, based in Grande Prairie, Alberta. It helps businesses establish
                  and improve their digital presence, from a first website to booking systems, dashboards and custom
                  software, plus the IT support that keeps it all running.
                </p>
              </Reveal>

              <Stagger className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2" stagger={0.05}>
                {rockyTechServices.map((s) => (
                  <StaggerItem key={s.title} className="flex gap-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-[#3dd6c6]">
                      <Icon name={s.icon} size={16} />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium text-fg">{s.title}</h3>
                      <p className="mt-0.5 text-sm leading-snug text-muted">{s.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
                <ButtonLink href={site.rockyTech.url} icon="arrow-up-right">
                  Explore Rocky Tech
                </ButtonLink>
                <ButtonLink href={site.rockyTech.buildUrl} variant="ghost">
                  Build your package
                </ButtonLink>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-sm text-muted">
                  <a href={`mailto:${site.rockyTech.email}`} className="link-underline text-fg-2 hover:text-fg">
                    {site.rockyTech.email}
                  </a>{" "}
                  · Tailored plan and quote, no commitment
                </p>
              </Reveal>
            </div>

            <div className="relative lg:col-span-6 lg:self-center">
              <div className="relative">
                <Reveal y={50}>
                  <a
                    href={site.rockyTech.buildUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-[18px]"
                    aria-label="Open the Rocky Tech package builder (opens in a new tab)"
                  >
                    <Tilt max={5}>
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
                    </Tilt>
                  </a>
                </Reveal>
                <Parallax
                  offset={30}
                  className="pointer-events-none absolute -bottom-16 -right-2 w-[28%] max-w-[180px] sm:right-4"
                >
                  <PhoneFrame src="/images/projects/rockytech-mobile.webp" alt="rockytech.ca on a phone" />
                </Parallax>
              </div>
              <Reveal delay={0.3} className="relative mt-24 sm:mr-[32%] sm:mt-12">
                <div className="glass rounded-2xl border border-line p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Clients include</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {rockyTechClients.map((c) => (
                      <li key={c} className="chip">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
