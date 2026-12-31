"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";

type Item = { src: string; alt: string; wide?: boolean; position?: string };

/** Mreza slika; klik otvara preko celog ekrana gde se prevlaci kroz sve */
export function HomeGallery({ images }: { images: Item[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const go = (step: number) => setActive((i) => (i + step + images.length) % images.length);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {images.map((g, i) => (
          <li
            key={i}
            className={`relative overflow-hidden rounded-2xl ${
              g.wide ? "aspect-[1040/402] sm:col-span-2" : "aspect-square"
            }`}
          >
            <button
              type="button"
              className="group absolute inset-0 cursor-zoom-in"
              aria-label={`Uvećaj sliku: ${g.alt}`}
              onClick={() => {
                setActive(i);
                setOpen(true);
              }}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={g.wide ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                className="object-cover transition duration-300 group-hover:scale-105"
                style={{ objectPosition: g.position }}
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={active} open={open} go={go} onClose={() => setOpen(false)} />
    </>
  );
}
