import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/validations";
import { isRateLimited, sendMail } from "@/lib/mail";
import { getFreshProducts } from "@/lib/get-products";

// POST /api/order - porudzbina iz korpe

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const din = (n: number) => `${n.toLocaleString("sr-RS")} din`;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Neispravan zahtev.", 400);

  if (body.website) return NextResponse.json({ ok: true });

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Neispravni podaci.", 400);

  const { items, name, phone, email, address, city, zip, note } = parsed.data;

  // Cene se uvek racunaju na serveru, nikad se ne uzimaju od klijenta
  const products = await getFreshProducts().catch(() => null);
  if (!products) return fail("Porudžbina nije poslata. Pozovite ili pošaljite SMS.", 502);

  let total = 0;
  const lines: string[] = [];
  for (const { slug, qty } of items) {
    const p = products.find((x) => x.slug === slug);
    if (!p?.price) return fail("Neki proizvod iz korpe više nije dostupan.", 400);
    total += p.price * qty;
    lines.push(`- ${p.name} (${p.size}) x ${qty} = ${din(p.price * qty)}`);
  }

  if (isRateLimited(request, "order")) {
    return fail("Previše porudžbina. Pokušajte ponovo za nekoliko minuta.", 429);
  }

  const sent = await sendMail({
    subject: `Nova porudžbina: ${name} (${din(total)})`,
    text: [
      "NOVA PORUDŽBINA SA SAJTA",
      "",
      ...lines,
      "",
      `Ukupno (bez poštarine): ${din(total)}`,
      "Plaćanje: pouzećem",
      "",
      `Ime i prezime: ${name}`,
      `Telefon: ${phone}`,
      `Email: ${email || "-"}`,
      `Adresa: ${address}, ${zip} ${city}`,
      `Napomena: ${note || "-"}`,
    ].join("\n"),
    ...(email && { replyTo: { email, name } }),
  });

  if (!sent) return fail("Porudžbina nije poslata. Pozovite ili pošaljite SMS.", 502);
  return NextResponse.json({ ok: true });
}
