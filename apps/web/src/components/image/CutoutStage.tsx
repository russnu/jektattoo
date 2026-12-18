import Cutout from "@/components/image/Cutout";
import { MoonHalo } from "@/components/sky/Moon";
import type { CutoutAsset } from "@/lib/assets";

type CutoutStageProps = {
  asset: CutoutAsset;
  kind: "artist" | "piece";
  variant?: 0 | 1 | 2;
  label?: string;
  tone?: "moon" | "cyan";
  /** Position and size of the halo behind the cutout. */
  haloClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** Gentle float; off for cutouts that must sit on a line. */
  float?: boolean;
  className?: string;
};

/**
 * The reusable composition: a cutout standing in front of a moon halo.
 * Let it overflow its section with negative margins at the call site.
 */
export default function CutoutStage({
  asset,
  kind,
  variant,
  label,
  tone = "moon",
  haloClassName = "left-1/2 top-[4%] w-[96%] -translate-x-1/2",
  priority,
  sizes,
  float = true,
  className,
}: CutoutStageProps) {
  return (
    <div className={`relative isolate ${className || ""}`}>
      <MoonHalo tone={tone} className={`-z-10 ${haloClassName}`} />
      <div className={float ? "float" : undefined}>
        <Cutout asset={asset} kind={kind} variant={variant} label={label} priority={priority} sizes={sizes} />
      </div>
    </div>
  );
}
