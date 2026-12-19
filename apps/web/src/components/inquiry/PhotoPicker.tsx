import { useEffect, useRef, useState } from "react";
import { MAX_PHOTOS } from "@/lib/inquiry/fields";
import { PhotoError, preparePhoto } from "@/lib/inquiry/photos";
import DropPrompt, { DashedEdge, fullMessage } from "./DropPrompt";
import { FieldError } from "./Field";

type Photo = { file: File; preview: string };

/** The chosen photos, already small enough to send. */
export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [problems, setProblems] = useState<string[]>([]);
  const [preparing, setPreparing] = useState(false);

  async function add(files: File[]) {
    setPreparing(true);
    const room = MAX_PHOTOS - photos.length;
    const found =
      files.length > room ? [`You can add up to ${MAX_PHOTOS} photos.`] : [];

    // One at a time, because large photos use a lot of a phone's memory.
    for (const original of files.slice(0, room)) {
      try {
        const file = await preparePhoto(original);
        const preview = URL.createObjectURL(file);
        setPhotos((current) => [...current, { file, preview }]);
      } catch (error) {
        found.push(describeProblem(original.name, error));
      }
    }

    setProblems(found);
    setPreparing(false);
  }

  function remove(photo: Photo) {
    setPhotos((current) => current.filter((other) => other !== photo));
    setProblems([]);
  }

  return { photos, problems, preparing, add, remove };
}

function describeProblem(name: string, error: unknown) {
  return error instanceof PhotoError && error.reason === "too-large"
    ? `${name} is too large. Try a smaller version.`
    : `${name} couldn't be read. Try a screenshot of it, or send it after the artist replies.`;
}

type PhotoPickerProps = ReturnType<typeof usePhotos> & { error?: string };

export default function PhotoPicker({
  photos,
  problems,
  preparing,
  add,
  remove,
  error,
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const messages = error ? [error, ...problems] : problems;
  const room = MAX_PHOTOS - photos.length;
  const locked = preparing || room === 0;

  // A photo dropped beside the box would open in place of the page, and the
  // answers would be lost.
  useEffect(() => {
    function ignoreMiss(event: DragEvent) {
      if (event.target === inputRef.current) return;
      if (!event.dataTransfer?.types.includes("Files")) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "none";
    }
    window.addEventListener("dragover", ignoreMiss);
    window.addEventListener("drop", ignoreMiss);
    return () => {
      window.removeEventListener("dragover", ignoreMiss);
      window.removeEventListener("drop", ignoreMiss);
    };
  }, []);

  return (
    <div>
      <label htmlFor="photos" className="text-[0.8125rem] text-cyan">
        Photos <span className="text-mist">(optional)</span>
      </label>
      <p id="photos-hint" className="mt-1 text-[0.9375rem] text-mist">
        Up to {MAX_PHOTOS}. References, or where on your body you want it.
      </p>

      <div
        className={`group relative mt-4 grid place-items-center rounded-sm px-4 text-center transition-colors duration-300 ease-out-expo focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-moon ${
          photos.length ? "min-h-20 py-4" : "min-h-52 py-8"
        } ${
          dragging && !locked
            ? "bg-ultramarine/30 text-moon"
            : `bg-deep/45 ${error ? "text-star" : "text-cyan/70"} ${locked ? "" : "hover:bg-deep/70 hover:text-cyan"}`
        }`}
      >
        {room > 0 && <DashedEdge />}
        <DropPrompt
          preparing={preparing}
          dragging={dragging}
          added={photos.length}
          room={room}
        />
        {/* Covers the whole box, so tapping or dropping anywhere works. It is
            never `disabled`, which would lose keyboard focus. */}
        <input
          ref={inputRef}
          id="photos"
          type="file"
          accept="image/*"
          multiple
          aria-disabled={locked}
          aria-invalid={Boolean(error)}
          aria-describedby="photos-hint photos-problems"
          className={`absolute inset-0 size-full scroll-mt-32 opacity-0 ${
            preparing
              ? "cursor-wait"
              : locked
                ? "cursor-default"
                : "cursor-pointer file:cursor-pointer"
          }`}
          onClick={(event) => {
            if (locked) event.preventDefault();
          }}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            setDragging(false);
            if (locked) event.preventDefault();
          }}
          onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            // Lets the same photo be chosen again after removing it.
            event.target.value = "";
            if (files.length) add(files);
          }}
        />
      </div>

      <div id="photos-problems" role="status">
        {preparing && <span className="sr-only">Preparing photos…</span>}
        {room === 0 && <span className="sr-only">{fullMessage}</span>}
        {messages.map((message) => (
          <FieldError key={message}>{message}</FieldError>
        ))}
      </div>

      {photos.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {photos.map((photo, i) => (
            <li key={photo.preview}>
              {/* A local preview, which next/image can't optimise. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.preview}
                alt={`Photo ${i + 1}: ${photo.file.name}`}
                className="aspect-square w-full rounded-sm object-cover"
                onLoad={() => URL.revokeObjectURL(photo.preview)}
              />
              <button
                type="button"
                aria-label={`Remove photo ${i + 1}: ${photo.file.name}`}
                className="text-link min-h-11 cursor-pointer text-[0.9375rem]"
                onClick={() => {
                  remove(photo);
                  inputRef.current?.focus();
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
