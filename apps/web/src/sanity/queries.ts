import { defineQuery } from "next-sanity";

export const PORTFOLIO_QUERY = defineQuery(`
  *[_type == "portfolioItem" && defined(images[0].asset)]
    | order(coalesce(date, _createdAt) desc) {
      _id,
      title,
      "slug": slug.current,
      placement,
      "styles": style[]->{ name, "slug": slug.current, description },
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
    favicon{ asset, crop, hotspot },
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

export const SERVICES_QUERY = defineQuery(`
  *[_type == "service"] | order(coalesce(startingPrice, 9999999) asc, name asc){
    _id, name, description, startingPrice
  }
`);

export const BOOKING_QUERY = defineQuery(`{
  "faqs": *[_type == "faq"] | order(_createdAt asc){ _id, question, answer },
  "policies": *[_id == "siteSettings"][0].bookingPolicies
}`);

export const AFTERCARE_QUERY = defineQuery(`
  *[_type == "aftercare"] | order(_createdAt asc){ _id, title, instructions }
`);

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(_createdAt desc)[0...3]{ _id, name, content }
`);

export const HERO_QUERY = defineQuery(`
  coalesce(
    *[_id == "siteSettings"][0].heroPiece->,
    *[_type == "portfolioItem" && defined(images[0].asset)]
      | order(coalesce(date, _createdAt) desc)[0]
  ){
    title,
    "slug": slug.current,
    "image": coalesce(images[asset->metadata.hasAlpha == true][0], images[0]){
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

export const INQUIRE_PIECE_QUERY = defineQuery(`
  coalesce(
    *[_id == "siteSettings"][0].inquirePiece->,
    *[
      _type == "portfolioItem"
      && defined(images[0].asset)
      && _id != *[_id == "siteSettings"][0].heroPiece._ref
    ] | order(coalesce(date, _createdAt) desc)[0]
  ){
    title,
    "image": coalesce(
      images[asset->metadata.hasAlpha == true && asset->metadata.isOpaque != true][0],
      images[0]
    ){
      alt,
      asset,
      crop,
      hotspot,
      "isCutout": asset->metadata.hasAlpha == true && asset->metadata.isOpaque != true
    }
  }
`);

export const PIECE_QUERY = defineQuery(`
  *[_type == "portfolioItem" && slug.current == $slug][0]{
    title,
    description,
    placement,
    "styles": style[]->name,
    "images": images[defined(asset)]{
      _key,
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

export const PIECE_SLUGS_QUERY = defineQuery(`
  *[_type == "portfolioItem" && defined(slug.current)]{ "slug": slug.current }
`);

export const STYLE_NAMES_QUERY = defineQuery(`
  *[_type == "tattooStyle" && defined(name)] | order(name asc).name
`);
