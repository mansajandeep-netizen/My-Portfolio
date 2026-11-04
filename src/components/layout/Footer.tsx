import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Monogram } from "@/components/ui/Monogram";
import { nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const connect = [
    { label: "Email", href: `mailto:${site.email}` },
    { label: "GitHub", href: site.github },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
    { label: "Rocky Tech", href: site.rockyTech.url },
    { label: "Résumé (PDF)", href: site.resume },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/#top" className="inline-flex items-center gap-3" aria-label="Back to top">
              <Monogram size={40} />
              <span className="text-lg font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Software developer and founder of Rocky Tech, building websites and business systems from {site.location}.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-6 inline-block text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium tracking-tight text-fg"
            >
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Navigate</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className="link-underline text-fg-2 hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Connect</p>
            <ul className="mt-5 space-y-3">
              {connect.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className="link-underline inline-flex items-center gap-1.5 text-fg-2 hover:text-fg"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.label}
                      {external && <Icon name="arrow-up-right" size={13} />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Designed and built by me.
          </p>
          <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS · Motion · Netlify</p>
          <Link href="/#top" className="inline-flex items-center gap-2 text-fg-2 hover:text-fg">
            Back to top <Icon name="arrow-up" size={15} />
          </Link>
        </div>
      </div>

      {/* Oversized wordmark that sits behind the bottom edge */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="container-x -mb-[0.22em] whitespace-nowrap text-center text-[clamp(3rem,12.5vw,11rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
          Mansajandeep
        </p>
      </div>
    </footer>
  );
}
