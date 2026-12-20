import type { ReactNode } from "react";
import Star from "@/components/ui/Star";

/*
 * The frame is drawn in pieces, because the form's height changes and a
 * single stretched drawing would distort its corners. Every piece is sized
 * from --corner, and these numbers are on a corner that is 41 units wide:
 * the scoop has a radius of 32 and the inner line sits 10 in from the edge.
 */
const INNER = `${(10 / 41) * 100}%`;

const outer = {
  stroke: "var(--cyan)",
  strokeOpacity: 0.4,
  vectorEffect: "non-scaling-stroke",
} as const;

const inner = {
  stroke: "var(--cyan)",
  strokeOpacity: 0.45,
  strokeDasharray: "18 10 5 10",
  strokeLinecap: "round",
  vectorEffect: "non-scaling-stroke",
} as const;

const corners = [
  "top-0 left-0",
  "top-0 right-0 -scale-x-100",
  "bottom-0 left-0 -scale-y-100",
  "right-0 bottom-0 -scale-100",
];

const piece = "absolute overflow-visible fill-none";
const rows = ["top-0", "bottom-0 -scale-y-100"];
const columns = ["left-0", "right-0 -scale-x-100"];

/** A scooped-corner plate, edged with a fine line and a broken inner one. */
export default function AtlasPlate({ children }: { children: ReactNode }) {
  return (
    <div className="relative [--corner:1.75rem] sm:[--corner:2.5625rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="plate-scoop absolute inset-0 bg-[radial-gradient(90%_45rem_at_50%_0%,color-mix(in_oklab,var(--ultramarine)_45%,transparent),transparent_75%),linear-gradient(180deg,var(--indigo),var(--midnight)_90%)]" />

        {rows.map((side) => (
          <svg
            key={side}
            className={`${piece} ${side} left-(--corner) h-(--corner) w-[calc(100%-2*var(--corner))]`}
          >
            <line x2="100%" {...outer} />
            <line x2="100%" y1={INNER} y2={INNER} {...inner} />
          </svg>
        ))}
        {columns.map((side) => (
          <svg
            key={side}
            className={`${piece} ${side} top-(--corner) h-[calc(100%-2*var(--corner))] w-(--corner)`}
          >
            <line y2="100%" {...outer} />
            <line y2="100%" x1={INNER} x2={INNER} {...inner} />
          </svg>
        ))}
        {corners.map((corner) => (
          <div key={corner} className={`absolute size-(--corner) ${corner}`}>
            <svg viewBox="0 0 41 41" className={`${piece} size-full`}>
              <path d="M41 0H32A32 32 0 0 1 0 32V41" {...outer} />
              <path d="M41 10A42.2 42.2 0 0 1 10 41" {...inner} />
            </svg>
            <Star className="absolute top-[8%] left-[8%] size-[34%]" />
          </div>
        ))}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
