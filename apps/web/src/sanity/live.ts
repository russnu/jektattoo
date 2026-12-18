import { defineLive } from "next-sanity/live";
import { client } from "./client";

export const { sanityFetch, SanityLive } = defineLive({
  client,
  // No tokens yet: we only read published content from a public dataset.
  // A read token comes later, only if you add Visual Editing (step 9).
  serverToken: false,
  browserToken: false,
});
