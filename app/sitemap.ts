import type { MetadataRoute } from "next";
import { GALLERY, SITE_URL } from "@/lib/constants";
import { PRODUCTS } from "@/lib/products";

// Bez lastModified: datum builda nije datum izmene sadržaja
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      images: GALLERY.map((g) => `${SITE_URL}${g.src}`),
    },
    { url: `${SITE_URL}/kontakt` },
    ...PRODUCTS.map((p) => ({
      url: `${SITE_URL}/masti/${p.slug}`,
      images: [p.image, ...p.gallery].map((i) => `${SITE_URL}${i.src}`),
    })),
  ];
}
