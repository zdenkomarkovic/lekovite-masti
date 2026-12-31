import Image from "next/image";
import Link from "next/link";
import { AddToCart } from "@/components/cart/AddToCart";
import { ZoomImage } from "@/components/ZoomImage";
import { CallButtons } from "@/components/CallButtons";
import { HomeGallery } from "@/components/HomeGallery";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProducts } from "@/lib/get-products";
import { getGallery, getUsesSection } from "@/lib/get-home";
import { HOW_TO, PRECAUTIONS } from "@/lib/uses";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";

export const metadata = buildMetadata({
  description: SITE_DESCRIPTION,
  image: "/slike/jazavac-suma.webp",
});

const fmt = (n: number) => n.toLocaleString("sr-RS");

export default async function HomePage() {
  const [products, uses, gallery] = await Promise.all([
    getProducts(),
    getUsesSection(),
    getGallery(),
  ]);
  const names = new Map(products.map((p) => [p.slug, p.name]));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE_URL,
          telephone: "+381621211857",
          email: CONTACT_EMAIL,
          logo: `${SITE_URL}/logo.png`,
          sameAs: [INSTAGRAM_URL],
          priceRange: "1000–2000 RSD",
          areaServed: "RS",
          description: SITE_DESCRIPTION,
          image: `${SITE_URL}/slike/jazavac-suma.webp`,
        }}
      />

      <main>
        <section className="bg-parchment">
          <div className="container-x grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-honey">
                100% prirodno · domaća izrada
              </p>
              <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
                Lekovite masti – Marina
              </h1>
              <p className="mt-5 max-w-xl text-lg text-bark-soft">
                Domaće masti od prirodnih sastojaka. Za negu kože, utrljavanje i
                masažu, a pomažu kod kašlja, prehlade, virusa i još dosta toga.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#proizvodi"
                  className="inline-flex items-center rounded-full bg-honey px-6 py-3 font-semibold text-white shadow hover:brightness-95"
                >
                  Poruči online
                </a>
                <CallButtons />
              </div>
              <p className="mt-4 text-sm text-bark-soft">
                Poručivanje preko korpe, pozivom ili SMS-om · Dostava brzom poštom ·
                Plaćanje pouzećem
              </p>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-xl">
              <ZoomImage
                src="/slike/hero.webp"
                alt="Domaće lekovite masti u teglicama: nojeva, jareća, guščija i jazavčeva"
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
          </div>
        </section>

        <section id="proizvodi" className="container-x scroll-mt-20 py-16">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Naši proizvodi</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-bark-soft">
            Sve masti su domaće izrade, od prirodnih sastojaka.
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li
                key={p.slug}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-bark/5 transition hover:shadow-xl"
              >
              <Link
                href={`/masti/${p.slug}`}
                className="group flex flex-1 flex-col"
              >
                <div className="relative aspect-square bg-parchment">
                  {p.image.src ? (
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className={p.cover ? "object-contain" : "object-cover"}
                      style={{ objectPosition: p.slug === "guscija-mast" ? "50% 0%" : p.image.position }}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-4 text-center font-serif text-2xl text-bark-soft/70">
                      {p.name}
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="text-sm text-bark-soft">{p.size}</p>
                  <p className="mt-2 text-sm text-bark-soft">{p.short}</p>
                  <p className="mt-auto pt-4 font-serif text-2xl font-bold text-forest">
                    {p.price ? `${fmt(p.price)} din` : "Cena na upit"}
                  </p>
                  <span className="text-sm font-semibold text-honey group-hover:underline">
                    Pogledaj više →
                  </span>
                </div>
              </Link>
              <div className="px-5 pb-5">
                {p.price ? (
                  <AddToCart slug={p.slug} className="w-full" />
                ) : (
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="block rounded-full border-2 border-forest px-6 py-2.5 text-center font-semibold text-forest hover:bg-forest hover:text-white"
                  >
                    Pozovite za cenu
                  </a>
                )}
              </div>
              </li>
            ))}
          </ul>

        </section>

        <section id="upotreba" className="scroll-mt-20 bg-forest text-cream">
          <div className="container-x py-16">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">{uses.heading}</h2>
            {uses.intro && (
              <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-cream/85">{uses.intro}</p>
            )}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {uses.cards.map((u, n) => (
                <article key={n} className="flex flex-col rounded-2xl bg-white/10 p-6">
                  <h3 className="text-xl font-bold">{u.title}</h3>
                  <p className="mt-3 text-cream/85">{u.text}</p>
                  <ul className="mt-4 space-y-1">
                    {u.items.map((i, k) => (
                      <li key={k} className="flex gap-2">
                        <span className="text-honey" aria-hidden>✔</span>
                        {i}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {u.products.filter((slug) => names.has(slug)).map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`/masti/${slug}`}
                          className="inline-block rounded-full bg-cream px-3 py-1 text-sm font-semibold text-forest transition hover:bg-honey hover:text-white"
                        >
                          {names.get(slug)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="kako-se-koristi" className="scroll-mt-20 bg-parchment">
          <div className="container-x py-16">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">Kako se koristi</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_TO.map((h) => (
                <div key={h.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bark/5">
                  <h3 className="text-lg font-bold">{h.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {h.steps.map((step, i) => (
                      <li key={step} className="flex gap-3 text-bark-soft">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white" aria-hidden>
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-honey/60 bg-cream p-6">
              <h3 className="text-center text-lg font-bold">Važni saveti i mere opreza</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {PRECAUTIONS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-bark-soft">
                Mast je tradicionalni domaći proizvod i nije lek. Kod ozbiljnijih
                ili dugotrajnih tegoba obratite se lekaru.
              </p>
            </div>
          </div>
        </section>

        {gallery.length > 0 && (
          <section aria-label="Slike" className="container-x pt-16">
            <HomeGallery images={gallery} />
          </section>
        )}

        <section id="porucivanje" className="container-x scroll-mt-20 py-16 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Poručivanje i dostava</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-bark-soft">
            Dodajte proizvode u korpu i pošaljite porudžbinu, ili poručite pozivom
            i SMS-om na broj{" "}
            <a className="font-bold text-forest" href={`tel:${PHONE_TEL}`}>
              {PHONE_DISPLAY}
            </a>
            . Šaljemo brzom poštom na kućnu adresu, a plaćanje je pouzećem.
          </p>
          <div className="mt-8 flex justify-center">
            <CallButtons />
          </div>
          <p className="mt-6 font-serif text-xl">Marina</p>
        </section>
      </main>
    </>
  );
}
