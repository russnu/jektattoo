import { MAX_PHOTOS } from "@/lib/inquiry/fields";

export const fullMessage = `All ${MAX_PHOTOS} photos added. Remove one to choose another.`;

type DropPromptProps = {
  preparing: boolean;
  dragging: boolean;
  added: number;
  room: number;
};

/** What the photo box says. Touch screens have nothing to drag, so they just choose. */
export default function DropPrompt({
  preparing,
  dragging,
  added,
  room,
}: DropPromptProps) {
  if (preparing) return <p className="text-mist">Preparing photos…</p>;
  if (room === 0)
    return <p className="text-[0.9375rem] text-mist">{fullMessage}</p>;

  const browse = (
    <span className="text-ink underline decoration-cyan/70 decoration-1 underline-offset-[0.25em] transition-colors duration-200 ease-out-expo group-hover:text-moon group-hover:decoration-moon">
      browse your files
    </span>
  );

  if (added > 0) {
    const more = room === 1 ? "1 more" : `up to ${room} more`;
    if (dragging) return <p className="text-moon">Drop to add</p>;
    return (
      <p className="text-mist">
        <span className="pointer-coarse:hidden">
          Drag in {more}, or {browse}
        </span>
        <span className="hidden text-ink pointer-coarse:inline">
          Choose {more}
        </span>
      </p>
    );
  }

  return (
    <div>
      <UploadMark lifted={dragging} />
      {dragging ? (
        // As tall as the text it replaces, so the box holds still.
        <p className="mt-4 grid min-h-15 place-items-center text-[1.1875rem] text-moon">
          Drop to add
        </p>
      ) : (
        <>
          <div className="mt-4 min-h-15 pointer-coarse:hidden">
            <p className="text-[1.1875rem] text-ink">Drag photos here</p>
            <p className="mt-1 text-mist">or {browse}</p>
          </div>
          <p className="mt-4 hidden text-[1.1875rem] text-ink pointer-coarse:block">
            Choose photos
          </p>
        </>
      )}
    </div>
  );
}

/** A photo with a moonlit arrow rising out of it. */
function UploadMark({ lifted }: { lifted: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 60"
      className="mx-auto h-14 fill-none stroke-current"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 14H4v42h56V14H43" />
      <path d="M4 47c12-14 20-9 28-2s18 3 28-5" />
      <path
        d="M32 36V4M24 12l8-8 8 8"
        className={`stroke-moon transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 ${lifted ? "-translate-y-0.5" : ""}`}
      />
    </svg>
  );
}

/** Round-capped dashes, like the site's other broken strokes. */
export function DashedEdge() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none stroke-current"
    >
      <rect
        width="100%"
        height="100%"
        rx="4"
        strokeWidth="1.5"
        strokeDasharray="10 7"
        strokeLinecap="round"
      />
    </svg>
  );
}
