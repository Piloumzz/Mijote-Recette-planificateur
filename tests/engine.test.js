/* Tests du moteur : planning, filtres, budget, restes, courses, portions, import. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { load, seeded } = require("./load.js");
const DIET_RULES = require("./diet-rules.js");

const E = load();
const plain = x => JSON.parse(JSON.stringify(x)); /* objets créés dans le contexte vm -> objets Node */
const week = meal => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map(d => [d, meal]));
const cfg = over => ({ days: week("dinner"), people: 2, budget: 150, styles: [], diets: [], equip: ["base", "four"], exclude: [], leftovers: false, seasonal: false, level: "all", ...over });
const recipesOf = plan => plan.slots.map(s => s.rid && E.recipeById(s.rid)).filter(Boolean);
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
    assert.ok(E.planCost(p, c.people) <= c.budget + 1e-9, `coût ${E.planCost(p, c.people)} > ${c.budget}`);
  }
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
    checked: ["Riz basmati|g"], pantry: ["Huile d'olive"], favorites: ["p01", "v03"], history: { p01: { n: 2, last: 1, rating: 4 } } };
  const out = plain(E.sanitizeBackup(backup(data, { theme: "dark" })));
  assert.deepEqual(out.data, data);
  assert.equal(out.theme, "dark");
});
