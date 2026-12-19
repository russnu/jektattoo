import type { ReactNode } from "react";

type OrDividerProps = {
  /** A short line introducing the alternative. */
  children: ReactNode;
  className?: string;
};

/** A quiet line of text between two broken strokes. */
export default function OrDivider({ children, className }: OrDividerProps) {
  return (
    <div className={`flex items-center gap-5 ${className || ""}`}>
      <Stroke />
      {/* The narrow width on phones leaves room for the strokes. */}
      <p className="max-w-[12rem] text-center font-display text-[1.25rem] leading-snug text-balance text-mist sm:max-w-none">
        {children}
      </p>
      <Stroke />
    </div>
  );
}

function Stroke() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="h-px min-w-0 flex-1 overflow-visible"
    >
      <line
        x2="100%"
        stroke="var(--cyan)"
        strokeOpacity="0.45"
        strokeDasharray="18 10 5 10"
        strokeLinecap="round"
      />
    </svg>
  );
}
