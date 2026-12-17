import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
  /** Visual style. `primary` uses the gold accent — reserve it for the main CTA. */
  variant?: ButtonVariant;
  /** When set, renders a link styled as a button instead of a `<button>`. */
  href?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-midnight shadow-[0_0_24px_-6px_var(--gold)] hover:bg-cream",
  secondary:
    "border border-starry/60 text-cream hover:border-cream/70 hover:bg-ultramarine/40",
  ghost: "text-bluegray hover:text-cream",
};

export default function Button({
  text,
  type,
  className,
  onClick,
  variant = "secondary",
  href,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className || ""}`;

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type || "button"} className={classes} onClick={onClick}>
      {text}
    </button>
  );
}
