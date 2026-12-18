import Section from "@/components/ui/Section";
import { getTestimonials } from "@/sanity/content";

/** Client words. Renders nothing until a testimonial is published. */
export default async function Testimonials() {
  const testimonials = await getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title="From clients">
      <ul className="grid gap-12 lg:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
        {testimonials.map((testimonial) => (
          <li key={testimonial._id}>
            <figure className="border-t border-ink/15 pt-6">
              <blockquote className="font-display text-2xl leading-snug whitespace-pre-line text-pretty">
                {testimonial.content}
              </blockquote>
              <figcaption className="mt-5 text-[0.9375rem] text-cyan">
                {testimonial.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
