import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, SITE_NAME } from "@/lib/constants";
import { getProducts } from "@/lib/get-products";
import { InstagramIcon } from "@/components/InstagramIcon";

const PAGES = [
  { href: "/", label: "Početna" },
  { href: "/#proizvodi", label: "Proizvodi" },
  { href: "/#upotreba", label: "Za šta se koriste" },
  { href: "/#porucivanje", label: "Poručivanje i dostava" },
  { href: "/korpa", label: "Korpa" },
  { href: "/kontakt", label: "Kontakt" },
];

const heading = "mb-4 text-lg font-bold text-cream";
const link = "transition hover:text-honey";

export async function Footer() {
  const products = await getProducts();

  return (
    <footer className="border-t-4 border-honey bg-bark text-cream/75">
      <div className="container-x grid gap-10 py-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col items-center sm:items-start">
          <Link href="/" className="flex flex-col items-center gap-3 sm:items-start">
            <Image src="/logo-znak.svg" alt="" width={88} height={88} unoptimized />
            <span className="font-serif text-2xl font-bold leading-tight text-cream">
              Lekovite masti
              <span className="block text-xl font-normal italic text-honey">Marina</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm">
            100% prirodne domaće masti. Slanje brzom poštom na kućnu adresu,
            plaćanje pouzećem.
          </p>
        </div>

        <nav aria-label="Proizvodi">
          <h2 className={heading}>Proizvodi</h2>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/masti/${p.slug}`} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Stranice">
          <h2 className={heading}>Stranice</h2>
          <ul className="space-y-2">
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={link}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Poručivanje</h2>
          <p>Marina</p>
          <a href={`tel:${PHONE_TEL}`} className={`mt-1 block font-serif text-2xl font-bold text-cream ${link}`}>
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-1 block break-all text-sm ${link}`}>
            {CONTACT_EMAIL}
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-3 flex items-center justify-center gap-2 sm:justify-start ${link}`}
          >
            <InstagramIcon />
            Instagram
          </a>
          <a
            href={`sms:${PHONE_TEL}`}
            className="mt-5 inline-block rounded-full border-2 border-cream/70 px-5 py-2 text-sm font-semibold text-cream transition hover:border-honey hover:text-honey"
          >
            Pošalji SMS
          </a>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-x flex flex-col gap-2 py-5 text-center text-sm sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
          <p>
            Izrada sajta{" "}
            <a
              className="underline underline-offset-2 hover:text-honey"
              href="https://manikamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manikam Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
