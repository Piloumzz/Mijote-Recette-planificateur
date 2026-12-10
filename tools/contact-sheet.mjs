#!/usr/bin/env node
/* Mijote : planche de contrôle des images de recettes.
 *
 * Une image IA ratée (pizza montrée comme une salade, mousse au chocolat avec un jaune d'œuf) ne se voit
 * qu'en regardant. Ce script assemble les images en une seule planche légendée (id + nom de la recette)
 * pour les relire d'un coup d'œil, puis regénérer les mauvaises avec --ids x,y --force.
 *
 * Usage (depuis tools/, après npm install) :
 *   node contact-sheet.mjs                     # toutes les images de img/l/ -> img-src/_planche.jpg
 *   node contact-sheet.mjs --ids f04,d02,f12   # seulement ces recettes
 *   node contact-sheet.mjs --src img-src       # les originaux plutôt que les images publiées
 *   Options : --cols N (défaut 6)  --size N (largeur d'une vignette, défaut 300)  --out chemin
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const opt = (n, d) => { const k = argv.indexOf(`--${n}`); return k >= 0 && argv[k + 1] && !argv[k + 1].startsWith("--") ? argv[k + 1] : d; };
const COLS = Math.max(1, Number(opt("cols", 6)) || 6);
const W = Math.max(120, Number(opt("size", 300)) || 300), H = Math.round(W * 2 / 3), LABEL = 44;
const SRC = opt("src", "img/l");
const OUT = path.resolve(ROOT, opt("out", "img-src/_planche.jpg"));
const IDS = opt("ids", "") ? opt("ids").split(",").map(s => s.trim()).filter(Boolean) : null;

const recipes = vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data", "recipes.js"), "utf8") + "\n;RECIPES", {});
const names = Object.fromEntries(recipes.map(r => [r.id, r.name]));
const ext = SRC.startsWith("img-src") ? ".png" : ".webp";
const ids = (IDS || recipes.map(r => r.id)).filter(id => fs.existsSync(path.join(ROOT, SRC, id + ext)));
if (!ids.length) { console.error(`Aucune image trouvée dans ${SRC}/`); process.exit(1); }

const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const chars = Math.floor(W / 6.6);

const tiles = await Promise.all(ids.map(async (id, k) => {
  const img = await sharp(path.join(ROOT, SRC, id + ext)).resize(W, H, { fit: "cover" }).toBuffer();
  const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${LABEL}">
    <rect width="100%" height="100%" fill="#fff"/>
    <text x="6" y="17" font-family="sans-serif" font-size="14" font-weight="700" fill="#c2410c">${id}</text>
    <text x="6" y="36" font-family="sans-serif" font-size="11" fill="#222">${esc(cut(names[id] || "", chars))}</text></svg>`);
  const left = (k % COLS) * W, top = Math.floor(k / COLS) * (H + LABEL);
  return [{ input: img, left, top }, { input: label, left, top: top + H }];
}));

const rows = Math.ceil(ids.length / COLS);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
await sharp({ create: { width: COLS * W, height: rows * (H + LABEL), channels: 3, background: "#ffffff" } })
  .composite(tiles.flat()).jpeg({ quality: 82 }).toFile(OUT);
console.log(`${ids.length} image(s) -> ${path.relative(ROOT, OUT)}`);
