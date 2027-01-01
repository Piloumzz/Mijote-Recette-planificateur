/* Charge les scripts du site dans un contexte isolé, comme le navigateur :
   les déclarations de haut niveau (const, function) sont partagées entre scripts
   d'un même contexte. Aucun changement du code source n'est nécessaire. */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const FILES = ["data/catalog.js", "data/recipes.js", "data/allergens.js", "data/origins.js", "data/stores.js", "data/store-prices.js", "js/engine.js"];
const EXPORTS = [
  "RECIPES", "PRICES", "PACKS", "SEASONS", "PANTRY_RE", "RECIPE_META", "NO_LEFTOVER", "VARIANTS", "BATCH",
  "STYLES", "DIETS", "EQUIP", "COURSES", "MISSING_PRICES", "recipeById", "eligible", "poolFor", "buildPlan",
  "planCost", "planTicket", "cheapestTicket", "paidCost", "slotAlternatives", "slotList", "buildShopping", "pickReplacement", "scaleStep", "sanitizeBackup", "BACKUP_APP",
  "BACKUP_FORMAT", "totalTime", "isMain", "STORES", "STORE_STOCK", "STORE_IDS", "STORE_PRICES", "SUBSTITUTES",
  "ELSEWHERE", "priceInfo", "applyStore", "sanitizeFixes", "substituteFor", "shoppingText",
  "ALLERGENS", "NO_ALLERGEN", "FAMILIES", "REGIONS", "HOME_REGION", "matchesStyle", "INGREDIENTS", "exclusion", "excludedBy", "textExcluded"
];

function load({ quiet = true } = {}) {
  const warnings = [];
  const sandbox = { console: quiet ? { ...console, warn: (...a) => warnings.push(a.join(" ")) } : console };
  const ctx = vm.createContext(sandbox);
  for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  const api = vm.runInContext(`({ ${EXPORTS.join(", ")} })`, ctx);
  api.warnings = warnings;
  return api;
}

/* Générateur pseudo-aléatoire déterministe (mulberry32) pour des plannings reproductibles. */
function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

module.exports = { load, seeded, ROOT };
