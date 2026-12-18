import type { Metadata } from "next";
import { MoonPhase } from "@/components/sky/Moon";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import TextPlaceholder from "@/components/ui/TextPlaceholder";
import { getSite } from "@/sanity/site";
import { subtitleClass, titleClass } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Aftercare",
  description:
    "How to care for your new tattoo so it heals well and stays sharp.",
};

/* Healing told as the moon filling: crescent, half, full. */
const stages = [
  { name: "First hours", phase: 0.25 },
  { name: "First days", phase: 0.5 },
  { name: "First weeks", phase: 1 },
] as const;

export default async function Aftercare() {
  const site = await getSite();
  return (
    <>
      <PageHeading
        title="Aftercare"
        description="How to care for your new tattoo so it heals well and stays sharp."
      />

      <Container>
        {/* Stage headings frame the sequence; instructions come from Sanity. */}
        <ol className="grid gap-16 lg:grid-cols-3 lg:gap-12">
          {stages.map((stage, i) => (
            <li
              key={stage.name}
              className={`reveal ${i === 1 ? "lg:mt-16" : i === 2 ? "lg:mt-32" : ""}`}
            >
              <MoonPhase phase={stage.phase} className="size-20" />
              <h2 className={`mt-8 ${subtitleClass}`}>{stage.name}</h2>
              <TextPlaceholder
                label="Care instructions"
                lines={5}
                className="mt-6"
              />
            </li>
          ))}
        </ol>

        <section
          aria-labelledby="help-heading"
          className="mt-28 max-w-[40rem] border-t border-ink/10 pt-12 lg:mt-40"
        >
          <h2 id="help-heading" className={titleClass}>
            When to get in touch
          </h2>
          <p className="mt-5 text-lg leading-[1.6] text-mist">
            If anything about your healing worries you, email{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            . For signs of infection, see a doctor.
          </p>
        </section>
      </Container>
    </>
  );
}
