import type { Metadata } from "next";
import StagedImage from "@/components/image/StagedImage";
import RichText from "@/components/ui/RichText";
import { getArtist } from "@/sanity/artist";
import { getSite } from "@/sanity/site";
import {
  HaloStar,
  Ribbon,
  SkyCanvas,
  Spiral,
} from "@/components/sky/Brushwork";
import CurveEdge from "@/components/sky/CurveEdge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Star from "@/components/ui/Star";

import { leadClass, pageTitleClass, titleClass } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Tattoo Artist in Pasig City",
  description:
    "Meet the artist behind Kuro Tattoo, find the studio in Pasig City and get in touch.",
  alternates: { canonical: "/artist" },
};

export default async function Artist() {
  const [site, artist] = await Promise.all([getSite(), getArtist()]);
  return (
    <>
      {/* Portrait and biography share one sky; the cutout stands on the horizon. */}
      <section
        aria-labelledby="artist-title"
        className="relative isolate overflow-hidden"
      >
        <SkyCanvas className="-z-10 opacity-75">
          <Spiral cx={420} cy={330} r0={40} r1={360} turns={2.4} start={1.2} />
          <Ribbon
            y={140}
            amp={30}
            wavelength={900}
            phase={1}
            density={2}
            from={700}
          />
          <HaloStar x={1290} y={160} size={0.7} delay={1} />
          <HaloStar x={900} y={80} size={0.45} rings={1} delay={3} />
        </SkyCanvas>
        <Container className="grid items-end gap-10 pt-14 lg:grid-cols-12 lg:gap-10 lg:pt-20">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7 lg:pb-24">
            <h1 id="artist-title" className={`rise ${pageTitleClass}`}>
              {artist.name}
            </h1>
            {/* <TextPlaceholder
              label="Biography"
              lines={7}
              className="mt-10 max-w-[36rem]"
            /> */}
            <RichText value={artist.bio} className="mt-10 max-w-xl" />
            <p className="mt-10 inline-flex items-center gap-2.5 text-[0.9375rem] text-mist">
              <Star className="size-2.5 fill-moon" />
              {site.location.area} City, {site.location.country}
            </p>
          </div>
          <div className="lg:order-1 lg:col-span-6">
            {/* <CutoutStage
              asset={assets.artist}
              kind="artist"
              label="Artist cutout, transparent PNG"
              haloClassName="left-1/2 top-[-2%] w-[100%] -translate-x-1/2"
              float={false}
              priority
              className="mx-auto max-w-[34rem]"
              sizes="(min-width: 1024px) 45vw, 90vw"
            /> */}
            <StagedImage
              asset={artist.portrait}
              kind="artist"
              isPhoto={artist.isPhoto}
              haloClassName="left-1/2 top-[-2%] w-[100%] -translate-x-1/2"
              priority
              className="mx-auto max-w-136"
              sizes="(min-width: 1024px) 45vw, 90vw"
            />
          </div>
        </Container>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="field-indigo relative isolate -mb-24 scroll-mt-24 pt-20 pb-44 lg:-mb-32 lg:pt-28 lg:pb-60"
      >
        <CurveEdge fill="var(--indigo)" />
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="contact-heading" className={titleClass}>
              Contact
            </h2>
            <p className={`mt-5 max-w-120 ${leadClass}`}>
              For a tattoo request, the inquiry form is the fastest way in: it
              collects everything the artist needs to quote.
            </p>
            <div className="mt-8">
              <Button
                text="Start an inquiry"
                href="/inquire"
                variant="primary"
              />
            </div>
          </div>
          <dl className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:pt-4">
            <div className="border-t border-ink/15 pt-5">
              <dt className="text-[0.8125rem] tracking-[0.02em] text-cyan">
                Email
              </dt>
              <dd className="mt-2 font-display text-2xl break-all">
                <a
                  className="transition-colors duration-200 hover:text-moon"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-ink/15 pt-5">
              <dt className="text-[0.8125rem] tracking-[0.02em] text-cyan">
                Home-based Studio
              </dt>
              <dd className="mt-2 font-display text-2xl">
                {site.location.address && (
                  <span className="block">{site.location.address}</span>
                )}
                {site.location.area}, {site.location.country}
                {site.location.mapUrl && (
                  <a
                    className="text-link mt-3 block font-sans text-[0.9375rem]"
                    href={site.location.mapUrl}
                    target="_blank"
                    rel="noopener"
                  >
                    Open in Google Maps
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  );
}
