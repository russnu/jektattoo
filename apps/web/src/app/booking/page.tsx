import type { Metadata } from "next";
import { HaloStar, Ribbon, SkyCanvas } from "@/components/sky/Brushwork";
import CurveEdge from "@/components/sky/CurveEdge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import PriceList from "@/components/ui/PriceList";
import Steps from "@/components/ui/Steps";
import TextPlaceholder from "@/components/ui/TextPlaceholder";
import { leadClass, titleClass } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Booking",
  description:
    "Services, starting prices, how booking works, deposits and frequently asked questions.",
};

export default function Booking() {
  return (
    <>
      <PageHeading
        title="Booking"
        description="What it costs, how it works and what to expect before your session."
      />

      <Container>
        <section aria-labelledby="prices-heading" className="grid gap-10 lg:grid-cols-12">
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
          <p className={`mt-5 max-w-[38rem] ${leadClass}`}>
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
          <section aria-labelledby="policies-heading" className="lg:col-span-5">
            <h2 id="policies-heading" className={titleClass}>
              Deposits and policies
            </h2>
            <TextPlaceholder
              label="Deposit amount, what it secures, rescheduling and cancellation"
              lines={6}
              className="mt-8"
            />
          </section>

          <section aria-labelledby="faq-heading" className="lg:col-span-6 lg:col-start-7">
            <h2 id="faq-heading" className={titleClass}>
              Questions
            </h2>
            <ul className="mt-8 border-t border-ink/10">
              {Array.from({ length: 5 }, (_, i) => (
                <li key={i} className="flex items-center justify-between gap-6 border-b border-ink/10 py-6">
                  <span className="sr-only">Question and answer to come.</span>
                  <span
                    aria-hidden="true"
                    className={`h-3 rounded-full bg-ink/20 ${["w-3/4", "w-2/3", "w-4/5", "w-1/2", "w-3/5"][i]}`}
                  />
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 stroke-cyan/60">
                    <path d="M8 2v12M2 8h12" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-24 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-36">
          <p className="font-display text-[2rem] leading-tight">Ready when you are.</p>
          <Button text="Start an inquiry" href="/inquire" variant="primary" />
        </div>
      </Container>
    </>
  );
}
