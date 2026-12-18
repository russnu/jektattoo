type StarProps = {
  className?: string;
};

/** The four-point star. Colour it with a `fill-*` class (star yellow by default). */
export default function Star({ className }: StarProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className={`inline-block size-3 shrink-0 ${className?.includes("fill-") ? "" : "fill-star"} ${className || ""}`}
    >
      <path d="M12 0c.7 6.4 5 11 12 12-7 1-11.3 5.6-12 12-.7-6.4-5-11-12-12C7 11 11.3 6.4 12 0Z" />
    </svg>
  );
}
