#!/usr/bin/env node
/* Calcule la version des caches du service worker à partir du contenu des fichiers.
   - VERSION   : empreinte des fichiers précachés (liste ASSETS de sw.js).
   - IMG_CACHE : empreinte du dossier img/ (les images ont leur propre cache).
   Usage :
     node tools/sw-version.mjs          met sw.js à jour
     node tools/sw-version.mjs --check  échoue (code 1) si sw.js n'est pas à jour (CI, hook git)
   Node 20 ou plus, aucune dépendance. */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SW = join(ROOT, "sw.js");
const check = process.argv.includes("--check");

const src = readFileSync(SW, "utf8");
const list = src.match(/const ASSETS = \[([\s\S]*?)\];/);
if (!list) { console.error("ASSETS introuvable dans sw.js"); process.exit(2); }
const assets = [...list[1].matchAll(/"([^"]+)"/g)].map(m => m[1]).filter(a => a !== "./");

const missing = assets.filter(a => !existsSync(join(ROOT, a)));
if (missing.length) { console.error("Fichiers listés dans ASSETS mais absents :\n  " + missing.join("\n  ")); process.exit(1); }

function walk(dir) {
  return readdirSync(dir).sort().flatMap(n => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
function digest(files) {
  const h = createHash("sha256");
  for (const f of files) {
    h.update(relative(ROOT, f).split(sep).join("/") + "\0");
    h.update(readFileSync(f));
    h.update("\0");
  }
  return h.digest("hex").slice(0, 12);
}

const version = "mijote-" + digest(assets.map(a => join(ROOT, a)));
const imgDir = join(ROOT, "img");
const imgCache = "mijote-img-" + (existsSync(imgDir) ? digest(walk(imgDir)) : "none");

const next = src
  .replace(/const VERSION = "[^"]*";/, `const VERSION = "${version}";`)
  .replace(/const IMG_CACHE = "[^"]*"/, `const IMG_CACHE = "${imgCache}"`);

if (next === src) { console.log(`sw.js à jour (${version}, ${imgCache})`); process.exit(0); }
if (check) {
  console.error(`sw.js n'est pas à jour : attendu ${version} et ${imgCache}.\nLancer : node tools/sw-version.mjs`);
  process.exit(1);
}
writeFileSync(SW, next);
console.log(`sw.js mis à jour : ${version}, ${imgCache}`);
