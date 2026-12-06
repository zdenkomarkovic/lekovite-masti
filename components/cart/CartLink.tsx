"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/korpa"
      aria-label={count > 0 ? `Korpa, proizvoda: ${count}` : "Korpa"}
      className="relative flex h-11 w-11 items-center justify-center rounded-full bg-forest text-white transition hover:bg-forest-dark"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
        <path d="M2.5 3h2.6l2.4 11.2a1.8 1.8 0 0 0 1.8 1.4h8.4a1.8 1.8 0 0 0 1.8-1.4L21.5 7H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1 text-xs font-bold ring-2 ring-cream">
          {count}
        </span>
      )}
    </Link>
  );
}
