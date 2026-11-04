import { site } from "@/content/site";

/**
 * A one-second curtain on the first visit of a session: the monogram draws itself, then lifts away.
 * Pure CSS (see #intro in globals.css), so it can't block the page if JavaScript fails.
 * The inline script in the layout only enables it when it hasn't played yet this session.
 */
export function Intro() {
  return (
    <div id="intro" aria-hidden="true">
      <svg className="intro-mark" width="64" height="64" viewBox="0 0 40 40">
        <path
          d="M10.5 27.5V13l8 9.5 8-9.5v14.5"
          fill="none"
          style={{ stroke: "var(--fg)" }}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="28.5" y="24" width="4" height="4" rx="1" style={{ fill: "var(--accent)" }} />
      </svg>
      <p className="intro-name font-mono text-[11px] uppercase tracking-[0.32em] text-muted">{site.name}</p>
      <div className="intro-bar">
        <span />
      </div>
    </div>
  );
}
