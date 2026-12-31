// Početni sadržaj sekcija na početnoj. Pravi se uređuje u Studiju;
// ovo služi za prvo ubacivanje i dok dokument u Sanity-ju ne postoji.
// Relativan import: fajl koristi i Sanity CLI skripta.
import { USES, type Use } from "./uses";

export type UsesSection = { heading: string; intro: string; cards: Use[] };
export type GalleryImage = { src: string; alt: string; wide?: boolean; position?: string };

export const DEFAULT_USES: UsesSection = {
  heading: "Za šta su masti",
  intro:
    "Domaće masti od prirodnih sastojaka generacijama se koriste za negu kože, utrljavanje i masažu. Evo za šta se koja najčešće koristi u narodnoj medicini.",
  cards: USES,
};

export const DEFAULT_GALLERY: GalleryImage[] = [
  { src: "/slike/baner.webp", alt: "Lekovite masti – narodna medicina, 062 121 1857", wide: true },
  { src: "/slike/pusaci.webp", alt: "Duvanski dim i pluća – način primene za pušače" },
  { src: "/slike/kako-se-koristi.webp", alt: "Kako se koristi mast – spolja i unutra" },
  { src: "/slike/noj-krema.webp", alt: "Nojeva mast – ublažava bolove u zglobovima i mišićima" },
  { src: "/slike/jazavac-dimnjacar.webp", alt: "Mast od jazavca – plućni dimnjačar" },
];
