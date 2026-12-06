"use client";

import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

/** Klik na "Poruči" dodaje proizvod i vodi direktno u korpu */
export function AddToCart({ slug, className = "" }: { slug: string; className?: string }) {
  const { add, ready } = useCart();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={!ready}
      onClick={() => {
        add(slug);
        router.push("/korpa");
      }}
      className={`rounded-full bg-forest px-6 py-3 font-semibold text-white shadow transition hover:bg-forest-dark disabled:opacity-60 ${className}`}
    >
      Poruči – dodaj u korpu
    </button>
  );
}
