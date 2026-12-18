type FaqListProps = {
  faqs: { _id: string; question: string | null; answer: string | null }[];
  className?: string;
};

/** Questions that open in place. Native <details>, so it needs no JavaScript. */
export default function FaqList({ faqs, className }: FaqListProps) {
  return (
    <div className={`border-t border-ink/10 ${className || ""}`}>
      {faqs.map((faq) => (
        <details key={faq._id} className="group border-b border-ink/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg transition-colors duration-200 hover:text-moon [&::-webkit-details-marker]:hidden">
            {faq.question}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 shrink-0 stroke-cyan transition-transform duration-300 ease-out-expo group-open:rotate-45"
            >
              <path
                d="M8 2v12M2 8h12"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <p className="max-w-xl pr-10 pb-7 leading-relaxed whitespace-pre-line text-mist">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
