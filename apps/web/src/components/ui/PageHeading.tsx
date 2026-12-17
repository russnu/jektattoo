import Eyebrow from "@/components/ui/Eyebrow";

type PageHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
};

/** The single `h1` block at the top of an inner page. */
export default function PageHeading({
  title,
  eyebrow,
  description,
}: PageHeadingProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h1 className="text-5xl leading-[1.05] font-light text-cream sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      {description && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bluegray">
          {description}
        </p>
      )}
    </header>
  );
}
