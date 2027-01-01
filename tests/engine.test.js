/* Tests du moteur : planning, filtres, budget, restes, courses, portions, import. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, seeded } = require("./load.js");
const DIET_RULES = require("./diet-rules.js");

const E = load();
const plain = x => JSON.parse(JSON.stringify(x)); /* objets créés dans le contexte vm -> objets Node */
const week = meal => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(d => [d, meal]));
const cfg = over => ({ days: week("dinner"), people: 2, budget: 150, styles: [], diets: [], equip: ["base", "four"], exclude: [], leftovers: false, seasonal: false, level: "all", store: "moyenne", ...over });
const recipesOf = plan => plan.slots.map(s => s.rid && E.recipeById(s.rid)).filter(Boolean);
const emptyFixes = () => Object.fromEntries([...E.STORE_IDS].map(id => [id, {}]));
const SEEDS = [1, 7, 42, 1337, 2026];

test("planning reproductible avec un rng fixé", () => {
  const a = E.buildPlan(cfg(), { rng: seeded(42) }), b = E.buildPlan(cfg(), { rng: seeded(42) });
  assert.deepEqual(plain(a.slots), plain(b.slots));
});

test("planning : 7 dîners remplis, sans doublon, uniquement des plats", () => {
  for (const seed of SEEDS) {
    const p = E.buildPlan(cfg(), { rng: seeded(seed) });
    assert.equal(p.slots.length, 7);
    assert.equal(p.stats.missing, 0);
    const rs = recipesOf(p);
    assert.equal(new Set(rs.map(r => r.id)).size, rs.length, "recette en double");
    assert.ok(rs.every(r => r.course === "plat"), "entrée, dessert ou petit-déjeuner proposé au planning");
  }
});

for (const diet of ["vegetarien", "halal", "sans-gluten", "sans-lactose", "sans-porc"]) {
  test(`planning ${diet} : chaque recette respecte le régime, ingrédients compris`, () => {
    for (const seed of SEEDS) {
      const rs = recipesOf(E.buildPlan(cfg({ diets: [diet] }), { rng: seeded(seed) }));
      assert.ok(rs.length > 0);
      for (const r of rs) {
        assert.ok(r.diet.includes(diet), `${r.id} sans tag ${diet}`);
        assert.deepEqual(plain(r.ingredients.filter(g => DIET_RULES[diet](g.item)).map(g => g.item)), [], r.id);
      }
    }
  });
}

test("régimes cumulés (végétarien + sans gluten) respectés", () => {
  const rs = recipesOf(E.buildPlan(cfg({ diets: ["vegetarien", "sans-gluten"], days: { 0: "dinner", 1: "dinner" } }), { rng: seeded(3) }));
  assert.ok(rs.length > 0);
  for (const r of rs) assert.ok(r.diet.includes("vegetarien") && r.diet.includes("sans-gluten"), r.id);
});

test("équipement : aucune recette n'exige un appareil non coché", () => {
  for (const seed of SEEDS) {
    for (const r of recipesOf(E.buildPlan(cfg({ equip: ["base"] }), { rng: seeded(seed) }))) {
      assert.deepEqual(plain(r.equipments.filter(e => e !== "base")), [], r.id);
    }
  }
});

test("ingrédients exclus : insensible à la casse et aux accents", () => {
  for (const seed of SEEDS) {
    for (const r of recipesOf(E.buildPlan(cfg({ exclude: ["CHAMPIGNON", "creme"] }), { rng: seeded(seed) }))) {
      assert.ok(!r.ingredients.some(g => /champignon|crème/i.test(g.item)), r.id);
    }
  }
});

test("gastronomique exclu sauf si le style est coché", () => {
  assert.ok(E.poolFor(cfg()).every(r => r.category !== "gastronomique"));
  assert.ok(E.poolFor(cfg({ styles: ["gastronomique"] })).some(r => r.category === "gastronomique"));
});

test("budget respecté quand il est atteignable", () => {
  for (const seed of SEEDS) {
    const c = cfg({ budget: 40 }), p = E.buildPlan(c, { rng: seeded(seed) });
    assert.equal(p.stats.overBudget, false);
    assert.ok(E.planTicket(p, c.people) <= c.budget + 1e-9, `ticket ${E.planTicket(p, c.people)} > ${c.budget}`);
  }
});

test("ticket : paquets entiers, et un paquet entamé sert aux recettes suivantes", () => {
  const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, `${m} : ${a} au lieu de ${b}`);
  near(E.paidCost("Riz basmati", "g", 140), 3, "140 g de riz : un paquet de 1 kg");
  near(E.paidCost("Riz basmati", "g", 1001), 6, "un gramme de trop : deux paquets");
  near(E.paidCost("Œuf", "pièce", 2), 1.8, "une boîte de 6");
  near(E.paidCost("Oignon", "pièce", 0.5), 0.25, "pas de demi-oignon en magasin");
  near(E.paidCost("Blanc de poulet", "g", 300), 3.9, "au poids, sans format");
  near(E.paidCost("Huile d'olive", "ml", 15), 0.18, "placard compté à l'usage");
  const one = { slots: [{ day: 0, meal: "dinner", rid: "p01" }] }, two = { slots: [...one.slots, { day: 1, meal: "dinner", rid: "p01" }] };
  assert.ok(E.planTicket(two, 2) < 2 * E.planTicket(one, 2), "le deuxième plat réutilise les paquets");
});

test("ticket : le prix saisi pour un autre format remplace le paquet par défaut", () => {
  const fixes = { aldi: { "Riz basmati|g": { p: 1.49, q: 500 } } };
  assert.ok(Math.abs(E.paidCost("Riz basmati", "g", 140, "aldi", fixes) - 1.49) < 1e-9);
  const it = E.buildShopping({ slots: [{ day: 0, meal: "dinner", rid: "p01" }] }, 2, { store: "aldi", fixes }).flatMap(g => g.items).find(i => i.item === "Riz basmati");
  assert.equal(it.pack, "1 × paquet de 500 g");
});

test("ticket : jamais inférieur aux quantités utilisées, et signalé s'il dépasse le budget", () => {
  for (const seed of SEEDS) for (const c of [cfg({ budget: 30 }), cfg({ budget: 60, people: 1 }), cfg({ budget: 90, days: week("both"), leftovers: true })]) {
    const p = E.buildPlan(c, { rng: seeded(seed) }), t = E.planTicket(p, c.people);
    assert.ok(t >= E.planCost(p, c.people) - 0.1);
    assert.equal(p.stats.overBudget, t > c.budget + 1e-6);
  }
});

test("remplacement : respecte le budget, ou fait baisser un ticket déjà trop élevé", () => {
  const c = cfg({ budget: 60 }), p = E.buildPlan(c, { rng: seeded(7) });
  const swap = (plan, id) => E.planTicket({ slots: plan.slots.map((s, k) => (k === 0 ? { ...s, rid: id } : s)) }, c.people);
  for (const r of E.slotAlternatives(p, 0, c).fits) assert.ok(swap(p, r.id) <= 60 + 1e-6, r.id);
  const now = E.planTicket(p, c.people), fits = E.slotAlternatives(p, 0, { ...c, budget: 20 }).fits;
  for (const r of fits) assert.ok(swap(p, r.id) < now, r.id);
});

test("budget impossible : le planning le signale au lieu de mentir", () => {
  const p = E.buildPlan(cfg({ budget: 1, people: 8 }), { rng: seeded(1) });
  assert.equal(p.stats.overBudget, true);
});

test("restes : le déjeuner reprend le dîner de la veille, compatible restes", () => {
  const c = cfg({ days: week("both"), leftovers: true });
  for (const seed of SEEDS) {
    const p = E.buildPlan(c, { rng: seeded(seed) });
    const linked = p.slots.filter(s => s.leftoverOf !== undefined);
    assert.equal(linked.length, 6, "lundi midi n'a pas de veille");
    for (const s of linked) {
      const src = p.slots[s.leftoverOf];
      assert.equal(src.meal, "dinner");
      assert.equal(src.day, s.day - 1);
      assert.equal(s.rid, src.rid);
      assert.ok(E.recipeById(src.rid).leftover, `${src.rid} ne supporte pas les restes`);
    }
  }
});

test("liste de courses : quantités agrégées et multipliées par les portions", () => {
  const r = E.RECIPES.find(x => x.id === "p01");
  const plan = { slots: [{ day: 0, meal: "dinner", rid: "p01" }, { day: 1, meal: "dinner", rid: "p01" }] };
  const groups = plain(E.buildShopping(plan, 3));
  const items = groups.flatMap(g => g.items);
  const rice = r.ingredients.find(g => g.item === "Riz basmati");
  const line = items.find(it => it.item === "Riz basmati");
  assert.ok(line, "riz absent de la liste");
  assert.equal(line.qty, `${Math.ceil((rice.baseQty * 3 * 2) / 10) * 10} g`);
  const keys = items.map(it => it.key);
  assert.equal(new Set(keys).size, keys.length, "ligne en double");
  const pantry = groups.find(g => g.aisle === "Placard");
  assert.ok(pantry && pantry.items.every(it => it.qty === ""), "le placard n'affiche pas de quantité");
});

test("étapes : {quantités} recalculées selon les portions", () => {
  assert.equal(E.scaleStep("Verser {250 ml} de bouillon.", 1), "Verser 250 ml de bouillon.");
  assert.equal(E.scaleStep("Verser {250 ml} de bouillon.", 4), "Verser 1 L de bouillon.");
  assert.equal(E.scaleStep("Ajouter {10 g} de beurre et {25 g} de sucre.", 3), "Ajouter 30 g de beurre et 75 g de sucre.");
  assert.equal(E.scaleStep("{350 ml} d'eau", 6), "{350 ml} d'eau".replace("{350 ml}", "2,1 L"));
  assert.equal(E.scaleStep("Four à 200 °C, 20 minutes.", 4), "Four à 200 °C, 20 minutes.");
  for (const r of E.RECIPES) for (const s of r.instructions) assert.ok(!/[{}]/.test(E.scaleStep(s, 5)), `${r.id} : marqueur non remplacé`);
});

/* ---------- import de sauvegarde : entrée non fiable ---------- */
const backup = (data, extra = {}) => ({ app: E.BACKUP_APP, format: E.BACKUP_FORMAT, data, ...extra });

test("import : rejette ce qui n'est pas une sauvegarde Mijote", () => {
  for (const bad of [null, 42, "x", [], {}, { app: "autre", format: 1 }, { app: "mijote", format: 99 }]) {
    assert.throws(() => E.sanitizeBackup(bad), /sauvegarde/);
  }
});

test("import : ne garde que des valeurs connues et bornées", () => {
  const { data } = E.sanitizeBackup(backup({
    tab: "<script>", view: "plan",
    cfg: { people: 999, budget: -5, styles: ["vegan", "pirate"], diets: ["halal", "x"], equip: ["four", "lance-flammes"], level: "9000", days: { 0: "both", 9: "dinner", 1: "brunch" }, exclude: ["ail", 7, "a".repeat(500)], leftovers: "oui" },
    favorites: ["p01", "zzz", "p01"], checked: ["Riz|g", { x: 1 }], pantry: "pas un tableau",
    history: { p01: { n: 3, last: 1700000000000, rating: 9 }, inconnu: { n: 1 } },
    plan: { slots: [{ day: 0, meal: "dinner", rid: "p01" }, { day: 1, meal: "dinner", rid: "nope" }] }
  }));
  const d = plain(data);
  assert.equal(d.tab, "plan");
  assert.equal(d.cfg.people, 2);
  assert.equal(d.cfg.budget, 80);
  assert.deepEqual(d.cfg.styles, ["vegan"]);
  assert.deepEqual(d.cfg.diets, ["halal"]);
  assert.deepEqual(d.cfg.equip, ["four"]);
  assert.equal(d.cfg.level, "adaptive");
  assert.deepEqual(d.cfg.days, { 0: "both" });
  assert.deepEqual(d.cfg.exclude, ["ail"]);
  assert.equal(d.cfg.leftovers, false);
  assert.deepEqual(d.favorites, ["p01"]);
  assert.deepEqual(d.checked, ["Riz|g"]);
  assert.deepEqual(d.pantry, []);
  assert.deepEqual(d.history, { p01: { n: 3, last: 1700000000000 } });
  assert.deepEqual(d.plan.slots, [{ day: 0, meal: "dinner", rid: "p01" }, { day: 1, meal: "dinner", rid: null }]);
  assert.equal(d.view, "plan");
});

test("import : pas de pollution de prototype via __proto__", () => {
  const raw = JSON.parse('{"app":"mijote","format":1,"data":{"history":{"__proto__":{"polluted":1}},"cfg":{"__proto__":{"people":5}}},"photos":{"__proto__":"x"}}');
  const { data } = E.sanitizeBackup(raw);
  assert.equal({}.polluted, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(data.history, "__proto__"), false);
  assert.equal(data.cfg.people, 2);
});

test("import : photos limitées aux images base64 de recettes existantes", () => {
  const ok = "data:image/webp;base64,UklGRg==";
  const { photos } = E.sanitizeBackup(backup({}, { photos: {
    p01: ok, p02: "data:text/html;base64,PHNjcmlwdD4=", p03: "javascript:alert(1)", inconnu: ok,
    p04: "data:image/png;base64," + "A".repeat(6 * 1024 * 1024)
  } }));
  assert.deepEqual(Object.keys(photos), ["p01"]);
});

test("import : un export valide fait l'aller-retour sans perte", () => {
  const p = E.buildPlan(cfg({ days: { 0: "both", 1: "both" }, leftovers: true }), { rng: seeded(9) });
  const data = { v: 1, tab: "progress", view: "plan", cfg: cfg({ days: { 0: "both", 1: "both" }, leftovers: true }), plan: plain({ slots: p.slots, createdAt: 1 }),
    checked: ["Riz basmati|g"], pantry: ["Huile d'olive"], favorites: ["p01", "v03"], history: { p01: { n: 2, last: 1, rating: 4 } },
    storeFixes: { ...emptyFixes(), aldi: { "Riz basmati|g": { p: 1.49, q: 500 } }, lidl: { "Tomate|g": { out: true } } } };
  const out = plain(E.sanitizeBackup(backup(data, { theme: "dark" })));
  assert.deepEqual(out.data, data);
  assert.equal(out.theme, "dark");
});

/* ---------- enseignes ---------- */
test("enseigne : un prix saisi passe avant le relevé, qui passe avant la moyenne", () => {
  const rec = E.STORE_PRICES.lidl["Tomate|g"][0], avg = E.PRICES["Tomate|g"];
  assert.equal(E.priceInfo("Tomate", "g").price, avg);
  assert.equal(E.priceInfo("Tomate", "g", "lidl").price, rec);
  assert.equal(E.priceInfo("Tomate", "g", "lidl").src, "releve");
  const mine = E.priceInfo("Tomate", "g", "lidl", { lidl: { "Tomate|g": { p: 1, q: 500 } } });
  assert.equal(mine.price, 2, "1 € les 500 g font 2 € le kilo");
  assert.equal(mine.src, "perso");
  const eggs = E.priceInfo("Œuf", "pièce", "aldi", { aldi: { "Œuf|pièce": { p: 3, q: 12 } } });
  assert.equal(eggs.price, 0.25, "prix à la pièce");
  assert.equal(E.priceInfo("Tomate", "g", "aldi", { lidl: { "Tomate|g": { p: 1, q: 500 } } }).src, "releve", "une correction ne vaut que pour son enseigne");
  const out = E.priceInfo("Tomate", "g", "lidl", { lidl: { "Tomate|g": { out: true } } });
  assert.deepEqual([out.price, out.stock], [avg, "out"], "introuvable : acheté ailleurs, donc prix moyen");
});

test("enseigne : le coût des recettes et le budget du planning suivent, puis reviennent à l'identique", () => {
  const F = load(), before = F.RECIPES.map(r => r.costPerPerson);
  F.applyStore("lidl", {});
  assert.notDeepEqual(F.RECIPES.map(r => r.costPerPerson), before);
  for (const seed of SEEDS) {
    const p = F.buildPlan(cfg({ budget: 60, store: "lidl" }), { rng: seeded(seed) });
    if (!p.stats.overBudget) assert.ok(F.planTicket(p, 2) <= 60 + 1e-6);
  }
  F.applyStore("moyenne", {});
  assert.deepEqual(F.RECIPES.map(r => r.costPerPerson), before);
});

test("enseigne : le total de la liste (hors placard) concorde avec le coût du planning", () => {
  const F = load(), fixes = { aldi: { "Riz basmati|g": { p: 1.2, q: 500 } } };
  for (const store of ["moyenne", ...F.STORE_IDS]) {
    F.applyStore(store, fixes);
    const p = F.buildPlan(cfg({ store }), { rng: seeded(7) });
    const list = F.buildShopping(p, 2, { store, fixes }).flatMap(g => g.items).reduce((s, it) => s + it.cost, 0);
    let pantry = 0;
    for (const r of p.slots.map(s => F.recipeById(s.rid))) for (const g of r.ingredients) if (F.PANTRY_RE.test(g.item)) {
      const { price } = F.priceInfo(g.item, g.unit, store, fixes);
      pantry += 2 * g.baseQty * price / (g.unit === "g" || g.unit === "ml" ? 1000 : 1);
    }
    assert.ok(Math.abs(list + pantry - F.planCost(p, 2)) < 0.1, `${store} : ${list + pantry} contre ${F.planCost(p, 2)}`);
    const paid = F.buildShopping(p, 2, { store, fixes }).flatMap(g => g.items).reduce((s, it) => s + it.paid, 0);
    assert.ok(Math.abs(paid + pantry - F.planTicket(p, 2)) < 0.01, `${store} : ticket ${paid + pantry} contre ${F.planTicket(p, 2)}`);
  }
});

test("liste de courses : les articles incertains vont dans leur section, sans perte ni doublon", () => {
  const plan = { slots: E.RECIPES.slice(0, 40).map((r, k) => ({ day: k % 7, meal: "dinner", rid: r.id })) };
  const base = plain(E.buildShopping(plan, 2)), keysOf = gs => gs.flatMap(g => g.items.map(i => i.key)).sort();
  assert.ok(!base.some(g => g.aisle === E.ELSEWHERE), "sans enseigne, pas de section de vérification");
  for (const store of E.STORE_IDS) {
    const groups = plain(E.buildShopping(plan, 2, { store, fixes: { [store]: { "Carotte|g": { out: true } } } }));
    assert.deepEqual(keysOf(groups), keysOf(base));
    const check = groups.find(g => g.aisle === E.ELSEWHERE);
    assert.ok(check.items.some(i => i.item === "Carotte" && i.stock === "out"));
    assert.ok(check.items.every(i => i.hint), "chaque article signalé dit pourquoi");
    assert.match(E.shoppingText(groups, new Set(), new Set(), "Liste"), /À vérifier ou à acheter ailleurs[^]*Carotte.*\[introuvable/);
  }
});

test("substitut : jamais un ingrédient exclu par l'utilisateur", () => {
  assert.equal(E.substituteFor("Pecorino", []), "parmesan");
  assert.equal(E.substituteFor("Pecorino", ["Parmesan"]), null);
  assert.equal(E.substituteFor("constructor", []), null);
});

test("import : corrections de prix filtrées (clés inconnues, bornes, types, prototype)", () => {
  const raw = JSON.parse(`{"aldi":{"Riz basmati|g":{"p":1.49,"q":500,"x":"<img>"},"Tomate|g":{"p":-1,"q":500},"Carotte|g":{"p":1,"q":0},"Ail|gousse":{"p":"1","q":1},
    "Lait|ml":{"p":1e9,"q":1000},"Beurre|g":{"out":true,"p":3},"Feta|g":null,"Inconnu|g":{"p":1,"q":1},"__proto__":{"p":1,"q":1}},"lidl":[1],"leclerc":{"Riz basmati|g":{"p":1,"q":1}},"__proto__":{"aldi":{}}}`);
  const { data } = E.sanitizeBackup(backup({ cfg: { store: "leclerc" }, storeFixes: raw }));
  assert.equal(data.cfg.store, "moyenne");
  assert.deepEqual(plain(data.storeFixes), { ...emptyFixes(), aldi: { "Riz basmati|g": { p: 1.49, q: 500 }, "Beurre|g": { out: true } } });
  assert.equal({}.p, undefined);
  for (const bad of [null, undefined, 3, "x", []]) assert.deepEqual(plain(E.sanitizeFixes(bad)), emptyFixes());
});

/* ---------- exclusions et allergènes ---------- */
const itemsOf = t => [...E.exclusion(t).items];
test("exclusion : mots entiers, pluriels, accents et œ", () => {
  assert.deepEqual(itemsOf("ail").sort(), ["Ail", "Ail en poudre"], "ni volaille ni corail");
  for (const t of ["oeuf", "œuf", "Œufs", "oeufs", " OEUFS "]) {
    assert.ok(itemsOf(t).includes("Œuf") && itemsOf(t).includes("Mayonnaise"), t);
    assert.ok(!itemsOf(t).some(i => /bœuf/i.test(i)), `${t} écarte du bœuf`);
  }
  assert.ok(itemsOf("boeuf").includes("Entrecôte") && !itemsOf("boeuf").includes("Œuf"));
  assert.deepEqual(itemsOf("pomme"), ["Pomme"], "la pomme de terre n'est pas une pomme");
  assert.ok(itemsOf("pommes de terre").includes("Pomme de terre"));
  assert.ok(!itemsOf("lait").includes("Lait de coco") && itemsOf("coco").includes("Lait de coco"));
  assert.ok(!itemsOf("noix").includes("Noix de Saint-Jacques") && itemsOf("saint-jacques").includes("Noix de Saint-Jacques"));
  assert.ok(itemsOf("pâtes").includes("Spaghetti") && !itemsOf("pâtes").includes("Pâte brisée"));
  assert.ok(itemsOf("poire").every(i => i !== "Poireau"));
});

test("exclusion : un allergène écarte tout ce qui en contient, sous ses noms courants", () => {
  const cases = { "sésame": "Tahini", arachide: "Beurre de cacahuète", "crustacés": "Gambas crues entières", poisson: "Sauce nuoc-mâm", "fruits à coque": "Poudre d'amande",
    lactose: "Beurre", "sans gluten": "Sauce soja", soja: "Miso blanc", "céleri": "Bouillon de légumes (cube)", moutarde: "Mayonnaise", mollusques: "Moules", sulfites: "Vin blanc" };
  for (const [t, item] of Object.entries(cases)) assert.ok(itemsOf(t).includes(item), `${t} devrait écarter ${item}`);
  for (const a of E.ALLERGENS) {
    assert.ok(E.exclusion(a.label).known, `${a.label} non reconnu`);
    for (const p of E.poolFor(cfg({ exclude: [a.label], styles: ["gastronomique"] }))) for (const g of p.ingredients) assert.ok(!a.items.includes(g.item), `${p.id} contient ${g.item} (${a.label})`);
  }
});

test("exclusion : un mot non reconnu est signalé, jamais ignoré en silence", () => {
  for (const t of ["arachdie", "xyz", "de", "", "  ", "allergie aux noix"]) assert.equal(E.exclusion(t).known, false, `« ${t} »`);
  assert.equal(E.exclusion("lupin").known, true, "allergène connu mais absent du catalogue");
});

test("exclusion : planning et remplacements respectent les allergènes", () => {
  for (const seed of SEEDS) for (const ex of ["Sésame", "Œufs", "Lait"]) {
    const banned = new Set(itemsOf(ex)), p = E.buildPlan(cfg({ exclude: [ex] }), { rng: seeded(seed) });
    for (const r of recipesOf(p)) assert.ok(!r.ingredients.some(g => banned.has(g.item)), `${ex} : ${r.id}`);
  }
  assert.equal(E.substituteFor("Pecorino", ["Lait"]), null, "parmesan refusé si le lait est exclu");
  assert.ok(E.textExcluded("Avec des amandes concassées", "fruits à coque"));
  assert.ok(!E.textExcluded("Remplacer le bœuf par des lentilles", "œufs"));
});
