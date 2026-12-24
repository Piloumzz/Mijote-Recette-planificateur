/* Mijote : service worker (hors ligne).
   VERSION et IMG_CACHE sont calculés à partir du contenu des fichiers : ne pas les modifier
   à la main, lancer `node tools/sw-version.mjs` (la CI échoue s'ils ne sont pas à jour). */
const VERSION = "mijote-ccc767603e38";
/* Les images de recettes ont leur propre cache : elles survivent aux mises à jour du code
   et ne sont pas préchargées (environ 10 à 15 Mo au total), seulement gardées à la demande. */
const IMG_CACHE = "mijote-img-d10533966996", IMG_MAX = 400;
const ASSETS = [
  "./", "index.html", "css/app.css", "theme.js",
  "js/engine.js", "js/base.js", "js/state.js", "js/wizard.js", "js/plan.js", "js/catalog.js", "js/progress.js", "js/recipe.js", "js/shopping.js", "js/cook.js", "js/events.js",
  "data/recipes.js", "data/catalog.js", "data/allergens.js", "data/origins.js", "data/stores.js", "data/store-prices.js", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png",
  "fonts/fraunces-latin-wght-normal.woff2", "fonts/fraunces-latin-wght-italic.woff2", "fonts/manrope-latin-wght-normal.woff2"
];
/* cache: "reload" ignore le cache HTTP du navigateur. Sans lui, une mise à jour publiée moins de
   10 minutes après une visite (max-age de GitHub Pages) enregistrait les anciens fichiers sous la
   nouvelle VERSION, et l'application restait bloquée sur l'ancienne version. */
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== IMG_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Cache d'abord, page comprise : la page et ses scripts viennent toujours de la même version.
   (Avec la page prise sur le réseau, une mise à jour chargeait le nouvel index.html avec les anciens
   scripts en cache.) Chaque ouverture déclenche une vérification de sw.js par le navigateur ;
   js/events.js recharge la page quand la nouvelle version est installée. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(caches.open(VERSION).then(c => c.match("index.html")).then(hit => hit || fetch(req)));
    return;
  }
  if (new URL(req.url).pathname.includes("/img/")) {
    e.respondWith(caches.open(IMG_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone()).then(() => c.keys()).then(ks => { if (ks.length > IMG_MAX) c.delete(ks[0]); });
      return res;
    }))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  })));
});
