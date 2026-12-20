/**
 * Image slots for the site, in one place until they come from Sanity.
 *
 * Drop files in `apps/web/public/images/` and set `src` (e.g.
 * "/images/artist.png"). Every slot renders a designed placeholder while
 * `src` is null, so the layout already looks finished without assets.
 *
 * Cutouts: transparent PNG or WebP, subject trimmed close to its edges,
 * at least 1600px on the long side. The compositions stand cutouts on a
 * moon halo and let them break out of their section, so leave no padding
 * and keep the subject's base (shoulders, the bottom of a piece) flat.
 */

export type CutoutAsset = {
  src: string | null;
  alt: string;
  /** Intrinsic pixel size of the file; sets the slot's aspect ratio. */
  width: number;
  height: number;
};

export type WorkStyle = { name: string; slug: string; description?: string };

export type WorkAsset = {
  src: string | null;
  alt: string;
  /** `cutout` floats on an indigo field; `photo` fills its frame. */
  kind: "cutout" | "photo";
  /** Intrinsic pixel size of a cutout file; defaults to 1000x1250. */
  width?: number;
  height?: number;
  title?: string;
  style?: string;
  /** The same styles as data, for filters and related pieces. */
  styles?: WorkStyle[];
  placement?: string;
  /** CSS object-position that keeps the hotspot in view. */
  position?: string;
  /** The piece's own page. */
  href?: string;
};

export const assets = {
  /** Home opening: one featured piece as a cutout, standing on the moon. */
  heroPiece: {
    src: null,
    alt: "Featured tattoo",
    width: 1200,
    height: 1500,
  } satisfies CutoutAsset,

  /** The artist, cut out from head to waist or shoulders. */
  artist: {
    src: null,
    alt: "Portrait of the artist",
    width: 1200,
    height: 1500,
  } satisfies CutoutAsset,

  /** Beside the inquiry form, until a portfolio piece is available. Sets the 4:5 slot. */
  inquire: {
    src: null,
    alt: "",
    width: 1000,
    height: 1250,
  } satisfies CutoutAsset,
};

/** The portfolio padded with placeholders to `count` slots. */
export function workSlots(work: WorkAsset[], count: number): WorkAsset[] {
  return Array.from(
    { length: count },
    (_, i) =>
      work[i] ?? {
        src: null,
        alt: "Tattoo",
        kind: i % 3 === 1 ? "cutout" : "photo",
      },
  );
}
