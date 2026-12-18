import Link from "next/link";

type WordmarkProps = {
  className?: string;
  name: string;
  onClick?: () => void;
};

/** "Kuro Tattoo" in Gloock with a crescent and star, linking home. */
export default function Wordmark({ className, name, onClick }: WordmarkProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 font-display text-[1.625rem] leading-none tracking-[-0.01em] ${className || ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-6 shrink-0 transition-transform duration-700 ease-out-expo group-hover:-rotate-20"
      >
        <path
          d="M20 3.5A13 13 0 1 0 28.5 22 10.5 10.5 0 1 1 20 3.5Z"
          fill="var(--moon)"
        />
        <path
          d="M25 4c.3 2.6 1.4 3.7 4 4-2.6.3-3.7 1.4-4 4-.3-2.6-1.4-3.7-4-4 2.6-.3 3.7-1.4 4-4Z"
          fill="var(--star)"
        />
      </svg>
      {name}
    </Link>
  );
}
