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

export const SITE_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0]{
    siteName,
    headline,
    tagline,
    logo{
      asset,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    email,
    location{ city, address, mapUrl },
    footerText
  },
  "social": *[_id == "artist"][0].socialLinks[]{ platform, label, url }
}`);

export const ARTIST_QUERY = defineQuery(`
  *[_id == "artist"][0]{
    name,
    bio,
    "portrait": profileImage{
      alt,
      asset,
      crop,
      hotspot,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height,
      "hasAlpha": asset->metadata.hasAlpha
    }
  }`);
