#!/usr/bin/env node
/* Génère data/store-prices.js : prix relevés chez Aldi et Lidl (France), tirés de la base
   collaborative Open Prices (Open Food Facts, licence ODbL).
   Usage :
     node tools/store-prices.mjs                 interroge l'API et réécrit data/store-prices.js
     node tools/store-prices.mjs --dry-run       affiche le résultat sans rien écrire
   Derrière un proxy HTTPS : NODE_USE_ENV_PROXY=1 (Node 22.21+). Node 20 ou plus, aucune dépendance.

   Méthode, pour chaque ingrédient :
   - la correspondance est écrite à la main dans RULES (catégorie de produit brut ou nom exact du
     produit), jamais devinée : « Lait » ne doit pas attraper « Pistaches au lait » ;
   - relevés en euros depuis SINCE ; prix remisé remplacé par le prix plein s'il est connu, sinon ignoré ;
   - prix retenu : médiane des relevés, ramenée à l'unité de data/catalog.js. */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = new URL("..", import.meta.url);
const OUT = fileURLToPath(new URL("data/store-prices.js", ROOT));
const API = "https://prices.openfoodfacts.org/api/v1/prices";
const SINCE = "2025-01-01";
const STORES = ["aldi", "lidl"];
/* Un écart plus grand avec le prix moyen signale presque toujours une erreur d'unité ou de produit. */
const RATIO = [0.3, 2.5];

/* clé de PRICES -> { cat : catégories Open Prices, names : noms de produits exacts (sans accents
   ni casse), w : poids moyen d'une pièce en grammes, u : poids moyen en grammes d'un article vendu
   à l'unité alors que Mijote compte en grammes, pcs : nombre de pièces dans l'article } */
const RULES = {
  "Ail|gousse": { cat: ["garlic"], w: 5 },
  "Aubergine|g": { cat: ["aubergines"] },
  "Avocat|pièce": { cat: ["avocados"] },
  "Banane|pièce": { cat: ["bananas", "cavendish-bananas"], w: 150 },
  "Betterave crue|g": { cat: ["beetroot"] },
  "Brocoli|g": { cat: ["broccoli"] },
  "Carotte|g": { cat: ["carrots"] },
  "Cerises|g": { cat: ["cherries"] },
  "Champignons de Paris|g": { cat: ["champignon-mushrooms"], names: ["champignon de paris", "champignons de paris"] },
  "Chou blanc|g": { cat: ["white-cabbage"] },
  "Citron vert|pièce": { cat: ["limes"], names: ["citron vert"], w: 80 },
  "Citron|pièce": { cat: ["lemons"], w: 120 },
  "Concombre|g": { cat: ["cucumbers"], u: 400 },
  "Courge butternut|g": { cat: ["butternut-squashes"] },
  "Courgette|g": { cat: ["zucchini"] },
  "Endive|g": { names: ["endives"] },
  "Fenouil|g": { cat: ["fennel-bulbs"] },
  "Gingembre frais|g": { cat: ["ginger"] },
  "Grenade|pièce": { cat: ["pomegranates"] },
  "Mangue|pièce": { cat: ["mangoes"] },
  "Navet|g": { cat: ["turnip"] },
  "Oignon rouge|pièce": { cat: ["red-onions"], w: 110 },
  "Oignon|pièce": { cat: ["onions", "yellow-onions"], w: 110, kgOnly: true },
  "Orange|pièce": { cat: ["oranges"], w: 200, kgOnly: true },
  "Zeste d'orange|pièce": { cat: ["oranges"], w: 200, kgOnly: true },
  "Panais|g": { cat: ["parsnip"] },
  "Patate douce|g": { cat: ["sweet-potatoes"], names: ["patate douce"] },
  "Poire|pièce": { cat: ["pears"], w: 170 },
  "Poireau|g": { cat: ["leeks"], names: ["poireau botte 1kg"] },
  "Poivron rouge|pièce": { cat: ["sweet-peppers"], names: ["poivrons panache origine espagne"], w: 180 },
  "Pomme de terre grenaille|g": { cat: ["grenaille-potatoes"], names: ["pomme de terre grenaille"] },
  "Pomme de terre|g": { cat: ["potatoes"], names: ["pommes de terre"] },
  "Pomme|pièce": { cat: ["apples", "golden-delicious-apples"], w: 170, kgOnly: true },
  "Pousses de soja|g": { names: ["mung bean sprouts"] },
  "Radis|g": { names: ["radis rose"] },
  "Roquette|g": { cat: ["rocket"] },
  "Tomates cerises|g": { cat: ["cherry-tomatoes"], names: ["tomates cerises", "tomates cerises allongees"] },
  "Tomate|g": { cat: ["tomatoes"], names: ["tomate ronde"] },
  "Échalote|pièce": { cat: ["shallots"], w: 30 },
  "Épinards frais|g": { cat: ["spinachs"] },

  "Abricots secs|g": { names: ["dried soft apricots"] },
  "Amandes|g": { names: ["amandes decortiquees", "amandes decortisueees usa"] },
  "Beurre de cacahuète|g": { names: ["beurre de cacahuetes", "beurre de cacahuetes crunchy", "beurre de cacahuetes smooth", "peanut butter", "smooth peanut butter"] },
  "Beurre|g": { names: ["beurre bio doux 250g", "beurre d'isigny doux", "beurre gastronomique doux", "le beurre tendre"] },
  "Blanc de poulet|g": { names: ["filet de poulet blanc", "filet de poulet jaune sans peau"] },
  "Cacahuètes|g": { names: ["cacahuetes", "cacahuetes grillees et salees", "cacahuetes - grillees salees", "cacahuetes grillees a sec", "cacahuetes grillees a sec dorees au four", "peanuts roasted & salted", "xxl erdnusse"] },
  "Cheddar|g": { names: ["cheddar rape"] },
  "Comté|g": { names: ["comte"] },
  "Coquillettes|g": { names: ["coquillettes 600g x3", "pate coquillettes"] },
  "Crème fraîche épaisse|g": { names: ["creme fraiche entiere 30%mg"] },
  "Crème liquide 30 %|ml": { names: ["creme fleurette entiere octueuse 30%"] },
  "Emmental râpé|g": { names: ["emmental rape", "emmental francais rape"] },
  "Farine de blé|g": { names: ["farine de ble t55", "farine de ble type 45"] },
  "Flocons d'avoine|g": { names: ["flocons d'avoine", "flocons d'avoine complets"] },
  "Fromage blanc|g": { names: ["fromage blanc 0%", "fromage blanc nature 0% mg"] },
  "Fromage de chèvre|g": { names: ["fromage de chevre frais", "sainte-maure"] },
  "Gnocchis|g": { names: ["gnocchi a poeler"] },
  "Graines de courge|g": { names: ["graines de courge"] },
  "Haricots rouges (boîte)|g": { names: ["red kidney beans"] },
  "Lait de coco|ml": { names: ["lait de coco", "lait de coco cremeux"] },
  "Lait|ml": { names: ["lait", "lait entier", "lait demi-ecreme"] },
  "Lardons|g": { names: ["lardons nature", "allumettes nature"] },
  "Lentilles corail|g": { names: ["lentilles corail", "bio lentilles corail"] },
  "Lentilles vertes|g": { names: ["lentilles vertes", "lentilles vertes hauts-de-france"] },
  "Mascarpone|g": { names: ["mascarpone"] },
  "Maïs (boîte)|g": { names: ["mais doux bio freshona"] },
  "Mozzarella|g": { names: ["mozzarella", "mozzarella 4x125g"] },
  "Noix|g": { names: ["cerneaux de noix", "walnusse"] },
  "Nouilles de riz|g": { names: ["rice noodles"] },
  "Olives noires|g": { names: ["olives noires entieres a la grecque"] },
  "Olives vertes|g": { names: ["grune oliven ohne stein"] },
  "Parmesan|g": { names: ["parmesan", "parmigiano reggiano"] },
  "Pavé de saumon|g": { names: ["8 paves de saumon asg", "paves de saumon asc"] },
  "Petits pois (boîte)|g": { names: ["erbsen fein"] },
  "Pois chiches (boîte)|g": { names: ["pois chiches"], maxQ: 300 },
  "Pruneaux|g": { names: ["pruneaux d'agen"] },
  "Pâte brisée|pièce": { names: ["pate brisee"], pcs: 1 },
  "Pâte feuilletée|pièce": { names: ["pate feuilletee pur beurre"], pcs: 1 },
  "Ravioles du Dauphiné|g": { names: ["raviole du dauphine"] },
  "Riz arborio|g": { names: ["risotto arborio"] },
  "Riz basmati|g": { names: ["riz basmati", "riz basmati du penjab"], minQ: 400 },
  "Riz complet|g": { names: ["riz complet"] },
  "Riz jasmin|g": { names: ["jasmin reis"] },
  "Sardines (boîte)|g": { names: ["sardines | in extra virgin olive oil"] },
  "Spaghetti|g": { names: ["spaghetti", "nudeln spaghetti"] },
  "Tagliatelles|g": { names: ["tagliatelle"] },
  "Tahini|g": { names: ["tahini", "pate de sesame"] },
  "Tofu ferme|g": { names: ["tofu natural"] },
  "Yaourt grec|g": { names: ["yaourt a la grecque"] },
  /* placard : utile au coût des recettes */
  "Huile d'olive|ml": { names: ["huile d'olive", "huile d'olive vierge extra", "huile d'olive vierge extra fruitee"] },
  "Huile neutre|ml": { names: ["huile de tournesol", "huile de colza"] },
  "Ketchup|g": { names: ["tomato ketchup"] },
  "Mayonnaise|g": { names: ["mayonnaise a la moutarde de dijon"] },
  "Sucre|g": { names: ["sucre en poudre", "sucre en poudre-fine granulation"] }
};

const plain = s => String(s || "").toLowerCase().replace(/œ/g, "oe").replace(/’/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
const ctx = vm.createContext({});
vm.runInContext(readFileSync(new URL("data/catalog.js", ROOT), "utf8"), ctx);
const PRICES = vm.runInContext("PRICES", ctx);

async function fetchStore(store) {
  const out = [];
  for (let page = 1, pages = 1; page <= pages; page++) {
    const q = new URLSearchParams({ size: 100, page, order_by: "id", currency: "EUR", date__gte: SINCE, location__osm_name__like: store, location__osm_address_country_code: "FR" });
    const res = await fetch(`${API}?${q}`, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`Open Prices : HTTP ${res.status}`);
    const d = await res.json();
    pages = d.pages;
    out.push(...d.items);
  }
  return out;
}

/* Prix d'un relevé dans l'unité de Mijote (€/kg, €/L ou € la pièce), ou null s'il est inutilisable.
   conv : vrai si un poids moyen a servi à la conversion. */
function unitPrice(rec, key, rule) {
  const price = rec.price_is_discounted ? rec.price_without_discount : rec.price;
  const p = price === null || price === undefined ? NaN : Number(price);
  if (!(p > 0)) return null;
  const bulk = !key.endsWith("|g") && !key.endsWith("|ml") ? false : true;
  if (rec.type === "CATEGORY") {
    if (!(rule.cat || []).includes(String(rec.category_tag).replace(/^en:/, ""))) return null;
    if (rec.price_per === "KILOGRAM") return bulk ? { v: p } : rule.w ? { v: p * rule.w / 1000, conv: rule.w } : null;
    if (rec.price_per !== "UNIT" || rule.kgOnly) return null;
    return bulk ? (rule.u ? { v: p * 1000 / rule.u, conv: rule.u } : null) : { v: p };
  }
  const prod = rec.product || {};
  if (!(rule.names || []).includes(plain(prod.product_name))) return null;
  if (rule.pcs) return { v: p / rule.pcs };
  const q = Number(prod.product_quantity);
  if (!(q >= 50) || !["g", "ml"].includes(prod.product_quantity_unit) || q > (rule.maxQ || Infinity) || q < (rule.minQ || 0)) return null;
  return bulk ? { v: p * 1000 / q } : rule.w ? { v: p * rule.w / q, conv: rule.w } : null;
}
function median(a) {
  const s = a.slice().sort((x, y) => x - y), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const result = {};
for (const key of Object.keys(RULES)) if (PRICES[key] === undefined) throw new Error(`RULES : ${key} absent de data/catalog.js`);
for (const store of STORES) {
  const recs = await fetchStore(store);
  const rows = result[store] = {};
  for (const [key, rule] of Object.entries(RULES)) {
    const hits = recs.map(r => ({ r, u: unitPrice(r, key, rule) })).filter(x => x.u);
    if (!hits.length) continue;
    const v = Math.round(median(hits.map(x => x.u.v)) * 100) / 100, ratio = v / PRICES[key];
    const last = hits.map(x => x.r.date).sort().pop().slice(0, 7);
    const ok = ratio >= RATIO[0] && ratio <= RATIO[1];
    console.log(`${store} ${ok ? "  " : "!!"} ${key.padEnd(34)} ${String(v).padStart(6)}  moyenne ${String(PRICES[key]).padStart(5)}  x${ratio.toFixed(2)}  ${hits.length} relevé(s), ${last}`);
    if (!ok) continue;
    const conv = hits.map(x => x.u.conv).find(Boolean);
    rows[key] = conv ? [v, hits.length, last, conv] : [v, hits.length, last];
  }
  console.log(`${store} : ${recs.length} relevés lus, ${Object.keys(rows).length} ingrédients retenus\n`);
}
if (process.argv.includes("--dry-run")) process.exit(0);

const body = STORES.map(s => `  ${s}: {\n` + Object.entries(result[s]).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v).replace(/,/g, ", ")}`).join(",\n") + "\n  }").join(",\n");
writeFileSync(OUT, `/* ============================================================
   MIJOTE : prix relevés par enseigne (France)
   FICHIER GÉNÉRÉ par tools/store-prices.mjs, ne pas modifier à la main.
   Source : Open Prices (prices.openfoodfacts.org), projet Open Food Facts.
   Licence : Open Database License (ODbL) 1.0, et non la licence MIT du reste du dépôt.
   Toute base dérivée de ce fichier doit citer la source et rester sous ODbL.
   Format : "ingrédient|unité": [prix médian, nombre de relevés, dernier relevé, poids moyen utilisé (g)]
            g -> €/kg, ml -> €/L, autres unités -> € l'unité, comme PRICES dans data/catalog.js.
            Le poids moyen n'est présent que si le prix a été converti (kilo <-> pièce).
   Relevés retenus : depuis ${SINCE}, extraction du ${new Date().toISOString().slice(0, 10)}.
   ============================================================ */
const STORE_PRICES = {
${body}
};
`);
console.log("data/store-prices.js écrit");
