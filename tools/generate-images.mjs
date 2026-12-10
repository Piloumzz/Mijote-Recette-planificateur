#!/usr/bin/env node
/* Mijote : génération des images de recettes.
 *
 * Pour chaque recette de data/recipes.js :
 *   1. construit un prompt (nom du plat + ingrédients principaux + style commun) ;
 *   2. appelle l'API d'images OpenAI et garde l'original dans img-src/<id>.png (non versionné) ;
 *   3. produit img/l/<id>.webp (800 x 533, fiche) et img/s/<id>.webp (320 x 320, vignette).
 *
 * Reprise : une recette dont l'original existe déjà n'est pas regénérée (donc pas refacturée) ;
 * seules les étapes 3 sont refaites. --force regénère l'original.
 *
 * Usage (depuis tools/) :
 *   npm install
 *   OPENAI_API_KEY=sk-... node generate-images.mjs --ids p01,d03,e05   # test sur quelques plats
 *   OPENAI_API_KEY=sk-... node generate-images.mjs                      # tout (166 recettes)
 *   node generate-images.mjs --dry-run                                  # affiche les prompts, n'appelle rien
 *
 * Options : --ids a,b  --limit N  --force  --concurrency N (défaut 2)  --dry-run
 *
 * Prompts : tools/image-prompts.mjs (une description visuelle par recette). Contrôle : node contact-sheet.mjs
 *
 * Deux fournisseurs (IMAGE_PROVIDER = openai | cloudflare ; sans valeur : cloudflare si ses variables sont définies, sinon openai) :
 *   openai     (payant) OPENAI_API_KEY, IMAGE_MODEL (défaut gpt-image-2), IMAGE_QUALITY (low|medium|high, défaut medium),
 *              IMAGE_SIZE (défaut 1536x1024). Vérifiez modèle, tailles et tarifs sur developers.openai.com.
 *   cloudflare (gratuit dans la limite quotidienne de Workers AI, modèle FLUX.1 schnell, images carrées 1024x1024)
 *              CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN (droit "Workers AI"). Si le quota du jour est atteint, le script
 *              s'arrête proprement : relancez le lendemain, les recettes déjà faites sont conservées.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(ROOT, "img-src"), OUT_L = path.join(ROOT, "img", "l"), OUT_S = path.join(ROOT, "img", "s");

/* ---------- arguments ---------- */
const argv = process.argv.slice(2);
const flag = n => argv.includes(`--${n}`);
const opt = (n, d) => { const k = argv.indexOf(`--${n}`); return k >= 0 && argv[k + 1] && !argv[k + 1].startsWith("--") ? argv[k + 1] : d; };
const DRY = flag("dry-run"), FORCE = flag("force");
const IDS = opt("ids", "") ? opt("ids").split(",").map(s => s.trim()).filter(Boolean) : null;
const LIMIT = Number(opt("limit", 0)) || Infinity;
const CONCURRENCY = Math.max(1, Number(opt("concurrency", 2)) || 2);
const MODEL = process.env.IMAGE_MODEL || "gpt-image-2";
const QUALITY = process.env.IMAGE_QUALITY || "medium";
const SIZE = process.env.IMAGE_SIZE || "1536x1024";
const KEY = process.env.OPENAI_API_KEY;
const CF_ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID, CF_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const CF_BASE = process.env.CLOUDFLARE_API_BASE || "https://api.cloudflare.com/client/v4";
const PROVIDER = process.env.IMAGE_PROVIDER || (CF_ACCOUNT && CF_TOKEN && !KEY ? "cloudflare" : "openai");
const CF_STEPS = Math.min(8, Math.max(1, Number(process.env.CF_STEPS) || 8)); /* flux-1-schnell : 8 étapes au plus sur Workers AI */
let quotaHit = false;

/* ---------- lecture de data/recipes.js (script classique, sans module) ---------- */
function loadRecipes() {
  const code = fs.readFileSync(path.join(ROOT, "data", "recipes.js"), "utf8");
  const recipes = vm.runInNewContext(code + "\n;RECIPES", {}, { filename: "recipes.js" });
  if (!Array.isArray(recipes) || !recipes.length) throw new Error("data/recipes.js : RECIPES introuvable");
  return recipes;
}

/* ---------- prompt ---------- */
/* Le prompt vient de image-prompts.mjs (description visuelle en anglais, écrite à la main pour chaque recette).
   promptFor() n'est qu'un repli pour une recette pas encore décrite : il est nettement moins fiable. */
import { visualPrompt } from "./image-prompts.mjs";
const SKIP = /^(sel|poivre|eau|huile|beurre|farine)/i;
const missingVisual = [];

function promptFor(r) {
  const p = visualPrompt(r.id, PROVIDER);
  if (p) return p;
  missingVisual.push(r.id);
  const main = [...r.ingredients]
    .filter(g => !SKIP.test(g.item) && g.unit !== "càc" && g.unit !== "càs")
    .sort((a, b) => (b.unit === "g" || b.unit === "ml" ? b.baseQty : 20) - (a.unit === "g" || a.unit === "ml" ? a.baseQty : 20))
    .slice(0, 6).map(g => g.item.replace(/\s*\(.*?\)\s*/g, " ").trim());
  return `Overhead flat-lay food photograph of a plated dish of French home cooking called "${r.name}", with ${main.join(", ")}. `
    + "The dish fills most of the frame, tightly cropped, on a light oak table. Soft natural daylight, realistic, appetising, editorial cookbook photography.";
}

/* ---------- API ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function post(url, headers, body, parse) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
    if (res.ok) return parse(await res.json());
    const text = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 5) { await sleep(2000 * 2 ** attempt); continue; }
    const err = new Error(`HTTP ${res.status} : ${text.slice(0, 300)}`); err.status = res.status; throw err;
  }
}
const generators = {
  openai: prompt => post("https://api.openai.com/v1/images/generations", { Authorization: `Bearer ${KEY}` },
    { model: MODEL, prompt, size: SIZE, quality: QUALITY, n: 1 },
    j => { const b64 = j.data && j.data[0] && j.data[0].b64_json; if (!b64) throw new Error("réponse sans image (b64_json)"); return Buffer.from(b64, "base64"); }),
  cloudflare: prompt => post(`${CF_BASE}/accounts/${CF_ACCOUNT}/ai/run/@cf/black-forest-labs/flux-1-schnell`, { Authorization: `Bearer ${CF_TOKEN}` },
    { prompt, steps: CF_STEPS },
    j => { const b64 = j.result && j.result.image; if (!b64) throw new Error(`réponse sans image : ${JSON.stringify(j.errors || j).slice(0, 200)}`); return Buffer.from(b64, "base64"); })
};
const generate = prompt => generators[PROVIDER](prompt);

/* ---------- traitement ---------- */
async function derive(sharp, id) {
  const src = path.join(SRC_DIR, `${id}.png`);
  await sharp(src).resize(800, 533, { fit: "cover", position: "centre" }).webp({ quality: 78 }).toFile(path.join(OUT_L, `${id}.webp`));
  await sharp(src).resize(320, 320, { fit: "cover", position: "attention" }).webp({ quality: 76 }).toFile(path.join(OUT_S, `${id}.webp`));
}

async function main() {
  let recipes = loadRecipes();
  if (IDS) {
    const unknown = IDS.filter(id => !recipes.some(r => r.id === id));
    if (unknown.length) throw new Error(`ids inconnus : ${unknown.join(", ")}`);
    recipes = recipes.filter(r => IDS.includes(r.id));
  }
  recipes = recipes.slice(0, LIMIT);

  if (DRY) {
    for (const r of recipes) console.log(`--- ${r.id} · ${r.name}\n${promptFor(r)}\n`);
    console.log(`${recipes.length} prompt(s). Rien n'a été envoyé.`);
    if (missingVisual.length) console.warn(`Sans description dans image-prompts.mjs (prompt de repli) : ${missingVisual.join(", ")}`);
    return;
  }

  const sharp = (await import("sharp")).default;
  for (const d of [SRC_DIR, OUT_L, OUT_S]) fs.mkdirSync(d, { recursive: true });
  const todo = recipes.filter(r => FORCE || !fs.existsSync(path.join(SRC_DIR, `${r.id}.png`)));
  const needApi = todo.length;
  if (!generators[PROVIDER]) throw new Error(`IMAGE_PROVIDER inconnu : ${PROVIDER} (openai ou cloudflare)`);
  if (needApi && PROVIDER === "openai" && !KEY) throw new Error("OPENAI_API_KEY manquante (ou définissez CLOUDFLARE_ACCOUNT_ID et CLOUDFLARE_API_TOKEN pour l'option gratuite)");
  if (needApi && PROVIDER === "cloudflare" && !(CF_ACCOUNT && CF_TOKEN)) throw new Error("CLOUDFLARE_ACCOUNT_ID et CLOUDFLARE_API_TOKEN requis");
  console.log(`${recipes.length} recette(s) : ${needApi} à générer (${PROVIDER === "openai" ? `openai ${MODEL}, ${QUALITY}, ${SIZE}` : "cloudflare flux-1-schnell, ${CF_STEPS} étapes"}), ${recipes.length - needApi} originaux déjà présents.`);

  let done = 0, failed = [];
  const queue = [...recipes];
  async function worker() {
    for (let r; !quotaHit && (r = queue.shift());) {
      try {
        const file = path.join(SRC_DIR, `${r.id}.png`);
        if (FORCE || !fs.existsSync(file)) fs.writeFileSync(file, await generate(promptFor(r)));
        await derive(sharp, r.id);
        console.log(`[${++done}/${recipes.length}] ${r.id} ${r.name.slice(0, 60)}`);
      } catch (e) {
        failed.push(r.id); console.error(`ECHEC ${r.id} : ${e.message}`);
        if (PROVIDER === "cloudflare" && e.status === 429) quotaHit = true;
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  if (quotaHit) console.error("\nQuota du jour atteint : relancez demain (les recettes déjà générées ne sont pas refaites).");
  if (failed.length) { console.error(`\n${failed.length} échec(s) : relancez avec --ids ${failed.join(",")}`); process.exitCode = 1; }
  else console.log("\nTerminé. Contrôlez la planche (node contact-sheet.mjs), puis committez img/ (pas img-src/).");
}
main().catch(e => { console.error(e.message); process.exit(1); });
