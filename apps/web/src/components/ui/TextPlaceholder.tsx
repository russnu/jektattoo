import Star from "@/components/ui/Star";

type TextPlaceholderProps = {
  /** Names the text that will come from Sanity. */
  label: string;
  /** Number of ghost lines. */
  lines?: number;
  className?: string;
};

const widths = ["w-full", "w-[94%]", "w-[88%]", "w-[97%]", "w-[72%]", "w-[90%]", "w-[60%]"];

/**
 * Ghost lines that hold the measure and rhythm of copy still to be
 * written, so a page reads as typeset rather than empty.
 */
export default function TextPlaceholder({ label, lines = 4, className }: TextPlaceholderProps) {
  return (
    <div className={`fade-in ${className || ""}`}>
      <p className="inline-flex items-center gap-2 text-[0.75rem] tracking-[0.02em] text-cyan">
        <Star className="size-2.5 fill-moon" />
        {label}
      </p>
      <div aria-hidden="true" className="mt-4 space-y-3.5">
        {Array.from({ length: lines }, (_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full bg-cyan/14 ${i === lines - 1 ? "w-[48%]" : widths[i % widths.length]}`}
          />
        ))}
      </div>
    </div>
  );
}
