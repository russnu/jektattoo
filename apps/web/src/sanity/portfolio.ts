import { urlFor } from "./image";
import { sanityFetch } from "./live";
import { assets, type WorkAsset } from "@/lib/assets";
import { HERO_QUERY, PORTFOLIO_QUERY } from "./queries";

export async function getPortfolio(): Promise<WorkAsset[]> {
  const { data } = await sanityFetch({ query: PORTFOLIO_QUERY });

  return data.map(({ title, placement, styles, cover }) => ({
    src: cover?.asset ? urlFor(cover).width(2000).fit("max").url() : null,
    alt: cover?.alt || title || "Tattoo",
    kind: cover?.hasAlpha ? "cutout" : "photo",
    width: cover?.width ?? undefined,
    height: cover?.height ?? undefined,
    title: title ?? undefined,
    style: styles?.filter(Boolean).join(", ") || undefined,
    placement: placement ?? undefined,
  }));
}

/** The piece beside the home headline: chosen in Site Settings, or the newest. */
export async function getHeroPiece() {
  const { data } = await sanityFetch({ query: HERO_QUERY });
  const image = data?.image;
  if (!image?.asset) return { asset: assets.heroPiece, isPhoto: false };

  const isPhoto = !image.hasAlpha;
  const url = urlFor(image);
  return {
    asset: {
      // Photos are cropped to the 4:5 arch around the hotspot set in Studio.
      src: isPhoto
        ? url.width(1200).height(1500).fit("crop").url()
        : url.width(1600).fit("max").url(),
      alt: image.alt || data?.title || "Featured tattoo",
      width: image.width ?? assets.heroPiece.width,
      height: image.height ?? assets.heroPiece.height,
    },
    isPhoto,
  };
}
