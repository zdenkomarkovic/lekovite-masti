import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { AddToCart } from "@/components/cart/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { CallButtons } from "@/components/CallButtons";
import { PHONE_DISPLAY, PHONE_TEL, SITE_NAME, SITE_URL } from "@/lib/constants";
import { getProduct, getProducts } from "@/lib/get-products";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return buildMetadata({
    title: p.name,
    description: p.short,
    url: `${SITE_URL}/masti/${p.slug}`,
    image: p.image.src || undefined,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const detail = p.detail;
  const others = (await getProducts()).filter((x) => x.slug !== slug);
  const imageUrl = p.image.src && new URL(p.image.src, SITE_URL).href;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.short,
          sku: p.slug,
          brand: { "@type": "Brand", name: SITE_NAME },
          ...(imageUrl && { image: imageUrl }),
          ...(p.price && {
            offers: {
              "@type": "Offer",
              price: p.price,
              priceCurrency: "RSD",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/masti/${p.slug}`,
            },
          }),
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "Početna", item: SITE_URL },
            { name: p.name, item: `${SITE_URL}/masti/${p.slug}` },
          ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
        }}
      />

      <div className="container-x py-8">
        <nav className="text-sm text-bark-soft">
          <Link href="/" className="hover:text-forest">Početna</Link> /{" "}
          <Link href="/#proizvodi" className="hover:text-forest">Proizvodi</Link> /{" "}
          <span className="text-bark">{p.name}</span>
        </nav>
      </div>

      <section className="container-x grid gap-10 pb-12 md:grid-cols-2">
        <ProductGallery key={p.slug} images={[p.image, ...p.gallery]} />

        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-honey">
            100% prirodno · domaća izrada
          </p>
          <h1 className="text-4xl font-bold sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg text-bark-soft">{p.tagline}</p>

          <p className="mt-6 font-serif text-3xl font-bold text-forest">
            {p.price ? `${p.price.toLocaleString("sr-RS")} din` : "Cena na upit"}{" "}
            <span className="text-base font-normal text-bark-soft">/ {p.size}</span>
          </p>

          <div className="mt-6 space-y-4">
            {p.intro.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>

          {p.benefits && (
            <ul className="mt-6 space-y-2">
              {p.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-1 text-forest" aria-hidden>✔</span>
                  <span className="font-semibold">{b}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 rounded-2xl bg-parchment p-5">
            {p.price && <AddToCart slug={p.slug} className="mb-4 w-full text-lg" />}
            <p className="font-semibold">
              {p.price ? "Ili poručite" : "Poručite"} pozivom ili SMS-om na {PHONE_DISPLAY}
            </p>
            <p className="mb-4 text-sm text-bark-soft">
              Slanje brzom poštom na kućnu adresu, plaćanje pouzećem.
            </p>
            <CallButtons />
          </div>
        </div>
      </section>

      {detail && (
        <>
          {detail.uses.length > 0 && (
          <section className="bg-parchment">
            <div className="container-x py-12">
              <h2 className="text-center text-3xl font-bold">Za šta se koristi</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {detail.uses.map((u) => (
                  <article key={u.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-bark/5">
                    <h3 className="text-xl font-bold">{u.title}</h3>
                    <p className="mt-3 text-bark-soft">{u.text}</p>
                    {u.items && (
                      <ul className="mt-3 space-y-1">
                        {u.items.map((i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-forest" aria-hidden>✔</span>
                            {i}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
          )}

          {detail.how.length > 0 && (
            <section className="bg-forest text-cream">
              <div className="container-x py-12">
                <h2 className="text-center text-3xl font-bold">Kako se koristi</h2>
                <div className="mt-8 flex flex-wrap justify-center gap-6">
                  {detail.how.map((h) => (
                    <div key={h.title} className="w-full rounded-2xl bg-white/10 p-6 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                      <h3 className="text-lg font-bold">{h.title}</h3>
                      <ol className="mt-4 space-y-3">
                        {h.steps.map((step, i) => (
                          <li key={step} className="flex gap-3 text-cream/90">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-honey text-sm font-bold text-white" aria-hidden>
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {detail.care.length > 0 && (
            <section className="container-x py-12">
              <div className="mx-auto max-w-3xl rounded-2xl border-2 border-honey/60 bg-honey/10 p-6">
                <h2 className="text-center text-2xl font-bold">Čuvanje i mere opreza</h2>
                <ul className="mt-4 list-disc space-y-1 pl-5">
                  {detail.care.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </>
      )}

      <section className="bg-cream pb-16">
        <div className="container-x">
          <h2 className="text-2xl font-bold">Pogledajte i ostale masti</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/masti/${o.slug}`}
                  className="inline-block rounded-full bg-white px-4 py-2 font-semibold shadow-sm ring-1 ring-bark/10 hover:bg-forest hover:text-white"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            Poručivanje: <a className="font-bold text-forest" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
