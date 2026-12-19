"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type Photo = {
  key: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

type PhotoCarouselProps = {
  photos: Photo[];
  /** Names the carousel for screen readers, e.g. the piece's title. */
  label: string;
};

/**
 * A piece's photos on one swipeable track, with thumbnails below. The first
 * photo sets the frame; the others fit inside it whole, never cropped.
 */
export default function PhotoCarousel({ photos, label }: PhotoCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [first] = photos;

  function show(index: number) {
    const list = track.current;
    list?.scrollTo({ left: index * list.clientWidth });
  }

  return (
    <div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={`Photos of ${label}`}
        onScroll={({ currentTarget: list }) =>
          setCurrent(Math.round(list.scrollLeft / list.clientWidth))
        }
        className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] lg:max-h-[calc(100svh-var(--header-h)-15rem)]"
        style={{ aspectRatio: `${first.width} / ${first.height}` }}
      >
        {photos.map((photo, i) => (
          <li key={photo.key} className="relative w-full shrink-0 snap-center">
            <Image
              src={photo.src ?? ""}
              alt={photo.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 56vw, 92vw"
              className="fade-in object-contain lg:object-left"
            />
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-3">
        {photos.map((photo, i) => (
          <li key={photo.key}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`Show photo ${i + 1} of ${photos.length}`}
              aria-current={i === current || undefined}
              className={`relative block size-16 cursor-pointer overflow-hidden border transition-[border-color,opacity] duration-300 ease-out-expo lg:size-20 ${i === current ? "border-moon" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image
                src={photo.src ?? ""}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
