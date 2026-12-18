import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import CollectionGrid from "@/components/ui/CollectionGrid";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import WorkGrid from "@/components/ui/WorkGrid";
import { leadClass, titleClass } from "@/lib/typography";
import { getPortfolio } from "@/sanity/portfolio";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Completed custom tattoos by Kuro Tattoo, across styles and placements.",
};

/** The newest pieces hang on the salon wall; placeholders fill it until there are this many. */
const SALON_PLATES = 10;

/*
 * The newest ten pieces hang as the salon wall; every older piece follows
 * in the even collection grid, so nothing is ever left out. Style and
 * placement filters, piece pages (/gallery/[slug]) and the photo carousel
 * arrive with the Sanity integration (user decision 2026-12-17).
 */
export default async function Gallery() {
  const work = await getPortfolio();
  const collection = work.slice(SALON_PLATES);

  return (
    <>
      <PageHeading
        title="Gallery"
        description="Completed pieces across styles and placements, newest first."
      />
      <Container>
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
