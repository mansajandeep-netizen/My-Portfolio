import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoBackground } from "@/components/ui/PhotoBackground";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-label="Page not found">
      <div className="container-x pb-10 pt-36 sm:pt-44">
        <p className="rise-in text-[15px] text-fg-2">Error 404</p>
        <h1 className="rise-in display mt-4 text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.04] text-fg" style={{ animationDelay: "0.08s" }}>
          This page doesn&apos;t exist.
        </h1>
        <p className="rise-in mt-5 max-w-md text-lg leading-relaxed text-fg-2" style={{ animationDelay: "0.16s" }}>
          The link may be broken or the page may have moved. Here&apos;s downtown Grande Prairie instead.
        </p>
        <div className="rise-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
          <ButtonLink href="/" icon="arrow-right">
            Back to home
          </ButtonLink>
          <ButtonLink href="/#work" variant="ghost">
            See my work
          </ButtonLink>
        </div>
      </div>
      <PhotoBackground photo={photos.skylineWinter} priority position="50% 60%" fadeTop="140px" overlay="none" className="h-[clamp(280px,46vh,520px)]">
        <span />
      </PhotoBackground>
    </section>
  );
}
