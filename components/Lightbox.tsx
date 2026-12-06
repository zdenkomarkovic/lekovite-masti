"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Img } from "@/lib/products";

const SWIPE_PX = 40;

/** Prevlacenje prstom levo/desno; klik posle prevlacenja se ignorise */
export function useSwipe(go: (step: number) => void) {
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

export function Arrows({ go }: { go: (step: number) => void }) {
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

export const counterClass =
  "pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold text-white";

type Props = {
  images: Img[];
  index: number;
  open: boolean;
  go: (step: number) => void;
  onClose: () => void;
};

/** Slika preko celog ekrana: prevlacenje, strelice, klik ili Esc zatvara */
export function Lightbox({ images, index, open, go, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useSwipe(go);
  const current = images[index];
  const many = images.length > 1;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label={current?.alt}
      {...swipe.handlers}
      onClick={() => {
        if (!swipe.swiped.current) dialog.current?.close();
        swipe.swiped.current = false;
      }}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none touch-pan-y select-none overflow-hidden bg-black/90 p-0"
    >
      {open && current && (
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
              <span className={counterClass}>
                {index + 1} / {images.length}
              </span>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
