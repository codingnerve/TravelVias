type LogoProps = { tone?: "navy" | "white"; className?: string };

/** The V holds a broadcast signal: a transmitter dot with two waves above it. */
export function Logo({ tone = "navy", className = "" }: LogoProps) {
  const onDark = tone === "white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden="true">
        <rect
          width="48"
          height="48"
          rx="13"
          className={onDark ? "fill-white" : "fill-navy"}
        />
        <path
          d="M9.5 17.5 L21.3 36.6 Q24 40.6 26.7 36.6 L38.5 17.5"
          fill="none"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={onDark ? "stroke-navy" : "stroke-white"}
        />
        <g
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-amber"
        >
          <path d="M18.6 17.4 A7.6 7.6 0 0 1 29.4 17.4" />
          <path d="M14.6 12.2 A14 14 0 0 1 33.4 12.2" />
        </g>
        <circle cx="24" cy="23.6" r="3.5" className="fill-amber" />
      </svg>
      <span
        className={`font-display text-[1.6rem] leading-none font-extrabold tracking-[-0.045em] ${
          onDark ? "text-white" : "text-navy"
        }`}
      >
        Travel<span className="text-amber">Vias</span>
      </span>
    </span>
  );
}
