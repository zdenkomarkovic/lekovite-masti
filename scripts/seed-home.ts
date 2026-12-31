// Jednokratno prebacivanje sekcija početne u Sanity:
//   npx sanity exec scripts/seed-home.ts --with-user-token
// Postojeći dokumenti se ne diraju.
import { createReadStream } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { DEFAULT_GALLERY, DEFAULT_USES } from "../lib/home-defaults";

const client = getCliClient({ apiVersion: "2026-01-01" });

async function main() {
  if (await client.getDocument("homeUses")) {
    console.log("preskačem (već postoji): Za šta su masti");
  } else {
    await client.createIfNotExists({
      _id: "homeUses",
      _type: "homeUses",
      heading: DEFAULT_USES.heading,
      intro: DEFAULT_USES.intro,
      cards: DEFAULT_USES.cards.map((c, i) => ({
        _type: "useCard",
        _key: `c${i}`,
        title: c.title,
        text: c.text,
        items: c.items,
        products: c.products.map((slug) => ({
          _type: "reference",
          _key: slug,
          _ref: `product-${slug}`,
          _weak: true,
        })),
      })),
    });
    console.log("ubačeno: Za šta su masti");
  }

  if (await client.getDocument("homeGallery")) {
    console.log("preskačem (već postoji): Galerija");
    return;
  }
  const images = [];
  for (const [i, g] of DEFAULT_GALLERY.entries()) {
    const file = join(process.cwd(), "public", g.src);
    const asset = await client.assets.upload("image", createReadStream(file), {
      filename: basename(file),
    });
    images.push({
      _type: "image",
      _key: `s${i}`,
      alt: g.alt,
      wide: Boolean(g.wide),
      asset: { _type: "reference", _ref: asset._id },
    });
  }
  await client.createIfNotExists({ _id: "homeGallery", _type: "homeGallery", images });
  console.log(`ubačena galerija: ${images.length} slika`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
