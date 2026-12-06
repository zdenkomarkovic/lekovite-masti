"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartContext";
import { getProduct } from "@/lib/products";
import { MAX_QTY, orderSchema } from "@/lib/validations";
import { postForm } from "@/lib/post-form";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { Field, Honeypot, TextArea } from "@/components/forms/Field";

const din = (n: number) => `${n.toLocaleString("sr-RS")} din`;
const qtyButton =
  "h-9 w-9 rounded-full bg-parchment text-xl font-bold leading-none hover:bg-honey/40 disabled:opacity-40";

export function CartView() {
  const { items, total, ready, setQty, remove, clear } = useCart();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), items };

    const check = orderSchema.safeParse(data);
    if (!check.success) {
      setError(check.error.issues[0]?.message ?? "Proverite unete podatke.");
      return;
    }

    setSending(true);
    setError("");
    const failed = await postForm("/api/order", data);
    setSending(false);
    if (failed) {
      setError(failed);
      return;
    }
    clear();
    setDone(true);
    window.scrollTo({ top: 0 });
  }

  if (!ready) return <p className="mt-10 text-center">Učitavanje korpe...</p>;

  // nova stavka u korpi posle porudzbine ponovo prikazuje korpu
  if (done && items.length === 0) {
    return (
      <div role="status" className="mx-auto mt-10 max-w-xl rounded-3xl bg-parchment p-8 text-center">
        <h2 className="text-2xl font-bold">Hvala na porudžbini!</h2>
        <p className="mt-3">
          Porudžbina je poslata. Paket stiže brzom poštom na Vašu adresu, a plaćate pouzećem.
        </p>
        <Link href="/" className="mt-6 inline-block font-semibold text-forest underline">
          Nazad na početnu
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-10 text-center">
        <p className="text-lg text-bark-soft">Vaša korpa je prazna.</p>
        <Link
          href="/#proizvodi"
          className="mt-6 inline-block rounded-full bg-forest px-6 py-3 font-semibold text-white hover:bg-forest-dark"
        >
          Pogledajte proizvode
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
      <section>
        <ul className="space-y-4">
          {items.map(({ slug, qty }) => {
            const p = getProduct(slug);
            if (!p?.price) return null;
            return (
              <li key={slug} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-bark/5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-parchment">
                  {p.image.src && (
                    <Image src={p.image.src} alt="" fill sizes="80px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/masti/${slug}`} className="font-serif text-lg font-bold hover:text-forest">
                    {p.name}
                  </Link>
                  <p className="text-sm text-bark-soft">
                    {p.size} · {din(p.price)}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      className={qtyButton}
                      onClick={() => setQty(slug, qty - 1)}
                      disabled={qty <= 1}
                      aria-label={`Smanji količinu: ${p.name}`}
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-bold">{qty}</span>
                    <button
                      type="button"
                      className={qtyButton}
                      onClick={() => setQty(slug, qty + 1)}
                      disabled={qty >= MAX_QTY}
                      aria-label={`Povećaj količinu: ${p.name}`}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(slug)}
                      className="text-sm text-red-700 underline"
                    >
                      Ukloni
                    </button>
                    <span className="ml-auto font-bold text-forest">{din(p.price * qty)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex justify-between rounded-2xl bg-parchment p-5 font-serif text-2xl font-bold">
          <span>Ukupno</span>
          <span>{din(total)}</span>
        </div>
        <p className="mt-2 text-sm text-bark-soft">Poštarina nije uračunata u iznos.</p>
        <Link href="/#proizvodi" className="mt-4 inline-block font-semibold text-forest underline">
          + Dodaj još proizvoda
        </Link>
      </section>

      <form
        onSubmit={onSubmit}
        noValidate
        className="space-y-4 rounded-3xl bg-white p-6 shadow-md ring-1 ring-bark/5 sm:p-8"
      >
        <h2 className="text-2xl font-bold">Podaci za dostavu</h2>
        <Field label="Ime i prezime *" name="name" autoComplete="name" maxLength={100} />
        <Field label="Telefon *" name="phone" type="tel" autoComplete="tel" maxLength={20} />
        <Field label="Ulica i broj *" name="address" autoComplete="street-address" maxLength={150} />
        <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
          <Field label="Poštanski broj *" name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} />
          <Field label="Mesto *" name="city" autoComplete="address-level2" maxLength={80} />
        </div>
        <Field label="Email (nije obavezan)" name="email" type="email" autoComplete="email" />
        <TextArea label="Napomena" name="note" maxLength={1000} />
        <Honeypot />
        <p className="font-semibold">Plaćanje: pouzećem · Slanje brzom poštom</p>
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-full bg-forest px-6 py-4 text-lg font-semibold text-white transition hover:bg-forest-dark disabled:opacity-60"
        >
          {sending ? "Slanje..." : "Pošalji porudžbinu"}
        </button>
        <p role="alert" className="text-center font-semibold text-red-700">
          {error}
        </p>
        <p className="text-center text-sm text-bark-soft">
          Možete poručiti i pozivom ili SMS-om:{" "}
          <a href={`tel:${PHONE_TEL}`} className="font-bold text-forest">
            {PHONE_DISPLAY}
          </a>
        </p>
      </form>
    </div>
  );
}
