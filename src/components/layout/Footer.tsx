import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { PhotoBackground } from "@/components/ui/PhotoBackground";
import { licenseUrl, photoCredits, photos } from "@/content/photos";
import { nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const connect = [
    { label: "Email", href: `mailto:${site.email}` },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
    { label: "GitHub", href: site.github },
    { label: "Rocky Tech", href: site.rockyTech.url },
    { label: "Résumé (PDF)", href: site.resume },
  ];

  return (
    <footer className="page-section bg-deep text-white">
      <div className="container-x pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/#top" className="display text-[1.9rem] leading-none text-white" aria-label="Back to top">
              {site.name}
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-white/80">
              Software developer and founder of Rocky Tech, building websites and business systems in {site.location}.
            </p>
            <a href={`mailto:${site.email}`} className="mt-5 inline-block text-lg text-[#f2c879] underline decoration-[#f2c879]/40 underline-offset-4 hover:decoration-[#f2c879]">
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[15px] font-semibold text-white">On this page</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className="link-quiet text-white/75 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-[15px] font-semibold text-white">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {connect.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className="link-quiet inline-flex items-center gap-1.5 text-white/75 hover:text-white"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.label}
                      {external && <Icon name="arrow-up-right" size={13} />}
                      {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-sm text-white/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}. Designed and built by me in Grande Prairie.
            </p>
            <Link href="/#top" className="link-quiet inline-flex items-center gap-1.5 text-white/80 hover:text-white">
              Back to top <Icon name="arrow-up" size={14} />
            </Link>
          </div>
          <details className="mt-4 max-w-3xl">
            <summary className="cursor-pointer text-white/80 hover:text-white">Photo credits</summary>
            <p className="mt-3 leading-relaxed">
              Background photos of Grande Prairie are from Wikimedia Commons, cropped, colour-adjusted and resized for
              this site, and shared under the same licences:{" "}
              {photoCredits.map((p, i) => (
                <span key={p.src}>
                  <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    {p.title}
                  </a>{" "}
                  by {p.author} (
                  <a href={licenseUrl[p.license]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    {p.license}
                  </a>
                  ){i < photoCredits.length - 1 ? "; " : "."}
                </span>
              ))}
            </p>
          </details>
        </div>
      </div>

      {/* Sunset strip that fades in from the page */}
      <PhotoBackground
        photo={photos.saddleHills}
        grade={false}
        overlay="none"
        position="50% 72%"
        fadeTop="120px"
        backdrop="var(--deep)"
        className="h-[clamp(200px,28vw,340px)]"
      >
        <span />
      </PhotoBackground>
    </footer>
  );
}
