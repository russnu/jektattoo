/**
 * Decorative, fixed night-sky layer: soft swirling strokes and a few
 * twinkling stars. An interpretation of the Starry Night sky, not a copy.
 * Purely visual — hidden from assistive tech and pointer events.
 */

const STARS = [
  { x: 8, y: 12, r: 1.4, delay: "0s" },
  { x: 22, y: 6, r: 1, delay: "1.8s" },
  { x: 37, y: 18, r: 1.2, delay: "3.1s" },
  { x: 54, y: 9, r: 0.9, delay: "0.7s" },
  { x: 71, y: 15, r: 1.6, delay: "2.4s" },
  { x: 88, y: 7, r: 1.1, delay: "4.2s" },
  { x: 93, y: 31, r: 0.9, delay: "1.2s" },
  { x: 14, y: 42, r: 0.8, delay: "3.6s" },
  { x: 63, y: 38, r: 0.9, delay: "5s" },
  { x: 81, y: 56, r: 1.2, delay: "2s" },
  { x: 5, y: 68, r: 1, delay: "4.6s" },
  { x: 45, y: 74, r: 0.8, delay: "0.4s" },
  { x: 96, y: 82, r: 1, delay: "3.3s" },
];

export default function StarryBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="absolute inset-0 h-full w-full animate-drift"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="star-glow">
            <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Swirling sky strokes */}
        <g
          fill="none"
          stroke="var(--starry)"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <path
            d="M-5 28 C 15 16, 30 34, 48 24 S 78 8, 105 20"
            strokeWidth="0.35"
            opacity="0.25"
          />
          <path
            d="M-5 34 C 18 24, 32 42, 52 31 S 80 16, 105 27"
            strokeWidth="0.2"
            opacity="0.18"
          />
          <path
            d="M70 22 c 6 -6, 16 -3, 16 5 s -9 10, -14 5 s -1 -9, 4 -7"
            strokeWidth="0.3"
            opacity="0.22"
          />
          <path
            d="M18 52 c 5 -5, 13 -2, 13 4 s -7 8, -11 4"
            strokeWidth="0.25"
            opacity="0.14"
          />
        </g>

        {/* Stars */}
        {STARS.map((star) => (
          <g key={`${star.x}-${star.y}`}>
            <circle
              cx={star.x}
              cy={star.y}
              r={star.r * 2.2}
              fill="url(#star-glow)"
              opacity="0.35"
            />
            <circle
              className="animate-twinkle"
              style={{ animationDelay: star.delay }}
              cx={star.x}
              cy={star.y}
              r={star.r * 0.35}
              fill="var(--cream)"
            />
          </g>
        ))}
      </svg>

      {/* Vignette keeps content readable over the sky */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--midnight)_100%)] opacity-60" />
    </div>
  );
}
