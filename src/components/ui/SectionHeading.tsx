import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/** A serif section title with an optional intro, either stacked or side by side. */
export function SectionHeading({
  title,
  intro,
  className = "",
  align = "left",
}: {
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  align?: "left" | "split";
}) {
  const heading = <h2 className="display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] text-fg">{title}</h2>;

  if (align === "split") {
    return (
      <div className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}>
        <Reveal className="lg:col-span-6">{heading}</Reveal>
        {intro && (
          <Reveal className="lg:col-span-6 lg:pb-1.5" delay={0.08}>
            <p className="max-w-xl text-lg leading-relaxed text-fg-2">{intro}</p>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal>{heading}</Reveal>
      {intro && (
        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-2">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
