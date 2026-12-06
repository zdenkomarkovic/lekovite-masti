"use client";

import { useState } from "react";
import { contactFormSchema } from "@/lib/validations";
import { postForm } from "@/lib/post-form";
import { Field, Honeypot, TextArea } from "@/components/forms/Field";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string }>();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const check = contactFormSchema.safeParse(data);
    if (!check.success) {
      setResult({ ok: false, message: check.error.issues[0]?.message ?? "Proverite unete podatke." });
      return;
    }

    setSending(true);
    setResult(undefined);
    const error = await postForm("/api/contact", data);
    setSending(false);
    if (!error) form.reset();
    setResult({ ok: !error, message: error ?? "Hvala! Vaša poruka je poslata." });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Ime i prezime *" name="name" autoComplete="name" maxLength={100} />
      <Field label="Telefon *" name="phone" type="tel" autoComplete="tel" maxLength={20} />
      <Field label="Email (nije obavezan)" name="email" type="email" autoComplete="email" />
      <TextArea label="Poruka *" name="message" maxLength={2000} />
      <Honeypot />
      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:bg-forest-dark disabled:opacity-60"
      >
        {sending ? "Slanje..." : "Pošalji poruku"}
      </button>
      <p
        role="status"
        className={`text-center font-semibold ${result?.ok ? "text-forest" : "text-red-700"}`}
      >
        {result?.message}
      </p>
    </form>
  );
}
