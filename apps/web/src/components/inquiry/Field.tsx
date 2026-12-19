import type { ReactNode } from "react";
import Star from "@/components/ui/Star";
import type { FieldName, InquiryErrors } from "@/lib/inquiry/fields";

const control =
  "mt-1 block min-h-11 w-full scroll-mt-32 rounded-none border-b border-ink/45 bg-transparent py-2 text-ink placeholder:text-mist/70 hover:border-ink/70 aria-invalid:border-star";

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  required?: boolean;
  /** Gives a taller box for longer answers. */
  rows?: number;
  /** Gives a list to choose from. The first choice, `placeholder`, is empty. */
  options?: string[];
  placeholder?: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  className?: string;
};

/** One labelled question, with its error message underneath. */
export default function Field({
  name,
  label,
  error,
  required,
  rows,
  options,
  placeholder,
  type = "text",
  autoComplete = "off",
  className,
}: FieldProps) {
  const shared = {
    id: name,
    name,
    autoComplete,
    className: control,
    "aria-required": required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
  };

  return (
    <div className={className}>
      <label htmlFor={name} className="text-[0.8125rem] text-cyan">
        {label}
        {!required && <span className="text-mist"> (optional)</span>}
      </label>
      {options ? (
        <select {...shared}>
          <option value="" className="bg-midnight">
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} className="bg-midnight">
              {option}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...shared} rows={rows} placeholder={placeholder} />
      ) : (
        <input {...shared} type={type} placeholder={placeholder} />
      )}
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  );
}

type CheckProps = {
  name: "adult" | "consent";
  error: InquiryErrors["adult"];
  children: ReactNode;
};

/** A required checkbox. The whole line can be tapped. */
export function Check({ name, error, children }: CheckProps) {
  return (
    <div>
      <label className="flex min-h-11 items-center gap-3.5 leading-snug">
        <input
          type="checkbox"
          name={name}
          className="size-5 shrink-0 scroll-mt-32 accent-moon"
          aria-required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {children}
      </label>
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  );
}

export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: string;
}) {
  if (!children) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-baseline gap-2 text-[0.9375rem] text-star"
    >
      <Star className="size-2.5" />
      {children}
    </p>
  );
}
