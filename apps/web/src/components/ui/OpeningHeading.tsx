import type { CSSProperties } from "react";

/** Splits text into two lines at the space nearest the middle. */
function splitInTwo(text: string) {
  const words = text.trim().split(/\s+/);
  const options = words
    .slice(1)
    .map((_, i) => [
      words.slice(0, i + 1).join(" "),
      words.slice(i + 1).join(" "),
    ]);
  const longest = (lines: string[]) =>
    Math.max(...lines.map((line) => line.length));
  return options.reduce(
    (best, lines) => (longest(lines) < longest(best) ? lines : best),
    options[0] ?? words,
  );
}

/** The home page's display headline. Its longest line sets the type size. */
export default function OpeningHeading({
  id,
  text,
}: {
  id: string;
  text: string;
}) {
  const lines = splitInTwo(text);
  const chars = Math.max(...lines.map((line) => line.length));

  return (
    <h1
      id={id}
      style={{ "--chars": chars } as CSSProperties}
      className="relative z-[3] min-h-[7.5rem] font-display text-[clamp(2.25rem,min(100vw,80rem)*1.75/var(--chars),clamp(4.25rem,13vw,11rem))] leading-[0.9] tracking-[-0.035em] text-balance wrap-anywhere lg:min-h-0"
    >
      {lines.map((line, i) => (
        <span
          key={i}
          className={`rise block ${i === 1 ? "pl-[14%] lg:pl-[19%]" : ""}`}
          style={{ "--i": i } as CSSProperties}
        >
          {line}{" "}
        </span>
      ))}
    </h1>
  );
}
