import { createHmac } from "node:crypto";
import {
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  TRAP_FIELD,
  validateInquiry,
} from "./fields.ts";

type InquiryConfig = {
  url?: string;
  secret?: string;
  /** Replaced in tests. */
  fetch?: typeof fetch;
};

const uuidPattern = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Checks an inquiry and passes it to the Google script. */
export async function handleInquiry(
  request: Request,
  { url, secret, fetch: send = fetch }: InquiryConfig,
) {
  if (!url || !secret) return failed("not configured");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return failed("unreadable form");
  }

  // Bots are told it worked, so they have no reason to try another way.
  if (form.get(TRAP_FIELD)) return Response.json({ ok: true });

  const { fields, errors } = validateInquiry(form);
  const photos = await readPhotos(form);
  if (!photos) {
    errors.photos = `Add up to ${MAX_PHOTOS} photos, each a JPEG under 768 KB.`;
  }
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const submissionId = form.get("submissionId");
  if (typeof submissionId !== "string" || !uuidPattern.test(submissionId)) {
    return failed("bad submission ID");
  }

  try {
    const response = await send(url, {
      method: "POST",
      body: JSON.stringify({
        secret,
        submissionId,
        visitor: visitorId(request, secret),
        inquiry: fields,
        photos,
      }),
      signal: AbortSignal.timeout(30_000),
    });
    const result = await response.json();

    if (result?.saved === true) return Response.json({ ok: true });
    if (result?.error === "limited") {
      return Response.json({ ok: false, error: "limited" }, { status: 429 });
    }
    return failed(`script said ${result?.error}`);
  } catch (error) {
    // Only the kind of error: its message could quote the inquiry.
    return failed(error instanceof Error ? error.name : "unknown error");
  }
}

function failed(reason: string) {
  console.error("Inquiry not delivered:", reason);
  return Response.json({ ok: false, error: "failed" }, { status: 502 });
}

/** The photos ready to send, or null when any of them breaks the rules. */
async function readPhotos(form: FormData) {
  const files = form
    .getAll("photos")
    .filter((file) => file instanceof File && file.size > 0) as File[];
  if (files.length > MAX_PHOTOS) return null;

  const photos: { name: string; data: string }[] = [];
  for (const file of files) {
    if (file.size > MAX_PHOTO_BYTES) return null;

    const bytes = Buffer.from(await file.arrayBuffer());
    const isJpeg = bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    if (!isJpeg) return null;

    photos.push({
      name: `photo-${photos.length + 1}.jpg`,
      data: bytes.toString("base64"),
    });
  }
  return photos;
}

/** Tells visitors apart for the spam limit without revealing their address. */
function visitorId(request: Request, secret: string) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  return createHmac("sha256", secret)
    .update(address || "unknown")
    .digest("hex");
}
