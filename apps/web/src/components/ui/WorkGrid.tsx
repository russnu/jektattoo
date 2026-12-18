import Plate, { type PlateShape } from "@/components/image/Plate";
import Star from "@/components/ui/Star";
import { workSlots, type WorkAsset } from "@/lib/assets";

type WorkGridProps = {
  work: WorkAsset[];
  /** Number of plates; placeholders fill in until Sanity is connected. */
  count: number;
  className?: string;
};

type Slot = { place: string; shape: PlateShape; aspect: string };

/*
 * Ten placements on a 12-column grid, alternating rows of three and two
 * staggered plates, the second half mirroring the first. Shapes and
 * offsets vary so the work hangs like a salon wall, not a uniform grid.
 * The gallery hangs the newest ten here and the rest in CollectionGrid.
 */
const slots: Slot[] = [
  {
    place: "lg:col-start-1 lg:col-span-4",
    shape: "arch",
    aspect: "aspect-[4/5]",
  },
  {
    place: "max-lg:mt-14 lg:col-start-6 lg:col-span-3 lg:mt-32",
    shape: "rect",
    aspect: "aspect-square",
  },
  {
    place: "lg:col-start-10 lg:col-span-3 lg:mt-10",
    shape: "round",
    aspect: "aspect-square",
  },
  {
    place: "max-lg:mt-14 lg:col-start-2 lg:col-span-5 lg:-mt-6",
    shape: "rect",
    aspect: "aspect-[3/2]",
  },
  {
    place: "lg:col-start-8 lg:col-span-4 lg:-mt-28",
    shape: "arch",
    aspect: "aspect-[4/5]",
  },
  {
    place: "max-lg:mt-14 lg:col-start-1 lg:col-span-3 lg:mt-10",
    shape: "round",
    aspect: "aspect-square",
  },
  {
    place: "lg:col-start-5 lg:col-span-3 lg:mt-32",
    shape: "rect",
    aspect: "aspect-square",
  },
  {
    place: "max-lg:mt-14 lg:col-start-9 lg:col-span-4",
    shape: "arch",
    aspect: "aspect-[4/5]",
  },
  {
    place: "lg:col-start-2 lg:col-span-4 lg:-mt-28",
    shape: "arch",
    aspect: "aspect-[4/5]",
  },
  {
    place: "max-lg:mt-14 lg:col-start-7 lg:col-span-5 lg:-mt-6",
    shape: "rect",
    aspect: "aspect-[3/2]",
  },
];

/** The portfolio hung as an asymmetric salon of plates. */
export default function WorkGrid({ work, count, className }: WorkGridProps) {
  const items = workSlots(work, count);

  return (
    <ul
      className={`grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16 ${className || ""}`}
    >
      {items.map((item, i) => {
        const slot = slots[i % slots.length];
        return (
          <li key={i} className={`reveal relative ${slot.place}`}>
            {i % 4 === 0 && (
              <Star className="twinkle absolute -top-5 -right-1 z-10 size-4 lg:-right-5" />
            )}
            <Plate
              item={item}
              shape={slot.shape}
              aspect={slot.aspect}
              index={i}
            />
          </li>
        );
      })}
    </ul>
  );
}
