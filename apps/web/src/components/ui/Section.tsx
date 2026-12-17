import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional element shown beside the heading, e.g. a "View all" link. */
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

/** A titled page section with consistent spacing and heading style. */
export default function Section({
  id,
  eyebrow,
  title,
  description,
  action,
  children,
  className,
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 py-16 sm:py-24 ${className || ""}`}
    >
      <Container>
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
            <h2
              id={headingId}
              className="text-3xl leading-tight font-light text-cream sm:text-4xl"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-4 leading-relaxed text-bluegray">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </Container>
    </section>
  );
}
