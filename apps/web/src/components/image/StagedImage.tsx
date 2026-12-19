import { useId } from "react";
import Image from "next/image";
import { PIECES } from "@/components/image/Cutout";
import CutoutStage from "@/components/image/CutoutStage";
import { MoonHalo } from "@/components/sky/Moon";
import type { CutoutAsset } from "@/lib/assets";

type StagedImageProps = {
  asset: CutoutAsset;
  kind: "artist" | "piece";
  /** True for an ordinary photo, false for a transparent cutout. */
  isPhoto: boolean;
  tone?: "moon" | "cyan";
  haloClassName: string;
  priority?: boolean;
  sizes: string;
  className?: string;
};

/** A cutout on the moon halo, or a photo in a frame: an arch for the artist, a painted pebble for a piece. */
export default function StagedImage({
  asset,
  kind,
  isPhoto,
  ...stage
}: StagedImageProps) {
  const clipId = useId();

  if (!isPhoto || !asset.src) {
    return (
      <CutoutStage
        asset={asset}
        kind={kind}
        float={kind === "piece"}
        {...stage}
      />
    );
  }

  const { tone, haloClassName, priority, sizes, className } = stage;
  const photo = (
    <Image
      src={asset.src}
      alt={asset.alt}
      fill
      priority={priority}
      sizes={sizes}
      className="fade-in object-cover"
    />
  );

  return (
    <div className={`relative isolate ${className || ""}`}>
      <MoonHalo tone={tone ?? "moon"} className={`-z-10 ${haloClassName}`} />
      {kind === "artist" ? (
        <div className="relative mx-auto aspect-4/5 w-[78%] overflow-hidden rounded-t-[999px]">
          {photo}
        </div>
      ) : (
        <div className="float relative aspect-4/5">
          <div
            className="absolute inset-0"
            style={{ clipPath: `url(#${clipId})` }}
          >
            {photo}
          </div>
          {/* The placeholder's silhouette: clips the photo and draws its dotted edge. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 500"
            className="absolute inset-0 size-full overflow-visible"
          >
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={PIECES[0]} transform="scale(0.0025 0.002)" />
            </clipPath>
            <path
              d={PIECES[0]}
              fill="none"
              stroke="var(--cyan)"
              strokeWidth="1.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
