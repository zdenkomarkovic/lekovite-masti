import Image from "next/image";
import Link from "next/link";
import { CartLink } from "@/components/cart/CartLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

const NAV = [
  { href: "/#proizvodi", label: "Proizvodi" },
  { href: "/#upotreba", label: "Za šta se koriste" },
  { href: "/#porucivanje", label: "Poručivanje" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-bark/10 bg-cream/95 backdrop-blur">
      <div className="container-x flex items-center justify-between gap-3 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Image src="/logo-znak.svg" alt="" width={44} height={44} priority unoptimized className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
          <span className="whitespace-nowrap font-serif text-base font-bold leading-tight sm:text-xl">
            Lekovite masti
            <span className="block text-base font-normal italic text-honey">Marina</span>
          </span>
        </Link>
        <nav className="hidden gap-6 text-sm font-semibold lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-forest">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a href={`tel:${PHONE_TEL}`} className="hidden text-sm font-bold hover:text-forest sm:inline">
            {PHONE_DISPLAY}
          </a>
          <CartLink />
          <MobileMenu items={NAV} />
        </div>
      </div>
    </header>
  );
}
