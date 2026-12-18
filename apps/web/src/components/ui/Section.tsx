import Container from "@/components/ui/Container";
import { leadClass, titleClass } from "@/lib/typography";

type SectionProps = {
  id?: string;
  title: string;
  description?: string;
  /** Optional element beside the heading, e.g. a "View all" link. */
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  /** Decorative layers (sky, curve edge) behind the content. */
  backdrop?: React.ReactNode;
};

/** A titled page section: title, optional lead line and action. */
export default function Section({ id, title, description, action, children, className, backdrop }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`relative isolate scroll-mt-24 py-20 lg:py-36 ${className || ""}`}
    >
      {backdrop}
      <Container>
        <div className="mb-12 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id={headingId} className={titleClass}>
              {title}
            </h2>
            {description && <p className={`mt-5 max-w-[38rem] ${leadClass}`}>{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </Container>
    </section>
  );
}
