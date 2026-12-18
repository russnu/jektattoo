import { Ribbon, SkyCanvas, Spiral } from "@/components/sky/Brushwork";
import Container from "@/components/ui/Container";
import { leadClass, pageTitleClass } from "@/lib/typography";

type PageHeadingProps = {
  title: string;
  description?: string;
  /** Composition on the right of the heading (desktop), below it on phones. */
  aside?: React.ReactNode;
  className?: string;
};

/**
 * The opening band of an inner page: its own patch of sky with one
 * painted turn, the single h1, and an optional cutout composition.
 */
export default function PageHeading({ title, description, aside, className }: PageHeadingProps) {
  return (
    <header className={`relative isolate overflow-hidden pt-16 pb-16 lg:pt-28 lg:pb-24 ${className || ""}`}>
      <SkyCanvas className="-z-10 opacity-70 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <Spiral cx={1180} cy={300} r1={260} turns={2.4} start={0.6} />
        <Ribbon y={700} amp={36} wavelength={1100} phase={1.4} density={2} />
      </SkyCanvas>
      <Container className="grid items-end gap-10 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          <h1 className={`rise ${pageTitleClass}`}>{title}</h1>
          {description && (
            <p className={`rise mt-6 max-w-[38rem] ${leadClass}`} style={{ "--i": 2 } as React.CSSProperties}>
              {description}
            </p>
          )}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </Container>
    </header>
  );
}
