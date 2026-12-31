// Jednokratno prebacivanje početnih proizvoda u Sanity:
//   npx sanity exec scripts/seed-sanity.ts --with-user-token
// Postojeći dokumenti se ne diraju, pa izmene iz Studija ostaju.
import { createReadStream } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { DEFAULT_PRODUCTS, type Img } from "../lib/products";

const client = getCliClient({ apiVersion: "2026-01-01" });

async function upload(img: Img, key?: string) {
  const file = join(process.cwd(), "public", img.src);
  const asset = await client.assets.upload("image", createReadStream(file), {
    filename: basename(file),
  });
  return {
    _type: "image",
    ...(key && { _key: key }),
    alt: img.alt,
    asset: { _type: "reference", _ref: asset._id },
  };
}

async function main() {
  for (const [i, p] of DEFAULT_PRODUCTS.entries()) {
    const _id = `product-${p.slug}`;
    if (await client.getDocument(_id)) {
      console.log(`preskačem (već postoji): ${p.name}`);
      continue;
    }

    const gallery = [];
    for (const [n, g] of p.gallery.entries()) gallery.push(await upload(g, `g${n}`));

    await client.createIfNotExists({
      _id,
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: p.slug },
      size: p.size,
      price: p.price,
      order: (i + 1) * 10,
      tagline: p.tagline,
      short: p.short,
      image: await upload(p.image),
      gallery,
      intro: p.intro,
      benefits: p.benefits,
      uses: p.detail?.uses.map((u, n) => ({ _type: "use", _key: `u${n}`, ...u })),
      how: p.detail?.how.map((h, n) => ({ _type: "howTo", _key: `h${n}`, ...h })),
      care: p.detail?.care,
    });
    console.log(`ubačen: ${p.name}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
