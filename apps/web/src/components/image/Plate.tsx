import Image from "next/image";
import Cutout from "@/components/image/Cutout";
import Placeholder from "@/components/ui/Placeholder";
import type { WorkAsset } from "@/lib/assets";
import Link from "next/link";

export type PlateShape = "arch" | "rect" | "round";

type PlateProps = {
  item: WorkAsset;
  shape: PlateShape;
  /** Tailwind aspect class, e.g. `aspect-[4/5]`. */
  aspect: string;
  index: number;
  sizes?: string;
};

const frames: Record<PlateShape, string> = {
  arch: "rounded-t-[999px]",
  rect: "",
  round: "rounded-full",
};

/**
 * One piece of work as a plate in the night atlas: an arched window, a
 * plain frame or a moon disc. Photos fill the frame; cutouts float on
 * an indigo field and are allowed to break out of its top edge.
 */
export default function Plate({
  item,
  shape,
  aspect,
  index,
  sizes = "(min-width: 1024px) 40vw, 50vw",
}: PlateProps) {
  const frame = `relative overflow-hidden ${frames[shape]} ${aspect}`;
  const variant = (index % 3) as 0 | 1 | 2;

  let media: React.ReactNode;
  if (item.kind === "cutout") {
    media = (
      <div className="relative">
        <div
          className={`${frame} bg-[radial-gradient(70%_60%_at_50%_35%,color-mix(in_oklab,var(--ultramarine)_60%,transparent),transparent_75%),linear-gradient(170deg,var(--indigo),var(--midnight))]`}
        />
        {/* The cutout rides above its frame, breaking out of the top. */}
        <div className="absolute inset-x-[8%] bottom-[6%] top-[-10%] flex items-end justify-center">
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
      </div>
    );
  } else if (item.src) {
    media = (
      <div className={frame}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          className="fade-in object-cover"
          style={{ objectPosition: item.position }}
        />
      </div>
    );
  } else {
    media = (
      <Placeholder
        label="Tattoo photo"
        className={`${frame} w-full ${shape === "round" ? "justify-center pb-[12%]" : ""}`}
      />
    );
  }

  return (
    <figure className="relative">
      {media}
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
