import Star from "@/components/ui/Star";

type PriceListProps = {
  className?: string;
};

/**
 * Services and starting prices as a typeset list with dotted leaders,
 * like a menu card. Until services come from Sanity it shows one
 * clearly marked row; no prices are invented.
 */
export default function PriceList({ className }: PriceListProps) {
  return (
    <ul className={`fade-in border-t border-ink/10 ${className || ""}`}>
      <li className="border-b border-ink/10 py-7">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-2xl text-ink/55">Services</span>
          <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-cyan/30" />
          <span className="font-display text-2xl text-moon/60">from —</span>
        </div>
        <p className="mt-3 inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.01em] text-cyan">
          <Star className="size-2.5 fill-moon" />
          Services, durations and starting prices to come
        </p>
      </li>
    </ul>
  );
}
