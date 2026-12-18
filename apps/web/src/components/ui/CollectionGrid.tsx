import Plate from "@/components/image/Plate";
import type { WorkAsset } from "@/lib/assets";

type CollectionGridProps = {
  items: WorkAsset[];
  /** Index of the first item in the whole portfolio, so placeholder variants keep varying. */
  startIndex?: number;
  className?: string;
};

/**
 * The rest of the portfolio after the salon wall: an even grid of
 * same-size frames, like the stored collection behind an exhibition.
 * Two across on phones, three on tablets, four on desktop.
 */
export default function CollectionGrid({ items, startIndex = 0, className }: CollectionGridProps) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14 ${className || ""}`}>
      {items.map((item, i) => (
        <li key={startIndex + i} className="reveal">
          <Plate
            item={item}
            shape="rect"
            aspect="aspect-[4/5]"
            index={startIndex + i}
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
          />
        </li>
      ))}
    </ul>
  );
}
