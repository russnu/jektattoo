import Image from "next/image";
import CutoutStage from "@/components/image/CutoutStage";
import { MoonHalo } from "@/components/sky/Moon";
import type { CutoutAsset } from "@/lib/assets";

type ArtistPortraitProps = {
  asset: CutoutAsset;
  /** True for an ordinary photo, false for a transparent cutout. */
  isPhoto: boolean;
  tone?: "moon" | "cyan";
  haloClassName: string;
  priority?: boolean;
  sizes: string;
  className?: string;
};

export default function ArtistPortrait({
  asset,
  isPhoto,
  ...stage
}: ArtistPortraitProps) {
  if (!isPhoto || !asset.src) {
    return (
      <CutoutStage
        asset={asset}
        kind="artist"
        label="Artist cutout, transparent PNG"
        float={false}
        {...stage}
      />
    );
  }

  const { tone, haloClassName, priority, sizes, className } = stage;
  return (
    <div className={`relative isolate ${className || ""}`}>
      <MoonHalo tone={tone ?? "moon"} className={`-z-10 ${haloClassName}`} />
      <div className="relative mx-auto aspect-[4/5] w-[78%] overflow-hidden rounded-t-[999px]">
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="fade-in object-cover"
        />
      </div>
    </div>
  );
}
