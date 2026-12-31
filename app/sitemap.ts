import type { MetadataRoute } from "next";
import { GALLERY, SITE_URL } from "@/lib/constants";
import { getProducts } from "@/lib/get-products";

export const revalidate = 60;

// Next ne escape-uje URL slike u XML-u, a Sanity URL sadrži "&"
const imageUrl = (src: string) => new URL(src, SITE_URL).href.replaceAll("&", "&amp;");

// Bez lastModified: datum builda nije datum izmene sadržaja
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    {
      url: SITE_URL,
      images: GALLERY.map((g) => `${SITE_URL}${g.src}`),
    },
    { url: `${SITE_URL}/kontakt` },
    ...products.map((p) => ({
      url: `${SITE_URL}/masti/${p.slug}`,
      images: [p.image, ...p.gallery].filter((i) => i.src).map((i) => imageUrl(i.src)),
    })),
  ];
}
