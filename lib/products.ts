// Tipovi i početni proizvodi. Pravi podaci se uređuju u Sanity Studiju (/studio);
// ovo se koristi samo za prvo ubacivanje i dok Sanity nema nijedan proizvod.
// Relativan import: fajl koristi i Sanity CLI skripta.
import { DETAILS, type Detail } from "./product-details";

export type Img = { src: string; alt: string; position?: string };

export type Product = {
  slug: string;
  name: string;
  size: string;
  /** undefined = cena na upit */
  price?: number;
  tagline: string;
  /** kratak opis za karticu i meta description */
  short: string;
  image: Img;
  /** naslovna slika po jedinstvenom sablonu (kvadratna, prikazuje se cela) */
  cover?: boolean;
  gallery: Img[];
  intro: string[];
  benefits?: string[];
  detail?: Detail;
};

export type CartProduct = Pick<Product, "slug" | "name" | "size" | "price" | "image">;

const BASE: Product[] = [
  {
    slug: "guscija-mast",
    name: "Guščija mast",
    size: "100 g",
    price: 1500,
    tagline: "Kvalitetna, žućkasta mast bez dodataka",
    short:
      "Domaća guščija mast – za disajne tegobe (kašalj, bronhitis) i negu kože: ispucale ruke i usne, ojed kod beba.",
    image: { src: "/slike/naslovna-guscija.webp", alt: "Guščija mast 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/guscija.webp", alt: "Uputstvo za upotrebu guščije masti" }],
    intro: [
      "Guščija mast je kvalitetna domaća mast, žućkaste boje, bez ikakvih dodataka. Prirodan je proizvod, bez veštačkih boja.",
    ],
    benefits: [
      "Kod disajnih tegoba (kašalj, bronhitis)",
      "Za negu kože – ispucale usne, ruke, ojed",
      "Prirodan proizvod",
      "Bez veštačkih boja i dodataka",
    ],
  },
  {
    slug: "jazavceva-mast",
    name: "Jazavčeva mast",
    size: "100 g",
    price: 1500,
    tagline: "Moćni prirodni melem protiv prehlade, kašlja i virusa",
    short:
      "Mast od jazavca – narodni lek iz prirode. Moćni prirodni melem protiv prehlade, kašlja i virusa.",
    image: { src: "/slike/naslovna-jazavceva.webp", alt: "Jazavčeva mast 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/jazavac.webp", alt: "Mast od jazavca 100 g" }, { src: "/slike/jazavac-suma.webp", alt: "Mast od jazavca – 100% prirodno" },
      { src: "/slike/jazavac-dimnjacar.webp", alt: "Mast od jazavca – plućni dimnjačar" }],
    intro: [
      "Mast od jazavca (melem) je narodni lek iz prirode – moćni prirodni melem protiv prehlade, kašlja i virusa. 100% prirodno, domaće izrade. Snaga prirode, spoj tradicije i prirode.",
    ],
    benefits: [
      "Protiv prehlade, kašlja i virusa",
      "Plućni dimnjačar",
      "100% prirodno",
    ],
  },
  {
    slug: "magareca-mast",
    name: "Magareća mast",
    size: "100 g",
    price: 1500,
    tagline: "Mnoga lekovita svojstva – pomoć kod bolesti kože",
    short:
      "Magareća mast, 100% prirodno. Mnoga lekovita svojstva, od kojih je glavna pomoć kod bolesti kože.",
    image: { src: "/slike/naslovna-magareca.webp", alt: "Magareća mast 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/magareca.webp", alt: "Magareća mast 100 g" }],
    intro: [
      "Magareća mast je 100% prirodna. Ima mnoga lekovita svojstva, od kojih je glavna pomoć kod bolesti kože.",
    ],
    benefits: ["Pomoć kod bolesti kože", "100% prirodno", "Čuvati u frižideru"],
  },
  {
    slug: "nojeva-mast",
    name: "Nojeva mast",
    size: "100 g",
    price: 1500,
    tagline: "Snaga prirode za Vaše zdravlje – prirodna pomoć za celo telo",
    short:
      "Nojeva mast – ublažava bolove u zglobovima i mišićima, pomaže kod reume, artritisa i išijasa, brzo zarasta kožu.",
    image: { src: "/slike/naslovna-nojeva.webp", alt: "Nojeva mast 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/noj.webp", alt: "Nojeva mast – tradicionalna primena" }, { src: "/slike/noj-krema.webp", alt: "Nojeva mast – utrljavanje" }],
    intro: [
      "Nojeva mast (i nojevo ulje) u narodnoj medicini najčešće se koristila za ublažavanje bolova u zglobovima i mišićima, kao i za brže zarastanje kože.",
      "Zbog visokog udela omega-3, omega-6 i omega-9 masnih kiselina, koje su po sastavu slične lipidima ljudske kože, ova mast lako prodire u tkiva i deluje protivupalno.",
      "Za bolove, rane, opekotine, ekcem, psorijazu i proširene vene. Prirodna pomoć za zdraviji život!",
    ],
    benefits: [
      "Ublažava bolove u zglobovima i mišićima",
      "Pomaže kod reume, artritisa i išijasa",
      "Brzo zarasta koža",
      "Deluje protivupalno",
      "Poboljšava cirkulaciju",
    ],
  },
  {
    slug: "jareca-mast",
    name: "Jareća mast",
    size: "100 g",
    price: 1000,
    tagline: "Prirodna pomoć za zdravlje cele porodice",
    short:
      "Jareća mast – ublažava kašalj i bronhitis, pomaže kod prehlade i groznice, hrani i štiti kožu. Prirodna i bez hemije.",
    image: { src: "/slike/naslovna-jareca.webp", alt: "Jareća mast 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/jareca.webp", alt: "Jareća mast – prirodna pomoć za zdravlje cele porodice" }],
    intro: [
      "Jareća mast je prirodna pomoć za zdravlje cele porodice. Prirodna i bez hemije – snaga prirode u svakoj teglici!",
    ],
    benefits: [
      "Ublažava kašalj i bronhitis",
      "Pomaže kod prehlade i groznice",
      "Hrani i štiti kožu",
      "Prirodna i bez hemije",
    ],
  },
  {
    slug: "zecija-mast",
    name: "Zečija mast",
    size: "30 g",
    price: 2000,
    tagline: "Čista zečija mast – 100% prirodna",
    short:
      "Čista zečija mast, 100% prirodna. Upalni procesi, urasli nokti, čirevi i rane, vađenje trnja u koži.",
    image: { src: "/slike/naslovna-zecija.webp", alt: "Zečija mast 30 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/zec.webp", alt: "Čista zečija mast 100% prirodna" }],
    intro: [
      "Nudim čistu zečiju mast. Čista zečija mast je 100% prirodna.",
      "U narodnoj medicini zečja mast ima lekovito dejstvo. Upotrebljava se za brže sazrevanje gnojnih upalnih procesa na koži i ispod nje.",
    ],
    benefits: [
      "Upalni procesi",
      "Urasli nokti",
      "Čirevi i rane",
      "Vađenje trnja u koži",
    ],
  },
  {
    slug: "kozji-loj",
    name: "Kozji loj",
    size: "100 g",
    price: 1000,
    tagline: "Nežna nega za decu – tradicionalna prirodna nega za celu porodicu",
    short:
      "Kozji loj – domaće, 100% prirodno, bez mirisa i dodataka. Nežna nega za decu i masaža.",
    image: { src: "/slike/naslovna-kozji-loj.webp", alt: "Kozji loj 100 g, 100% prirodno" },
    cover: true,
    gallery: [{ src: "/slike/koza-nova.webp", alt: "Kozji loj 100 g – nežna nega za decu" }, { src: "/slike/koza2.webp", alt: "Otopljen kozji loj" }],
    intro: [
      "Kozji loj – nežna nega za decu. Domaće, 100% prirodno, bez mirisa i dodataka. Tradicionalni recept.",
    ],
    benefits: [
      "Olakšava disanje kod prehlade i kašlja",
      "Nežna nega za osetljivu dečju kožu",
      "Štiti i hrani suvu, ispucalu kožu",
      "Neguje kožu ruku i lica zimi",
      "Pruža prirodnu zaštitu i opuštanje pre spavanja",
    ],
  },
];

export const DEFAULT_PRODUCTS: Product[] = BASE.map((p) => ({
  ...p,
  detail: DETAILS[p.slug],
}));
