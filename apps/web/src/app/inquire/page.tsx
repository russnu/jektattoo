import type { Metadata } from "next";
import StagedImage from "@/components/image/StagedImage";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Star from "@/components/ui/Star";
import { getInquirePiece } from "@/sanity/portfolio";
import { bookingSteps } from "@/lib/site";
import { subtitleClass } from "@/lib/typography";
import { getSite } from "@/sanity/site";
import AtlasPlate from "@/components/inquiry/AtlasPlate";
import InquiryForm from "@/components/inquiry/InquiryForm";
import { getStyleNames } from "@/sanity/content";
import InstagramInvite from "@/components/inquiry/InstagramInvite";
import CurveEdge from "@/components/sky/CurveEdge";
import OrDivider from "@/components/ui/OrDivider";

export const metadata: Metadata = {
  title: "Start a Tattoo Inquiry",
  description:
    "Tell the artist at Kuro Tattoo about your tattoo idea, placement and references.",
  alternates: { canonical: "/inquire" },
};

const prepare = [
  "Reference images of styles or pieces you like.",
  "A photo of where on your body you want it.",
  "A rough size, and a budget if you have one.",
];

export default async function Inquire() {
  const [site, styles, piece] = await Promise.all([
    getSite(),
    getStyleNames(),
    getInquirePiece(),
  ]);
  const instagram = site.social.find(
    ({ label }) => label === "Instagram",
  )?.href;
  return (
    <>
      <PageHeading
        title="Start an inquiry"
        description="Tell the artist about your idea. Every request is read personally."
      />

      {instagram && <InstagramInvite profile={instagram} />}

      <div className="relative">
        {instagram && <CurveEdge fill="var(--midnight)" flip />}
        <Container>
          {instagram && (
            <OrDivider className="mb-14 lg:mb-20">
              Or send an inquiry through the form
            </OrDivider>
          )}
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:order-2 lg:col-span-7 lg:col-start-6">
              <div role="region" aria-label="Inquiry form" className="fade-in">
                <AtlasPlate>
                  <div className="px-6 pt-12 pb-10 sm:px-12 sm:pt-16 sm:pb-14">
                    <InquiryForm
                      styles={styles}
                      email={site.email}
                      instagram={instagram}
                    />
                  </div>
                </AtlasPlate>
              </div>
              <p className="mt-5 text-[0.9375rem] text-mist">
                Form not loading? Email{" "}
                <a className="text-link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                with your idea, placement, size and references.
              </p>
            </div>

            <div className="space-y-16 lg:order-1 lg:col-span-4">
              <section aria-labelledby="prepare-heading">
                <h2 id="prepare-heading" className={subtitleClass}>
                  Before you start
                </h2>
                <ul className="mt-6 space-y-4 leading-relaxed text-mist">
                  {prepare.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <Star className="mt-2 size-2.5 fill-moon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="next-heading">
                <h2 id="next-heading" className={subtitleClass}>
                  What happens next
                </h2>
                <ol className="mt-6 space-y-5 border-l border-dashed border-cyan/40 pl-6 leading-relaxed">
                  {bookingSteps.map((step, i) => (
                    <li key={step.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-0.5 -left-[2.15rem] grid size-5 place-items-center rounded-full bg-midnight font-display text-[0.8125rem] text-cyan"
                      >
                        {i + 1}
                      </span>
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                      <span className="block text-mist">{step.body}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-[0.9375rem] text-mist">
                  An inquiry is not a booking. Nothing is confirmed until the
                  artist replies and your deposit clears.
                </p>
              </section>

              <StagedImage
                asset={piece.asset}
                isPhoto={piece.isPhoto}
                kind="piece"
                tone="cyan"
                haloClassName="left-1/2 top-[4%] w-[96%] -translate-x-1/2"
                className="mx-auto hidden w-[70%] lg:block"
                sizes="25vw"
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
