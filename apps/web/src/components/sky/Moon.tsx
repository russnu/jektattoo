type MoonHaloProps = {
  className?: string;
  /** `moon` glows yellow; `cyan` is the cooler, quieter halo. */
  tone?: "moon" | "cyan";
};

/**
 * A soft disc of light with slowly turning broken rings. Size and place
 * it with `className`; cutouts stand in front of it.
 */
export function MoonHalo({ className, tone = "moon" }: MoonHaloProps) {
  const core = tone === "moon" ? "var(--moon)" : "var(--cyan)";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute aspect-square ${className || ""}`}>
      <div
        className="absolute inset-[14%] rounded-full"
        style={{
          background: `radial-gradient(circle at 50% 45%, color-mix(in oklab, ${core} 92%, white) 0%, color-mix(in oklab, ${core} 70%, transparent) 38%, color-mix(in oklab, ${core} 18%, transparent) 62%, transparent 71%)`,
        }}
      />
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
        {[96, 86, 76].map((r, i) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={i === 1 ? core : "var(--cyan)"}
            strokeWidth={i === 1 ? 1.1 : 0.7}
            strokeDasharray={i === 0 ? "1 5" : i === 1 ? "14 6 3 6" : "6 8"}
            strokeLinecap="round"
            opacity={0.65 - i * 0.12}
          />
        ))}
      </svg>
    </div>
  );
}

type MoonPhaseProps = {
  /** 0.25 crescent, 0.5 half, 1 full. */
  phase: 0.25 | 0.5 | 1;
  className?: string;
};

/** The moon at one phase, for sequences over time (aftercare stages). */
export function MoonPhase({ phase, className }: MoonPhaseProps) {
  // The lit part is the disc minus a shadow disc shifted sideways.
  const shift = phase === 1 ? 999 : phase === 0.5 ? 0 : 20;
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <defs>
        <mask id={`phase-${phase}`}>
          <rect width="64" height="64" fill="white" />
          {phase === 0.5 ? (
            <rect x="0" y="0" width="32" height="64" fill="black" />
          ) : (
            <circle cx={32 - shift} cy="32" r="26" fill="black" />
          )}
        </mask>
      </defs>
      <circle cx="32" cy="32" r="30" fill="none" stroke="var(--cyan)" strokeWidth="1" strokeDasharray="3 4" opacity="0.6" />
      <circle cx="32" cy="32" r="24" fill="var(--indigo)" />
      <circle cx="32" cy="32" r="24" fill="var(--moon)" mask={`url(#phase-${phase})`} />
    </svg>
  );
}
