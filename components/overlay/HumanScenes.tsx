"use client";

import Image from "next/image";

/**
 * Photography, in three registers:
 *  · an editorial contact sheet for the people act (paper, framed, matted)
 *  · the full-bleed hand-off, where the 3D watch becomes a physical watch
 *  · the closing portrait, letting the film end on a face rather than a product
 */
export default function HumanScenes() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[2]">
      {/* ——— people: a quiet contact sheet, matted on paper ——— */}
      <div
        data-inset
        className="invisible absolute inset-y-0 right-[4vw] hidden w-[29vw] flex-col justify-center gap-3 opacity-0 md:flex"
      >
        {[
          {
            src: "/media/couple-tea.jpg",
            alt: "An elderly Indian couple sharing tea at home, the watch on his wrist",
            label: "Raghav & Lakshmi · Mysuru",
          },
          {
            src: "/media/grandfather-walk.jpg",
            alt: "An elderly Indian man walking his neighbourhood, checking the watch on his wrist",
            label: "Shivanna · Hubballi",
          },
          {
            src: "/media/woman-speaking.jpg",
            alt: "An elderly Indian woman speaking quietly to the watch on her wrist",
            label: "Meera · Bengaluru",
          },
        ].map((p) => (
          <figure
            key={p.src}
            data-inset-item
            className="border border-black/10 bg-white p-1.5 opacity-0"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 29vw, 100vw"
                className="media-grade object-cover"
              />
            </div>
            <figcaption className="mono-label px-1 pt-2 !text-[#6b6b6b]">
              {p.label}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* ——— the hand-off: full-bleed wrist, then the person ——— */}
      <div
        data-photo="wrist"
        className="invisible absolute inset-0 overflow-hidden opacity-0"
      >
        <Image
          src="/media/wrist-macro.jpg"
          alt="Close-up of an elderly person's wrist wearing the VaniGrid smartwatch"
          fill
          sizes="100vw"
          className="media-grade object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/25 to-transparent" />
        <div className="scrim-b absolute inset-x-0 bottom-0 h-[52vh]" />
      </div>

      <div
        data-photo="portrait"
        className="invisible absolute inset-0 overflow-hidden opacity-0"
      >
        <Image
          src="/media/portrait-home.jpg"
          alt="An elderly Indian woman sitting calmly at home, wearing the VaniGrid smartwatch"
          fill
          sizes="100vw"
          className="media-grade object-cover object-[center_38%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
        <div className="scrim-b absolute inset-x-0 bottom-0 h-[48vh]" />
      </div>

    </div>
  );
}
