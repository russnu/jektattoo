import type { InquiryErrors } from "./fields.ts";

export type SendResult =
  | { status: "sent" | "limited" | "failed" }
  | { status: "invalid"; errors: InquiryErrors };

/** Sends the form to the website's server. Never throws. */
export async function sendInquiry(
  form: FormData,
  send: typeof fetch = fetch,
): Promise<SendResult> {
  try {
    const response = await send("/api/inquiry", { method: "POST", body: form });
    const result = await response.json();

    if (result.ok === true) return { status: "sent" };
    if (response.status === 422) {
      return { status: "invalid", errors: result.errors };
    }
    return { status: response.status === 429 ? "limited" : "failed" };
  } catch {
    return { status: "failed" };
  }
}

/**
 * Gives each inquiry an ID. Sending the same answers again keeps the ID, so
 * the script recognises a retry. Changing anything makes a new one.
 */
export function createSubmissionIds(
  newId: () => string = () => crypto.randomUUID(),
) {
  let lastContent: string | undefined;
  let id = "";

  return (form: FormData) => {
    const content = JSON.stringify(
      [...form].map(([name, value]) =>
        typeof value === "string"
          ? [name, value]
          : [name, value.name, value.size, value.lastModified],
      ),
    );
    if (content !== lastContent) {
      lastContent = content;
      id = newId();
    }
    return id;
  };
}
