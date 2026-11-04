/** The "MS" mark: an M drawn as one stroke, with a cobalt cursor block. */
export function Monogram({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mono-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15203a" />
          <stop offset="1" stopColor="#0a1020" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#mono-bg)" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="10.5" fill="none" stroke="rgb(160 180 225 / 0.25)" />
      <path
        d="M10.5 27.5V13l8 9.5 8-9.5v14.5"
        fill="none"
        stroke="#f3efe6"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="28.5" y="24" width="4" height="4" rx="1" fill="#3b6bff" />
    </svg>
  );
}
