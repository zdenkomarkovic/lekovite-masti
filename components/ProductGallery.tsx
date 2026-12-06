"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrows, Lightbox, counterClass, useSwipe } from "@/components/Lightbox";
import type { Img } from "@/lib/products";

/** Velika slika sa strelicama i prevlacenjem, male slike ispod, klik otvara preko celog ekrana */
export function ProductGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const many = images.length > 1;
  const go = (step: number) => setActive((i) => (i + step + images.length) % images.length);
  const main = useSwipe(go);

  const current = images[active] ?? images[0];
  if (!current) return null;

  return (
    <div>
      <div
        {...main.handlers}
        className="relative aspect-square touch-pan-y select-none overflow-hidden rounded-3xl bg-parchment shadow-xl"
      >
        <button
          type="button"
          className="absolute inset-0 cursor-zoom-in"
          aria-label={`Uvećaj sliku: ${current.alt}`}
          onClick={() => {
            if (main.swiped.current) return;
            setOpen(true);
          }}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            fill
            priority={active === 0}
            draggable={false}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </button>
        {many && (
          <>
            <Arrows go={go} />
            <span className={counterClass}>
              {active + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Prikaži sliku: ${img.alt}`}
                aria-current={i === active}
                className={`relative block aspect-square w-full overflow-hidden rounded-xl bg-parchment ring-2 transition ${
                  i === active ? "ring-forest" : "ring-transparent hover:ring-honey"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                  style={{ objectPosition: img.position }}
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox images={images} index={active} open={open} go={go} onClose={() => setOpen(false)} />
    </div>
  );
}
