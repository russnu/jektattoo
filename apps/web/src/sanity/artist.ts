import { assets } from "@/lib/assets";
import { urlFor } from "./image";
import { sanityFetch } from "./live";
import { ARTIST_QUERY } from "./queries";

export async function getArtist() {
  const { data } = await sanityFetch({ query: ARTIST_QUERY });
  const portrait = data?.portrait;

  return {
    name: data?.name || "The artist",
    bio: data?.bio ?? [],
    portrait: portrait?.asset
      ? {
          src: urlFor(portrait).width(1600).fit("max").url(),
          alt: portrait.alt || data?.name || "Portrait of the artist",
          width: portrait.width ?? assets.artist.width,
          height: portrait.height ?? assets.artist.height,
        }
      : assets.artist,
    /** Opaque photos need a frame; transparent cutouts stand on the halo. */
    isPhoto: Boolean(portrait?.asset) && !portrait?.hasAlpha,
  };
}
