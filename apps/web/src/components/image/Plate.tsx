import { useId } from "react";
import Image from "next/image";
import Cutout, { PIECES } from "@/components/image/Cutout";
import Placeholder from "@/components/ui/Placeholder";
import type { WorkAsset } from "@/lib/assets";
import Link from "next/link";

/* The bounds of each PIECES path, so every pebble fills its slot edge to edge. */
const BOUNDS = [
  { x: 41.7, y: 21.6, w: 324.2, h: 470.7 },
  { x: 51.8, y: 29.6, w: 301.4, h: 459.1 },
  { x: 85.7, y: 12, w: 239.9, h: 476.8 },
];

type PlateProps = {
  item: WorkAsset;
  /** Tailwind aspect class, e.g. `aspect-[4/5]`. */
  aspect: string;
  index: number;
  sizes?: string;
};

/**
 * One piece of work as a plate in the night atlas: a painted pebble with a
 * dotted edge. Photos fill it; cutouts float on an indigo field and are
 * allowed to break out of its top edge.
 */
export default function Plate({
  item,
  aspect,
  index,
  sizes = "(min-width: 1024px) 40vw, 50vw",
}: PlateProps) {
  const clipId = useId();
  const variant = (index % 3) as 0 | 1 | 2;
  const path = PIECES[variant];
  const { x, y, w, h } = BOUNDS[variant];

  let media: React.ReactNode;
  if (item.kind === "cutout") {
    media = (
      <div className="size-full bg-[radial-gradient(70%_60%_at_50%_35%,color-mix(in_oklab,var(--ultramarine)_60%,transparent),transparent_75%),linear-gradient(170deg,var(--indigo),var(--midnight))]" />
    );
  } else if (item.src) {
    media = (
      <>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className="fade-in object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] group-has-focus-visible:scale-[1.04]"
          style={{ objectPosition: item.position }}
        />
        {/* Indigo gathers at the edges, so pale backgrounds settle into the night. */}
        <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_45%,transparent_55%,color-mix(in_oklab,var(--indigo)_45%,transparent))]" />
      </>
    );
  } else {
    media = (
      <Placeholder
        label="Tattoo photo"
        className="size-full justify-center pb-[12%]"
      />
    );
  }

  return (
    <figure className={`relative ${item.href ? "group" : ""}`}>
      <div
        className={`relative transition-transform duration-300 ease-out-expo group-active:scale-[0.98] ${aspect}`}
      >
        <div
          className="absolute inset-0"
          style={{ clipPath: `url(#${clipId})` }}
        >
          {media}
        </div>
        <svg
          aria-hidden="true"
          viewBox={`${x} ${y} ${w} ${h}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d={path}
              transform={`scale(${1 / w} ${1 / h}) translate(${-x} ${-y})`}
            />
          </clipPath>
          <path
            d={path}
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="2 7"
            strokeLinecap="round"
            opacity="0.8"
            vectorEffect="non-scaling-stroke"
            className="stroke-cyan transition-[stroke] duration-300 group-hover:stroke-moon group-has-focus-visible:stroke-moon"
          />
        </svg>
        {/* The cutout sits outside the clip, so it can break out of the top. */}
        {item.kind === "cutout" && (
          <div className="absolute inset-x-[8%] bottom-[6%] top-[-10%] flex origin-bottom items-end justify-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] group-has-focus-visible:scale-[1.04]">
            <Cutout
              asset={{
                src: item.src,
                alt: item.alt,
                width: item.width ?? 1000,
                height: item.height ?? 1250,
              }}
              kind="piece"
              variant={variant}
              label={item.src ? undefined : "Tattoo cutout"}
              sizes={sizes}
              className="mx-auto h-full w-auto!"
            />
          </div>
        )}
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-4">
        {item.title ? (
          <>
            <span className="font-display text-xl leading-tight">
              {item.href ? (
                // The link's ::after covers the whole plate, so the photo is clickable too.
                <Link
                  href={item.href}
                  className="transition-colors duration-200 after:absolute after:inset-0 hover:text-moon"
                >
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </span>
            <span className="text-right text-[0.8125rem] text-mist">
              {[item.style, item.placement].filter(Boolean).join(" · ")}
            </span>
          </>
        ) : (
          <span className="text-[0.8125rem] tracking-[0.01em] text-cyan/80">
            Title and style to come
          </span>
        )}
      </figcaption>
    </figure>
  );
}
