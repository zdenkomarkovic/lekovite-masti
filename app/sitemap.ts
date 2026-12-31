import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getGallery } from "@/lib/get-home";
import { getProducts } from "@/lib/get-products";

export const revalidate = 60;

// Next ne escape-uje URL slike u XML-u, a Sanity URL sadrži "&"
const imageUrl = (src: string) => new URL(src, SITE_URL).href.replaceAll("&", "&amp;");

// Bez lastModified: datum builda nije datum izmene sadržaja
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, gallery] = await Promise.all([getProducts(), getGallery()]);
  return [
    {
      url: SITE_URL,
      images: gallery.map((g) => imageUrl(g.src)),
    },
    { url: `${SITE_URL}/kontakt` },
    ...products.map((p) => ({
      url: `${SITE_URL}/masti/${p.slug}`,
      images: [p.image, ...p.gallery].filter((i) => i.src).map((i) => imageUrl(i.src)),
    })),
  ];
}
