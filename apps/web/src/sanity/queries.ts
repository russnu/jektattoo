import { defineQuery } from "next-sanity";

export const PORTFOLIO_QUERY = defineQuery(`
  *[_type == "portfolioItem" && defined(images[0].asset)]
    | order(coalesce(date, _createdAt) desc) {
      _id,
      title,
      placement,
      "styles": style[]->name,
      "cover": images[0]{
        alt,
        asset,
        crop,
        hotspot,
        "width": asset->metadata.dimensions.width,
        "height": asset->metadata.dimensions.height,
        "hasAlpha": asset->metadata.hasAlpha
      }
    }
`);
