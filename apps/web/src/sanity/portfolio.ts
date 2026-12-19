import { client } from "./client";
import { toPhoto, urlFor } from "./image";
import { sanityFetch } from "./live";
import { assets, type WorkAsset } from "@/lib/assets";
import {
  HERO_QUERY,
  INQUIRE_PIECE_QUERY,
  PIECE_QUERY,
  PIECE_SLUGS_QUERY,
  PORTFOLIO_QUERY,
} from "./queries";

export async function getPortfolio(): Promise<WorkAsset[]> {
  const { data } = await sanityFetch({ query: PORTFOLIO_QUERY });

  return data.map(({ title, slug, placement, styles, cover }) => {
    // Skips a style that was deleted or has no slug.
    const workStyles = (styles ?? []).flatMap((style) =>
      style?.name && style.slug
        ? [
            {
              name: style.name,
              slug: style.slug,
              description: style.description ?? undefined,
            },
          ]
        : [],
    );

    return {
      ...(cover
        ? toPhoto(cover, title || "Tattoo")
        : { src: null, alt: title || "Tattoo", kind: "photo" as const }),
      title: title ?? undefined,
      style: workStyles.map((style) => style.name).join(", ") || undefined,
      styles: workStyles,
      placement: placement ?? undefined,
      href: slug ? `/gallery/${slug}` : undefined,
    };
  });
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

/** The piece beside the inquiry form: chosen in Site Settings, or the newest other piece. */
export async function getInquirePiece() {
  const { data } = await sanityFetch({ query: INQUIRE_PIECE_QUERY });
  const image = data?.image;
  if (!image?.asset) return { asset: assets.inquire, isPhoto: false };

  const isPhoto = !image.isCutout;
  const url = urlFor(image);
  return {
    asset: {
      // Keeps the slot 4:5, so a tall or wide cutout can't stretch the column.
      ...assets.inquire,
      // Photos are cropped to the frame around the hotspot set in Studio.
      src: isPhoto
        ? url.width(1000).height(1250).fit("crop").url()
        : url.width(1000).fit("max").url(),
      alt: image.alt || data?.title || "Tattoo",
    },
    isPhoto,
  };
}

/** How many pieces the row under a piece shows. */
const RELATED_COUNT = 4;

/**
 * The row under a piece, with a title that is true of everything in it:
 * pieces sharing one style, else the same placement, else the ones that follow.
 */
export function getRelated(work: WorkAsset[], slug: string) {
  const current = work.findIndex((item) => item.href === `/gallery/${slug}`);
  const piece = work[current];
  // Every other piece, beginning after this one and starting over at the end.
  const others = [
    ...work.slice(current + 1),
    ...work.slice(0, Math.max(current, 0)),
  ];

  // A piece can have several styles; use the one with the most other pieces.
  const [byStyle] = (piece?.styles ?? [])
    .map((style) => ({
      title: `More in ${style.name}`,
      items: others.filter((item) =>
        item.styles?.some((other) => other.slug === style.slug),
      ),
    }))
    .sort((a, b) => b.items.length - a.items.length);

  // "Other" is not a place, so it can't relate two pieces.
  const placement = piece?.placement === "Other" ? undefined : piece?.placement;
  const byPlacement = {
    title: `More on the ${placement?.toLowerCase()}`,
    items: placement
      ? others.filter((item) => item.placement === placement)
      : [],
  };

  const { title, items } = [byStyle, byPlacement].find(
    (match) => match?.items.length,
  ) ?? { title: "More from the gallery", items: others };

  return { title, items: items.slice(0, RELATED_COUNT) };
}
