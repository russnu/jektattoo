import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import CollectionGrid from "@/components/ui/CollectionGrid";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import WorkGrid from "@/components/ui/WorkGrid";
import { leadClass, titleClass } from "@/lib/typography";
import { getPortfolio } from "@/sanity/portfolio";
import GalleryFilters from "@/components/ui/GalleryFilters";

export const metadata: Metadata = {
  title: "Custom Tattoo Gallery",
  description:
    "Browse completed custom tattoos by Kuro Tattoo in Pasig City, across styles and placements.",
  alternates: { canonical: "/gallery" },
};
/** The newest pieces hang on the salon wall; placeholders fill it until there are this many. */
const SALON_PLATES = 10;

/*
 * Unfiltered, the newest ten pieces hang as the salon wall and every older
 * piece follows in the even collection grid. A style or placement in the URL
 * swaps both for one grid of matches.
 */
export default async function Gallery({ searchParams }: PageProps<"/gallery">) {
  const [params, work] = await Promise.all([searchParams, getPortfolio()]);
  // A repeated parameter arrives as an array; ignore it.
  const style = typeof params.style === "string" ? params.style : undefined;
  const placement =
    typeof params.placement === "string" ? params.placement : undefined;

  const collection = work.slice(SALON_PLATES);
  const results = work.filter(
    (item) =>
      (!style || item.styles?.some(({ slug }) => slug === style)) &&
      (!placement || item.placement?.toLowerCase() === placement),
  );
  const activeStyle = results[0]?.styles?.find(({ slug }) => slug === style);
  const resultsTitle = [activeStyle?.name, placement && results[0]?.placement]
    .filter(Boolean)
    .join(" · ");
  const intro =
    results.length > 0
      ? activeStyle?.description
      : "No pieces match this style and placement.";

  return (
    <>
      <PageHeading
        title="Gallery"
        description="Completed pieces across styles and placements, newest first."
      />
      <Container>
        <GalleryFilters work={work} style={style} placement={placement} />

        {style || placement ? (
          <section aria-labelledby="results-heading" className="mt-14 lg:mt-20">
            <h2 id="results-heading" className={titleClass}>
              {resultsTitle || "Nothing here yet"}
            </h2>
            {intro && <p className={`mt-5 max-w-152 ${leadClass}`}>{intro}</p>}
            <CollectionGrid items={results} className="mt-12 lg:mt-16" />
          </section>
        ) : (
          <div className="mt-14 lg:mt-20">
            <WorkGrid work={work} count={SALON_PLATES} />

            {collection.length > 0 && (
              <section
                aria-labelledby="collection-heading"
                className="mt-28 border-t border-ink/10 pt-14 lg:mt-40 lg:pt-20"
              >
                <h2 id="collection-heading" className={titleClass}>
                  The collection
                </h2>
                <p className={`mt-5 max-w-152 ${leadClass}`}>
                  Earlier pieces, newest first.
                </p>
                <CollectionGrid
                  items={collection}
                  startIndex={SALON_PLATES}
                  className="mt-12 lg:mt-16"
                />
              </section>
            )}
          </div>
        )}

        <div className="mt-24 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-36">
          <p className="font-display text-[2rem] leading-tight">
            Want something like this, made for you?
          </p>
          <Button text="Start an inquiry" href="/inquire" variant="primary" />
        </div>
      </Container>
    </>
  );
}
