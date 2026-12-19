import Link from "next/link";
import Star from "@/components/ui/Star";
import type { WorkAsset, WorkStyle } from "@/lib/assets";

type GalleryFiltersProps = {
  work: WorkAsset[];
  /** Slug of the chosen style. */
  style?: string;
  /** The chosen placement, in lowercase. */
  placement?: string;
};

/** The gallery's address for a style and placement, e.g. /gallery?style=realism&placement=leg. */
function galleryHref(style?: string, placement?: string) {
  const params = new URLSearchParams();
  if (style) params.set("style", style);
  if (placement) params.set("placement", placement);
  return params.size ? `/gallery?${params}` : "/gallery";
}

/* One scrolling line on phones, wrapping from lg. The padding keeps focus rings from being clipped. */
const row =
  "-mx-4 flex overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0";

const link =
  "inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-[0.9375rem] transition-colors duration-200";

/** Style pills over a quieter line of placements. Only options with pieces are offered. */
export default function GalleryFilters({
  work,
  style,
  placement,
}: GalleryFiltersProps) {
  const styles = new Map<string, WorkStyle & { count: number }>();
  for (const option of work.flatMap((item) => item.styles ?? [])) {
    const count = (styles.get(option.slug)?.count ?? 0) + 1;
    styles.set(option.slug, { ...option, count });
  }
  const byCount = [...styles.values()].sort((a, b) => b.count - a.count);

  // Placements come from the chosen style's pieces, so every link leads to results.
  const inStyle = style
    ? work.filter((item) => item.styles?.some(({ slug }) => slug === style))
    : work;
  const placements = [
    ...new Set(inStyle.flatMap((item) => item.placement ?? [])),
  ].sort();

  const styleLinks = [{ name: "All styles", slug: undefined }, ...byCount];
  const placementLinks = ["All placements", ...placements];

  return (
    <nav aria-label="Filter the gallery">
      <ul aria-label="Style" className={`${row} gap-2.5`}>
        {styleLinks.map(({ name, slug }) => {
          const active = slug === style;
          return (
            <li key={name}>
              <Link
                href={galleryHref(slug)}
                scroll={false}
                aria-current={active || undefined}
                className={`${link} rounded-full border px-5 font-medium ${active ? "border-moon text-moon" : "border-ink/35 hover:border-moon hover:text-moon"}`}
              >
                {active && <Star className="size-2.5 fill-moon" />}
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
      <ul aria-label="Placement" className={`${row} mt-2 gap-6`}>
        {placementLinks.map((name, i) => {
          const value = i === 0 ? undefined : name.toLowerCase();
          const active = value === placement;
          return (
            <li key={name}>
              <Link
                href={galleryHref(style, value)}
                scroll={false}
                aria-current={active || undefined}
                className={`${link} ${active ? "text-moon" : "text-mist hover:text-ink"}`}
              >
                {active && <Star className="size-2.5 fill-moon" />}
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
