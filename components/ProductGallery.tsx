"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Img } from "@/lib/products";

const SWIPE_PX = 40;

/** Prevlacenje prstom levo/desno; klik posle prevlacenja se ignorise */
function useSwipe(go: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  return {
    swiped,
    handlers: {
      onTouchStart: (e: React.TouchEvent) => {
        swiped.current = false;
        const t = e.touches[0];
        // sa dva prsta se zumira, to nije prevlacenje
        start.current = t && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      },
      onTouchEnd: (e: React.TouchEvent) => {
        const t = e.changedTouches[0];
        if (!start.current || !t) return;
        const dx = t.clientX - start.current.x;
        const dy = t.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
        swiped.current = true;
        go(dx < 0 ? 1 : -1);
      },
    },
  };
}

function Arrows({ go }: { go: (step: number) => void }) {
  const base =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-bark shadow-md transition hover:bg-forest hover:text-white";
  return (
    <>
      {[
        { step: -1, side: "left-3", icon: "‹", label: "Prethodna slika" },
        { step: 1, side: "right-3", icon: "›", label: "Sledeća slika" },
      ].map((a) => (
        <button
          key={a.step}
          type="button"
          aria-label={a.label}
          className={`${base} ${a.side}`}
          onClick={(e) => {
            e.stopPropagation();
            go(a.step);
          }}
        >
          {a.icon}
        </button>
      ))}
    </>
  );
}

const counter =
  "pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold text-white";

/** Velika slika sa strelicama i prevlacenjem, male slike ispod, klik otvara preko celog ekrana */
export function ProductGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const many = images.length > 1;
  const go = (step: number) => setActive((i) => (i + step + images.length) % images.length);
  const main = useSwipe(go);
  const full = useSwipe(go);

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
            dialog.current?.showModal();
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
            <span className={counter}>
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

      {/* ceo ekran: strelice na tastaturi, prevlacenje, klik ili Esc zatvara */}
      <dialog
        ref={dialog}
        aria-label={current.alt}
        {...full.handlers}
        onClick={() => {
          if (!full.swiped.current) dialog.current?.close();
          full.swiped.current = false;
        }}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none touch-pan-y select-none overflow-hidden bg-black/90 p-0"
      >
        {open && (
          <>
            <div className="absolute inset-x-2 bottom-16 top-16">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                draggable={false}
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <button
              type="button"
              className="absolute right-4 top-3 rounded-full bg-white px-4 py-2 font-semibold text-bark"
            >
              Zatvori ✕
            </button>
            {many && (
              <>
                <Arrows go={go} />
                <span className={counter}>
                  {active + 1} / {images.length}
                </span>
              </>
            )}
          </>
        )}
      </dialog>
    </div>
  );
}
