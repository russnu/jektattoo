import { client } from "./client";
import { toPhoto, urlFor } from "./image";
import { sanityFetch } from "./live";
import { assets, type WorkAsset } from "@/lib/assets";
import {
  HERO_QUERY,
  PIECE_QUERY,
  PIECE_SLUGS_QUERY,
  PORTFOLIO_QUERY,
} from "./queries";

export async function getPortfolio(): Promise<WorkAsset[]> {
  const { data } = await sanityFetch({ query: PORTFOLIO_QUERY });

  return data.map(({ title, slug, placement, styles, cover }) => ({
    ...(cover
      ? toPhoto(cover, title || "Tattoo")
      : { src: null, alt: title || "Tattoo", kind: "photo" as const }),
    title: title ?? undefined,
    style: styles?.filter(Boolean).join(", ") || undefined,
    placement: placement ?? undefined,
    href: slug ? `/gallery/${slug}` : undefined,
  }));
}

/** One piece with all its photos, or null when the slug doesn't exist. */
export async function getPiece(slug: string) {
  const { data } = await sanityFetch({ query: PIECE_QUERY, params: { slug } });
  if (!data) return null;

  const title = data.title || "Tattoo";
  return {
    title,
    description: data.description ?? "",
    style: data.styles?.filter(Boolean).join(", ") || undefined,
    placement: data.placement ?? undefined,
    photos: (data.images ?? []).map((image, i) => ({
      key: image._key,
      ...toPhoto(image, i === 0 ? title : `${title}, photo ${i + 1}`),
    })),
    /** 1200x630 crop for link previews on social media. */
    shareImage: data.images?.[0]
      ? urlFor(data.images[0])
          .width(1200)
          .height(630)
          .fit("crop")
          .format("jpg")
          .url()
      : undefined,
  };
}

/** Every slug, so the pages can be built ahead of time. */
export async function getPieceSlugs() {
  const pieces = await client.fetch(PIECE_SLUGS_QUERY);
  return pieces.flatMap(({ slug }) => (slug ? [{ slug }] : []));
}

/** The piece beside the home headline: chosen in Site Settings, or the newest. */
export async function getHeroPiece() {
  const { data } = await sanityFetch({ query: HERO_QUERY });
  const image = data?.image;
  if (!image?.asset)
    return { asset: assets.heroPiece, isPhoto: false, href: undefined };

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
    href: data?.slug ? `/gallery/${data.slug}` : undefined,
  };
}
