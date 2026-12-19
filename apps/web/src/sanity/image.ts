import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });
export const urlFor = (source: SanityImageSource) =>
  builder.image(source).auto("format");

type SanityPhoto = {
  alt: string | null;
  asset: { _ref: string } | null;
  crop: { top?: number; bottom?: number; left?: number; right?: number } | null;
  hotspot: { x?: number; y?: number } | null;
  width: number | null;
  height: number | null;
  hasAlpha: boolean | null;
};

/** A Sanity image as the site's components expect it, with its crop and hotspot applied. */
export function toPhoto(image: SanityPhoto, fallbackAlt: string) {
  const { top = 0, bottom = 0, left = 0, right = 0 } = image.crop ?? {};
  const { x = 0.5, y = 0.5 } = image.hotspot ?? {};
  const keptWidth = 1 - left - right;
  const keptHeight = 1 - top - bottom;
  const percent = (value: number) =>
    `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`;

  return {
    src: image.asset
      ? urlFor(image as SanityImageSource)
          .width(2000)
          .fit("max")
          .url()
      : null,
    alt: image.alt || fallbackAlt,
    kind: image.hasAlpha ? ("cutout" as const) : ("photo" as const),
    width: Math.round((image.width ?? 1000) * keptWidth),
    height: Math.round((image.height ?? 1250) * keptHeight),
    /** Where the hotspot sits in the cropped image, for CSS object-position. */
    position: `${percent((x - left) / keptWidth)} ${percent((y - top) / keptHeight)}`,
  };
}
