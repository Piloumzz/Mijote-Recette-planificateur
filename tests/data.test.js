/* Validation des données : chaque push vérifie que le catalogue reste cohérent. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { load, ROOT } = require("./load.js");
const DIET_RULES = require("./diet-rules.js");

const E = load();
const UNITS = new Set(["g", "ml", "pièce", "càc", "càs", "gousse", "tranche", "feuille", "pincée"]);
const ids = E.RECIPES.map(r => r.id);

test("identifiants de recettes uniques et au bon format", () => {
  assert.equal(new Set(ids).size, ids.length, "id en double");
  for (const id of ids) assert.match(id, /^[a-z]\d{2}$/, `id inattendu : ${id}`);
});

test("champs obligatoires présents et typés", () => {
  const styles = new Set(E.STYLES.map(s => s.id)), equip = new Set(E.EQUIP.map(e => e.id));
  const courses = new Set(E.COURSES.map(c => c.id));
  for (const r of E.RECIPES) {
    const where = `recette ${r.id}`;
    assert.ok(typeof r.name === "string" && r.name.length > 3, where);
    assert.ok(styles.has(r.category), `${where} : catégorie ${r.category}`);
    assert.ok(courses.has(r.course), `${where} : type ${r.course}`);
    assert.ok([1, 2, 3].includes(r.difficulty), `${where} : difficulté`);
    for (const k of ["prepTime", "cookTime", "calories", "protein"]) assert.ok(Number.isFinite(r[k]) && r[k] >= 0, `${where} : ${k}`);
    assert.ok(r.equipments.every(e => equip.has(e)), `${where} : équipement inconnu`);
    assert.ok(r.ingredients.length > 0 && r.instructions.length > 0, `${where} : vide`);
  }
});

test("chaque ingrédient a une unité connue et un prix (sinon il compterait 0 €)", () => {
  const missing = [];
  for (const r of E.RECIPES) for (const g of r.ingredients) {
    assert.ok(UNITS.has(g.unit), `${r.id} : unité inconnue « ${g.unit} » pour ${g.item}`);
    assert.ok(g.baseQty > 0, `${r.id} : quantité nulle pour ${g.item}`);
    if (E.PRICES[g.item + "|" + g.unit] === undefined) missing.push(`${r.id} : ${g.item}|${g.unit}`);
  }
  assert.equal(missing.length, 0, "prix manquants dans data/catalog.js");
  assert.equal(E.MISSING_PRICES.length, 0, E.MISSING_PRICES.join("\n"));
});

test("le moteur signale un prix manquant au lieu de compter 0 € en silence", () => {
  const vm = require("node:vm");
  const warnings = [];
  const ctx = vm.createContext({ console: { warn: m => warnings.push(m) } });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data/catalog.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data/recipes.js"), "utf8"), ctx);
  vm.runInContext(`RECIPES[0].ingredients.push({ item: "Ingrédient fantôme", baseQty: 10, unit: "g" });`, ctx);
  for (const f of ["data/allergens.js", "data/origins.js", "data/stores.js", "data/store-prices.js", "js/engine.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx);
  assert.equal(vm.runInContext("MISSING_PRICES.length", ctx), 1);
  assert.match(warnings.join("\n"), /Ingrédient fantôme/);
});

test("les tags de régime ne mentent pas : aucun ingrédient interdit", () => {
  const known = new Set(E.DIETS.map(d => d.id).concat("vegan"));
  const errors = [];
  for (const r of E.RECIPES) {
    for (const d of r.diet) {
      assert.ok(known.has(d), `${r.id} : tag inconnu ${d}`);
      const bad = r.ingredients.filter(g => DIET_RULES[d](g.item)).map(g => g.item);
      if (bad.length) errors.push(`${r.id} (${d}) : ${bad.join(", ")}`);
    }
  }
  assert.deepEqual(errors, []);
});

test("cohérence entre tags : vegan implique végétarien et sans lactose, halal implique sans porc", () => {
  for (const r of E.RECIPES) {
    if (r.diet.includes("vegan")) {
      assert.ok(r.diet.includes("vegetarien"), `${r.id} vegan sans tag végétarien`);
      assert.ok(r.diet.includes("sans-lactose"), `${r.id} vegan sans tag sans lactose`);
    }
    if (r.diet.includes("halal")) assert.ok(r.diet.includes("sans-porc"), `${r.id} halal sans tag sans porc`);
  }
});

test("les tables annexes pointent vers des recettes existantes", () => {
  const known = new Set(ids);
  for (const id of Object.keys(E.RECIPE_META)) assert.ok(known.has(id), `RECIPE_META.${id}`);
  for (const id of Object.keys(E.VARIANTS)) assert.ok(known.has(id), `VARIANTS.${id}`);
  for (const id of E.NO_LEFTOVER) assert.ok(known.has(id), `NO_LEFTOVER ${id}`);
  for (const id of E.BATCH) assert.ok(known.has(id), `BATCH ${id}`);
});

test("PACKS et SEASONS ne référencent que des ingrédients utilisés", () => {
  const items = new Set(E.RECIPES.flatMap(r => r.ingredients.map(g => g.item)));
  for (const k of Object.keys(E.PACKS)) assert.ok(items.has(k), `PACKS : ${k} n'est utilisé par aucune recette`);
  for (const [k, months] of Object.entries(E.SEASONS)) {
    assert.ok(items.has(k), `SEASONS : ${k} n'est utilisé par aucune recette`);
    assert.ok(months.every(m => Number.isInteger(m) && m >= 1 && m <= 12), `SEASONS : mois invalide pour ${k}`);
  }
});

/* Recettes ajoutées dont les images restent à générer (tools/generate-images.mjs --ids ...).
   Sans image, l'émoji sert de repli : le site fonctionne. Retirer chaque id de la liste une fois
   ses images ajoutées ; le test échoue si un id listé a déjà ses images, pour que la liste ne traîne pas. */
const IMAGES_PENDING = ["e23", "e24", "f17", "m19", "x19", "e25", "s18", "s19", "p19", "p20", "p21", "f18",
  "s20", "m20", "m21", "x20", "x21", "a08", "a09", "a10", "b06", "d10", "d11", "d12",
  "e26", "e27", "e28", "e29", "e30", "e31", "f19", "f20", "f21", "x22", "p22", "p23", "p24", "p25", "p26", "s21", "s22", "s23", "s24", "v19",
  "x23", "f22", "f23", "e32", "e33", "p27", "p28", "m22", "m23", "s25",
  "x24", "x25", "s26", "x26", "p29", "p30", "e34", "x27", "s27", "s28", "e35", "s29", "x28", "f24", "f25", "e36",
  "e37", "e38", "v20", "p31", "p32", "s30", "p33", "p34", "p35", "e39", "e40", "e41", "e42", "m24", "s31", "m25",
  "m26", "m27", "m28", "m29", "m30", "p36", "p37", "p38", "f26", "e43", "p39", "f27", "f28", "f29", "g19", "p40",
  "p41", "g20", "g21", "g22", "g23", "g24", "g25", "g26", "g27", "g28", "g29", "g30", "g31", "g32", "g33", "g34",
  "m31", "s32", "f30", "f31", "f32", "e44",
  "w01", "w02", "w03", "w04", "w05", "w06", "w07", "w08", "w09", "w10", "w11", "w12", "w13", "w14", "w15", "w16",
  "w17", "w18", "w19", "w20", "w21", "w22", "w23", "w24", "w25", "w26", "w27", "w28", "w29", "w30", "w31", "w32",
  "w33", "w34", "w35", "w36", "w37", "w38", "w39", "w40", "w41", "w42", "w43", "w44", "w45", "w46", "w47", "w48",
  "w49", "w50", "w51", "w52", "w53", "w54", "w55", "w56"];

test("chaque recette a ses deux images (hors liste d'attente explicite)", () => {
  const has = (id, size) => fs.existsSync(path.join(ROOT, "img", size, id + ".webp"));
  for (const id of IMAGES_PENDING) {
    assert.ok(ids.includes(id), `IMAGES_PENDING : ${id} n'est pas une recette`);
    assert.ok(!(has(id, "s") && has(id, "l")), `IMAGES_PENDING : ${id} a ses images, le retirer de la liste`);
  }
  for (const id of ids) if (!IMAGES_PENDING.includes(id)) for (const size of ["s", "l"]) {
    assert.ok(has(id, size), `img/${size}/${id}.webp manquante`);
  }
});

test("quantités des étapes : marquées {200 g} pour être recalculées selon les portions", () => {
  /* Exceptions volontaires : tailles et ratios qui ne dépendent pas du nombre de personnes. */
  const FIXED = [/\d+ g chacune/, /\d+ g pour \d+ ml/];
  const unmarked = [];
  for (const r of E.RECIPES) for (const s of r.instructions) {
    const plain = FIXED.reduce((t, re) => t.replace(new RegExp(re.source, "g"), ""), s.replace(/\{[^}]*\}/g, ""));
    const m = plain.match(/\d+(?:,\d+)?\s*(?:g|ml|cl|kg|l)\b/);
    if (m) unmarked.push(`${r.id} : « ${m[0]} »`);
    for (const mk of s.match(/\{[^}]*\}/g) || []) assert.match(mk, /^\{\d+(?:,\d+)? (?:g|ml|cl|kg|l)\}$/, `${r.id} : marqueur mal formé ${mk}`);
  }
  assert.deepEqual(unmarked, []);
});

test("chaque recette a une description visuelle pour la génération d'images", async () => {
  const { pathToFileURL } = require("node:url");
  const { VISUALS } = await import(pathToFileURL(path.join(ROOT, "tools", "image-prompts.mjs")).href);
  const missing = ids.filter(id => !VISUALS[id]);
  assert.equal(missing.length, 0, `à décrire dans tools/image-prompts.mjs : ${missing.join(", ")}`);
  const extra = Object.keys(VISUALS).filter(id => !ids.includes(id));
  assert.equal(extra.length, 0, `descriptions sans recette : ${extra.join(", ")}`);
  for (const [id, [desc, angle = "top"]] of Object.entries(VISUALS)) {
    assert.ok(typeof desc === "string" && desc.length > 20, `${id} : description trop courte`);
    assert.ok(["top", "side"].includes(angle), `${id} : angle ${angle}`);
  }
});

test("enseignes : disponibilité et substituts pointent vers des ingrédients existants", () => {
  const items = new Set(Object.keys(E.PRICES).map(k => k.split("|")[0]));
  assert.deepEqual([...E.STORE_IDS], [...E.STORES].map(s => s.id).filter(id => id !== "moyenne"));
  assert.deepEqual(Object.keys(E.STORE_PRICES), [...E.STORE_IDS]);
  for (const id of E.STORE_IDS) {
    const { rare, incertain } = E.STORE_STOCK[id], all = [...rare, ...incertain];
    assert.equal(new Set(all).size, all.length, `${id} : ingrédient listé deux fois`);
    for (const i of all) assert.ok(items.has(i), `${id} : ${i} inconnu`);
    const seen = new Set(Object.keys(E.STORE_PRICES[id]).map(k => k.split("|")[0]));
    assert.deepEqual([...rare].filter(i => seen.has(i)), [], `${id} : relevé en magasin mais déclaré rare`);
  }
  for (const i of Object.keys(E.SUBSTITUTES)) assert.ok(items.has(i), `SUBSTITUTES : ${i} inconnu`);
});

test("un substitut n'enfreint jamais un régime que l'original respecte", () => {
  const errors = [];
  for (const [item, sub] of Object.entries(E.SUBSTITUTES)) for (const [diet, forbidden] of Object.entries(DIET_RULES)) {
    if (forbidden(sub) && !forbidden(item)) errors.push(`${item} -> ${sub} (${diet})`);
  }
  assert.deepEqual(errors, []);
});

test("prix relevés : clés connues, valeurs plausibles et datées", () => {
  for (const [store, rows] of Object.entries(E.STORE_PRICES)) for (const [key, [price, n, last, w]] of Object.entries(rows)) {
    const where = `${store} ${key}`;
    assert.ok(E.PRICES[key] !== undefined, `${where} : absent de PRICES`);
    assert.ok(price / E.PRICES[key] >= 0.27 && price / E.PRICES[key] <= 2.5, `${where} : ${price} contre ${E.PRICES[key]} en moyenne`);
    assert.ok(Number.isInteger(n) && n > 0, where);
    assert.match(last, /^20\d\d-(0[1-9]|1[0-2])$/, where);
    if (w !== undefined) assert.ok(w > 0 && w < 1000, where);
  }
});

test("allergènes : chaque ingrédient du catalogue a été classé, sans oubli ni nom inconnu", () => {
  const known = new Set(E.INGREDIENTS), withA = new Set(E.ALLERGENS.flatMap(a => [...a.items])), none = [...E.NO_ALLERGEN];
  assert.equal(E.ALLERGENS.length, 14, "14 allergènes à déclaration obligatoire");
  assert.deepEqual([...known].filter(i => !withA.has(i) && !none.includes(i)), [], "à classer dans data/allergens.js");
  assert.deepEqual([...withA, ...none, ...E.FAMILIES.flatMap(f => [...f.items])].filter(i => !known.has(i)), [], "ingrédient inconnu");
  assert.deepEqual(none.filter(i => withA.has(i)), [], "à la fois avec et sans allergène");
});

test("allergènes : cohérents avec les règles des régimes", () => {
  const of = id => new Set(E.ALLERGENS.find(a => a.id === id).items);
  const pairs = { "sans-gluten": "gluten", "sans-lactose": "lait" }, errors = [];
  for (const [diet, id] of Object.entries(pairs)) for (const i of E.INGREDIENTS) if (DIET_RULES[diet](i) && !of(id).has(i)) errors.push(`${i} : interdit en ${diet}, absent de l'allergène ${id}`);
  assert.deepEqual(errors, []);
});

test("origines : chaque plat classé une seule fois, identifiants existants, monde bien couvert", () => {
  const listed = [...E.REGIONS].flatMap(g => Object.values(g.countries).flatMap(s => s.split(" ")));
  assert.equal(new Set(listed).size, listed.length, "plat classé dans deux pays");
  for (const id of listed) assert.ok(ids.includes(id), `origine : ${id} n'existe pas`);
  for (const r of E.RECIPES.filter(x => x.category === "monde")) assert.ok(r.country, `${r.id} : catégorie monde sans pays`);
  for (const r of E.RECIPES.filter(x => x.course === "plat")) assert.equal(E.matchesStyle(r, "monde"), r.region !== E.HOME_REGION.id, r.id);
  for (const g of E.REGIONS) assert.ok(E.RECIPES.filter(r => r.region === g.id).length >= 5, `${g.label} : trop peu de plats`);
});
