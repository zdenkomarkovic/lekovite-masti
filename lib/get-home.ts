// Samo za server: sekcije početne stranice iz Sanity-ja
import { cache } from "react";
import { client, REVALIDATE, toImg, type SanityImage } from "./get-products";
import { DEFAULT_GALLERY, DEFAULT_USES, type GalleryImage, type UsesSection } from "./home-defaults";

const options = { next: { revalidate: REVALIDATE } };

type UsesDoc = {
  heading?: string;
  intro?: string;
  cards?: { title?: string; text?: string; items?: string[]; products?: (string | null)[] }[];
} | null;

type GalleryDoc = { images?: (SanityImage & { wide?: boolean })[] } | null;

export const getUsesSection = cache(async (): Promise<UsesSection> => {
  if (!client) return DEFAULT_USES;
  const doc = await client.fetch<UsesDoc>(
    `*[_id == "homeUses"][0]{
      heading, intro,
      cards[]{ title, text, items, "products": products[]->slug.current }
    }`,
    {},
    options
  );
  if (!doc) return DEFAULT_USES;
  return {
    heading: doc.heading || DEFAULT_USES.heading,
    intro: doc.intro ?? "",
    cards: (doc.cards ?? []).map((c) => ({
      title: c.title ?? "",
      text: c.text ?? "",
      items: c.items ?? [],
      products: (c.products ?? []).filter((s): s is string => Boolean(s)),
    })),
  };
});

export const getGallery = cache(async (): Promise<GalleryImage[]> => {
  if (!client) return DEFAULT_GALLERY;
  const doc = await client.fetch<GalleryDoc>(`*[_id == "homeGallery"][0]{ images }`, {}, options);
  if (!doc) return DEFAULT_GALLERY;
  return (doc.images ?? [])
    .filter((i) => i.asset)
    .map((i) => ({ ...toImg(i, "Lekovite masti"), wide: i.wide }));
});
