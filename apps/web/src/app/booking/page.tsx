import type { Metadata } from "next";
import { HaloStar, Ribbon, SkyCanvas } from "@/components/sky/Brushwork";
import CurveEdge from "@/components/sky/CurveEdge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import PriceList from "@/components/ui/PriceList";
import Steps from "@/components/ui/Steps";
import FaqList from "@/components/ui/FaqList";
import RichText from "@/components/ui/RichText";
import { getBooking } from "@/sanity/content";
import { leadClass, titleClass } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Tattoo Prices and Booking",
  description:
    "Tattoo services and starting prices at Kuro Tattoo in Pasig City, plus how booking and deposits work and frequently asked questions.",
  alternates: { canonical: "/booking" },
};

export default async function Booking() {
  const { faqs, policies } = await getBooking();
  return (
    <>
      <PageHeading
        title="Booking"
        description="What it costs, how it works and what to expect before your session."
      />

      <Container>
        <section
          aria-labelledby="prices-heading"
          className="grid gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <h2 id="prices-heading" className={titleClass}>
              Services and starting prices
            </h2>
            <p className="mt-5 max-w-xs leading-relaxed text-mist">
              Final quotes depend on size, placement and detail.
            </p>
          </div>
          <PriceList className="lg:col-span-7 lg:col-start-6 lg:pt-3" />
        </section>
      </Container>

      <section
        aria-labelledby="process-heading"
        className="field-indigo relative isolate mt-28 py-20 lg:mt-44 lg:py-32"
      >
        <CurveEdge fill="var(--indigo)" flip />
        <SkyCanvas className="-z-10 opacity-50">
          <Ribbon y={820} amp={34} wavelength={1100} phase={1.1} density={2} />
          <HaloStar x={1300} y={140} size={0.6} delay={2} />
        </SkyCanvas>
        <Container>
          <h2 id="process-heading" className={titleClass}>
            How it works
          </h2>
          <p className={`mt-5 max-w-152 ${leadClass}`}>
            An inquiry is not a booking. Your date is confirmed only after the
            artist has reviewed your request and your deposit has cleared.
          </p>
          <Steps className="mt-14 lg:mt-20" />
        </Container>
      </section>

      <div className="relative">
        <CurveEdge fill="var(--midnight)" />
      </div>
      <Container>
        <div className="grid gap-20 pt-28 lg:grid-cols-12 lg:gap-10 lg:pt-40">
          {policies.length > 0 && (
            <section
              aria-labelledby="policies-heading"
              className="lg:col-span-5"
            >
              <h2 id="policies-heading" className={titleClass}>
                Deposits and policies
              </h2>
              <RichText value={policies} className="mt-8" />
            </section>
          )}

          <section
            aria-labelledby="faq-heading"
            className={
              policies.length > 0
                ? "lg:col-span-6 lg:col-start-7"
                : "lg:col-span-8"
            }
          >
            <h2 id="faq-heading" className={titleClass}>
              Questions
            </h2>
            <FaqList faqs={faqs} className="mt-8" />
          </section>
        </div>

        <div className="mt-24 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-36">
          <p className="font-display text-[2rem] leading-tight">
            Ready when you are.
          </p>
          <Button text="Start an inquiry" href="/inquire" variant="primary" />
        </div>
      </Container>
    </>
  );
}
