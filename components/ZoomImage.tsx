"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  position?: string;
  priority?: boolean;
};

/** Slika koja se na klik otvara uvecana. Roditelj mora biti `relative` sa zadatom visinom. */
export function ZoomImage({ src, alt, sizes, position, priority }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="group absolute inset-0 cursor-zoom-in"
        aria-label={`Uvećaj sliku: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition duration-300 group-hover:scale-105"
          style={{ objectPosition: position }}
        />
      </button>

      {/* klik bilo gde ili Esc zatvara */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onClose={() => setOpen(false)}
        aria-label={alt}
        className="m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out bg-black/90 p-0"
      >
        {open && (
          <>
            <div className="absolute inset-4 top-16">
              <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
            </div>
            <button
              type="button"
              className="absolute right-4 top-3 rounded-full bg-white px-4 py-2 font-semibold text-bark"
            >
              Zatvori ✕
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
