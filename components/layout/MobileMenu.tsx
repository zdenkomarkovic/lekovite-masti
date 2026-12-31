"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CallButtons } from "@/components/CallButtons";
import { useCart } from "@/components/cart/CartContext";

type Props = { items: { href: string; label: string }[] };

export function MobileMenu({ items }: Props) {
  const [open, setOpen] = useState(false);
  const { products } = useCart();
  const pathname = usePathname();
  const close = () => setOpen(false);

  // zatvori posle prelaska na drugu stranicu (i dugmetom "nazad")
  useEffect(() => setOpen(false), [pathname]);

  // dok je meni otvoren stranica iza se ne pomera, Esc zatvara
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // na sirokom ekranu meni ne postoji, pa se skrol mora vratiti
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const bar = "absolute left-0 h-0.5 w-6 rounded bg-bark transition-all duration-200";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobilni-meni"
        aria-label={open ? "Zatvori meni" : "Otvori meni"}
        className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-bark/15"
      >
        <span className="relative block h-4 w-6" aria-hidden>
          <span className={`${bar} ${open ? "top-[7px] rotate-45" : "top-0"}`} />
          <span className={`${bar} top-[7px] ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
        </span>
      </button>

      {open && (
        <>
          <div className="absolute inset-x-0 top-full h-dvh bg-black/50" onClick={close} aria-hidden />
          <div
            id="mobilni-meni"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-bark/10 bg-cream shadow-xl"
          >
            <div className="container-x py-4">
              <nav aria-label="Glavni meni">
                <ul className="divide-y divide-bark/10">
                  {items.map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} onClick={close} className="block py-3 text-lg font-semibold">
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <p className="mt-5 text-sm font-bold uppercase tracking-widest text-honey">Naše masti</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/masti/${p.slug}`}
                      onClick={close}
                      className={`block rounded-xl px-3 py-2 font-semibold ring-1 ring-bark/10 ${
                        pathname === `/masti/${p.slug}` ? "bg-forest text-white" : "bg-white"
                      }`}
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <CallButtons className="mt-6 flex-col pb-2" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
