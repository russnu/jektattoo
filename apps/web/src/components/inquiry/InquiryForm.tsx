"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import Button from "@/components/ui/Button";
import {
  TRAP_FIELD,
  validateInquiry,
  type InquiryErrors,
} from "@/lib/inquiry/fields";
import {
  createSubmissionIds,
  sendInquiry,
  type SendResult,
} from "@/lib/inquiry/submission";
import { subtitleClass } from "@/lib/typography";
import Field, { Check } from "./Field";
import PhotoPicker, { usePhotos } from "./PhotoPicker";

type InquiryFormProps = {
  /** Style names to choose from. */
  styles: string[];
  /** Shown when sending fails. */
  email: string;
  /** The artist's Instagram address, when there is one. */
  instagram?: string;
};

export default function InquiryForm({
  styles,
  email,
  instagram,
}: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<
    "ready" | "sending" | SendResult["status"]
  >("ready");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const photoPicker = usePhotos();
  const [submissionIdFor] = useState(() => createSubmissionIds());

  // Take people to the first answer that needs fixing.
  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [errors]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    for (const { file } of photoPicker.photos) form.append("photos", file);

    const found = validateInquiry(form).errors;
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    form.set("submissionId", submissionIdFor(form));
    const result = await sendInquiry(form);
    setStatus(result.status);
    if (result.status === "invalid") setErrors(result.errors);
  }

  if (status === "sent") return <Sent />;

  return (
    // "post" keeps answers out of the address bar if someone submits before
    // the page has finished loading.
    <form ref={formRef} method="post" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field
          name="name"
          label="Name"
          required
          autoComplete="name"
          error={errors.name}
        />
        <Field
          name="email"
          label="Email"
          required
          type="email"
          autoComplete="email"
          error={errors.email}
        />
        <Field
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          name="instagram"
          label="Instagram"
          placeholder="@yourname"
          error={errors.instagram}
        />
        <Field
          name="idea"
          label="Your idea"
          required
          rows={4}
          className="sm:col-span-2"
          error={errors.idea}
        />
        <Field
          name="placement"
          label="Placement"
          required
          placeholder="Inner forearm"
          error={errors.placement}
        />
        <Field
          name="size"
          label="Approximate size"
          required
          placeholder="About 10 cm"
          error={errors.size}
        />
        <Field
          name="style"
          label="Style"
          options={styles}
          placeholder="Not sure yet"
          error={errors.style}
        />
        <Field name="budget" label="Budget" error={errors.budget} />
        <Field
          name="dates"
          label="Preferred dates"
          className="sm:col-span-2"
          error={errors.dates}
        />
        <Field
          name="message"
          label="Message"
          rows={3}
          className="sm:col-span-2"
          error={errors.message}
        />
      </div>

      <div className="mt-7">
        <PhotoPicker {...photoPicker} error={errors.photos} />
      </div>

      <div className="mt-8 space-y-2">
        <Check name="adult" error={errors.adult}>
          I&apos;m 18 or older.
        </Check>
        <Check name="consent" error={errors.consent}>
          I agree to my details being used for this inquiry.
        </Check>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">
        {(status === "failed" || status === "limited") && (
          <p className="mt-8 border-l border-star pl-4 leading-relaxed">
            {status === "failed"
              ? "Your inquiry wasn't sent. Your answers are still here, so you can try again."
              : "Too many inquiries were sent from your connection. Please try again in an hour."}{" "}
            You can also email{" "}
            <a className="text-link" href={`mailto:${email}`}>
              {email}
            </a>
            {instagram && (
              <>
                {" "}
                or{" "}
                <a className="text-link" href={instagram}>
                  message on Instagram
                </a>
              </>
            )}
            .
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        className="mt-8 w-full"
        text={status === "sending" ? "Sending…" : "Send inquiry"}
        disabled={status === "sending" || photoPicker.preparing}
      />

      {instagram && (
        <p className="mt-6 text-center text-[0.9375rem] text-mist">
          Just have a quick question?{" "}
          <a className="text-link" href={instagram}>
            Message me on Instagram
          </a>
        </p>
      )}
    </form>
  );
}

function Sent() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The form has gone, so move screen readers and the page to the good news.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="py-16 text-center">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className={`${subtitleClass} scroll-mt-40 outline-none`}
      >
        Inquiry sent
      </h2>
      <p className="mt-4 leading-relaxed text-mist">
        This is not a booking yet. The artist will reply by email.
      </p>
    </div>
  );
}
