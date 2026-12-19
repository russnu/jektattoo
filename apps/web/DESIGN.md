---
name: Kuro Tattoo
description: Custom tattoos, thoughtfully designed for you and your body.
colors:
  deep: "#060a1f"
  midnight: "#0a1030"
  indigo: "#1d2a6e"
  ultramarine: "#3552b0"
  cyan: "#8fc4cc"
  mist: "#b4c0d8"
  ink: "#f4f0e2"
  moon: "#f3e3a1"
  star: "#ffd970"
  ember: "#e08c4f"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(4.25rem, 13vw, 11rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(3.25rem, 9vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  subtitle:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  lead:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.01em"
  nav:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0em"
  caption:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0.01em"
rounded:
  focus: "2px"
  arch: "999px"
  full: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "40px"
  header: "72px"
  section: "80px"
  section-lg: "144px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.moon}"
    textColor: "{colors.midnight}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.star}"
    textColor: "{colors.midnight}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  button-secondary-hover:
    textColor: "{colors.moon}"
  button-text:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  button-text-hover:
    textColor: "{colors.moon}"
  nav-link:
    textColor: "{colors.mist}"
    typography: "{typography.nav}"
  nav-link-active:
    textColor: "{colors.ink}"
  placeholder-tag:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.mist}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
---

# Design System: Kuro Tattoo

## Overview

**Creative North Star: "Nocturne"**

The site is a night-sky editorial: the artist's work hung in a swirling nocturne, cutouts floating in front of moons and wind-curves like plates in a celestial atlas. A midnight ground runs under everything; indigo fields rise up to own whole sections and are entered through a painted, curved horizon rather than a ruled line. Light is scarce and meaningful: moon yellow marks the one action and the stars, and a single warm ember glow appears only at the close of the home page.

The sky is drawn, not photographed. Spirals, wind ribbons and haloed four-point stars are broken brush strokes (short dashes with round caps) that draw in once and then drift slowly, so they read as paint rather than vector lines. They sit behind the content, hidden from assistive technology, and always yield to the work: the Starry Night is recognisable in palette and gesture, never reproduced.

The site refuses the black-box tattoo template and the uniform square grid. Work hangs as an asymmetric salon of painted pebbles with dotted edges; cutouts break out of their frames and their sections; and there are no cards.

**Key Characteristics:**

- Midnight ground, indigo fields that own whole sections, curved painted horizons between them.
- Gloock serif headings in sentence case at one weight; Jost for everything read.
- Transparent PNG cutouts standing in front of moon halos, allowed to overflow their containers.
- Recurring motifs: spiral brushwork, wind ribbons, four-point stars, moon halos and phases.
- Pill buttons, hairline borders, a fine grain over the whole page, no cards.
- Slow, ambient motion that stops completely under reduced motion.

## Colors

A nocturne palette: cool blue depths carry almost all of the surface, muted cyan draws the lines, and warm light is rationed.

### Primary

- **Moon** (#f3e3a1): the primary action fill (Inquire), the active-page star in navigation, the focus ring, selection highlight, moon halos and the star glyph inside placeholder captions.
- **Star** (#ffd970): the hotter yellow for twinkling stars, the hover state of the primary button and its glow, and the final step's star.

### Secondary

- **Muted Cyan** (#8fc4cc): strokes and secondary text. The dashed crest on every curved edge, halo rings, step paths, form labels, footer column headings, placeholder hatching and "to come" captions.
- **Ultramarine** (#3552b0): the brighter blue inside fields: radial glows in the opening sky and indigo fields, the thickest brush strand, the top stop of cutout placeholder silhouettes.

### Tertiary

- **Ember** (#e08c4f): one warm horizon glow behind the home page's closing call to inquire. Nowhere else.

### Neutral

- **Deep** (#060a1f): the darkest ground; footer, mobile menu and the mobile inquire bar.
- **Midnight** (#0a1030): the page ground, browser theme colour, and the text colour on moon-filled buttons.
- **Indigo** (#1d2a6e): section fields (`field-indigo`) and the body of placeholder plates.
- **Mist** (#b4c0d8): secondary reading text: leads, captions, inactive navigation, meta lines.
- **Ink** (#f4f0e2): primary text and headings, a warm off-white rather than pure white; also hairlines at low opacity (8 to 35 percent).

### Named Rules

**The One Moon Rule.** Moon yellow is light, not paint: it fills only the primary action and small marks (stars, the active marker, focus, halos). It never fills a region or a secondary button.

**The One Ember Rule.** Ember appears exactly once, as the horizon glow at the close of the home page. If a second surface wants warmth, it uses moon or star.

**The Field Rule.** Colour changes happen at section scale: an indigo or deep field owns the whole width and is entered through a curved edge. Colour is never boxed into a card.

## Typography

**Display Font:** Gloock (Georgia, serif fallback), loaded through `next/font` as `--font-gloock`. A high-contrast, single-weight serif that gives headings an engraved, atlas-plate voice.
**Body Font:** Jost (ui-sans-serif, system-ui fallback), loaded as `--font-jost`. A geometric sans built on circles, like the moons and halos. Quiet and clear on the dark ground, so the headings carry the character.

Class strings for the shared roles live in `src/lib/typography.ts` (`pageTitleClass`, `titleClass`, `subtitleClass`, `leadClass`, `captionClass`).

### Hierarchy

- **Display** (Gloock 400, clamp 4.25rem to 11rem, line-height 0.86, -0.035em): the home opening only, set as two staggered lines with the featured cutout standing between them.
- **Headline** (Gloock 400, clamp 3.25rem to 6.5rem, 0.95, -0.02em): the single h1 of each inner page, and the home page's closing line.
- **Title** (Gloock 400, 2.5rem on phones to 3.75rem from lg, 1.02, -0.015em): section h2s.
- **Subtitle** (Gloock 400, 1.75rem, 1.1): h3-level names such as booking steps, services and aftercare stages; also mobile menu links at 2.75rem.
- **Lead** (Jost 400, 1.125rem, 1.6, mist, max about 38rem): the paragraph under a title.
- **Body** (Jost 400, 1.0625rem, 1.5): reading text, held to about 34 to 38rem.
- **Label** (Jost 500, 0.9375rem, 0.01em): buttons.
- **Nav** (Jost 700, 0.9375rem, normal tracking): the header section links. The header Inquire pill also goes to 700, keeping the label tracking.
- **Caption** (Jost 400, 0.8125rem, 0.01em, mist or cyan): plate captions, form labels, footer column headings, "to come" notes (0.75rem with 0.02em inside placeholders).

### Named Rules

**The Single Weight Rule.** Gloock has one weight (400). Hierarchy comes from size, tracking and position, never from bold, italics or uppercase.

**The Sentence Case Rule.** Every heading, button and label is in sentence case. No uppercase, tracked-out labels anywhere.

## Layout

- **Container:** max width 1280px, centred, with 16px, 24px and 40px gutters at base, sm (640px) and lg (1024px).
- **Grid:** compositions use a 12-column grid from lg (1024px) with 40px column gaps, and stack on phones. Headings and copy take 5 to 9 columns; cutout compositions take the rest and are offset with negative margins so they break into the section above.
- **Breakpoints:** sm 640px, md 768px (desktop navigation appears; the mobile inquire bar and menu disappear), lg 1024px (12-column compositions, salon offsets).
- **Vertical rhythm:** sections pad 80px on phones and 144px from lg; section headings sit 48px (80px from lg) above their content. Fields that follow the work start 96px to 192px below it so the curved edge has room.
- **Fixed chrome:** a sticky 72px header (`--header-h`) and, below 768px, a pinned 72px inquire bar (`--bar-h`) with a spacer so it never covers the page end. The home opening fills the viewport minus both.
- **Salon wall:** the portfolio (`WorkGrid`) hangs in ten placements that alternate rows of three and two plates, with vertical offsets from -112px to +128px and spans of 3 to 5 columns; the second half mirrors the first. On phones it is two columns with every other plate dropped 56px.

## Elevation & Depth

The system is lit rather than lifted. Depth comes from radial ultramarine glows inside fields, moon halos behind cutouts, layered brushwork at different opacities, and a fixed fractal-noise grain (opacity 0.4) laid once over the whole page so every field and edge shares it. Surfaces themselves are flat.

**Shadow Vocabulary**

- **Cutout drop** (`drop-shadow(0 32px 40px rgb(3 6 24 / 0.6))`): under real cutout PNGs, so they stand off the halo. The placeholder silhouette uses `drop-shadow(0 30px 36px rgb(3 6 24 / 0.55))`.
- **Star glow** (`0 10px 30px -10px` star at 70 percent): the primary button on hover only.

### Named Rules

**The Light-Not-Lift Rule.** Nothing rectangular casts a shadow. The only shadows belong to cutouts (to stand them in the sky) and the primary button's hover glow (to make it shine); everything else gets depth from light and layering.

## Shapes

- **Pills** (fully rounded) for every button and the placeholder tag.
- **Pebble frames** for work: three irregular painted outlines (`PIECES`), used in rotation and stretched to fill their slot, each edged with a dotted cyan line (`2 7`, 80 percent opacity). The arch (top corners fully rounded, flat base) is kept for a photo of the artist.
- **Atlas plate** (`AtlasPlate`) for the inquiry form only: a rectangle with a scoop cut from each corner and a star in each scoop, edged with a fine cyan line (40 percent) and a broken one inside it. It is for holding a form, not a general card.
- **Curved edges:** sections meet along a flowing wave (`CurveEdge`, 48px to 120px tall), mirrored between sections for variety, with a dashed cyan stroke riding the crest.
- **Broken strokes:** decorative lines are dashed with round caps (patterns such as `18 10 5 10`), never solid vector lines. Dashed hairlines also draw sequences (the step path, the inquiry timeline) and drop zones.
- **The four-point star** is the system's one glyph: in the primary button, beside placeholder captions, as the active navigation marker and list bullet, and as the wordmark's companion to a crescent moon.
- Hairline borders are ink at 8 to 35 percent or cyan at 20 to 45 percent; the focus ring is the only near-square corner (2px).

### Named Rules

**The Pebble Rule.** Work in a grid sits in a pebble with a dotted edge, a piece's own page shows its photos whole and unframed, a photo of the artist sits in an arch, and a cutout on a halo has no frame at all. No rounded-corner cards.

## Components

### Buttons

Moonlit pills; one shines, the others recede.

- **Primary** (moon fill, midnight text, 48px tall, 28px side padding, label type, a four-point star before the text that turns 90 degrees on hover): reserved for "Inquire", "Start an inquiry", "Message on Instagram" and the form's "Send inquiry". Hover warms to star with a soft star glow; active dims to 85 percent moon.
- **Secondary** (transparent, 1px ink border at 35 percent, ink text): secondary routes such as "See the work". Hover turns border and text moon; active adds a faint ink wash.
- **Text** (ink, 1px cyan underline at 70 percent offset 0.3em, trailing arrow that slides 4px on hover): "View all" style routes inside sections. Hover turns text and underline moon.
- **Focus:** every control shows a 2px moon outline offset 4px.

### Navigation

- **Header:** sticky, midnight at 72 percent with a backdrop blur on its own layer, an 8 percent ink hairline below. Wordmark (Gloock 1.625rem with crescent and star) left, four section links centre, the primary Inquire pill right.
- **Links:** mist, nav type (Jost 700); hover and current page turn ink, and the current page gets a small moon star beneath it.
- **Mobile menu** (below 768px): a "Menu"/"Close" toggle with two hairlines; opens a full-screen deep field with its own spiral, section links in Gloock at 2.75rem (current one moon with a star), a full-width "Start an inquiry" pill, and contact details. Focus is trapped, Escape closes, page scroll locks.
- **Mobile inquire bar:** a pinned deep bar with a full-width primary pill; hidden on /inquire and while the page's own opening actions (`[data-hero-actions]`) are on screen.
- **Footer:** a deep field entered through a mirrored curved edge, faint spiral behind; wordmark and tagline, a "Sections" list ending in a moon "Inquire" link, and contact. Column headings are cyan captions.

### Cutout (signature)

A transparent PNG or WebP of a piece or the artist, shown with `object-contain` anchored to its base and the cutout drop shadow. While `src` is empty it renders a designed placeholder: a painted silhouette (three tattoo shapes, or a three-quarter bust for the artist) filled ultramarine to midnight, cross-hatched with dashed cyan and ultramarine strokes, outlined in a dotted cyan line, with a moon-and-star mark on pieces and a pill tag naming the asset. The slot takes the asset's intrinsic aspect ratio.

### CutoutStage (signature)

The reusable composition: a cutout standing in front of a `MoonHalo` (a soft radial disc with three slowly turning broken rings, in `moon` or the quieter `cyan` tone), with a gentle 11s float that can be switched off for cutouts that must sit on a line. The halo's position is set per use; call sites pull the stage out of its section with negative margins (the artist steps up out of the indigo field; the home piece stands between the two words of the heading and drops below the horizon).

### Plate and WorkGrid (signature)

One piece of work as a plate in the atlas, in one of the three pebbles. Photos fill the frame (`object-cover`) with a faint indigo tint gathered at the edges, never over the middle of the piece; `cutout` items float on an indigo field with an ultramarine glow and break out of its top edge by 10 percent. Each plate carries a caption: title in Gloock 1.25rem with style and placement in a mist caption, or "Title and style to come" in cyan. `WorkGrid` hangs plates in the salon placements described under Layout, adds a twinkling star beside every fourth plate, and lets each plate rise 56px into place as it scrolls in where scroll-driven animation is supported.

### Gallery filters

`GalleryFilters` sits above the work: a row of outlined style pills (44px tall, ink border at 35 percent) over a quieter row of mist placement links. Each row takes one choice. The active option turns moon with a small star, as an outline and never a fill. Styles with the most pieces come first, and only options with pieces are offered; choosing a style resets the placement. Both rows scroll sideways on phones and wrap from lg. The choice lives in the URL (`/gallery?style=realism&placement=leg`), so a view can be shared. A filtered view replaces the salon with one `CollectionGrid` under a title naming the choice, with the style's description from Sanity when there is one.

### PhotoCarousel

A piece with several photos shows them on one swipeable track, whole and never cropped, with square thumbnails below (64px, 80px from lg). The current thumbnail has a moon border; the others sit at 60 percent opacity. The first photo sets the frame, and from lg its height is limited so the thumbnails stay on screen. A single photo has no controls.

### Related pieces

The row under a piece shows up to four others under a title that is true of all of them: "More in Fine Line" for a shared style, else "More on the leg" for a shared placement, else "More from the gallery". A short row stays short; it is never filled with unrelated pieces.

### Placeholders

Every empty slot is visibly marked as to come, and still looks finished.

- **Placeholder** (image): indigo-to-midnight field with an ultramarine glow, one dashed cyan spiral, and a moon star with a caption naming the image.
- **TextPlaceholder:** a cyan caption with a moon star naming the copy to come, above rounded ghost lines (cyan at 14 percent) that hold the measure.
- **PriceList:** a menu row with dotted cyan leaders ("Services ... from —") and a note that services, durations and starting prices are to come. No prices are invented.

### Instagram invite (signature)

`InstagramInvite` is the first choice on `/inquire`: a full-width indigo field entered through a `CurveEdge`, with a moon `MoonHalo` rising over the horizon and Instagram's logo in front of it. Beside it are a title ("Send me a message"), a lead saying what to send, the primary "Message on Instagram" pill and the handle in mist.

- **Logo:** one colour, midnight on the moon. Never Instagram's gradient, and never redrawn.
- **Layout:** text left and moon right from lg (halo up to 416px); on phones a 176px moon sits above centred text and a full-width pill.
- **Voice:** it speaks as "me", because it opens a personal message. The rest of the site says "the artist".
- **Below it:** a mirrored midnight `CurveEdge`, then `OrDivider`, "Or send an inquiry through the form" in mist Gloock (1.25rem) between two broken cyan strokes, then the form. The line wraps to two on phones so the strokes stay visible. Without an Instagram link in Sanity, the section, curve and divider are all left out.

### Inquiry form

The second choice on `/inquire`, below the Instagram invite.

An `AtlasPlate` filled indigo to midnight with an ultramarine glow at the top, holding underlined fields with cyan caption labels.

- **Photo drop zone:** a small mist instruction above a deep, dashed box with the upload mark, "Drag photos here" and an underlined "browse your files". The whole box is the control. Touch screens read "Choose photos" instead.
- **Dragging over it:** edge and text turn moon, and the text reads "Drop to add".
- **With photos:** the box shrinks to one line saying how many more fit; when full it loses its dashed edge and says so.

### Sequences

- **Steps:** the four booking steps as a path of stars on dashed cyan rings, joined by a painted cyan wave across the row on desktop and a dashed line down the side on phones. Cyan Gloock numerals (01 to 04) because it is a real sequence.
- **MoonPhase:** crescent, half and full moons for sequences over time (aftercare stages) and the 404 page.

### Sky (decorative)

`SkyCanvas` is a full-bleed, `aria-hidden` SVG behind a positioned section. Inside it, `Spiral` (up to four parallel strands in cyan, ultramarine, moon and mist), `Ribbon` (horizontal wind strands) and `HaloStar` (a twinkling star with broken moon and cyan rings). Inner pages open with `PageHeading`: one spiral and one ribbon masked out toward the bottom, the h1 and lead rising in, and an optional cutout composition beside them.

### Populating images

Image slots live in `src/lib/assets.ts` until they come from Sanity. Drop files in `apps/web/public/images/` and set `src` (for example `/images/artist.png`), with the file's real `width` and `height` and descriptive `alt`. Cutouts should be transparent PNG or WebP, trimmed close with no padding, at least 1600px on the long side, with a flat base (shoulders, the bottom of a piece). Slots: `heroPiece` (home opening), `artist` (head to waist or shoulders), `inquire` (a portfolio piece beside the form, chosen in Site Settings: a photo in a pebble or a cutout on the halo, both in a 4:5 slot), and `work` (newest first, each `kind: "cutout"` or `"photo"`, with optional title, style and placement). Empty slots keep rendering their designed placeholders.

### Motion

- **Rise:** the one authored entrance; opening lines rise out of a 10px blur over 1100ms, staggered 120ms.
- **Brush:** strokes draw in over 2400ms, then drift along their dash pattern over 55 to 90 seconds.
- **Ambient:** stars twinkle (6 to 9s, offset so they never pulse together), stages float 10px over 11s, halo rings turn once every 160s.
- **Reveal:** plates rise 56px as they enter the viewport, scroll-driven, only where supported.
- **Plate hover and press:** on linked plates, the image grows to 1.04 inside its fixed frame over 700ms and the dotted edge warms from cyan to moon over 300ms, on hover or keyboard focus. Pressing eases the frame to 0.98. The caption never scales.
- **Reduced motion:** all animation and transition collapses to an instant end state.

## Do's and Don'ts

### Do:

- **Do** reserve the moon (#f3e3a1) pill for "Inquire", "Start an inquiry", "Message on Instagram" and "Send inquiry"; every page ends in a path to it.
- **Do** let indigo (#1d2a6e) and deep (#060a1f) fields own whole sections, entered through a `CurveEdge` with its dashed cyan crest.
- **Do** compose cutouts in a `CutoutStage` in front of a moon halo and let them overflow their section with negative margins.
- **Do** hang work in pebble plates with dotted edges, using the `WorkGrid` salon placements for the newest pieces and the even `CollectionGrid` for the rest.
- **Do** mark every empty slot with a moon star and a caption that says what is to come, keeping its designed placeholder.
- **Do** draw decoration as broken, round-capped strokes inside an `aria-hidden` `SkyCanvas`, behind the content.
- **Do** set headings in Gloock 400, sentence case, and reading text in Jost in ink (#f4f0e2) or mist (#b4c0d8).
- **Do** keep motion slow and ambient, and make sure it stops under `prefers-reduced-motion`.

### Don't:

- **Don't** write "Book now" or any call to action that implies an inquiry confirms a booking.
- **Don't** invent prices, durations, testimonials, quotes, credentials or artist history to fill a layout; use a placeholder that says it is to come.
- **Don't** link to pages that don't exist; the routes are Home, Gallery (/gallery), Booking, Artist, Aftercare and Inquire.
- **Don't** put content in rounded cards or boxed tiles; use fields, plates and hairlines.
- **Don't** use ember (#e08c4f) anywhere but the home close's horizon glow, or moon yellow as a large fill.
- **Don't** add shadows to rectangular UI; shadows belong only to cutouts and the primary hover glow.
- **Don't** use uppercase, tracked-out labels or small kicker lines above headings, or bold Gloock.
- **Don't** let brushwork, halos or stars compete with the work: they sit behind it, at reduced opacity, and never cover a piece.
- **Don't** add icons from an icon set; the four-point star, crescent and arrow are the only glyphs, plus the hand-drawn upload mark in the photo drop zone and Instagram's own logo in the Instagram invite.
