type PlaceholderProps = {
  label?: string;
  className?: string;
};

/**
 * Empty content slot shown until real content (e.g. from Sanity) is wired up.
 * Size it with `className` (e.g. `aspect-[4/5]`, `h-32`).
 */
export default function Placeholder({
  label = "Content coming soon",
  className,
}: PlaceholderProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-dashed border-starry/40 bg-ultramarine/15 p-4 text-center ${className || ""}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--starry)_25%,transparent),transparent_60%)]"
      />
      <span className="relative text-xs tracking-[0.15em] text-bluegray uppercase">
        {label}
      </span>
    </div>
  );
}
