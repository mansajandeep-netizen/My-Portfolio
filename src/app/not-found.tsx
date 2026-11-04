import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="noise relative isolate grid min-h-[88svh] place-items-center overflow-hidden pb-20 pt-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora aurora-a left-[10%] top-[-10%]" />
        <div className="aurora aurora-b right-[5%] top-[30%]" />
      </div>
      <div className="container-x text-center">
        <Reveal>
          <p className="kicker justify-center">Page not found</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-4 text-[clamp(6rem,24vw,15rem)] font-semibold leading-none tracking-[-0.06em]">
            <span className="serif-accent">404</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="text-[clamp(1.4rem,3vw,2rem)] font-semibold tracking-tight text-fg">
            This page didn&apos;t make it to production.
          </p>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
            The link may be broken or the page may have moved. Everything else is up and running.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" icon="arrow-right">
            Back to home
          </ButtonLink>
          <ButtonLink href="/#work" variant="ghost">
            See my work
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
