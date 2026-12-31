"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CartProduct } from "@/lib/products";
import { MAX_QTY } from "@/lib/validations";

export type CartItem = { slug: string; qty: number };

type Cart = {
  products: CartProduct[];
  getProduct: (slug: string) => CartProduct | undefined;
  items: CartItem[];
  count: number;
  total: number;
  /** false dok se korpa ne ucita iz localStorage */
  ready: boolean;
  add: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const KEY = "korpa";
const CartContext = createContext<Cart | null>(null);

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n)));

function load(products: CartProduct[]): CartItem[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (i): i is CartItem =>
        products.some((p) => p.slug === i?.slug && p.price) && Number.isFinite(i?.qty)
    );
  } catch {
    return [];
  }
}

export function CartProvider({
  products,
  children,
}: {
  products: CartProduct[];
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(load(products));
    setReady(true);
    // sinhronizacija izmedju tabova
    const sync = (e: StorageEvent) => e.key === KEY && setItems(load(products));
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [products]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const getProduct = (slug: string) => products.find((p) => p.slug === slug);

  const cart: Cart = {
    products,
    getProduct,
    items,
    ready,
    count: items.reduce((s, i) => s + i.qty, 0),
    total: items.reduce((s, i) => s + (getProduct(i.slug)?.price ?? 0) * i.qty, 0),
    add: (slug) =>
      setItems((prev) =>
        prev.some((i) => i.slug === slug)
          ? prev.map((i) => (i.slug === slug ? { slug, qty: clamp(i.qty + 1) } : i))
          : [...prev, { slug, qty: 1 }]
      ),
    setQty: (slug, qty) =>
      setItems((prev) => prev.map((i) => (i.slug === slug ? { slug, qty: clamp(qty) } : i))),
    remove: (slug) => setItems((prev) => prev.filter((i) => i.slug !== slug)),
    clear: () => setItems([]),
  };

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart mora biti unutar CartProvider-a");
  return cart;
}
