import {
  HaloStar,
  Ribbon,
  SkyCanvas,
  Spiral,
} from "@/components/sky/Brushwork";
import CurveEdge from "@/components/sky/CurveEdge";
import { MoonHalo } from "@/components/sky/Moon";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PriceList from "@/components/ui/PriceList";
import Section from "@/components/ui/Section";
import Star from "@/components/ui/Star";
import Steps from "@/components/ui/Steps";
import WorkGrid from "@/components/ui/WorkGrid";
import { leadClass, subtitleClass, titleClass } from "@/lib/typography";
import Link from "next/link";

import { getPortfolio, getHeroPiece } from "@/sanity/portfolio";
import { getSite } from "@/sanity/site";
import { getArtist } from "@/sanity/artist";

import StagedImage from "@/components/image/StagedImage";
import RichText from "@/components/ui/RichText";

import OpeningHeading from "@/components/ui/OpeningHeading";

import Testimonials from "@/components/ui/Testimonials";

import type { Metadata } from "next";
import StudioJsonLd from "@/components/seo/StudioJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/*
 * Home: five movements. Content slots are placeholders until Sanity is
 * connected. Testimonials join between "How booking works" and the close
 * only once real client words exist.
 */
export default async function Home() {
  const [work, site, artist, hero] = await Promise.all([
    getPortfolio(),
    getSite(),
    getArtist(),
    getHeroPiece(),
  ]);

  const heroImage = (
    <StagedImage
      asset={hero.asset}
      isPhoto={hero.isPhoto}
      kind="piece"
      haloClassName="left-[64%] -top-[22%] w-[104%] -translate-x-1/2"
      priority
      sizes="(min-width: 1024px) 38vw, 74vw"
    />
  );
  return (
    <>
      <StudioJsonLd site={site} />
      {/* 1. Opening: the name set across the sky, a piece standing on the moon. */}
      <section
        aria-labelledby="opening-heading"
        className="relative isolate z-10 flex overflow-x-clip min-h-[calc(100svh-var(--header-h)-var(--bar-h)-env(safe-area-inset-bottom))] flex-col md:min-h-[calc(100svh-var(--header-h))]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 overflow-hidden bg-[radial-gradient(70%_60%_at_72%_42%,color-mix(in_oklab,var(--ultramarine)_55%,transparent),transparent_70%),radial-gradient(60%_50%_at_10%_90%,color-mix(in_oklab,var(--indigo)_90%,transparent),transparent_70%)]"
        >
          <SkyCanvas>
            <Spiral
              cx={1010}
              cy={360}
              r0={40}
              r1={430}
              turns={2.6}
              start={0.4}
            />
            <Spiral
              cx={250}
              cy={150}
              r0={14}
              r1={120}
              turns={1.8}
              density={3}
              gap={9}
              start={2}
            />
            <g className="max-lg:hidden">
              <Ribbon y={868} amp={26} wavelength={1000} phase={0.6} />
            </g>
            <Ribbon
              y={110}
              amp={28}
              wavelength={760}
              phase={2.4}
              density={2}
              from={360}
              to={1480}
            />
            <HaloStar x={640} y={120} size={0.8} delay={0} />
            <HaloStar x={120} y={460} size={0.55} rings={1} delay={2.2} />
            <HaloStar x={1340} y={90} size={0.65} delay={3.4} />
            <g className="max-lg:hidden">
              <HaloStar x={820} y={600} size={0.45} rings={1} delay={1.3} />
            </g>
          </SkyCanvas>
        </div>

        {/* The horizon: the work section curves up into the opening sky. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10">
          <CurveEdge fill="var(--midnight)" />
        </div>

        {/* The featured cutout stands between the two words of the heading. */}
        <div className="absolute top-34 right-[-6%] z-2 w-[64vw] max-w-88 sm:right-[6%] md:top-24 lg:top-auto lg:right-[max(2rem,calc((100vw-80rem)/2+3rem))] lg:-bottom-28 lg:w-[min(38vw,33rem)] lg:max-w-none">
          {hero.href ? (
            <Link href={hero.href} className="block">
              {heroImage}
            </Link>
          ) : (
            heroImage
          )}
        </div>

        <Container className="flex flex-1 flex-col pt-8 pb-10 lg:pt-20 lg:pb-16">
          {/* <h1
            id="opening-heading"
            className="font-display text-[clamp(4.25rem,13vw,11rem)] leading-[0.86] tracking-[-0.035em]"
          >
            <span className="rise relative z-[1] block">Custom</span>{" "}
            <span
              className="rise relative z-[3] block pl-[14%] lg:pl-[19%]"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              tattoos
            </span>
          </h1> */}
          <OpeningHeading id="opening-heading" text={site.headline} />

          {/* Room for the cutout on phones; it sits beside the copy from lg. */}
          <div
            aria-hidden="true"
            className="h-[72vw] sm:h-96 md:h-88 lg:hidden"
          />

          <div className="relative z-3 mt-auto max-w-120 pt-8 lg:pt-16">
            <p
              className={`rise ${leadClass} text-ink`}
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {site.tagline}
            </p>
            <div
              data-hero-actions
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button text="Inquire" href="/inquire" variant="primary" />
              <Button
                text="See the gallery"
                href="/gallery"
                variant="secondary"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Recent work, hung as a salon. */}
      <Section
        id="work"
        title="Recent work"
        action={
          <Button text="Enter the gallery" href="/gallery" variant="text" />
        }
        className="pt-28 lg:pt-44"
      >
        <WorkGrid work={work} count={5} />
      </Section>

      {/* 3. The artist, stepping out of an indigo field. */}
      <section
        id="artist"
        aria-labelledby="artist-heading"
        className="field-indigo relative isolate mt-24 scroll-mt-24 pb-20 lg:mt-48 lg:pb-32"
      >
        <CurveEdge fill="var(--indigo)" flip />
        <SkyCanvas className="-z-10 opacity-60">
          <Ribbon y={760} amp={40} wavelength={1200} phase={2} density={3} />
          <HaloStar x={1320} y={120} size={0.7} delay={1.6} />
        </SkyCanvas>
        <Container className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="-mt-28 lg:col-span-6 lg:-mt-56">
            <StagedImage
              kind="artist"
              asset={artist.portrait}
              isPhoto={artist.isPhoto}
              tone="cyan"
              haloClassName="left-[46%] top-[-4%] w-[92%] -translate-x-1/2"
              className="mx-auto max-w-120"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pb-10">
            <h2 id="artist-heading" className={titleClass}>
              {artist.name}
            </h2>
            <RichText
              value={artist.bio.slice(0, 1)}
              className="mt-8 max-w-136"
            />
            <p className="mt-8 inline-flex items-center gap-2.5 text-[0.9375rem] text-mist">
              <Star className="size-2.5 fill-moon" />
              {site.location.area}, {site.location.country}
            </p>
            <div className="mt-8">
              <Button
                text="More about the artist"
                href="/artist"
                variant="text"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 4. How booking works: a path of four stars. */}
      <Section
        id="booking"
        title="How booking works"
        description="Every request is read by the artist personally. An inquiry is not a booking: your date is confirmed only after the deposit."
        backdrop={<CurveEdge fill="var(--midnight)" />}
      >
        <Steps />
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className={subtitleClass}>Starting prices</h3>
            <p className="mt-3 max-w-xs leading-relaxed text-mist">
              Final quotes depend on size, placement and detail.
            </p>
            <div className="mt-6">
              <Button
                text="Prices, policies and FAQ"
                href="/booking"
                variant="text"
              />
            </div>
          </div>
          <PriceList className="lg:col-span-7 lg:col-start-6" />
        </div>
      </Section>

      <Testimonials />
      {/* 5. Close: a moon rising over a warm horizon. */}
      <section
        aria-labelledby="close-heading"
        className="relative isolate -mb-24 overflow-hidden pt-60 pb-52 text-center lg:-mb-32 lg:pt-80 lg:pb-72"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(70%_40%_at_50%_92%,color-mix(in_oklab,var(--ember)_85%,transparent),color-mix(in_oklab,var(--ember)_25%,transparent)_45%,transparent_72%),radial-gradient(60%_45%_at_50%_100%,color-mix(in_oklab,var(--ultramarine)_50%,transparent),transparent_75%)]"
        />
        <MoonHalo className="-top-10 left-1/2 -z-10 w-68 -translate-x-1/2 lg:-top-6 lg:w-[20rem]" />
        <SkyCanvas className="-z-10 opacity-70">
          <HaloStar x={260} y={220} size={0.6} delay={0.8} />
          <HaloStar x={1180} y={300} size={0.8} delay={2.6} />
          <HaloStar x={980} y={120} size={0.4} rings={1} delay={4} />
        </SkyCanvas>
        <Container className="flex flex-col items-center">
          <h2
            id="close-heading"
            className="font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.95] tracking-tight"
          >
            Have an idea?
          </h2>
          <p className={`mt-6 max-w-lg ${leadClass}`}>
            Share your concept, placement and references, and the artist will
            reply personally.
          </p>
          <Button
            text="Start an inquiry"
            href="/inquire"
            variant="primary"
            className="mt-10"
          />
          <p className="mt-8 text-[0.9375rem] text-mist">
            Rather write?{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}
