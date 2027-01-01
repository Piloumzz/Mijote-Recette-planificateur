/* ============================================================
   MIJOTE : MOTEUR
   Filtres, planning (restes, saison, progression), coûts et ticket de caisse,
   quantités, liste de courses (placard, formats vendus).
   Dépend de data/recipes.js, data/catalog.js, data/allergens.js,
   data/origins.js, data/stores.js et data/store-prices.js.
   ============================================================ */
const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const MEAL_LABEL = { lunch: "Déjeuner", dinner: "Dîner" };

const STYLES = [
  { id: "proteine", label: "Protéiné / Fitness", desc: "Orienté macros, haute teneur en protéines" },
  { id: "fastfood", label: "Fast-food maison / Confort", desc: "Burgers, tacos et pizzas en version maison" },
  { id: "sain", label: "Sain & équilibré", desc: "Légumes, céréales complètes, cuissons douces" },
  { id: "vegan", label: "Végétalien / Vegan", desc: "Aucun produit d'origine animale" },
  { id: "mediterraneen", label: "Méditerranéen", desc: "Huile d'olive, tomates, poisson, légumineuses" },
  { id: "monde", label: "Cuisine du monde", desc: "Europe, Asie, Orient, Afrique et Amériques : tous les plats venus d'ailleurs" },
  { id: "express", label: "Express (20 min)", desc: "Préparation et cuisson en 20 minutes maximum" },
  { id: "economique", label: "Économique / Étudiant", desc: "Petits prix, gros appétit" },
  { id: "gastronomique", label: "Gastronomique", desc: "Plats de restaurant et techniques avancées. Le budget devient indicatif." }
];
const DIETS = [
  { id: "sans-porc", label: "Sans porc", desc: "Aucun produit à base de porc" },
  { id: "halal", label: "Halal", desc: "Sans porc, sans alcool, sans crustacés. Viande certifiée à choisir en magasin." },
  { id: "sans-lactose", label: "Sans lactose", desc: "Ni lait, ni beurre, ni crème, ni fromage, ni yaourt" },
  { id: "sans-gluten", label: "Sans gluten", desc: "Ni blé, ni pâtes classiques, ni pain, ni semoule, ni sauce soja" },
  { id: "vegetarien", label: "Végétarien", desc: "Ni viande, ni poisson (œufs et laitages acceptés)" }
];
const DIET_LABEL = { "sans-porc": "Sans porc", halal: "Halal", "sans-lactose": "Sans lactose", "sans-gluten": "Sans gluten", vegetarien: "Végétarien", vegan: "Vegan" };
const EQUIP = [
  { id: "base", label: "Plaques, poêle, casserole", desc: "Le matériel de base" },
  { id: "four", label: "Four", desc: "Gratins, rôtis, papillotes" },
  { id: "airfryer", label: "Air fryer", desc: "Cuisson croustillante sans bain d'huile" },
  { id: "micro-ondes", label: "Micro-ondes", desc: "Cuisson et réchauffage rapides" },
  { id: "mixeur", label: "Mixeur / blender", desc: "Veloutés, sauces, houmous" },
  { id: "vapeur", label: "Cuiseur vapeur / rice cooker", desc: "Riz, poissons et légumes à la vapeur" }
];
const EQUIP_LABEL = Object.fromEntries(EQUIP.map(e => [e.id, e.label]));
const STYLE_LABEL = Object.fromEntries(STYLES.map(s => [s.id, s.label]));
/* Type de plat : seuls les plats sont proposés au planning ; le reste vit dans le catalogue. */
const COURSES = [
  { id: "plat", label: "Plats" },
  { id: "entree", label: "Entrées" },
  { id: "dessert", label: "Desserts" },
  { id: "petit-dejeuner", label: "Petit-déjeuner" }
];
const COURSE_LABEL = { plat: "Plat", entree: "Entrée", dessert: "Dessert", "petit-dejeuner": "Petit-déjeuner" };
const isMain = r => r.course === "plat";
/* ---------- origine des plats (data/origins.js) ---------- */
const REGION_LIST = [HOME_REGION, ...REGIONS];
const REGION_LABEL = Object.fromEntries(REGION_LIST.map(r => [r.id, r.label]));
RECIPES.forEach(r => { r.region = HOME_REGION.id; r.country = null; });
REGIONS.forEach(g => Object.entries(g.countries).forEach(([country, ids]) => ids.split(" ").forEach(id => {
  const r = RECIPES.find(x => x.id === id);
  if (r) { r.region = g.id; r.country = country; }
})));
const LEVELS = [
  { min: 0, name: "Apprenti", diff: 1 },
  { min: 5, name: "Commis", diff: 2 },
  { min: 15, name: "Cuisinier", diff: 3 },
  { min: 30, name: "Chef de partie", diff: 3 }
];

/* ---------- enseignes : prix et disponibilité ----------
   Ordre de priorité d'un prix : saisi par l'utilisateur, relevé dans l'enseigne, moyenne.
   fixes = { aldi: { "Riz basmati|g": { p: 1.49, q: 500 } | { out: true } }, lidl: {...} }
   p = prix payé en euros, q = quantité achetée dans l'unité de l'ingrédient, out = introuvable. */
const STORE_LABEL = Object.fromEntries(STORES.map(s => [s.id, s.label]));
const STORE_IDS = Object.keys(STORE_STOCK); /* enseignes réelles, sans « moyenne » */
const STOCK_LABEL = { incertain: "pas toujours en rayon", rare: "rarement vendu", out: "introuvable d'après vous" };
const FIX_LIMITS = { price: 500, qty: 20000 };
const own = (o, k) => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);
const byBulk = unit => unit === "g" || unit === "ml"; /* prix au kilo ou au litre */
function priceInfo(item, unit, store = "moyenne", fixes = {}) {
  const key = item + "|" + unit, avg = own(PRICES, key), real = STORE_IDS.includes(store);
  const fix = real ? own(own(fixes, store), key) : undefined, rec = real ? own(STORE_PRICES[store], key) : undefined;
  const stock = !real ? "courant" : fix ? (fix.out ? "out" : "courant") : STORE_STOCK[store].rare.includes(item) ? "rare" : STORE_STOCK[store].incertain.includes(item) ? "incertain" : "courant";
  if (fix && !fix.out) return { price: byBulk(unit) ? fix.p * 1000 / fix.q : fix.p / fix.q, src: "perso", stock, rec };
  /* introuvable ici : l'article sera acheté ailleurs, donc compté au prix moyen */
  if (rec && !fix) return { price: rec[0], src: "releve", stock, rec };
  return { price: avg, src: "estime", stock, rec };
}
/* Contrôle des corrections venant du stockage ou d'un fichier importé : clés connues, nombres bornés. */
function sanitizeFixes(raw) {
  const out = {};
  STORE_IDS.forEach(id => {
    out[id] = {};
    const src = own(raw, id);
    if (src === null || typeof src !== "object" || Array.isArray(src)) return;
    Object.keys(PRICES).forEach(key => {
      const f = own(src, key);
      if (f === null || typeof f !== "object") return;
      const p = own(f, "p"), q = own(f, "q");
      if (own(f, "out") === true) out[id][key] = { out: true };
      else if (Number.isFinite(p) && p > 0 && p <= FIX_LIMITS.price && Number.isFinite(q) && q > 0 && q <= FIX_LIMITS.qty) out[id][key] = { p, q };
    });
  });
  return out;
}
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
/* ---------- exclusions : du mot tapé aux ingrédients ----------
   Comparaison par mots entiers, au singulier, œ = oe : « ail » n'écarte ni volaille ni corail,
   « oeufs » écarte bien Œuf mais pas Bœuf. Un nom de famille (allergène, porc, fromage...)
   écarte tous ses ingrédients : « sésame » écarte aussi le tahini. */
const wordsOf = s => norm(s).replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/\bsans [a-z]+/g, " ").split(/[^a-z0-9]+/).filter(Boolean).map(w => (w.length > 3 ? w.replace(/[sx]$/, "") : w));
const EMPTY_WORDS = new Set(["de", "du", "des", "d", "l", "la", "le", "les", "a", "au", "aux", "en", "et", "un", "une"]);
const phrase = words => " " + words.join(" ") + " ";
const INGREDIENTS = [...new Set(Object.keys(PRICES).map(k => k.slice(0, k.lastIndexOf("|"))))];
const FAMILY_BY_ALIAS = new Map([...FAMILIES, ...ALLERGENS].flatMap(f => f.aliases.map(a => [phrase(wordsOf(a)), f])));
function mentions(text, words) {
  const t = phrase(wordsOf(text)), friend = words.length === 1 && Object.entries(FALSE_FRIENDS).find(([w]) => wordsOf(w)[0] === words[0]);
  return t.includes(phrase(words)) && !(friend && friend[1].test(wordsOf(text).join(" ").replace(/^noi /, "noix ")));
}
const exclusionCache = new Map();
/* { label, items } : ingrédients écartés par ce mot. known = false si le mot ne correspond à rien :
   l'interface doit alors le dire, jamais laisser croire que l'exclusion fonctionne. */
function exclusion(term) {
  if (exclusionCache.has(term)) return exclusionCache.get(term);
  /* « pâtes » (à cuire) et « pâte » (à tarte) deviennent identiques au singulier : lever l'ambiguïté avant. */
  const text = String(term).trim().replace(/^sans\s+/i, "").replace(/^p[âa]tes$/i, "pâtes alimentaires");
  const words = wordsOf(text), usable = words.some(w => !EMPTY_WORDS.has(w));
  const family = usable ? FAMILY_BY_ALIAS.get(phrase(words)) : undefined;
  const items = usable ? INGREDIENTS.filter(i => (family && family.items.includes(i)) || mentions(i, words)) : [];
  const res = { label: family ? family.label : String(term), items, known: !!family || items.length > 0 };
  exclusionCache.set(term, res);
  return res;
}
/* Clé d'une exclusion : « œufs » et « Oeuf » sont la même. */
const exclusionKey = term => phrase(wordsOf(term));
/* Texte libre (remplacement, astuce) : contient-il un ingrédient écarté ? */
function textExcluded(text, term) {
  const words = wordsOf(term);
  return (words.some(w => !EMPTY_WORDS.has(w)) && mentions(text, words)) || exclusion(term).items.some(i => mentions(text, wordsOf(i.replace(/\(.*?\)/g, ""))));
}
/* Remplacement à proposer, sauf s'il contient un ingrédient exclu par l'utilisateur. */
function substituteFor(item, exclude = []) {
  const s = own(SUBSTITUTES, item);
  return s && !exclude.some(e => textExcluded(s, e)) ? s : null;
}

/* ---------- coûts calculés à partir des ingrédients ---------- */
let activeStore, activeFixes; /* enseigne et corrections en cours : voir applyStore */
function ingredientCost(g, store, fixes) {
  const p = priceInfo(g.item, g.unit, store, fixes).price;
  if (p === undefined) return 0;
  return byBulk(g.unit) ? g.baseQty * p / 1000 : g.baseQty * p;
}
/* Recalcule le coût de toutes les recettes pour une enseigne : le budget du planning suit. */
function applyStore(store, fixes) {
  RECIPES.forEach(r => { r.costPerPerson = Math.round(r.ingredients.reduce((s, g) => s + ingredientCost(g, store, fixes), 0) * 100) / 100; });
  activeStore = store; activeFixes = fixes;
}
applyStore();

/* ---------- ticket de caisse ----------
   costPerPerson compte les quantités utilisées ; au magasin, on paie des paquets entiers.
   Le budget du planning s'applique au ticket. Le placard (huile, épices...) reste compté à l'usage :
   il n'est pas racheté chaque semaine. */
const roundUp = (q, size) => Math.ceil(q / size - 1e-9) * size;
/* Format acheté : celui de la correction de l'utilisateur s'il y en a une, sinon PACKS.
   Sans format connu (vrac, boucherie), null : on paie la quantité voulue. */
function packOf(item, unit, store = activeStore, fixes = activeFixes) {
  const p = own(PACKS, item);
  if (!p) return null;
  const fix = STORE_IDS.includes(store) ? own(own(fixes, store), item + "|" + unit) : undefined;
  return fix && !fix.out && fix.q !== p[0] ? [fix.q, byBulk(unit) ? "paquet de " + fmtShopQty(fix.q, unit) : "paquet de " + fix.q] : p;
}
function paidCost(item, unit, qty, store = activeStore, fixes = activeFixes) {
  const price = priceInfo(item, unit, store, fixes).price;
  if (price === undefined || qty <= 0) return 0;
  const pack = PANTRY_RE.test(item) ? null : packOf(item, unit, store, fixes);
  const q = pack ? roundUp(qty, pack[0]) : unit === "pièce" && !PANTRY_RE.test(item) ? roundUp(qty, 1) : qty;
  return byBulk(unit) ? q * price / 1000 : q * price;
}
/* Panier : quantités cumulées par ingrédient. Un paquet entamé sert aux recettes suivantes. */
function basketAdd(basket, r, portions) {
  r.ingredients.forEach(g => { const k = g.item + "|" + g.unit, cur = basket.get(k); basket.set(k, { item: g.item, unit: g.unit, qty: (cur ? cur.qty : 0) + g.baseQty * portions }); });
  return basket;
}
const basketCost = basket => [...basket.values()].reduce((s, b) => s + paidCost(b.item, b.unit, b.qty), 0);
/* Ce qu'une recette ajoute au ticket, compte tenu de ce qui est déjà dans le panier. */
function addedCost(basket, r, portions) {
  let sum = 0;
  basketAdd(new Map(), r, portions).forEach((b, k) => {
    const had = basket.has(k) ? basket.get(k).qty : 0;
    sum += paidCost(b.item, b.unit, had + b.qty) - paidCost(b.item, b.unit, had);
  });
  return sum;
}
/* Un ingrédient absent de PRICES compterait 0 € sans prévenir : on le signale en console
   (et tests/data.test.js fait échouer la CI). */
const MISSING_PRICES = RECIPES.flatMap(r => r.ingredients.filter(g => PRICES[g.item + "|" + g.unit] === undefined).map(g => `${r.id} : ${g.item} (${g.unit})`));
if (MISSING_PRICES.length && typeof console !== "undefined") console.warn("Mijote : prix manquant dans data/catalog.js (compté 0 €) :\n" + MISSING_PRICES.join("\n"));

/* ---------- utilitaires ---------- */
function shuffle(arr, rng = Math.random) {
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(rng() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
}
const totalTime = r => r.prepTime + r.cookTime + (r.waitTime || 0);
const activeTime = r => r.prepTime + r.cookTime;
const recipeById = id => RECIPES.find(r => r.id === id);
const gastroMode = cfg => cfg.styles.includes("gastronomique");

/* ---------- saison ---------- */
const currentMonth = () => new Date().getMonth() + 1;
function outOfSeason(r, month = currentMonth()) {
  return r.ingredients.filter(g => SEASONS[g.item] && !SEASONS[g.item].includes(month) && (g.unit !== "g" || g.baseQty >= 60)).map(g => g.item);
}

/* ---------- filtres stricts ---------- */
function excludedBy(r, cfg) {
  const ex = (cfg.exclude || []).map(exclusion);
  const hit = r.ingredients.find(g => ex.some(e => e.items.includes(g.item)));
  return hit ? hit.item : null;
}
function eligible(r, cfg) {
  if (r.category === "gastronomique" && !gastroMode(cfg)) return false;
  if (!cfg.diets.every(d => r.diet.includes(d))) return false;
  if (!r.equipments.every(e => cfg.equip.includes(e))) return false;
  return !excludedBy(r, cfg);
}
function matchesStyle(r, s) {
  if (s === "monde") return isMain(r) && r.region !== HOME_REGION.id;
  if (r.category === s) return true;
  if (s === "express") return totalTime(r) <= 20;
  if (s === "economique") return r.costPerPerson <= 3;
  if (s === "vegan") return r.diet.includes("vegan");
  if (s === "proteine") return r.protein >= 40;
  return false;
}
function prefersStyle(r, cfg) { return !cfg.styles.length || cfg.styles.some(s => matchesStyle(r, s)); }
function poolFor(cfg) { return RECIPES.filter(r => isMain(r) && eligible(r, cfg)); }

/* ---------- progression ---------- */
function cookedCount(history) { return Object.values(history || {}).filter(h => h.n > 0).length; }
function levelFor(history) {
  const n = cookedCount(history);
  let lvl = LEVELS[0];
  LEVELS.forEach(l => { if (n >= l.min) lvl = l; });
  const idx = LEVELS.indexOf(lvl), next = LEVELS[idx + 1] || null;
  return { ...lvl, index: idx, cooked: n, next };
}
function targetDifficulty(cfg, history) {
  if (cfg.level === "adaptive") return levelFor(history).diff;
  if (cfg.level === "all") return 3;
  return +cfg.level || 3;
}

/* ---------- créneaux et restes ---------- */
function slotList(days, leftovers = false) {
  const out = [];
  DAYS.forEach((_, d) => {
    const m = days[d];
    if (!m) return;
    if (m === "lunch" || m === "both") out.push({ day: d, meal: "lunch" });
    if (m === "dinner" || m === "both") out.push({ day: d, meal: "dinner" });
  });
  if (leftovers) {
    out.forEach((s, k) => {
      if (s.meal !== "lunch" || s.day === 0) return;
      const src = out.findIndex(x => x.day === s.day - 1 && x.meal === "dinner");
      if (src >= 0) { s.leftoverOf = src; out[src].feeds = k; }
    });
  }
  return out;
}
const cookedSlots = slots => slots.filter(s => s.leftoverOf === undefined);

/* ---------- score d'un candidat (plus bas = mieux) ---------- */
function candidateScore(r, cfg, ctx) {
  let s = 0;
  if (!prefersStyle(r, cfg)) s += 100;
  if (cfg.seasonal) s += outOfSeason(r).length * 12;
  const h = ctx.history[r.id];
  if (h && h.last && Date.now() - h.last < 21 * 864e5) s += 25;
  if (ctx.favorites.has(r.id)) s -= 6;
  if (!gastroMode(cfg) && cfg.level !== "all") {
    const t = ctx.target;
    if (r.difficulty > t + 1) s += 60;
    else if (r.difficulty === t + 1) s += ctx.challengeUsed ? 40 : 4;
  }
  return s;
}

/* ---------- moteur de recommandation ---------- */
function buildPlan(cfg, opts = {}) {
  const rng = opts.rng || Math.random;
  const ctx = { history: opts.history || {}, favorites: opts.favorites || new Set(), target: targetDifficulty(cfg, opts.history), challengeUsed: false };
  const slots = slotList(cfg.days, cfg.leftovers);
  const P = cfg.people, B = cfg.budget, gastro = gastroMode(cfg);
  const pool = poolFor(cfg);
  const unused = shuffle(pool, rng);
  const chosen = new Array(slots.length).fill(null);
  const basket = new Map();
  const order = slots.map((s, k) => k).filter(k => slots[k].leftoverOf === undefined);
  /* Ticket de chaque recette achetée seule : partager un paquet ne peut que faire baisser le total,
     donc réserver les moins chères garantit que la suite du planning tient dans le budget. */
  const alone = [1, 2].map(m => gastro ? [] : pool.map(r => ({ r, c: addedCost(basket, r, P * m) })).sort((a, b) => a.c - b.c));
  let spent = 0;

  order.forEach((k, pos) => {
    if (!unused.length) return;
    const mult = slots[k].feeds !== undefined ? 2 : 1;
    const remainingMults = order.slice(pos + 1).map(j => (slots[j].feeds !== undefined ? 2 : 1)).sort((a, b) => b - a);
    const free = new Set(unused), added = new Map(unused.map(r => [r, addedCost(basket, r, P * mult)]));
    const cheap = alone.map(l => l.filter(x => free.has(x.r)).slice(0, order.length + 1));
    const feasible = r => {
      if (gastro) return true;
      const taken = new Set([r]);
      const reserve = remainingMults.reduce((s, m) => {
        const x = cheap[m - 1].find(y => !taken.has(y.r));
        if (x) taken.add(x.r);
        return s + (x ? x.c : 0);
      }, 0);
      return spent + added.get(r) + reserve <= B + 1e-9;
    };
    let cands = unused.filter(r => (mult === 1 || r.leftover) && feasible(r));
    if (!cands.length) cands = unused.filter(feasible);
    let pick;
    if (!cands.length) {
      /* Budget serré : la recette qui ajoute le moins au ticket, en réutilisant les paquets déjà achetés. */
      const ok = unused.filter(r => mult === 1 || r.leftover);
      pick = (ok.length ? ok : unused).slice().sort((a, b) => added.get(a) - added.get(b))[0];
    } else {
      const scored = cands.map(r => ({ r, s: candidateScore(r, cfg, ctx) }));
      const best = Math.min(...scored.map(x => x.s));
      let top = scored.filter(x => x.s <= best + 5).map(x => x.r);
      if (!gastro) {
        const remCount = order.length - pos;
        const target = (B - spent) / remCount;
        const bal = top.filter(r => added.get(r) <= target * 1.3);
        if (bal.length) top = bal;
      }
      pick = top[Math.floor(rng() * top.length)];
    }
    if (pick.difficulty > ctx.target) ctx.challengeUsed = true;
    spent += added.get(pick);
    basketAdd(basket, pick, P * mult);
    unused.splice(unused.indexOf(pick), 1);
    chosen[k] = pick;
  });
  slots.forEach((s, k) => { if (s.leftoverOf !== undefined) chosen[k] = chosen[s.leftoverOf]; });
  const filled = chosen.filter(Boolean).length;
  return {
    slots: slots.map((s, k) => ({ ...s, rid: chosen[k] ? chosen[k].id : null })),
    createdAt: Date.now(),
    stats: { poolSize: pool.length, slotCount: slots.length, filled, missing: slots.length - filled, overBudget: !gastro && spent > B + 1e-9 }
  };
}

/* planCost : quantités utilisées. planTicket : ce qu'on paie en caisse, paquets entiers. */
function planBasket(plan, P, skip = []) {
  const basket = new Map();
  plan.slots.forEach((sl, k) => { if (sl.rid && !skip.includes(k)) basketAdd(basket, recipeById(sl.rid), P); });
  return basket;
}
const planTicket = (plan, P) => basketCost(planBasket(plan, P));
/* Ticket approximatif de la semaine la moins chère avec ces filtres (prévient d'un budget irréaliste). */
function cheapestTicket(cfg) {
  const styles = cfg.styles.filter(s => s !== "gastronomique");
  return planTicket(buildPlan({ ...cfg, styles, budget: 0 }, { rng: () => 0 }), cfg.people);
}
function planCost(plan, P) {
  return plan.slots.reduce((s, sl) => s + (sl.rid ? recipeById(sl.rid).costPerPerson * P : 0), 0);
}

/* Recettes possibles pour un créneau (remplacement ou choix manuel) */
function slotAlternatives(plan, idx, cfg, { ignoreBudget = false } = {}) {
  const sl = plan.slots[idx], P = cfg.people, B = cfg.budget;
  const mult = sl.feeds !== undefined ? 2 : 1;
  const used = new Set(plan.slots.filter((s, k) => k !== idx && k !== sl.feeds).map(s => s.rid).filter(Boolean));
  const cur = sl.rid ? recipeById(sl.rid) : null;
  const basket = planBasket(plan, P, [idx, sl.feeds]), base = basketCost(basket);
  /* Budget déjà dépassé : accepter au moins ce qui fait baisser le ticket. */
  const now = planTicket(plan, P), fitsIn = t => t <= B + 1e-9 || (now > B && t < now - 0.005);
  const alts = poolFor(cfg).filter(r => !used.has(r.id) && (!cur || r.id !== cur.id) && (mult === 1 || r.leftover));
  const fits = gastroMode(cfg) || ignoreBudget ? alts : alts.filter(r => fitsIn(base + addedCost(basket, r, P * mult)));
  return { alts, fits };
}
function pickReplacement(plan, idx, cfg, opts = {}) {
  const rng = opts.rng || Math.random;
  const { alts, fits } = slotAlternatives(plan, idx, cfg);
  if (!fits.length) return { id: null, reason: alts.length ? "budget" : "pool" };
  const ctx = { history: opts.history || {}, favorites: opts.favorites || new Set(), target: targetDifficulty(cfg, opts.history), challengeUsed: true };
  const scored = fits.map(r => ({ r, s: candidateScore(r, cfg, ctx) }));
  const best = Math.min(...scored.map(x => x.s));
  const top = scored.filter(x => x.s <= best + 5).map(x => x.r);
  return { id: top[Math.floor(rng() * top.length)].id, reason: null };
}
function assignSlot(plan, idx, rid) {
  plan.slots[idx].rid = rid;
  const f = plan.slots[idx].feeds;
  if (f !== undefined) plan.slots[f].rid = rid;
}

/* Aide quand le filtrage est trop strict */
function relaxHints(cfg) {
  const current = poolFor(cfg).length;
  const hints = [];
  cfg.diets.forEach(d => {
    hints.push({ label: "retirer « " + DIET_LABEL[d] + " »", count: poolFor({ ...cfg, diets: cfg.diets.filter(x => x !== d) }).length });
  });
  EQUIP.filter(e => !cfg.equip.includes(e.id)).forEach(e => {
    hints.push({ label: "ajouter « " + e.label + " »", count: poolFor({ ...cfg, equip: cfg.equip.concat(e.id) }).length });
  });
  if ((cfg.exclude || []).length) hints.push({ label: "vider les ingrédients exclus", count: poolFor({ ...cfg, exclude: [] }).length });
  return hints.filter(h => h.count > current).sort((a, b) => b.count - a.count).slice(0, 3);
}

/* ---------- quantités ---------- */
const FR = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
const FRC = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
function eur(n) {
  const whole = Math.abs(n - Math.round(n)) < 0.005;
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 }).format(n);
}
function fraction(q) {
  const r = Math.round(q * 4) / 4;
  const whole = Math.floor(r), f = r - whole;
  const sym = { 0.25: "¼", 0.5: "½", 0.75: "¾" }[f] || "";
  if (!whole && !sym) return "¼";
  return (whole ? String(whole) : "") + (whole && sym ? " " : "") + sym;
}
const UNIT_LABEL = { càc: "c. à café", càs: "c. à soupe", gousse: "gousse", tranche: "tranche", feuille: "feuille", pincée: "pincée" };
const PLURAL_UNITS = new Set(["gousse", "tranche", "feuille", "pincée"]);
const PREP_STOP = new Set(["de", "du", "des", "à", "au", "aux", "en", "et", "sans", "avec"]);
function plural(name, q) {
  if (q <= 1) return name;
  let stop = false;
  return name.split(" ").map(w => {
    if (stop) return w;
    if (PREP_STOP.has(w.toLowerCase()) || /^d['’]/i.test(w) || w.startsWith("(")) { stop = true; return w; }
    return /[sxz]$/i.test(w) ? w : w + "s";
  }).join(" ");
}
function fmtRecipeQty(q, unit) {
  if (unit === "g" || unit === "ml") {
    const step = q >= 50 ? 5 : 1;
    const v = Math.max(step, Math.round(q / step) * step);
    if (v >= 1000) return FRC.format(v / 1000) + (unit === "g" ? " kg" : " L");
    return v + " " + unit;
  }
  const f = fraction(q), n = Math.round(q * 4) / 4;
  if (unit === "pièce") return f;
  const lab = UNIT_LABEL[unit] || unit;
  return f + " " + (PLURAL_UNITS.has(unit) && n > 1 ? lab + "s" : lab);
}
/* Quantités dans le texte des étapes : écrites {200 g} pour 1 personne dans data/recipes.js,
   recalculées ici selon le nombre de portions (cl, kg et l convertis en ml et g). */
const STEP_QTY_RE = /\{(\d+(?:,\d+)?) (g|ml|cl|kg|l)\}/g;
const STEP_UNIT = { g: ["g", 1], kg: ["g", 1000], ml: ["ml", 1], cl: ["ml", 10], l: ["ml", 1000] };
function scaleStep(text, P = 1) {
  return String(text).replace(STEP_QTY_RE, (_, q, u) => {
    const [base, k] = STEP_UNIT[u];
    return fmtRecipeQty(parseFloat(q.replace(",", ".")) * k * P, base);
  });
}
function recipeIngredientLine(ing, P) {
  const q = ing.baseQty * P, n = Math.round(q * 4) / 4;
  return { qty: fmtRecipeQty(q, ing.unit), name: ing.unit === "pièce" ? plural(ing.item, n) : ing.item };
}

/* ---------- liste de courses ---------- */
const ELSEWHERE = "À vérifier ou à acheter ailleurs";
const AISLES = [ELSEWHERE, "Fruits & Légumes", "Boucherie / Poissonnerie", "Produits frais", "Épicerie", "Placard"];
function aisleOf(name) {
  const n = name.toLowerCase();
  if (PANTRY_RE.test(name)) return "Placard";
  if (/saint-jacques/.test(n)) return "Boucherie / Poissonnerie";
  if (/surgel|choucroute|kimchi|pâte brisée|pâte à pizza|pâte feuilletée|tofu|houmous|ravioles|feuilles de brick|feuilles à gyoza/.test(n)) return "Produits frais";
  if (/boîte|coco|sauce|\briz\b|pâtes|spaghetti|linguine|penne|orecchiette|ditalini|macaroni|orzo|tagliatelle|coquillette|nouille|semoule|boulgour|quinoa|farine|chapelure|panko|flocons|lentille|pois chiche|olive|tahini|amande|noisette|\bnoix\b|pistache|pignons de pin|cacahuète|graines|sésame|\bpain\b|tortilla|pita|gnocchi|fécule|lasagne|polenta|séché|secs|miso|concass|\bvin\b|bière|cornichon|anchois|chocolat|biscuit|crozets|pruneaux|châtaigne|citron confit|pois cassés|\bnaan\b|vol-au-vent|\bnori\b|cidre|vermicelle/.test(n)) return "Épicerie";
  if (/poulet|volaille|dinde|bœuf|boeuf|veau|agneau|canard|magret|entrecôte|joue|saumon|cabillaud|colin|dorade|truite|\bbar\b|lotte|rouget|thon|crevette|gambas|lardon|jambon|pancetta|saucisse|merguez|pilon|steak|carré|moule|porc|lapin|gigot|petit salé|chorizo|maquereau|morue|\bsole\b|homard/.test(n)) return "Boucherie / Poissonnerie";
  if (/œuf|oeuf|\blait\b|fromage|crème|yaourt|beurre|feta|mozzarella|parmesan|pecorino|ricotta|cheddar|emmental|comté|gruyère|chèvre|mascarpone|reblochon|paneer|gorgonzola|tomme fraîche/.test(n)) return "Produits frais";
  return "Fruits & Légumes";
}
function fmtShopQty(q, unit) {
  if (unit === "g" || unit === "ml") {
    const step = q >= 100 ? 10 : 5;
    const v = Math.max(step, Math.ceil(q / step) * step);
    if (v >= 1000) return FRC.format(v / 1000) + (unit === "g" ? " kg" : " L");
    return v + " " + unit;
  }
  const n = Math.ceil(q - 1e-9);
  if (unit === "pièce") return String(n);
  const lab = UNIT_LABEL[unit] || unit;
  return n + " " + (PLURAL_UNITS.has(unit) && n > 1 ? lab + "s" : lab);
}
function packHint(item, unit, q, store, fixes) {
  const p = packOf(item, unit, store, fixes);
  if (!p) return "";
  const n = Math.ceil(q / p[0] - 1e-9);
  return n + " × " + p[1];
}
/* opts : { store, fixes, exclude }. Sans enseigne, la liste est classée par rayon uniquement.
   Avec une enseigne, les articles incertains ou introuvables passent dans la section ELSEWHERE. */
function buildShopping(plan, P, opts = {}) {
  const store = opts.store || "moyenne";
  const acc = new Map();
  plan.slots.forEach(sl => {
    if (!sl.rid) return;
    recipeById(sl.rid).ingredients.forEach(ing => {
      const pantry = PANTRY_RE.test(ing.item);
      const key = pantry ? "placard|" + ing.item : ing.item + "|" + ing.unit;
      const cur = acc.get(key) || { item: ing.item, unit: ing.unit, qty: 0, pantry };
      if (!pantry) cur.qty += ing.baseQty * P;
      acc.set(key, cur);
    });
  });
  const groups = AISLES.map(a => ({ aisle: a, items: [] }));
  acc.forEach((v, key) => {
    const count = v.unit === "pièce" ? Math.ceil(v.qty - 1e-9) : v.qty;
    const info = priceInfo(v.item, v.unit, store, opts.fixes), flagged = info.stock !== "courant";
    const g = groups.find(x => x.aisle === (v.pantry ? "Placard" : flagged ? ELSEWHERE : aisleOf(v.item)));
    const other = flagged ? STORE_IDS.filter(id => id !== store && priceInfo(v.item, v.unit, id, opts.fixes).stock === "courant").slice(0, 2) : [];
    g.items.push({
      key, item: v.item, unit: v.unit, pantry: v.pantry, src: info.src, stock: info.stock,
      cost: v.pantry ? 0 : byBulk(v.unit) ? v.qty * info.price / 1000 : v.qty * info.price,
      paid: v.pantry ? 0 : paidCost(v.item, v.unit, v.qty, store, opts.fixes),
      hint: flagged ? [STOCK_LABEL[info.stock], other.length ? "plutôt chez " + other.map(id => STORE_LABEL[id]).join(" ou ") : "", substituteFor(v.item, opts.exclude) ? "à défaut : " + substituteFor(v.item, opts.exclude) : ""].filter(Boolean).join(" · ") : "",
      name: !v.pantry && v.unit === "pièce" ? plural(v.item, count) : v.item,
      qty: v.pantry ? "" : fmtShopQty(v.qty, v.unit),
      pack: v.pantry ? "" : packHint(v.item, v.unit, v.qty, store, opts.fixes)
    });
  });
  groups.forEach(g => g.items.sort((a, b) => a.name.localeCompare(b.name, "fr")));
  return groups.filter(g => g.items.length);
}
function shoppingText(groups, checked, pantryOwned, header) {
  const lines = [header, ""];
  groups.forEach(g => {
    const items = g.items.filter(it => !(it.pantry && pantryOwned.has(it.item)));
    if (!items.length) return;
    lines.push(g.aisle === "Placard" ? "Placard (à vérifier)" : g.aisle);
    items.forEach(it => lines.push("[" + (checked.has(it.key) ? "x" : " ") + "] " + (it.qty ? it.qty + " " : "") + it.name + (it.pack ? " (" + it.pack + ")" : "") + (it.hint && !it.pantry ? " [" + it.hint + "]" : "")));
    lines.push("");
  });
  return lines.join("\n").trim();
}

/* ---------- budget ---------- */
function budgetLevel(c) {
  if (c < 3) return { id: "eco", label: "Éco", text: "Moins de 3 € par repas et par personne : légumineuses, œufs, pâtes et riz au menu." };
  if (c <= 6) return { id: "equi", label: "Équilibré", text: "Entre 3 € et 6 € : viande, poisson et légumes frais en rotation." };
  return { id: "conf", label: "Confort", text: "Plus de 6 € : de la marge pour les pièces de viande et de poisson." };
}

/* ---------- minuteurs détectés dans le texte d'une étape ---------- */
function detectTimers(text) {
  const out = [], re = /(\d+)(?:\s*(?:à|-)\s*(\d+))?\s*(minutes?|min\b|heures?|h\b|secondes?)/gi;
  let m;
  while ((m = re.exec(text))) {
    const a = +m[1], b = m[2] ? +m[2] : null, u = m[3].toLowerCase();
    const mult = u.startsWith("h") ? 3600 : u.startsWith("s") ? 1 : 60;
    if (a * mult < 20 || a * mult > 6 * 3600) continue;
    out.push({ seconds: a * mult, label: (b ? `${a} à ${b} ` : `${a} `) + (mult === 3600 ? "h" : mult === 1 ? "s" : "min") });
  }
  return out.filter((t, k) => out.findIndex(x => x.seconds === t.seconds) === k).slice(0, 3);
}

/* ---------- icône de recette ---------- */
const MEAT = true;
const ICON_RULES = [
  [/poires? pochées/i, "🍐"], [/crêpe|pancake|galettes de sarrasin/i, "🥞"], [/chocolat/i, "🍫"], [/tiramisu|banana bread/i, "🍰"], [/panna cotta|riz au lait/i, "🍮"],
  [/clafoutis/i, "🍒"], [/crumble|quiche|galette des rois|far breton/i, "🥧"], [/porridge|granola|gaspacho/i, "🥣"], [/pain perdu/i, "🍞"],
  [/moules/i, "🦪", MEAT], [/caprese/i, "🍅"], [/carottes râpées/i, "🥕"], [/rouleaux de printemps/i, "🥢"], [/couscous|bourguignon|pot-au-feu|coq au vin|navarin|mafé|poule au pot|goulash|potée|cassoulet|tajine d'agneau|marengo|osso buco|bigos|irish stew|feijoada|fesenjan|doro wat|jjigae|adobo|waterzooi/i, "🍲"], [/arepas|käsespätzle|khachapuri|poutine/i, "🧀"], [/bortsch|phở|laksa|caldo verde|lohikeitto/i, "🥣"], [/dan dan|japchae|fideuà|pastitsio|älplermagronen/i, "🍝"], [/spanakopita|chicken pie/i, "🥧"], [/plov|jollof|koshari|thiéboudienne/i, "🥘"], [/fajitas/i, "🌮"], [/tartiflette|truffade|aligot|soufflé/i, "🧀"], [/sushi/i, "🍣"], [/empanadas|pierogi|baos|agnolotti/i, "🥟"], [/homard/i, "🦞", MEAT], [/bavette|saltimbocca|paupiettes de veau|ris de veau|porchetta|côtes de porc|porc au caramel/i, "🥩", MEAT], [/\bsole\b|maquereau|morue|poisson/i, "🐟", MEAT], [/wellington|pithiviers|en croûte|koulibiac|vol-au-vent|pastilla|flammekueche/i, "🥧"], [/enchiladas/i, "🌮"],
  [/burger/i, "🍔"], [/hot-dog/i, "🌭"], [/pizza|calzone/i, "🍕"], [/socca/i, "🫓"], [/tacos?\b|quesadilla|nachos/i, "🌮"],
  [/wrap|kebab|souvlaki|falafel|pita/i, "🥙"], [/croque|tartine|panini/i, "🥪"], [/riz frit|riz cantonais/i, "🍚"],
  [/fish and chips/i, "🐟", MEAT], [/ravioles|gnocchi|gyoza/i, "🥟"], [/saint-jacques/i, "🐚", MEAT], [/gambas|crevette|bouillabaisse/i, "🦐", MEAT],
  [/magret|canard/i, "🦆", MEAT], [/saucisse|merguez/i, "🌭", MEAT], [/moussaka|aubergine/i, "🍆"],
  [/paella/i, "🥘"], [/salade|fattouche|niçoise|buddha|bowl/i, "🥗"],
  [/velouté|soupe|bouillon|tom kha/i, "🥣"], [/ramen|nouilles|pad thaï/i, "🍜"],
  [/spaghetti|linguine|penne|pâtes|pasta|tagliatelle|carbonara|cacio|orzo|coquillettes|lasagne|mac and cheese|orecchiette/i, "🍝"],
  [/saumon|cabillaud|colin|thon|\bbar\b|dorade|truite|sardine/i, "🐟", MEAT], [/poulet|dinde|volaille|pilon|nuggets|chicken/i, "🍗", MEAT],
  [/bœuf|steak|entrecôte|joue|tartare|kefta|agneau|hachis|blanquette|bulgogi/i, "🥩", MEAT],
  [/(^|[\s'’])(œufs?|oeufs?)(?=[\s,]|$)|omelette|shakshuka|frittata|tortilla espagnole|brouillé/i, "🍳"],
  [/risotto|riz|mujaddara/i, "🍚"], [/curry|dal|masala|chili|tajine|ratatouille|bolognaise/i, "🍲"],
  [/chou-fleur|brocoli/i, "🥦"], [/patate douce|pommes? de terre|rösti|parmentier/i, "🥔"], [/tofu/i, "🥢"], [/tarte/i, "🥧"],
  [/lentilles|pois chiches|haricots/i, "🫘"]
];
/* Images : générées (img/s = vignette, img/l = grande) ou photo perso (IndexedDB, voir js/recipe.js).
   L'émoji reste dessous : il sert de repli tant que l'image charge, ou si elle n'existe pas. */
const userPhotos = new Map();
const artSrc = (r, size) => userPhotos.get(r.id) || `img/${size}/${r.id}.webp`;
const artFor = r => `<span class="art-emoji">${iconFor(r)}</span><img class="art-img" data-rid="${r.id}" src="${artSrc(r, "s")}" alt="" loading="lazy" decoding="async">`;
function iconFor(r) {
  const veg = r.diet.includes("vegetarien");
  const rules = ICON_RULES.filter(x => !(veg && x[2]));
  const head = r.name.split(/[,:]/)[0];
  const hit = rules.find(([re]) => re.test(head)) || rules.find(([re]) => re.test(r.name));
  return hit ? hit[1] : "🍽️";
}

/* ---------- sauvegarde : validation d'un fichier importé ----------
   Le fichier vient de l'extérieur : il est traité comme une entrée non fiable.
   Liste blanche de champs, types et bornes vérifiés, identifiants de recettes
   contrôlés, chaînes tronquées. Tout ce qui ne passe pas est ignoré, rien n'est
   évalué. Renvoie { data, photos, theme } prêt à enregistrer, ou lève une Error. */
const BACKUP_APP = "mijote", BACKUP_FORMAT = 1;
const BACKUP_LIMITS = { strings: 2000, exclude: 30, excludeLen: 40, keyLen: 160, photoBytes: 4 * 1024 * 1024 };
const LEVEL_VALUES = ["adaptive", "1", "2", "all"];
function sanitizeBackup(raw) {
  const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  const int = (v, lo, hi, def) => (Number.isInteger(v) && v >= lo && v <= hi ? v : def);
  const strs = (a, max, len, ok = () => true) => (Array.isArray(a) ? [...new Set(a.filter(x => typeof x === "string" && x.length <= len && ok(x)))].slice(0, max) : []);
  const known = list => x => list.some(e => e.id === x);
  if (!isObj(raw) || raw.app !== BACKUP_APP) throw new Error("Ce fichier n'est pas une sauvegarde Mijote.");
  if (raw.format !== BACKUP_FORMAT) throw new Error("Format de sauvegarde non pris en charge (" + String(raw.format).slice(0, 10) + ").");
  const d = isObj(raw.data) ? raw.data : {}, c = isObj(d.cfg) ? d.cfg : {};
  const days = {};
  if (isObj(c.days)) Object.entries(c.days).forEach(([k, v]) => { if (/^[0-6]$/.test(k) && ["lunch", "dinner", "both"].includes(v)) days[k] = v; });
  const cfg = {
    days, people: int(c.people, 1, 8, 2),
    budget: int(typeof c.budget === "number" ? Math.round(c.budget) : null, 20, 400, 80),
    styles: strs(c.styles, STYLES.length, 30, known(STYLES)),
    diets: strs(c.diets, DIETS.length, 30, known(DIETS)),
    equip: strs(c.equip, EQUIP.length, 30, known(EQUIP)),
    exclude: strs(c.exclude, BACKUP_LIMITS.exclude, BACKUP_LIMITS.excludeLen, x => x.trim() !== ""),
    leftovers: c.leftovers === true, seasonal: c.seasonal !== false,
    level: LEVEL_VALUES.includes(c.level) ? c.level : "adaptive",
    store: known(STORES)(c.store) ? c.store : "moyenne"
  };
  if (!cfg.equip.length) cfg.equip = ["base"];
  const history = {};
  if (isObj(d.history)) Object.entries(d.history).forEach(([id, h]) => {
    if (!recipeById(id) || !isObj(h)) return;
    const e = { n: int(h.n, 0, 10000, 0), last: int(h.last, 0, 8.64e15, 0) };
    if (Number.isInteger(h.rating) && h.rating >= 1 && h.rating <= 5) e.rating = h.rating;
    history[id] = e;
  });
  let plan = null;
  if (isObj(d.plan) && Array.isArray(d.plan.slots) && d.plan.slots.length <= 14) {
    const n = d.plan.slots.length, idx = v => (Number.isInteger(v) && v >= 0 && v < n ? v : undefined);
    const slots = d.plan.slots.map(s => {
      if (!isObj(s) || !Number.isInteger(s.day) || s.day < 0 || s.day > 6 || !["lunch", "dinner"].includes(s.meal)) return null;
      const o = { day: s.day, meal: s.meal, rid: typeof s.rid === "string" && recipeById(s.rid) ? s.rid : null };
      if (idx(s.leftoverOf) !== undefined) o.leftoverOf = s.leftoverOf;
      if (idx(s.feeds) !== undefined) o.feeds = s.feeds;
      return o;
    });
    if (slots.every(Boolean)) plan = { slots, createdAt: int(d.plan.createdAt, 0, 8.64e15, Date.now()) };
  }
  const data = {
    v: 1, tab: ["plan", "catalog", "progress"].includes(d.tab) ? d.tab : "plan",
    view: plan && d.view === "plan" ? "plan" : "wizard", cfg, plan,
    checked: strs(d.checked, BACKUP_LIMITS.strings, BACKUP_LIMITS.keyLen),
    pantry: strs(d.pantry, BACKUP_LIMITS.strings, BACKUP_LIMITS.keyLen),
    favorites: strs(d.favorites, RECIPES.length, 10, x => !!recipeById(x)),
    history, storeFixes: sanitizeFixes(d.storeFixes)
  };
  const photos = {};
  if (isObj(raw.photos)) Object.entries(raw.photos).forEach(([id, url]) => {
    if (!recipeById(id) || typeof url !== "string") return;
    if (!/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+=*$/.test(url)) return;
    if (url.length * 0.75 > BACKUP_LIMITS.photoBytes) return;
    photos[id] = url;
  });
  const theme = raw.theme === "dark" || raw.theme === "light" ? raw.theme : null;
  return { data, photos, theme };
}
