// Tekst za pocetnu stranicu, sastavljen iz onoga sto pise na slikama proizvoda

export type Use = {
  title: string;
  text: string;
  items: string[];
  /** slug-ovi proizvoda iz lib/products.ts */
  products: string[];
};

export const USES: Use[] = [
  {
    title: "Kašalj, prehlada i disajne tegobe",
    text: "U narodnoj medicini domaće masti se najčešće utrljavaju na grudi i leđa kada muče kašalj i prehlada. Toplota i masaža prijaju i pomažu da se lakše diše.",
    items: ["Kašalj i bronhitis", "Prehlada i virusi", "Lakše disanje kod prehlade"],
    products: ["guscija-mast", "jazavceva-mast", "jareca-mast", "kozji-loj"],
  },
  {
    title: "Nega suve i ispucale kože",
    text: "Masti hrane i štite kožu, naročito zimi kada se suši i puca. Nanose se u tankom sloju na ruke, usne, lice i ostala suva mesta.",
    items: ["Ispucale ruke i usne", "Ojed kod beba", "Suvi obrazi i koža zimi"],
    products: ["guscija-mast", "kozji-loj", "jareca-mast", "nojeva-mast"],
  },
  {
    title: "Bolesti i oštećenja kože",
    text: "Magareća mast je poznata po pomoći kod bolesti kože, a nojeva se tradicionalno koristi za brže zarastanje manjih oštećenja i ublažavanje svraba.",
    items: ["Ekcem i psorijaza", "Manje rane, posekotine i ogrebotine", "Opekotine, i one od sunca"],
    products: ["magareca-mast", "nojeva-mast"],
  },
  {
    title: "Zglobovi, mišići i leđa",
    text: "Nojeva mast se koristi za masažu bolnih mesta. Lako prodire u kožu i tradicionalno se primenjuje i posle sportskih povreda.",
    items: ["Reuma, artritis i giht", "Išijas, bolovi u leđima i vratu", "Uganuća, istegnuća i grčevi"],
    products: ["nojeva-mast"],
  },
  {
    title: "Upale, čirevi i trnje u koži",
    text: "Zečija mast se u narodnoj medicini koristi kao obloga, za brže sazrevanje gnojnih upalnih procesa na koži i ispod nje.",
    items: ["Čirevi i rane", "Urasli nokti", "Vađenje trnja iz kože"],
    products: ["zecija-mast"],
  },
  {
    title: "Vene, cirkulacija i hemoroidi",
    text: "Nojeva mast se primenjivala kod osećaja teških i otečenih nogu, a jazavčeva se spolja koristi kod hemoroida, za ublažavanje bola i svraba.",
    items: ["Proširene vene i ispucali kapilari", "Teške i otečene noge", "Hemoroidi i fisure"],
    products: ["nojeva-mast", "jazavceva-mast"],
  },
  {
    title: "Nežna nega za decu",
    text: "Kozji loj je domaći, bez mirisa i dodataka. Koristi se za nežnu masažu posle kupanja i za opuštanje pred spavanje.",
    items: ["Osetljiva dečija koža", "Masaža grudi, leđa i celog tela", "Opuštanje pred spavanje"],
    products: ["kozji-loj"],
  },
  {
    title: "Glavobolja",
    text: "Nojeva mast se, u kombinaciji sa biljnim ekstraktima poput eukaliptusa, mente ili ruzmarina, utrljava na slepoočnice i ispod nosa.",
    items: ["Utrljavanje na slepoočnice", "Uz eukaliptus, mentu ili ruzmarin"],
    products: ["nojeva-mast"],
  },
];

export const HOW_TO: { title: string; steps: string[] }[] = [
  {
    title: "Utrljavanje na grudi i leđa",
    steps: [
      "Mast blago zagrejte.",
      "Utrljajte je na grudi i leđa pre spavanja.",
      "Pokrijte pamučnom krpom ili peškirom da se toplota zadrži.",
    ],
  },
  {
    title: "Nega kože i masaža",
    steps: [
      "Kožu operite i dobro osušite.",
      "Nanesite tanak sloj na suvo ili ispucalo mesto.",
      "Kod bolnih zglobova i mišića umasirajte laganim kružnim pokretima.",
    ],
  },
  {
    title: "Obloga (zečija mast)",
    steps: [
      "Premažite mast na zahvaćeno mesto.",
      "Preko stavite čistu, suvu gazu.",
      "Zatim najlonsku foliju.",
      "Učvrstite zavojem ili flasterom.",
    ],
  },
  {
    title: "Unutrašnja upotreba (samo odrasli)",
    steps: [
      "Jedna kafena kašičica ujutru, na prazan stomak.",
      "Može se rastopiti u toplom mleku ili čaju sa medom.",
      "Najduže 10–14 dana, zatim obavezna pauza.",
    ],
  },
];

export const PRECAUTIONS = [
  "Za decu se preporučuje isključivo spoljna upotreba.",
  "Pre prve upotrebe proverite na alergije, na malom delu kože.",
  "Ne koristiti kod povišene temperature.",
  "Čuvati u frižideru.",
];
