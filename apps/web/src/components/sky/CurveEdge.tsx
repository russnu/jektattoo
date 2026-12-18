type CurveEdgeProps = {
  /** CSS colour of the section this edge belongs to. */
  fill: string;
  /** Mirror the curve for variety between sections. */
  flip?: boolean;
  className?: string;
};

/**
 * A flowing top edge for a colour field. Place it as the first child of a
 * `relative` section: it sits just above the section and curves into the
 * one before, with a painted stroke riding the crest.
 */
export default function CurveEdge({ fill, flip = false, className }: CurveEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(48px,7vw,120px)] w-full ${flip ? "-scale-x-100" : ""} ${className || ""}`}
    >
      <path
        d="M0 120V78C180 30 380 8 620 30s470 82 700 50c48-7 88-20 120-34v74Z"
        fill={fill}
      />
      <path
        d="M0 78C180 30 380 8 620 30s470 82 700 50c48-7 88-20 120-34"
        fill="none"
        stroke="var(--cyan)"
        strokeWidth="2"
        strokeDasharray="18 10 5 10"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.45"
      />
    </svg>
  );
}
