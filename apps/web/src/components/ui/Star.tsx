type StarProps = {
  className?: string;
};

/** Small four-point star used as a decorative accent. */
export default function Star({ className }: StarProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`inline-block size-3 fill-gold ${className || ""}`}
    >
      <path d="M12 0c.7 6.4 5 11 12 12-7 1-11.3 5.6-12 12-.7-6.4-5-11-12-12C7 11 11.3 6.4 12 0Z" />
    </svg>
  );
}
