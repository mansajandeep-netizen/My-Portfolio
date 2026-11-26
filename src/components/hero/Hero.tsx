import { CountUp } from "@/components/motion/CountUp";
import { Highlight } from "@/components/motion/Highlight";
import { ButtonLink } from "@/components/ui/Button";
import { liveSiteCount } from "@/content/projects";
import { site } from "@/content/site";

/** Delay for a CSS entrance, in seconds. */
const at = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  const facts = [
    { value: liveSiteCount, label: "live websites I've built", tone: "text-accent" },
    { value: 5, label: "client businesses", tone: "text-blue" },
    { value: 3, label: "admin portals in production", tone: "text-lavender" },
  ];

  return (
    <section id="top" aria-label="Introduction" className="page-section pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
      <div className="container-x">
        <div className="rise-in flex items-center gap-4 sm:gap-5" style={at(0.05)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/me/profile.webp"
            srcSet="/images/me/profile-sm.webp 320w, /images/me/profile.webp 640w"
            sizes="112px"
            alt={site.name}
            width={640}
            height={640}
            fetchPriority="high"
            className="pop-in size-20 shrink-0 rounded-full border-4 border-surface object-cover shadow-[var(--shadow)] ring-2 ring-lavender/35 sm:size-28"
          />
          <div>
            <p className="text-lg font-semibold text-fg sm:text-xl">{site.name}</p>
            <p className="mt-0.5 text-[15px] text-fg-2 sm:text-base">
              Software developer and founder of{" "}
              <a href={site.rockyTech.url} target="_blank" rel="noopener noreferrer" className="link">
                Rocky Tech
              </a>
              <span className="hidden sm:inline"> · {site.location}</span>
            </p>
          </div>
        </div>

        <h1 className="display mt-10 max-w-5xl text-[clamp(2.6rem,6vw,5rem)] leading-[1.03] text-fg">
          <span className="line-mask">
            <span style={at(0.12)}>I build digital experiences</span>
          </span>
          <span className="line-mask">
            <span style={at(0.22)}>
              that move <Highlight immediate delay={0.9}>businesses</Highlight> forward.
            </span>
          </span>
        </h1>
        <p className="rise-in mt-6 max-w-2xl text-lg leading-relaxed text-fg-2 sm:text-xl" style={at(0.24)}>
          I build websites, booking systems and admin tools for local businesses in Grande Prairie and beyond, and
          I&apos;m finishing a Computer Systems Technology diploma at Northwestern Polytechnic.
        </p>
        <div className="rise-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={at(0.32)}>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/#work" icon="arrow-right">
              See my work
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Get in touch
            </ButtonLink>
          </div>
          <p className="flex items-center gap-2.5 text-[15px] text-fg-2">
            <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <dl
          className="rise-in mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 sm:grid-cols-3 lg:mt-20"
          style={at(0.42)}
        >
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5">
              <dt className="order-2 text-[15px] text-muted">{f.label}</dt>
              <dd className={`display order-1 text-[2.2rem] leading-none ${f.tone}`}>
                <CountUp value={f.value} delay={0.5} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
