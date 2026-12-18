---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/layout.tsx"]
---

# Surface brief: Kuro Tattoo public site (all routes)

Scope: whole apps/web public site redesigned to a new world ("Nocturne", replacing "The Black Book" at the user's request 2026-12-17). Mode: Persuade (home, booking, inquire), Experience (gallery, artist). Audience and product truth: see PRODUCT.md. Proof on hand: none in repo yet; content regions stay as shaped placeholder slots until Sanity is wired; image slots are built for transparent PNG cutouts supplied later through `src/lib/assets.ts`. Deferred with the Sanity task: gallery filters, /gallery/[slug], carousel, Tally embed. Constraints: no new packages, no invented prices/testimonials/bio, all CTAs say Inquire.

## Direction contract

THESIS: A night-sky editorial: the artist's work hung in a swirling nocturne, cutouts floating in front of moons and wind-curves like plates in a celestial atlas. Refuses the black-box tattoo template and the uniform square grid.

OWN-WORLD: Midnight #0a1030 ground with indigo #1d2a6e and ultramarine fields owning whole sections, muted cyan for secondary text and strokes, soft moon-yellow #f3e3a1 for the primary action and stars, one warm ember glow at the close. Gloock serif for headings in sentence case, Schibsted Grotesk for reading. Recurring "turn" spiral strokes, four-point stars, moon halos behind cutouts, curved section edges, fine grain. Pill buttons, no cards.

STORY: Visitor from Instagram lands in a night sky, sees a piece floating in front of a moon beside the name, drifts down through a constellation of work, meets the artist standing out of an indigo field, follows booking as a path of four stars, and starts an inquiry at the dawn-lit close or from the pinned bar.

FIRST VIEWPORT: Home: "Custom tattoos" in Gloock at clamp(4.25rem,13vw,11rem), a deliberate exception to the 6rem display cap because the words are the cover; the featured cutout stands on a moon halo layered between the two lines (in front of "Custom", behind "tattoos"), ringed by painted spiral strokes and bleeding past the hero curve into the work section. Tagline, Inquire (moon pill) + See the work (outline pill) bottom-left. Phones: the cutout sits beside and overlapping the heading at ~64vw, copy and CTAs below it; the pinned inquire bar appears once the hero CTAs scroll away.

FORM: Pinned by the user, seed: none (pinned). World: "deep midnight blues, indigo, muted cyan, soft yellows, and subtle warm accents" with "expressive serif typography for headings ... paired with a clean, understated sans-serif for body text". First surface: "Allow images to overlap sections, extend beyond containers, or interact with decorative elements" / "Create dedicated image compositions and placeholders for transparent PNG cutouts". Signature: swirl strokes draw in once and drift; cutouts rise and float gently.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
