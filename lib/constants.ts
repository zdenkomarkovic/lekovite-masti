export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NODE_ENV === "production"
    ? "https://www.lekovitemasti.rs"
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_NAME = "Lekovite masti - Marina";

export const SITE_DESCRIPTION =
  "100% prirodne domaće lekovite masti: guščija, jazavčeva, magareća, nojeva, jareća i zečija mast i kozji loj. Poručivanje preko korpe, pozivom ili SMS-om, slanje brzom poštom, plaćanje pouzećem.";

export const PHONE_DISPLAY = "062 121 1857";
export const PHONE_TEL = "0621211857";
export const CONTACT_EMAIL = "cvetkovicmarina39@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/prirodne_lekovite_masti/";
export const INSTAGRAM_HANDLE = "@prirodne_lekovite_masti";

export const GALLERY = [
  { src: "/slike/baner.webp", alt: "Lekovite masti – narodna medicina, 062 121 1857", wide: true },
  { src: "/slike/pusaci.webp", alt: "Duvanski dim i pluća – način primene za pušače" },
  { src: "/slike/kako-se-koristi.webp", alt: "Kako se koristi mast – spolja i unutra" },
  { src: "/slike/noj-krema.webp", alt: "Nojeva mast – ublažava bolove u zglobovima i mišićima" },
  { src: "/slike/jazavac-dimnjacar.webp", alt: "Mast od jazavca – plućni dimnjačar" },
];
