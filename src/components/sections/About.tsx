import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PhotoBackground } from "@/components/ui/PhotoBackground";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

const glance: { k: string; v: string }[] = [
  { k: "Based in", v: "Grande Prairie, Alberta" },
  { k: "Running", v: "Rocky Tech, my technology business" },
  { k: "Studying", v: "Computer Systems Technology at Northwestern Polytechnic, graduating December 2026" },
  { k: "Before that", v: "Full Stack Developer and IT Support at Elevate GP, July 2025 to September 2026" },
  { k: "Interested in", v: "Full-stack web, business systems and automation" },
];

const principles: { title: string; text: string }[] = [
  {
    title: "Built for the business",
    text: "Every feature should save the owner time or bring in customers. Booking flows, admin portals and inventories come before decoration.",
  },
  {
    title: "Secure by default",
    text: "Admin areas stay locked until a strong password is set, sessions expire, and forms are checked on the server, not just in the browser.",
  },
  {
    title: "Fast on every device",
    text: "Static where possible, responsive from the first line of CSS, and hosted on platforms like Netlify and Cloudflare.",
  },
];

export function About() {
  return (
    <section id="about" className="page-section bg-bg-2">
      <PhotoBackground
        photo={photos.muskoseepi}
        position="50% 55%"
        fadeTop="110px"
        fadeBottom="150px"
        backdrop="linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)"
        className="flex min-h-[clamp(560px,80vh,760px)]"
        placeSide="left"
        placeClassName="hidden lg:block"
      >
        <div className="container-x relative flex w-full flex-col pt-[140px] text-white lg:flex-row lg:items-center lg:pb-[170px]">
          <div className="relative z-10 lg:max-w-[52%]">
            <Reveal>
              <h2 className="display text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] [text-shadow:0_2px_20px_rgb(0_0_0_/_0.25)]">
                About me
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                I live and work in Grande Prairie, Alberta, and most of the businesses I build for are here too.
              </p>
            </Reveal>
          </div>

          {/* Cut out of his own photo and set into the park, fading into the page at the shoulders */}
          <Reveal
            className="pointer-events-none mx-auto mt-8 h-[min(420px,62vh)] lg:absolute lg:bottom-0 lg:right-[clamp(16px,4vw,32px)] lg:mt-0 lg:h-[min(620px,86%)]"
            delay={0.12}
            y={40}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/me/about-cutout.webp"
              srcSet="/images/me/about-cutout-sm.webp 562w, /images/me/about-cutout.webp 1021w"
              sizes="(min-width: 1024px) 530px, 360px"
              alt={site.name}
              width={1021}
              height={1200}
              loading="lazy"
              decoding="async"
              className="block h-full w-auto"
            />
          </Reveal>
        </div>
      </PhotoBackground>

      <div className="container-x pb-[clamp(80px,10vw,128px)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-lg leading-relaxed text-fg-2">
              <Reveal>
                <p>
                  I&apos;m a software developer based in Grande Prairie, in Alberta&apos;s Peace Region. I&apos;m studying
                  Computer Systems Technology at Northwestern Polytechnic and graduate in December 2026. The program
                  covers programming in Java, Python and C++, databases, networking, and computer architecture right
                  down to the logic gate.
                </p>
              </Reveal>
              <Reveal delay={0.04}>
                <p>
                  From July 2025 to September 2026 I worked at Elevate GP, building and supporting booking systems, admin
                  portals and PostgreSQL-backed websites for local businesses, along with hands-on IT support. Now I run{" "}
                  <strong className="font-semibold text-fg">Rocky Tech</strong>, my own technology business, so I can take
                  projects from the first conversation to launch and keep supporting them after.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p>
                  The part I care about most comes after launch: bookings that actually arrive, an owner who can update
                  their own inventory without calling me, and a site that&apos;s quick on a phone.
                </p>
              </Reveal>
            </div>

          </div>

          <Stagger as="dl" className="divide-y divide-line border-y border-line lg:col-span-5" stagger={0.06}>
            {glance.map((g) => (
              <StaggerItem key={g.k} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-4">
                <dt className="text-[15px] text-muted">{g.k}</dt>
                <dd className="text-[15px] leading-snug text-fg">{g.v}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="mt-20 border-t border-line pt-10">
          <Reveal>
            <h3 className="display text-[1.9rem] text-fg">How I work</h3>
          </Reveal>
          <Stagger className="mt-6 grid gap-8 md:grid-cols-3" stagger={0.08}>
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <h4 className="text-lg font-semibold text-fg">{p.title}</h4>
                <p className="mt-2 leading-relaxed text-fg-2">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
