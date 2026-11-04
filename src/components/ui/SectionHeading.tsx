import { Reveal } from "@/components/motion/Reveal";
import { RevealText, type TextSegment } from "@/components/motion/RevealText";

/** Small label, word-by-word title and an optional intro paragraph. */
export function SectionHeading({
  kicker,
  title,
  intro,
  className = "",
  align = "left",
}: {
  kicker: string;
  title: TextSegment[];
  intro?: string;
  className?: string;
  align?: "left" | "split";
}) {
  if (align === "split") {
    return (
      <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="kicker">{kicker}</p>
          </Reveal>
          <RevealText
            segments={title}
            className="mt-6 text-[clamp(2.3rem,5.4vw,4.4rem)] font-semibold leading-[1.02] text-fg"
          />
        </div>
        {intro && (
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">{intro}</p>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <div className={`max-w-3xl ${className}`}>
      <Reveal>
        <p className="kicker">{kicker}</p>
      </Reveal>
      <RevealText
        segments={title}
        className="mt-6 text-[clamp(2.3rem,5.4vw,4.4rem)] font-semibold leading-[1.02] text-fg"
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
