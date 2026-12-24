/* Garde-fous de sécurité statiques : ils empêchent une régression silencieuse
   (script inline ajouté, CSP affaiblie, appel vers un domaine tiers). */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT } = require("./load.js");

const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const html = read("index.html");
const SHIPPED_JS = ["theme.js", "sw.js", ...fs.readdirSync(path.join(ROOT, "js")).map(f => "js/" + f), "data/recipes.js", "data/catalog.js", "data/allergens.js", "data/origins.js", "data/stores.js", "data/store-prices.js"];

function csp() {
  const m = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  assert.ok(m, "CSP absente de index.html");
  return Object.fromEntries(m[1].split(";").map(d => d.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
}

test("CSP présente, placée avant tout script ou style", () => {
  const pos = html.indexOf("Content-Security-Policy");
  assert.ok(pos > 0);
  for (const tag of ["<script", "<style", "<link rel=\"stylesheet\""]) {
    const at = html.indexOf(tag);
    if (at >= 0) assert.ok(pos < at, `${tag} apparaît avant la CSP`);
  }
});

test("CSP stricte : scripts du site uniquement, pas d'inline ni d'eval", () => {
  const p = csp();
  assert.deepEqual(p["default-src"], ["'self'"]);
  assert.deepEqual(p["script-src"], ["'self'"]);
  assert.deepEqual(p["object-src"], ["'none'"]);
  assert.deepEqual(p["base-uri"], ["'none'"]);
  assert.deepEqual(p["style-src-elem"], ["'self'"], "les feuilles de style inline doivent rester interdites");
  for (const [k, v] of Object.entries(p)) {
    assert.ok(!v.includes("'unsafe-eval'"), `${k} autorise eval`);
    assert.ok(!v.some(x => /^https?:|^\*$/.test(x)), `${k} autorise un domaine externe : ${v.join(" ")}`);
  }
});

test("aucun script inline ni gestionnaire d'événement inline dans index.html", () => {
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>/g)];
  assert.equal(inline.length, 0, "script inline : il serait bloqué par la CSP");
  assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i, "attribut on*= : bloqué par la CSP");
  assert.doesNotMatch(html, /<style/i, "bloc <style> : bloqué par la CSP, utiliser css/app.css");
});

test("aucune ressource ni requête vers un domaine tiers (rien ne quitte l'appareil)", () => {
  const files = ["index.html", "css/app.css", "manifest.webmanifest", ...SHIPPED_JS];
  for (const f of files) {
    const src = read(f).replace(/http:\/\/www\.w3\.org\/2000\/svg/g, "");
    const urls = src.match(/https?:\/\/[^\s"'`)]+/g) || [];
    assert.deepEqual(urls, [], `${f} référence une URL externe`);
  }
});

test("pas d'API dangereuse dans le code livré", () => {
  for (const f of SHIPPED_JS) {
    const src = read(f);
    assert.doesNotMatch(src, /\beval\s*\(|new Function\s*\(|document\.write\s*\(/, `${f} : eval, new Function ou document.write`);
    assert.doesNotMatch(src, /setTimeout\(\s*["'`]|setInterval\(\s*["'`]/, `${f} : minuteur avec chaîne évaluée`);
  }
});

test("le service worker télécharge les fichiers précachés sans passer par le cache HTTP", () => {
  assert.match(read("sw.js"), /addAll\(ASSETS\.map\(u => new Request\(u, \{ cache: "reload" \}\)\)\)/, "sinon une mise à jour peut enregistrer d'anciens fichiers");
});

test("le service worker précache tous les fichiers chargés par index.html", () => {
  const sw = read("sw.js");
  const assets = [...sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map(m => m[1]);
  const loaded = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(u => !/^https?:/.test(u));
  for (const u of loaded) assert.ok(assets.includes(u), `${u} chargé par index.html mais absent de ASSETS (cassé hors ligne)`);
});
