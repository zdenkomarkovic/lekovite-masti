import { defineArrayMember, defineField, defineType } from "sanity";
import { slugify } from "../lib/utils";

const lines = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
  });

const image = {
  type: "image" as const,
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Opis slike",
      description: "Kratko šta je na slici (za Google i slabovide)",
      type: "string",
    }),
  ],
};

export const product = defineType({
  name: "product",
  title: "Proizvod",
  type: "document",
  groups: [
    { name: "osnovno", title: "Osnovno", default: true },
    { name: "slike", title: "Slike" },
    { name: "tekst", title: "Tekst na stranici" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Naziv",
      type: "string",
      group: "osnovno",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Adresa stranice",
      description:
        "Kliknite „Generate“. Ne menjajte kasnije: menja se link ka proizvodu.",
      type: "slug",
      group: "osnovno",
      options: { source: "name", slugify },
      validation: (r) =>
        r.required().custom((v) =>
          !v?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.current)
            ? true
            : "Samo mala slova bez kvačica, brojevi i crtice"
        ),
    }),
    defineField({
      name: "size",
      title: "Pakovanje",
      description: "Npr. 100 g",
      type: "string",
      group: "osnovno",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Cena (din)",
      description: "Ostavite prazno za „Cena na upit“",
      type: "number",
      group: "osnovno",
      validation: (r) => r.integer().positive(),
    }),
    defineField({
      name: "order",
      title: "Redosled",
      description: "Manji broj se prikazuje prvi",
      type: "number",
      group: "osnovno",
    }),
    defineField({
      name: "tagline",
      title: "Podnaslov",
      type: "string",
      group: "osnovno",
    }),
    defineField({
      name: "short",
      title: "Kratak opis",
      description: "Za karticu na početnoj i za Google",
      type: "text",
      rows: 3,
      group: "osnovno",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Glavna slika",
      description: "Najbolje kvadratna",
      ...image,
      group: "slike",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "gallery",
      title: "Ostale slike",
      type: "array",
      group: "slike",
      of: [defineArrayMember(image)],
    }),
    defineField({
      name: "intro",
      title: "Uvodni tekst",
      description: "Svaka stavka je jedan pasus",
      type: "array",
      group: "tekst",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    { ...lines("benefits", "Prednosti (lista sa kvačicama)"), group: "tekst" },
    defineField({
      name: "uses",
      title: "Za šta se koristi",
      type: "array",
      group: "tekst",
      of: [
        defineArrayMember({
          name: "use",
          title: "Kartica",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Naslov", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", title: "Tekst", type: "text", rows: 3 }),
            lines("items", "Stavke"),
          ],
        }),
      ],
    }),
    defineField({
      name: "how",
      title: "Kako se koristi",
      type: "array",
      group: "tekst",
      of: [
        defineArrayMember({
          name: "howTo",
          title: "Način primene",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Naslov", type: "string", validation: (r) => r.required() }),
            lines("steps", "Koraci"),
          ],
        }),
      ],
    }),
    { ...lines("care", "Čuvanje i mere opreza"), group: "tekst" },
  ],
  orderings: [{ title: "Redosled", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "name", price: "price", size: "size", media: "image" },
    prepare: ({ title, price, size, media }) => ({
      title,
      subtitle: `${price ? `${price} din` : "Cena na upit"} · ${size ?? ""}`,
      media,
    }),
  },
});
