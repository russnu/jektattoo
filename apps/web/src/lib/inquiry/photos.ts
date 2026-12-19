import { MAX_PHOTO_BYTES } from "./fields.ts";

/** Longest side in pixels, then JPEG quality. Best first. */
const attempts = [
  [1600, 0.82],
  [1600, 0.65],
  [1280, 0.65],
  [1024, 0.5],
] as const;

export class PhotoError extends Error {
  reason: "unreadable" | "too-large";

  constructor(reason: PhotoError["reason"]) {
    super(reason);
    this.reason = reason;
  }
}

/** The best-looking version that fits, or null when none does. */
export async function shrinkToFit(
  encode: (maxEdge: number, quality: number) => Promise<Blob>,
  maxBytes: number,
) {
  for (const [maxEdge, quality] of attempts) {
    const blob = await encode(maxEdge, quality);
    if (blob.size <= maxBytes) return blob;
  }
  return null;
}

/** Makes a photo small enough to send. Throws a PhotoError when it can't. */
export async function preparePhoto(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new PhotoError("unreadable");
    });

    const blob = await shrinkToFit(
      (maxEdge, quality) => encodeJpeg(image, maxEdge, quality),
      MAX_PHOTO_BYTES,
    );
    if (!blob) throw new PhotoError("too-large");

    return new File([blob], file.name, {
      type: "image/jpeg",
      lastModified: file.lastModified,
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Redraws the photo as a JPEG, which also leaves its location data behind. */
async function encodeJpeg(
  image: HTMLImageElement,
  maxEdge: number,
  quality: number,
) {
  const { naturalWidth: width, naturalHeight: height } = image;
  const scale = Math.min(1, maxEdge / Math.max(width, height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));

  const context = canvas.getContext("2d");
  if (!context) throw new PhotoError("unreadable");
  // JPEG has no transparency: without this, see-through areas turn black.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  // toBlob would be the obvious choice, but Chrome can delay it for seconds.
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  if (!dataUrl.startsWith("data:image/jpeg"))
    throw new PhotoError("unreadable");
  return (await fetch(dataUrl)).blob();
}
