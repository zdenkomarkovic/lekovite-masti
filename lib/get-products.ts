// Samo za server: proizvodi iz Sanity-ja
import { cache } from "react";
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { DEFAULT_PRODUCTS, type Img, type Product } from "./products";

/** Izmene iz Studija se vide na sajtu posle najviše ovoliko sekundi */
export const REVALIDATE = 60;

const QUERY = `*[_type == "product" && defined(slug.current)]
  | order(coalesce(order, 9999) asc, _createdAt asc) {
    name, "slug": slug.current, size, price, tagline, short,
    image, gallery, intro, benefits, uses, how, care
  }`;

export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
  hotspot?: { x: number; y: number };
};

type Row = {
  name?: string;
  slug: string;
  size?: string;
  price?: number;
  tagline?: string;
  short?: string;
  image?: SanityImage;
  gallery?: SanityImage[];
  intro?: string[];
  benefits?: string[];
  uses?: { title?: string; text?: string; items?: string[] }[];
  how?: { title?: string; steps?: string[] }[];
  care?: string[];
};

export const client = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: false })
  : null;

export function toImg(source: SanityImage, fallbackAlt: string): Img {
  const src = imageUrlBuilder({ projectId, dataset })
    .image(source)
    .width(1600)
    .fit("max")
    // bez ovoga Sanity šalje slabiji JPEG koji Next još jednom kompresuje
    .format("webp")
    .quality(100)
    .url();
  const { hotspot } = source;
  return {
    src,
    alt: source.alt || fallbackAlt,
    ...(hotspot && { position: `${hotspot.x * 100}% ${hotspot.y * 100}%` }),
  };
}

function toProduct(r: Row): Product {
  const name = r.name ?? r.slug;
  return {
    slug: r.slug,
    name,
    size: r.size ?? "",
    price: r.price ?? undefined,
    tagline: r.tagline ?? "",
    short: r.short ?? "",
    image: r.image?.asset ? toImg(r.image, name) : { src: "", alt: name },
    cover: true,
    gallery: (r.gallery ?? []).filter((g) => g.asset).map((g) => toImg(g, name)),
    intro: r.intro ?? [],
    benefits: r.benefits?.length ? r.benefits : undefined,
    detail: {
      uses: (r.uses ?? []).map((u) => ({ title: u.title ?? "", text: u.text ?? "", items: u.items })),
      how: (r.how ?? []).map((h) => ({ title: h.title ?? "", steps: h.steps ?? [] })),
      care: r.care ?? [],
    },
  };
}

async function load(options: { fresh?: boolean } = {}): Promise<Product[]> {
  if (!client) return DEFAULT_PRODUCTS;
  // greška se ne guta: Next tada zadržava poslednju ispravnu stranicu
  const rows = await client.fetch<Row[]>(
    QUERY,
    {},
    options.fresh ? { cache: "no-store" } : { next: { revalidate: REVALIDATE } }
  );
  // dok proizvodi nisu ubačeni u Sanity, sajt prikazuje početne
  return rows.length ? rows.map(toProduct) : DEFAULT_PRODUCTS;
}

export const getProducts = cache(() => load());

/** Bez keša, za obračun porudžbine */
export const getFreshProducts = () => load({ fresh: true });

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}
