import { z } from "zod";

// ─── Zajednicki Zod Schemas ───────────────────────────────────────────────────
// Koristi ove schema-e kao gradivne blokove za forme i API validaciju

export const emailSchema = z
  .string()
  .email("Unesite ispravnu email adresu")
  .min(1, "Email je obavezan");

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[+]?[\d\s\-/().]{6,20}$/, "Unesite ispravan broj telefona");

export const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Neispravan slug format");

export const urlSchema = z.string().url("Unesite ispravnu URL adresu").optional();

const nameSchema = z.string().trim().min(2, "Unesite ime i prezime").max(100);
const optionalEmail = z.union([z.literal(""), emailSchema]).optional();

// ─── Kontakt Forma ────────────────────────────────────────────────────────────

export const contactFormSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  email: optionalEmail,
  message: z.string().trim().min(10, "Poruka mora imati najmanje 10 karaktera").max(2000),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// ─── Porudzbina ───────────────────────────────────────────────────────────────

export const MAX_QTY = 20;

export const customerSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  email: optionalEmail,
  address: z.string().trim().min(3, "Unesite ulicu i broj").max(150),
  city: z.string().trim().min(2, "Unesite mesto").max(80),
  zip: z.string().trim().regex(/^\d{5}$/, "Poštanski broj ima 5 cifara"),
  note: z.string().trim().max(1000).optional(),
});

export const orderSchema = customerSchema.extend({
  items: z
    .array(
      z.object({
        slug: slugSchema,
        qty: z.number().int().min(1).max(MAX_QTY),
      })
    )
    .min(1, "Korpa je prazna")
    .max(30),
});

// ─── Pagination ───────────────────────────────────────────────────────────────

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(10),
});

export type PaginationParams = z.infer<typeof paginationSchema>;
