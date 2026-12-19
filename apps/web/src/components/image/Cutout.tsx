import { useId } from "react";
import Image from "next/image";
import type { CutoutAsset } from "@/lib/assets";

type CutoutProps = {
  asset: CutoutAsset;
  /** Shapes the placeholder silhouette while `asset.src` is empty. */
  kind: "artist" | "piece";
  /** Placeholder silhouette variant for pieces, so neighbours differ. */
  variant?: 0 | 1 | 2;
  /** Caption on the placeholder naming what goes here. */
  label?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export const PIECES = [
  "M200 22c96 8 164 86 158 196-5 100 34 176-26 236-58 54-176 48-238 0-62-50-56-148-46-232C60 120 108 14 200 22Z",
  "M212 30c106-8 168 108 130 218-28 82 22 168-58 218-78 50-196 14-226-74-24-78 30-132 22-210-8-88 40-144 132-152Z",
  "M194 12c70 0 106 70 98 150-7 70 48 128 30 216-18 90-80 116-140 110-70-8-110-74-92-158 14-62-12-128 8-198 16-70 46-120 96-120Z",
];

/* A three-quarter figure: head turned, hair gathered up, one shoulder dropping out of frame. */
const BUST =
  "M190 40C238 36 276 70 282 118l10 28-12 10c4 14 0 26-8 34-6 16-20 26-36 28l-2 44c42 10 96 30 122 68 24 34 36 100 40 170H0V318c30-22 80-36 132-46l18-28c-28-22-44-58-42-98 2-30 10-54 24-72-14-16-8-44 18-48 18-2 32 6 36 15Z";

/**
 * A transparent PNG cutout, or its designed placeholder: a painted
 * silhouette in the sky's colours with a caption naming the asset.
 * The slot takes the asset's aspect ratio and grows to its width.
 */
export default function Cutout({
  asset,
  kind,
  variant = 0,
  label,
  priority,
  sizes = "(min-width: 1024px) 40vw, 80vw",
  className,
}: CutoutProps) {
  const id = useId().replace(/:/g, "");
  const ratio = `${asset.width} / ${asset.height}`;

  if (asset.src) {
    return (
      <div
        className={`relative w-full ${className || ""}`}
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="fade-in object-contain object-bottom drop-shadow-[0_32px_40px_rgb(3_6_24/0.6)]"
        />
      </div>
    );
  }

  const shape = kind === "artist" ? BUST : PIECES[variant];

  return (
    <div
      role={asset.alt ? "img" : undefined}
      aria-label={asset.alt ? `${asset.alt} (image to come)` : undefined}
      aria-hidden={asset.alt ? undefined : true}
      className={`fade-in relative w-full ${className || ""}`}
      style={{ aspectRatio: ratio }}
    >
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMax meet"
        className="absolute inset-0 size-full overflow-visible"
      >
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor="var(--ultramarine)" />
            <stop offset="0.65" stopColor="var(--indigo)" />
            <stop offset="1" stopColor="var(--midnight)" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <path d={shape} />
          </clipPath>
        </defs>
        <path
          d={shape}
          fill={`url(#${id}-fill)`}
          style={{ filter: "drop-shadow(0 30px 36px rgb(3 6 24 / 0.55))" }}
        />
        {/* Painted hatching inside the silhouette. */}
        <g
          clipPath={`url(#${id}-clip)`}
          fill="none"
          strokeLinecap="round"
          opacity="0.5"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${60 + i * 52}c80 ${-30 + (i % 3) * 10} 160 30 240 0s160 ${-24 + (i % 2) * 18} 220 6`}
              stroke={i % 3 === 0 ? "var(--cyan)" : "var(--ultramarine)"}
              strokeWidth={i % 3 === 0 ? 2 : 3.5}
              strokeDasharray={i % 2 ? "26 10 8 10" : "14 12"}
            />
          ))}
        </g>
        <path
          d={shape}
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="1.5"
          strokeDasharray="2 7"
          strokeLinecap="round"
          opacity="0.8"
        />
        {kind === "piece" && (
          <g
            transform="translate(200 230)"
            fill="none"
            stroke="var(--moon)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          >
            <path d="M18-52a56 56 0 1 0 34 92 46 46 0 1 1-34-92Z" />
            <path
              d="M-6-14c.5 7 4 10.5 11 11-7 .5-10.5 4-11 11-.5-7-4-10.5-11-11 7-.5 10.5-4 11-11Z"
              fill="var(--moon)"
              stroke="none"
            />
          </g>
        )}
      </svg>
      {label && (
        <span className="absolute inset-x-0 bottom-[6%] flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-midnight/70 px-3 py-1.5 text-[0.75rem] tracking-[0.02em] text-mist">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-2.5 fill-moon"
            >
              <path d="M12 0c.7 6.4 5 11 12 12-7 1-11.3 5.6-12 12-.7-6.4-5-11-12-12C7 11 11.3 6.4 12 0Z" />
            </svg>
            {label}
          </span>
        </span>
      )}
    </div>
  );
}
