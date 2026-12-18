import Star from "@/components/ui/Star";

type PlaceholderProps = {
  label?: string;
  className?: string;
};

/**
 * A night-field slot holding the exact shape of an image that will come
 * from Sanity: indigo depth, one painted turn, and a caption naming it.
 * Size it with `className` (e.g. `aspect-[4/5]`).
 */
export default function Placeholder({ label = "Image to come", className }: PlaceholderProps) {
  return (
    <div
      className={`fade-in relative flex items-end overflow-hidden bg-[radial-gradient(90%_70%_at_70%_20%,color-mix(in_oklab,var(--ultramarine)_45%,transparent),transparent_70%),linear-gradient(160deg,var(--indigo),var(--midnight))] p-4 ${className || ""}`}
    >
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute top-1/2 left-1/2 w-[70%] max-w-64 -translate-1/2 opacity-60">
        <path
          d="M100 100m0-12c18 0 26 16 20 30s-30 20-44 6-14-44 8-58 58-10 70 18 2 66-30 78-74 0-86-34"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="2"
          strokeDasharray="10 7 3 7"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative inline-flex items-center gap-2 text-[0.75rem] leading-snug tracking-[0.02em] text-mist">
        <Star className="size-2.5 fill-moon" />
        {label}
      </span>
    </div>
  );
}
