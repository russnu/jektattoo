/**
 * The sky's brushwork: spirals, wind ribbons and haloed stars drawn as
 * broken strokes (short dashes with round caps) so they read as paint
 * marks rather than vector lines. Strokes draw in once, then drift.
 * Everything here is decorative and hidden from assistive tech.
 */

const round = (n: number) => Math.round(n * 10) / 10;

/** Polyline path along an Archimedean spiral (outer end first). */
function spiralPath(
  cx: number,
  cy: number,
  r0: number,
  r1: number,
  turns: number,
  start: number,
  squash: number,
) {
  const steps = Math.max(60, Math.round(turns * 72));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = start + t * turns * Math.PI * 2;
    const r = r1 + (r0 - r1) * t;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a) * squash;
    d += `${i === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
  }
  return d;
}

/** A long horizontal wave, like wind moving across the sky. */
function ribbonPath(y: number, amp: number, length: number, phase: number, from: number, to: number) {
  const steps = 90;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const k = (x / length) * Math.PI * 2 + phase;
    const yy = y + Math.sin(k) * amp + Math.sin(k * 0.5 + 1.3) * amp * 0.45;
    d += `${i === 0 ? "M" : "L"}${round(x)} ${round(yy)}`;
  }
  return d;
}

const strands = [
  { color: "var(--cyan)", dash: "26 12 8 12", width: 3.4, drift: "70s", opacity: 0.55 },
  { color: "var(--ultramarine)", dash: "34 10 14 10", width: 6.5, drift: "90s", opacity: 0.8 },
  { color: "var(--moon)", dash: "12 18 5 18", width: 3, drift: "55s", opacity: 0.4 },
  { color: "var(--mist)", dash: "18 14", width: 2, drift: "80s", opacity: 0.35 },
];

type SpiralProps = {
  cx: number;
  cy: number;
  /** Inner and outer radius. */
  r0?: number;
  r1: number;
  turns?: number;
  start?: number;
  /** Vertical squash for a tilted, elliptical turn. */
  squash?: number;
  /** Number of parallel strands, 1–4. */
  density?: number;
  /** Space between strands. */
  gap?: number;
};

/** A bundle of parallel painted strands turning around a centre. */
export function Spiral({
  cx,
  cy,
  r0 = 24,
  r1,
  turns = 2.25,
  start = 0,
  squash = 0.82,
  density = 4,
  gap = 11,
}: SpiralProps) {
  return (
    <g>
      {strands.slice(0, density).map((s, i) => (
        <path
          key={i}
          d={spiralPath(cx, cy, r0 + i * gap * 0.5, r1 - i * gap, turns, start + i * 0.18, squash)}
          className="brush"
          stroke={s.color}
          strokeWidth={s.width}
          strokeDasharray={s.dash}
          opacity={s.opacity}
          style={{ "--drift": s.drift, animationDelay: `${i * 90}ms` } as React.CSSProperties}
        />
      ))}
    </g>
  );
}

type RibbonProps = {
  y: number;
  amp?: number;
  wavelength?: number;
  phase?: number;
  from?: number;
  to?: number;
  density?: number;
  gap?: number;
};

/** Parallel strands of wind crossing the sky. */
export function Ribbon({
  y,
  amp = 40,
  wavelength = 900,
  phase = 0,
  from = -40,
  to = 1480,
  density = 3,
  gap = 12,
}: RibbonProps) {
  return (
    <g>
      {strands.slice(0, density).map((s, i) => (
        <path
          key={i}
          d={ribbonPath(y + i * gap, amp, wavelength, phase + i * 0.12, from, to)}
          className="brush"
          stroke={s.color}
          strokeWidth={s.width}
          strokeDasharray={s.dash}
          opacity={s.opacity * 0.85}
          style={{ "--drift": s.drift, animationDelay: `${300 + i * 90}ms` } as React.CSSProperties}
        />
      ))}
    </g>
  );
}

const STAR = "M0-12C.6-4.4 4.4-.6 12 0 4.4.6.6 4.4 0 12-.6 4.4-4.4.6-12 0-4.4-.6-.6-4.4 0-12Z";

type HaloStarProps = {
  x: number;
  y: number;
  /** Scale; 1 is a 24px star. */
  size?: number;
  /** Concentric halo rings around the star. */
  rings?: number;
  /** Seconds offset for the twinkle so stars never pulse together. */
  delay?: number;
};

/** A star with concentric, broken halo rings. */
export function HaloStar({ x, y, size = 1, rings = 2, delay = 0 }: HaloStarProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: rings }, (_, i) => (
        <circle
          key={i}
          r={(14 + i * 9) * size}
          fill="none"
          stroke={i === 0 ? "var(--moon)" : "var(--cyan)"}
          strokeWidth={1.6}
          strokeDasharray="5 6"
          strokeLinecap="round"
          opacity={0.55 - i * 0.18}
        />
      ))}
      <path
        d={STAR}
        transform={`scale(${size})`}
        fill="var(--star)"
        className="twinkle"
        style={{ "--d": `${delay}s`, "--t": `${6 + (delay % 3)}s` } as React.CSSProperties}
      />
    </g>
  );
}

type SkyCanvasProps = {
  children: React.ReactNode;
  className?: string;
  viewBox?: string;
};

/** Full-bleed decorative SVG that covers its positioned parent. */
export function SkyCanvas({ children, className, viewBox = "0 0 1440 900" }: SkyCanvasProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 size-full ${className || ""}`}
    >
      {children}
    </svg>
  );
}
