import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { isRateLimited, sendMail } from "@/lib/mail";

// POST /api/contact - poruka sa kontakt forme

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Neispravan zahtev.", 400);

  // Honeypot: ljudi ne vide ovo polje, botovi ga popune
  if (body.website) return NextResponse.json({ ok: true });

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Neispravni podaci.", 400);

  if (isRateLimited(request, "contact")) {
    return fail("Previše poruka. Pokušajte ponovo za nekoliko minuta.", 429);
  }

  const { name, phone, email, message } = parsed.data;
  const sent = await sendMail({
    subject: `Nova poruka sa sajta: ${name}`,
    text: `Ime: ${name}\nTelefon: ${phone}\nEmail: ${email || "-"}\n\nPoruka:\n${message}`,
    ...(email && { replyTo: { email, name } }),
  });

  if (!sent) return fail("Poruka nije poslata. Pozovite ili pošaljite SMS.", 502);
  return NextResponse.json({ ok: true });
}
