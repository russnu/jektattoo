import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "text";

type ButtonProps = {
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
  /**
   * `primary` is the moon-yellow pill with a star, reserved for Inquire.
   * `secondary` is the outlined pill. `text` is an underlined link.
   */
  variant?: ButtonVariant;
  /** When set, renders a link styled as a button instead of a `<button>`. */
  href?: string;
  disabled?: boolean;
};

const pill =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.9375rem] font-medium tracking-[0.01em] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-expo";

const variants: Record<ButtonVariant, string> = {
  primary: `${pill} bg-moon text-midnight hover:bg-star hover:shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--star)_70%,transparent)] active:bg-moon/85`,
  secondary: `${pill} border border-ink/35 text-ink hover:border-moon hover:text-moon active:bg-ink/5`,
  text: "inline-flex items-center gap-2 text-ink underline decoration-cyan/70 decoration-1 underline-offset-[0.3em] transition-colors duration-200 ease-out-expo hover:text-moon hover:decoration-moon",
};

function Glyph({ variant }: { variant: ButtonVariant }) {
  if (variant === "primary") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-3 fill-current transition-transform duration-500 ease-out-expo group-hover:rotate-90"
      >
        <path d="M12 0c.7 6.4 5 11 12 12-7 1-11.3 5.6-12 12-.7-6.4-5-11-12-12C7 11 11.3 6.4 12 0Z" />
      </svg>
    );
  }
  if (variant === "text") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-3.5 fill-none stroke-current transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
      >
        <path d="M1 8h13M9 3l5 5-5 5" strokeWidth="1.4" />
      </svg>
    );
  }
  return null;
}

export default function Button({
  text,
  type,
  className,
  onClick,
  variant = "secondary",
  href,
  disabled,
}: ButtonProps) {
  const classes = `${variants[variant]} ${variant === "text" ? "group" : ""} ${className || ""}`;
  const content = (
    <>
      {variant === "primary" && <Glyph variant={variant} />}
      <span>{text}</span>
      {variant === "text" && <Glyph variant={variant} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type || "button"}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
