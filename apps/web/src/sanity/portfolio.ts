import type { WorkAsset } from "@/lib/assets";
import { urlFor } from "./image";
import { sanityFetch } from "./live";
import { PORTFOLIO_QUERY } from "./queries";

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
