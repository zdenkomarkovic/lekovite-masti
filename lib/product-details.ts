// Tekst za stranice proizvoda: za sta se koristi, kako se koristi i mere opreza.
// VAZNO: svaka mast ima SAMO ono sto pise na njenim slikama. Ne prenositi
// uputstva, doziranje ili upozorenja sa jedne masti na drugu.

export type Detail = {
  uses: { title: string; text: string; items?: string[] }[];
  how: { title: string; steps: string[] }[];
  care: string[];
};

const KIDS = "Za decu se preporučuje isključivo spoljna upotreba.";

export const DETAILS: Record<string, Detail> = {
  // slika 21452
  "guscija-mast": {
    uses: [
      {
        title: "Disajne tegobe",
        text: "Guščija mast se koristi kod disajnih tegoba.",
        items: ["Kašalj", "Bronhitis"],
      },
      {
        title: "Nega kože",
        text: "Koristi se za negu kože.",
        items: ["Ispucale ruke", "Ispucale usne", "Ojed kod beba"],
      },
    ],
    how: [
      { title: "Utrljavanje", steps: ["Utrljajte mast na grudi i leđa.", "Utoplite se."] },
      { title: "Unutrašnja upotreba", steps: ["Uzima se sa toplim mlekom ili medom."] },
    ],
    care: [
      "Ne koristiti kod povišene temperature.",
      "Provera na alergije.",
      KIDS,
      "Čuvati u frižideru.",
    ],
  },
  // slike 21796, 22053, 22151, 22256
  "jazavceva-mast": {
    uses: [
      {
        title: "Prehlada, kašalj i virusi",
        text: "Moćni prirodni melem protiv prehlade, kašlja i virusa. Plućni dimnjačar.",
      },
      {
        title: "Hemoroidi",
        text: "Primenjuje se i kod hemoroida. Sadrži omega-3 i omega-6 masne kiseline i vitamine A i E, uz protivupalno dejstvo.",
        items: [
          "Smanjenje upale i otoka",
          "Regeneracija tkiva kod fisura i iritacije",
          "Podmazivanje i ublažavanje bola",
          "Manje trenja, peckanja i svraba prilikom pražnjenja creva",
        ],
      },
    ],
    how: [
      {
        title: "Oralna primena (odrasli)",
        steps: [
          "Kašičica 2–3 puta dnevno.",
          "Oko 30 minuta pre obroka, na prazan stomak.",
          "Pije se sa toplim mlekom i medom, ili pomešana sa medom 1:1.",
          "Najduže 10–14 dana, zatim obavezna pauza.",
        ],
      },
    ],
    care: [],
  },
  // slika 21794
  "magareca-mast": {
    uses: [
      {
        title: "Bolesti kože",
        text: "Magareća mast ima mnoga lekovita svojstva, od kojih je glavna pomoć kod bolesti kože.",
      },
    ],
    how: [],
    care: ["Čuvati u frižideru."],
  },
  // slike 21581, 22009
  "nojeva-mast": {
    uses: [
      {
        title: "Bolovi u kostima, zglobovima i mišićima",
        text: "Koristila se za masažu kod reume, artritisa, gihta, išijasa, bolova u leđima i vratu, kao i kod sportskih povreda poput uganuća, istegnuća, grčeva i upale mišića.",
      },
      {
        title: "Kožna oboljenja i oštećenja",
        text: "Služila je za brže zarastanje manjih rana, posekotina, opekotina (uključujući opekotine od sunca) i ogrebotina, kao i za ublažavanje simptoma ekcema, psorijaze, svraba i izrazito suve, ispucale kože.",
      },
      {
        title: "Cirkulacija i proširene vene",
        text: "Primenjivala se za ublažavanje osećaja teških i otečenih nogu, poboljšanje periferne mikrocirkulacije i smanjenje vidljivosti ispucalih kapilara.",
      },
      {
        title: "Disajne tegobe i glavobolja",
        text: "U kombinaciji sa biljnim ekstraktima (poput eukaliptusa, mente ili ruzmarina) utrljavala se na grudi kod prehlade i problema sa plućima, ili na slepoočnice i ispod nosa radi ublažavanja glavobolje.",
      },
    ],
    how: [
      {
        title: "Kod prehlade i glavobolje",
        steps: [
          "Mast se kombinuje sa biljnim ekstraktom (eukaliptus, menta ili ruzmarin).",
          "Kod prehlade se utrljava na grudi.",
          "Kod glavobolje na slepoočnice i ispod nosa.",
        ],
      },
    ],
    care: [],
  },
  // slike 21434 / 21591
  "jareca-mast": {
    uses: [
      { title: "Kašalj i bronhitis", text: "Jareća mast ublažava kašalj i bronhitis." },
      { title: "Prehlada i groznica", text: "Pomaže kod prehlade i groznice." },
      { title: "Nega kože", text: "Hrani i štiti kožu. Prirodna je i bez hemije." },
    ],
    how: [],
    care: [],
  },
  // slika 21977
  "zecija-mast": {
    uses: [
      {
        title: "Za šta se upotrebljava",
        text: "U narodnoj medicini zečja mast ima lekovito dejstvo. Upotrebljava se za brže sazrevanje gnojnih upalnih procesa na koži i ispod nje.",
        items: ["Upalni procesi", "Urasli nokti", "Čirevi i rane", "Vađenje trnja iz kože"],
      },
    ],
    how: [
      {
        title: "Obloga",
        steps: [
          "Premažite mast na zahvaćeno mesto.",
          "Preko stavite čistu, suvu gazu.",
          "Zatim najlonsku foliju.",
          "Učvrstite.",
        ],
      },
    ],
    care: [],
  },
  // slike 22010, 22847
  "kozji-loj": {
    uses: [
      {
        title: "Prehlada i kašalj",
        text: "Tradicionalno se koristi za masažu grudi i leđa, za opuštanje i negu kod prehlade i kašlja. Olakšava disanje.",
      },
      {
        title: "Nežna dečija koža",
        text: "Nežna nega za osetljivu dečiju kožu. Bez mirisa i dodataka.",
      },
      {
        title: "Suva koža zimi",
        text: "Štiti i hrani suvu, ispucalu kožu.",
        items: ["Suvi obrazi", "Ruke i lice", "Usne"],
      },
    ],
    how: [
      { title: "Kod prehlade i kašlja", steps: ["Umasirajte na grudi i leđa."] },
      { title: "Masaža i nega", steps: ["Koristi se za masažu celog tela.", "Za negu nakon kupanja i opuštanje pred spavanje."] },
    ],
    care: [],
  },
};
