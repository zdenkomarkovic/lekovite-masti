// Pravi naslovne slike proizvoda po istom sablonu (1200x1200).
// Pokretanje: node scripts/naslovne-slike.js
const sharp = require("sharp");
const fs = require("fs");

const W = 1200;
const PHOTO = { left: 36, top: 36, width: 744, height: 1128 };
const TEXT_X = 990; // sredina desne kolone

/** svetlija boja masti od guscije i nojeve */
const CREAM = { saturation: 0.62, brightness: 1.03 };
const TAG = { cx: 395, cy: 910, rotate: 4, width: 322, height: 146 };
/** za sisare na papiru stoji list umesto pera */
function leafTag(lines) {
  return { ...TAG, lines, leaf: true };
}

const PRODUCTS = [
  {
    file: "guscija",
    name: "Guščija",
    size: "100 g",
    // fotografija guske: slike-izvor/IZVORI.txt
    photo: () => jarScene({ source: "slike-izvor/guska.jpg", flop: true, width: 1180, x: -55, y: -95 }),
    tag: { cx: 395, cy: 910, rotate: 4, width: 322, height: 146, lines: ["GUŠČIJA", "MAST"] },
  },
  {
    file: "nojeva",
    name: "Nojeva",
    size: "100 g",
    source: "public/22009.jpg",
    crop: { left: 0, top: 448, width: 608, height: 900 },
    // prekriva natpise sa originala koji ulaze u kadar (koordinate unutar isecka)
    // natpis na papiru tegle (koordinate na gotovoj slici)
    tag: { cx: 395, cy: 910, rotate: 4, width: 322, height: 146, lines: ["NOJEVA", "MAST"] },
    patches: [
      { from: { left: 285, top: 195, width: 105, height: 125 }, to: { left: 405, top: 0, width: 203, height: 335 } },
      { from: { left: 290, top: 215, width: 60, height: 100 }, to: { left: 575, top: 35, width: 33, height: 110 } },
      { from: { left: 290, top: 215, width: 60, height: 100 }, to: { left: 575, top: 230, width: 33, height: 235 } },
    ],
  },
  {
    file: "jazavceva",
    name: "Jazavčeva",
    size: "100 g",
    photo: () => jarScene({ source: "public/22256.jpg", region: { left: 0, top: 330, width: 630, height: 520 }, width: 645, x: -10, y: -12 }, CREAM),
    tag: leafTag(["JAZAVČEVA", "MAST"]),
  },
  {
    file: "magareca",
    name: "Magareća",
    size: "100 g",
    photo: () => jarScene({ source: "slike-izvor/magarac.jpg", width: 480, x: 40, y: -22 }, CREAM),
    tag: leafTag(["MAGAREĆA", "MAST"]),
  },
  {
    file: "jareca",
    name: "Jareća",
    size: "100 g",
    photo: () => jarScene({ source: "public/21434.webp", region: { left: 575, top: 665, width: 215, height: 380 }, width: 470, x: 30, y: 0 }, CREAM),
    tag: leafTag(["JAREĆA", "MAST"]),
  },
  {
    file: "zecija",
    name: "Zečija",
    size: "30 g",
    photo: () => jarScene({ source: "slike-izvor/zec.jpg", width: 1230, x: -300, y: 0 }, CREAM),
    tag: leafTag(["ZEČIJA", "MAST"]),
  },
  {
    file: "kozji-loj",
    name: "Kozji",
    type: "LOJ",
    size: "100 g",
    photo: () => jarScene({ source: "public/22257.jpg", region: { left: 0, top: 55, width: 345, height: 600 }, width: 390, x: 70, y: 0 }, CREAM),
    tag: leafTag(["KOZJI", "LOJ"]),
  },
];

/** Zamucen deo pozadine sa mekim ivicama, preko natpisa */
async function makePatch(photo, { from, to }) {
  const fill = await sharp(photo).extract(from).resize(to.width, to.height, { fit: "fill" }).blur(14).png().toBuffer();
  const soft = Math.min(14, to.width / 7);
  const mask = Buffer.from(
    `<svg width="${to.width}" height="${to.height}"><defs><filter id="f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${soft}"/></filter></defs>
     <rect x="${Math.min(30, soft * 2)}" y="${to.top ? soft : -40}" width="${to.width + 40}" height="${to.height + (to.top ? -2 * soft : 15)}" rx="20" fill="#fff" filter="url(#f)"/></svg>`
  );
  const input = await sharp(fill).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  return { input, left: to.left, top: to.top };
}

function textLayer({ name, size, type = "MAST" }) {
  const t = (y, px, fill, content, extra = "") =>
    `<text x="${TEXT_X}" y="${y}" text-anchor="middle" font-family="Georgia, serif" font-size="${px}" fill="${fill}" ${extra}>${content}</text>`;
  const rule = (y) => `<rect x="${TEXT_X - 70}" y="${y}" width="140" height="4" rx="2" fill="#c98a2b"/>`;
  return Buffer.from(`<svg width="${W}" height="${W}" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="${W - 28}" height="${W - 28}" rx="34" fill="none" stroke="#c98a2b" stroke-width="5"/>
    ${rule(195)}
    ${t(335, name.length > 7 ? 72 : 86, "#3b2a1c", name, 'font-weight="bold"')}
    ${t(445, 100, "#3f5a2f", type, 'font-weight="bold" letter-spacing="2"')}
    ${rule(510)}
    <circle cx="${TEXT_X}" cy="725" r="118" fill="#3f5a2f"/>
    <circle cx="${TEXT_X}" cy="725" r="104" fill="none" stroke="#faf4e8" stroke-width="3"/>
    ${t(725, 64, "#faf4e8", "100%", 'font-weight="bold"')}
    ${t(772, 26, "#faf4e8", "PRIRODNO", 'letter-spacing="2"')}
    <rect x="${TEXT_X - 110}" y="940" width="220" height="82" rx="41" fill="#3b2a1c"/>
    ${t(996, 44, "#faf4e8", size, 'font-weight="bold"')}
  </svg>`);
}

/** Prekriva stari natpis na papiru bojom papira i ispisuje naziv masti */
async function tagLayers(image, { cx, cy, rotate, width, height, lines, leaf }) {
  const sample = async (left, top) => {
    const { data } = await sharp(image).extract({ left, top, width: 12, height: 12 }).resize(1, 1).raw().toBuffer({ resolveWithObject: true });
    return `rgb(${data[0]},${data[1]},${data[2]})`;
  };
  const from = await sample(cx - width / 2 - 2, cy + 40);
  const to = await sample(cx + width / 2 - 10, cy + 55);
  const turn = `rotate(${rotate} ${cx} ${cy})`;
  const paper = Buffer.from(`<svg width="${W}" height="${W}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>
    <filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect x="${cx - width / 2}" y="${cy - height / 2 + 9}" width="${width}" height="${height}" rx="18" fill="url(#g)" filter="url(#f)" transform="${turn}"/>
  </svg>`);
  // librsvg ne postuje textLength, pa se duzi nazivi ispisuju manjim slovima
  const line = (text, y, size) =>
    `<text x="${cx}" y="${y}" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-weight="bold" font-style="italic" font-size="${Math.min(size, Math.floor(430 / text.length))}" fill="#3a1d0e">${text}</text>`;
  const words = Buffer.from(`<svg width="${W}" height="${W}" xmlns="http://www.w3.org/2000/svg"><g transform="${turn}">
    ${line(lines[0], cy - 14, 70)}${line(lines[1], cy + 54, 76)}
  </g></svg>`);

  // zrno papira preko prekrivenog dela
  const grain = await sharp({ create: { width: W, height: W, channels: 3, background: "#808080", noise: { type: "gaussian", mean: 128, sigma: 22 } } })
    .blur(0.7)
    .ensureAlpha()
    .composite([{ input: paper, blend: "dest-in" }])
    .png()
    .toBuffer();

  const layers = [{ input: paper }, { input: grain, blend: "soft-light" }, { input: words }];
  if (leaf) layers.push(...(await leafLayers(image, turn, sample)));
  return layers;
}

/** Prekriva pero i crta dva lista */
async function leafLayers(image, turn, sample) {
  const from = await sample(250, 975);
  const to = await sample(505, 1062);
  const svg = (body) => Buffer.from(`<svg width="${W}" height="${W}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`);
  const cover = svg(`<defs><linearGradient id="g"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>
    <filter id="f" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <g transform="rotate(5 378 1028)"><rect x="252" y="986" width="256" height="84" rx="30" fill="url(#g)" filter="url(#f)"/></g>`);
  const blade = (angle) =>
    `<g transform="translate(378 1055) rotate(${angle})"><path d="M0 0 C -28 -18 -28 -52 0 -76 C 28 -52 28 -18 0 0 Z" fill="#3a1d0e"/><path d="M0 -6 L0 -64" stroke="#d9a866" stroke-width="3"/></g>`;
  return [{ input: cover }, { input: svg(`<g transform="${turn}">${blade(-48)}${blade(48)}</g>`) }];
}

/** Obris tegle sa naslovne slike nojeve masti (koordinate unutar fotografije) */
const JAR = "429,349 444,384 484,396 564,406 634,422 684,444 709,469 704,504 714,539 709,564 719,604 734,654 744,690 736,1012 684,1068 604,1092 484,1104 364,1102 244,1084 164,1048 134,1004 134,954 135,866 137,800 126,784 130,774 134,754 179,724 194,704 179,684 176,664 179,644 154,614 164,584 162,564 176,549 169,504 176,469 194,444 234,422 294,409 354,401 384,389 409,364";

/** Papir zadrzava originalnu boju i kad se mast posvetli */
const TAG_OUTLINE = "370,702 424,700 541,800 537,860 502,1068 470,1072 182,1016 169,994 207,806 262,764";

/** Ista tegla i isti sto za sve masti, menja se samo zivotinja u pozadini */
async function jarScene(animal, tint) {
  const TABLE = 580; // gornja ivica stola
  const { width, height } = PHOTO;
  const jarPhoto = await preparePhoto(PRODUCTS.find((p) => p.file === "nojeva"));
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="f"><feGaussianBlur stdDeviation="1.2"/></filter></defs><polygon points="${JAR}" fill="#fff" filter="url(#f)"/></svg>`);
  let jar = await sharp(jarPhoto).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  if (tint) {
    const keep = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="f"><feGaussianBlur stdDeviation="3"/></filter></defs><polygon points="${TAG_OUTLINE}" fill="#fff" filter="url(#f)"/></svg>`);
    const original = await sharp(jar).composite([{ input: keep, blend: "dest-in" }]).png().toBuffer();
    jar = await sharp(jar).modulate(tint).composite([{ input: original }]).png().toBuffer();
  }

  // fotografija zivotinje (ili njen deo), po potrebi okrenuta
  let cropped = sharp(animal.source);
  if (animal.region) cropped = cropped.extract(animal.region);
  const source = await cropped.png().toBuffer();
  const background = await sharp(source).resize(width, height, { fit: "cover" }).blur(30).png().toBuffer();
  const head = await placeAnimal(source, animal);

  // drveni sto sa senkom ispod tegle
  const wood = await sharp("public/21756.webp").extract({ left: 330, top: 255, width: 930, height: 215 }).resize(width, height - TABLE, { fit: "cover" }).sharpen({ sigma: 1.5 }).modulate({ brightness: 0.62, saturation: 1.45 }).png().toBuffer();
  const edge = Buffer.from(`<svg width="${width}" height="${height - TABLE}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.19" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const table = await sharp(wood).ensureAlpha().composite([{ input: edge, blend: "dest-in" }]).png().toBuffer();
  const shadow = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="s" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="20"/></filter></defs><ellipse cx="440" cy="1085" rx="350" ry="38" fill="#1c0f06" opacity="0.7" filter="url(#s)"/></svg>`);

  return sharp(background)
    .composite([head, { input: table, left: 0, top: TABLE }, { input: shadow }, { input: jar }])
    .png()
    .toBuffer();
}

/** Postavlja zivotinju na (x, y); ivice koje padaju unutar kadra se stapaju sa pozadinom */
async function placeAnimal(source, { flop = false, width, x, y }) {
  const resized = await sharp(source).flop(flop).resize({ width, kernel: "lanczos3" }).png().toBuffer();
  const { height } = await sharp(resized).metadata();
  const left = Math.max(0, -x);
  const top = Math.max(0, -y);
  const at = { left: Math.max(0, x), top: Math.max(0, y) };
  const w = Math.min(width - left, PHOTO.width - at.left);
  const h = Math.min(height - top, PHOTO.height - at.top);
  const SOFT = 70;
  const inner = {
    left: at.left > 0 ? SOFT : -SOFT,
    top: at.top > 0 ? SOFT : -SOFT,
    right: at.left + w < PHOTO.width ? w - SOFT : w + SOFT,
    bottom: at.top + h < PHOTO.height ? h - SOFT : h + SOFT,
  };
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><defs><filter id="f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${SOFT / 2.5}"/></filter></defs><rect x="${inner.left}" y="${inner.top}" width="${inner.right - inner.left}" height="${inner.bottom - inner.top}" fill="#fff" filter="url(#f)"/></svg>`);
  const input = await sharp(resized).extract({ left, top, width: w, height: h }).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  return { input, ...at };
}

/** Isecak sa originala, sa prekrivenim natpisima */
async function preparePhoto(p) {
  if (p.photo) return p.photo();
  let photo = await sharp(p.source).extract(p.crop).png().toBuffer();
  if (p.patches) {
    const layers = await Promise.all(p.patches.map((x) => makePatch(photo, x)));
    photo = await sharp(photo).composite(layers).png().toBuffer();
  }
  return sharp(photo).resize(PHOTO.width, PHOTO.height, { fit: "cover" }).png().toBuffer();
}

async function render(p) {
  const photo = await preparePhoto(p);

  const corners = Buffer.from(`<svg width="${PHOTO.width}" height="${PHOTO.height}"><rect width="100%" height="100%" rx="26" fill="#fff"/></svg>`);
  const framed = await sharp(photo)
    .resize(PHOTO.width, PHOTO.height, { fit: "cover" })
    .ensureAlpha()
    .composite([{ input: corners, blend: "dest-in" }])
    .png()
    .toBuffer();

  let image = await sharp({ create: { width: W, height: W, channels: 3, background: "#faf4e8" } })
    .composite([{ input: framed, left: PHOTO.left, top: PHOTO.top }, { input: textLayer(p) }])
    .png()
    .toBuffer();
  if (p.tag) image = await sharp(image).composite(await tagLayers(image, p.tag)).png().toBuffer();

  await sharp(image).webp({ quality: 88 }).toFile(`public/slike/naslovna-${p.file}.webp`);
}

(async () => {
  fs.mkdirSync("public/slike", { recursive: true });
  for (const p of PRODUCTS) await render(p);
  // pregled svih slika jedne pored druge (opciono: node scripts/naslovne-slike.js pregled.png)
  const out = process.argv[2];
  if (!out) return;
  const tiles = await Promise.all(
    PRODUCTS.map(async (p, i) => ({
      input: await sharp(`public/slike/naslovna-${p.file}.webp`).resize(600).toBuffer(),
      left: (i % 3) * 610,
      top: Math.floor(i / 3) * 610,
    }))
  );
  await sharp({ create: { width: 1820, height: Math.ceil(PRODUCTS.length / 3) * 610, channels: 3, background: "#222" } }).composite(tiles).png().toFile(out);
})();
