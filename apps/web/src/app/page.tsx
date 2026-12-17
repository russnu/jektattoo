import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Placeholder from "@/components/ui/Placeholder";
import Section from "@/components/ui/Section";
import Star from "@/components/ui/Star";

/*
 * Homepage follows the PRD §7 section order. Sections after the hero are
 * visual shells with placeholders until content is connected from Sanity.
 */
export default function Home() {
  return (
    <>
      {/* 1. Hero / Artist Introduction */}
      <section className="relative overflow-hidden">
        <HeroSwirl />
        <Container className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-20">
          <Eyebrow className="mb-6">Custom tattoo artistry</Eyebrow>
          <h1 className="max-w-4xl text-6xl leading-[0.95] font-light text-cream sm:text-7xl lg:text-8xl">
            Kuro <span className="italic text-gold">Tattoo</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bluegray sm:text-xl">
            Custom tattoos, thoughtfully designed for you and your body.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button text="Start an inquiry" href="/inquire" variant="primary" />
            <Button text="View the gallery" href="/gallery" variant="secondary" />
          </div>
        </Container>
      </section>

      {/* 2. Featured Portfolio */}
      <Section
        id="featured"
        eyebrow="Portfolio"
        title="Featured work"
        action={<Button text="View gallery" href="/gallery" variant="ghost" />}
      >
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i}>
              <Placeholder label="Portfolio image" className="aspect-[4/5]" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Tattoo Styles */}
      <Section id="styles" eyebrow="Styles" title="Tattoo styles">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <li key={i}>
              <Placeholder label="Style" className="aspect-square" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. About the Artist */}
      <Section
        id="about"
        eyebrow="The artist"
        title="About the artist"
        action={<Button text="Read more" href="/about" variant="ghost" />}
      >
        <div className="grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
          <Placeholder label="Artist portrait" className="aspect-[4/5]" />
          <div className="space-y-4">
            <Placeholder label="Artist biography" className="h-40" />
            <Placeholder label="Location & social links" className="h-16" />
          </div>
        </div>
      </Section>

      {/* 5. Services and Starting Prices */}
      <Section
        id="services"
        eyebrow="Services"
        title="Services & starting prices"
        description="Final quotes depend on size, placement and detail."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i}>
              <Placeholder label="Service" className="h-48" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Booking Process */}
      <Section id="booking" eyebrow="How it works" title="Booking process">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <li
              key={i}
              className="rounded-2xl border border-starry/25 bg-ultramarine/15 p-6"
            >
              <span className="font-display text-3xl font-light text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Placeholder label="Step" className="mt-4 h-20" />
            </li>
          ))}
        </ol>
      </Section>

      {/* 7. Testimonials */}
      <Section id="testimonials" eyebrow="Kind words" title="Testimonials">
        <ul className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i}>
              <Placeholder label="Testimonial" className="h-44" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. FAQ Preview */}
      <Section id="faq" eyebrow="Questions" title="Frequently asked">
        <ul className="divide-y divide-starry/20 border-y border-starry/20">
          {Array.from({ length: 4 }, (_, i) => (
            <li key={i} className="py-3">
              <Placeholder label="Question" className="h-12" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 9. Aftercare Preview */}
      <Section
        id="aftercare"
        eyebrow="Healing"
        title="Aftercare"
        action={<Button text="Aftercare guide" href="/aftercare" variant="ghost" />}
      >
        <Placeholder label="Aftercare highlights" className="h-40" />
      </Section>

      {/* 10. Inquiry CTA */}
      <section aria-labelledby="inquire-heading" className="py-16 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-starry/30 bg-gradient-to-br from-ultramarine/70 via-midnight to-midnight px-6 py-16 text-center sm:px-12 sm:py-20">
            <HeroSwirl className="opacity-60" />
            <div className="relative">
              <Star className="mx-auto mb-6 size-5" />
              <h2
                id="inquire-heading"
                className="text-4xl leading-tight font-light text-cream sm:text-5xl"
              >
                Have an idea in mind?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-bluegray">
                Share your concept, placement and references, and let&apos;s
                bring it to life.
              </p>
              <Button
                text="Start an inquiry"
                href="/inquire"
                variant="primary"
                className="mt-8"
              />
            </div>
          </div>
        </Container>
      </section>
      {/* 11. Social Links and Footer — rendered by the root layout. */}
    </>
  );
}

/** Decorative swirling strokes behind the hero and CTA. */
function HeroSwirl({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className || ""}`}
      fill="none"
      strokeLinecap="round"
    >
      <g stroke="var(--starry)">
        <path
          d="M520 140c70-60 190-30 200 60s-90 140-160 100-60-130 10-140 110 40 80 90"
          strokeWidth="2"
          opacity="0.35"
        />
        <path
          d="M490 130c90-90 260-50 270 70s-120 190-220 140"
          strokeWidth="1"
          opacity="0.25"
        />
        <path
          d="M-20 420c120-80 220 40 360-30s240-130 480-40"
          strokeWidth="1.5"
          opacity="0.2"
        />
        <path
          d="M-20 460c140-70 240 50 380-20s250-120 460-30"
          strokeWidth="1"
          opacity="0.15"
        />
      </g>
      <circle cx="610" cy="200" r="70" fill="var(--gold)" opacity="0.06" />
      <circle cx="610" cy="200" r="6" fill="var(--gold)" opacity="0.8" />
    </svg>
  );
}
