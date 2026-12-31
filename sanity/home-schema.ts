import { defineArrayMember, defineField, defineType } from "sanity";

export const homeUses = defineType({
  name: "homeUses",
  title: "Za šta su masti",
  type: "document",
  fields: [
    defineField({
      name: "heading",
      title: "Naslov",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({ name: "intro", title: "Uvodni tekst", type: "text", rows: 3 }),
    defineField({
      name: "cards",
      title: "Kartice",
      description: "Redosled se menja prevlačenjem",
      type: "array",
      of: [
        defineArrayMember({
          name: "useCard",
          title: "Kartica",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Naslov", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", title: "Tekst", type: "text", rows: 4 }),
            defineField({ name: "items", title: "Stavke", type: "array", of: [defineArrayMember({ type: "string" })] }),
            defineField({
              name: "products",
              title: "Proizvodi",
              description: "Dugmad na dnu kartice",
              type: "array",
              // weak: proizvod može da se obriše iako je ovde naveden
              of: [defineArrayMember({ type: "reference", to: [{ type: "product" }], weak: true })],
              validation: (r) => r.unique(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Za šta su masti" }) },
});

export const homeGallery = defineType({
  name: "homeGallery",
  title: "Galerija",
  type: "document",
  fields: [
    defineField({
      name: "images",
      title: "Slike",
      description: "Redosled se menja prevlačenjem",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Opis slike", type: "string" }),
            defineField({
              name: "wide",
              title: "Široka slika (preko cele širine)",
              type: "boolean",
              initialValue: false,
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Galerija na početnoj" }) },
});
