import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";
import { getPieceSlugs } from "@/sanity/portfolio";

export const revalidate = 3600; // picks up new tattoos without a redeploy

const pages = ["", "/gallery", "/booking", "/artist", "/aftercare", "/inquire"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pieces = await getPieceSlugs();
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...pieces.map(({ slug }) => ({ url: `${siteUrl}/gallery/${slug}` })),
  ];
}
