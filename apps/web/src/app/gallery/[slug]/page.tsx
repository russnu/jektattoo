import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import CollectionGrid from "@/components/ui/CollectionGrid";
import Container from "@/components/ui/Container";
import { leadClass, pageTitleClass, titleClass } from "@/lib/typography";
import {
  getPiece,
  getPieceSlugs,
  getPortfolio,
  getRelated,
} from "@/sanity/portfolio";
import PhotoCarousel from "@/components/image/PhotoCarousel";
import { getSite } from "@/sanity/site";

/** Builds every published piece ahead of time; new ones are built on their first visit. */
export function generateStaticParams() {
  return getPieceSlugs();
}

export async function generateMetadata({
  params,
}: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [piece, site] = await Promise.all([getPiece(slug), getSite()]);
  if (!piece) return {};

  return {
    title: piece.title,
    description:
      piece.description ||
      `${piece.title}, a custom tattoo by ${site.name} in ${site.location.area}.`,
    alternates: { canonical: `/gallery/${slug}` },
    openGraph: {
      siteName: site.name,
      type: "article",
      locale: "en_PH",
      images: piece.shareImage,
    },
  };
}

export default async function Piece({ params }: PageProps<"/gallery/[slug]">) {
  const { slug } = await params;
  const [piece, work] = await Promise.all([getPiece(slug), getPortfolio()]);
  if (!piece) notFound();

  const related = getRelated(work, slug);

  const details = [
    { label: "Style", value: piece.style },
    { label: "Placement", value: piece.placement },
  ].filter((detail) => detail.value);

  return (
    <Container className="pt-10 lg:pt-16">
      <Link href="/gallery" className="text-link text-[0.9375rem]">
        Back to the gallery
      </Link>

      <article className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          {piece.photos.length > 1 ? (
            <PhotoCarousel photos={piece.photos} label={piece.title} />
          ) : (
            piece.photos.map((photo) => (
              <Image
                key={photo.key}
                src={photo.src ?? ""}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="fade-in h-auto w-full"
              />
            ))
          )}
        </div>

        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:col-span-4 lg:col-start-9 lg:self-start">
          <h1 className={`rise ${pageTitleClass} lg:text-[4rem]`}>
            {piece.title}
          </h1>
          <p className={`mt-6 whitespace-pre-line ${leadClass}`}>
            {piece.description}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/15 pt-5">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-[0.8125rem] tracking-[0.02em] text-cyan">
                  {detail.label}
                </dt>
                <dd className="mt-1">{detail.value}</dd>
              </div>
            ))}
          </dl>
          <Button
            text="Start an inquiry"
            href="/inquire"
            variant="primary"
            className="mt-10 max-md:hidden"
          />
        </div>
      </article>

      {related.items.length > 0 && (
        <section
          aria-labelledby="more-heading"
          className="mt-28 border-t border-ink/10 pt-14 lg:mt-40 lg:pt-20"
        >
          <h2 id="more-heading" className={titleClass}>
            {related.title}
          </h2>
          <CollectionGrid items={related.items} className="mt-12 lg:mt-16" />
        </section>
      )}
    </Container>
  );
}
