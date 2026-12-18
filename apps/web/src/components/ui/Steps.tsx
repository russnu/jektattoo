import { bookingSteps } from "@/lib/site";
import { subtitleClass } from "@/lib/typography";

type StepsProps = {
  className?: string;
};

function StepStar({ last }: { last: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" className="relative size-7 shrink-0">
      <circle cx="14" cy="14" r="13" fill="var(--midnight)" stroke="var(--cyan)" strokeDasharray="3 3.5" opacity="0.9" />
      <path
        d="M14 4c.5 5 3.6 9 10 10-6.4.6-9.5 4.4-10 10-.5-5.6-3.6-9.4-10-10 6.4-1 9.5-5 10-10Z"
        fill={last ? "var(--star)" : "var(--moon)"}
      />
    </svg>
  );
}

/**
 * The four-step booking sequence as a path of stars: a painted wave
 * across the row on desktop, a dotted line down the side on phones.
 * Numbered because it is a real sequence.
 */
export default function Steps({ className }: StepsProps) {
  return (
    <div className={`relative ${className || ""}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-[14px] hidden h-7 w-[calc(100%-14px)] lg:block"
      >
        <path
          d="M0 20C30 4 70 4 100 20s70 16 100 0 70-16 100 0 70 16 100 0"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="1.5"
          strokeDasharray="10 6 3 6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.6"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-8 left-[13px] border-l border-dashed border-cyan/45 lg:hidden"
      />
      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-0">
        {bookingSteps.map((step, i) => (
          <li key={step.title} className="flex gap-5 lg:block lg:pr-10">
            <StepStar last={i === bookingSteps.length - 1} />
            <div className="lg:mt-8">
              <p aria-hidden="true" className="font-display text-lg leading-none text-cyan">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className={`mt-2 ${subtitleClass}`}>
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs leading-relaxed text-mist">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
