import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "ghost";

/**
 * A link styled as a button. Pages on this site use Next's <Link>; files and other sites use a
 * plain <a>, and external links open in a new tab and say so to screen readers.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  iconLeft,
  size,
  className = "",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  iconLeft?: IconName;
  size?: "sm";
  className?: string;
  download?: boolean;
}) {
  const external = /^https?:\/\//.test(href);
  const isFile = /\.[a-z0-9]+$/i.test(href.split("#")[0]);
  const diagonal = icon === "arrow-up-right";
  const classes = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;
  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} size={17} />}
      <span>{children}</span>
      {icon && <Icon name={icon} size={17} className={`btn-arrow ${diagonal ? "btn-arrow-diag" : ""}`} />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );

  if (href.startsWith("/") && !isFile) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {content}
    </a>
  );
}
