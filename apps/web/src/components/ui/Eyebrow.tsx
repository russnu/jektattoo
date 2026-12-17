import Star from "@/components/ui/Star";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

/** Small uppercase label shown above headings. */
export default function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={`flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-bluegray uppercase ${className || ""}`}
    >
      <Star className="size-2.5" />
      {children}
    </p>
  );
}
